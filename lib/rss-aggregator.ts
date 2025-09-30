// lib/rss-aggregator.ts
import Parser from 'rss-parser';
import { Article, RSSSource } from './models';
import connectDB from './mongodb';

interface CustomFeed {
  title: string;
  description?: string;
  link?: string;
  image?: {
    url?: string;
  };
}

interface CustomItem {
  title?: string;
  link?: string;
  pubDate?: string;
  content?: string;
  contentSnippet?: string;
  guid?: string;
  categories?: string[];
  creator?: string;
  'content:encoded'?: string;
  'dc:creator'?: string;
}

const parser: Parser<CustomFeed, CustomItem> = new Parser({
  customFields: {
    feed: ['image'],
    item: ['content:encoded', 'dc:creator', 'media:content']
  }
});

export class RSSAggregator {
  private static instance: RSSAggregator;
  
  public static getInstance(): RSSAggregator {
    if (!RSSAggregator.instance) {
      RSSAggregator.instance = new RSSAggregator();
    }
    return RSSAggregator.instance;
  }

  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .substring(0, 100);
  }

  private extractImageFromContent(content?: string): string | null {
    if (!content) return null;
    
    const imgMatch = content.match(/<img[^>]+src="([^">]+)"/i);
    return imgMatch ? imgMatch[1] : null;
  }

  private cleanHtml(html?: string): string {
    if (!html) return '';
    
    return html
      .replace(/<[^>]*>/g, '') // Remove HTML tags
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .trim();
  }

  private categorizeContent(title: string, content: string, tags: string[]): string {
    const soundKeywords = ['audio', 'speaker', 'microphone', 'mixing', 'sound', 'pa system', 'amplifier'];
    const lightingKeywords = ['lighting', 'led', 'dmx', 'stage light', 'beam', 'wash', 'spot'];
    const eventKeywords = ['event', 'concert', 'festival', 'expo', 'trade show', 'conference'];
    
    const text = (title + ' ' + content + ' ' + tags.join(' ')).toLowerCase();
    
    if (soundKeywords.some(keyword => text.includes(keyword))) {
      return 'Sound';
    } else if (lightingKeywords.some(keyword => text.includes(keyword))) {
      return 'Lighting';
    } else if (eventKeywords.some(keyword => text.includes(keyword))) {
      return 'Events';
    }
    
    return 'News'; // Default category
  }

  public async fetchSingleFeed(source: any): Promise<{ success: boolean; itemsAdded: number; error?: string }> {
    try {
      console.log(`Fetching RSS feed: ${source.name}`);
      
      const feed = await parser.parseURL(source.feedUrl);
      
      let itemsAdded = 0;
      const batchOperations = [];

      for (const item of feed.items) {
        if (!item.title || !item.link) continue;

        // Check for existing article by GUID or URL
        const existingArticle = await Article.findOne({
          $or: [
            { guid: item.guid },
            { originalUrl: item.link }
          ]
        });

        if (existingArticle) continue;

        const content = item['content:encoded'] || item.content || item.contentSnippet || '';
        const cleanContent = this.cleanHtml(content);
        const excerpt = cleanContent.substring(0, 300) + (cleanContent.length > 300 ? '...' : '');
        
        const heroImage = this.extractImageFromContent(content) || feed.image?.url;
        
        const categories = item.categories || [];
        const category = this.categorizeContent(item.title, cleanContent, categories);

        const articleData = {
          title: item.title,
          slug: this.generateSlug(item.title) + '-' + Date.now(),
          content: cleanContent,
          excerpt,
          author: {
            name: item['dc:creator'] || item.creator || source.name,
          },
          source: {
            name: source.name,
            url: source.url,
            logo: source.logo,
            isRss: true,
            rssSourceId: source._id
          },
          category,
          tags: categories,
          heroImage: heroImage ? {
            url: heroImage,
            alt: item.title
          } : undefined,
          originalUrl: item.link,
          guid: item.guid,
          publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
          isPublished: true,
        };

        batchOperations.push({
          insertOne: {
            document: articleData
          }
        });

        itemsAdded++;
      }

      // Bulk insert new articles
      if (batchOperations.length > 0) {
        await Article.bulkWrite(batchOperations, { ordered: false });
      }

      // Update source stats
      await RSSSource.findByIdAndUpdate(source._id, {
        lastFetchedAt: new Date(),
        lastSuccessfulFetch: new Date(),
        lastItemFetched: feed.items[0] ? {
          title: feed.items[0].title,
          date: feed.items[0].pubDate ? new Date(feed.items[0].pubDate) : new Date(),
          guid: feed.items[0].guid
        } : undefined,
        errorCount: 0,
        lastError: null,
        $inc: {
          'fetchStats.totalItems': itemsAdded,
          'fetchStats.successfulFetches': 1
        }
      });

      console.log(`✅ ${source.name}: Added ${itemsAdded} new articles`);
      
      return { success: true, itemsAdded };
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      console.error(`❌ Error fetching ${source.name}:`, errorMessage);
      
      // Update source error stats
      await RSSSource.findByIdAndUpdate(source._id, {
        lastFetchedAt: new Date(),
        lastError: errorMessage,
        $inc: {
          errorCount: 1,
          'fetchStats.failedFetches': 1
        }
      });

      return { success: false, itemsAdded: 0, error: errorMessage };
    }
  }

  public async fetchAllFeeds(): Promise<{
    totalSources: number;
    successfulSources: number;
    totalItemsAdded: number;
    errors: Array<{ source: string; error: string }>;
  }> {
    await connectDB();
    
    const sources = await RSSSource.find({ isActive: true });
    const results = {
      totalSources: sources.length,
      successfulSources: 0,
      totalItemsAdded: 0,
      errors: [] as Array<{ source: string; error: string }>
    };

    console.log(`Starting RSS aggregation for ${sources.length} sources...`);

    // Process sources in batches to avoid overwhelming servers
    const batchSize = 5;
    for (let i = 0; i < sources.length; i += batchSize) {
      const batch = sources.slice(i, i + batchSize);
      
      const promises = batch.map(async (source) => {
        const result = await this.fetchSingleFeed(source);
        
        if (result.success) {
          results.successfulSources++;
          results.totalItemsAdded += result.itemsAdded;
        } else {
          results.errors.push({
            source: source.name,
            error: result.error || 'Unknown error'
          });
        }
      });

      await Promise.all(promises);
      
      // Small delay between batches
      if (i + batchSize < sources.length) {
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    console.log(`RSS aggregation completed: ${results.successfulSources}/${results.totalSources} sources, ${results.totalItemsAdded} new articles`);
    
    return results;
  }

  public async getSourceStats(): Promise<Array<{
    name: string;
    category: string;
    isActive: boolean;
    lastFetchedAt?: Date;
    lastSuccessfulFetch?: Date;
    errorCount: number;
    lastError?: string;
    totalItems: number;
    successfulFetches: number;
    failedFetches: number;
  }>> {
    await connectDB();
    
    const sources = await RSSSource.find().sort({ name: 1 });
    
    return sources.map(source => ({
      name: source.name,
      category: source.category,
      isActive: source.isActive,
      lastFetchedAt: source.lastFetchedAt,
      lastSuccessfulFetch: source.lastSuccessfulFetch,
      errorCount: source.errorCount,
      lastError: source.lastError,
      totalItems: source.fetchStats?.totalItems || 0,
      successfulFetches: source.fetchStats?.successfulFetches || 0,
      failedFetches: source.fetchStats?.failedFetches || 0,
    }));
  }
}

// lib/cron-jobs.ts - Background job scheduler
import cron from 'node-cron';
import { RSSAggregator } from './rss-aggregator';

export class JobScheduler {
  private static instance: JobScheduler;
  private jobs: Map<string, cron.ScheduledTask> = new Map();

  public static getInstance(): JobScheduler {
    if (!JobScheduler.instance) {
      JobScheduler.instance = new JobScheduler();
    }
    return JobScheduler.instance;
  }

  public startRSSAggregation() {
    // Run every 30 minutes
    const task = cron.schedule('*/30 * * * *', async () => {
      console.log('Starting scheduled RSS aggregation...');
      
      try {
        const aggregator = RSSAggregator.getInstance();
        const results = await aggregator.fetchAllFeeds();
        
        console.log('Scheduled RSS aggregation completed:', results);
      } catch (error) {
        console.error('RSS aggregation job failed:', error);
      }
    }, {
      scheduled: true,
      timezone: "Asia/Kolkata"
    });

    this.jobs.set('rss-aggregation', task);
    console.log('RSS aggregation cron job started (every 30 minutes)');
  }

  public stopJob(jobName: string) {
    const job = this.jobs.get(jobName);
    if (job) {
      job.stop();
      this.jobs.delete(jobName);
      console.log(`Job ${jobName} stopped`);
    }
  }

  public startAllJobs() {
    this.startRSSAggregation();
  }

  public stopAllJobs() {
    this.jobs.forEach((job, name) => {
      job.stop();
      console.log(`Job ${name} stopped`);
    });
    this.jobs.clear();
  }
}