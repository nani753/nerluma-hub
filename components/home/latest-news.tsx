'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Clock, ExternalLink, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils';

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  url: string;
  source: string;
  source_logo: string;
  published_date: string;
  featured: boolean;
}

export function LatestNews() {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);

  // Demo news - in a real app, this would fetch from your API
  useEffect(() => {
    const demoNews: NewsItem[] = [
      {
        id: '1',
        title: 'QSC Unveils Revolutionary K.2 Series Active Loudspeakers',
        excerpt: 'The new K.2 series features enhanced DSP processing and improved driver technology for exceptional sound quality in live sound applications.',
        url: 'https://example.com/news/qsc-k2-series',
        source: 'QSC',
        source_logo: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=100',
        published_date: '2025-01-20T10:30:00Z',
        featured: true
      },
      {
        id: '2',
        title: 'Martin Professional Launches New Era of Moving Head Technology',
        excerpt: 'MAC Encore Performance brings professional-grade features to mid-range market with innovative LED technology and wireless DMX capabilities.',
        url: 'https://example.com/news/martin-mac-encore',
        source: 'Martin Professional',
        source_logo: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=100',
        published_date: '2025-01-20T08:15:00Z',
        featured: true
      },
      {
        id: '3',
        title: 'NAMM 2025: Top Innovations in Professional Audio',
        excerpt: 'Highlights from this year\'s NAMM Show including breakthrough audio technologies, wireless systems, and sustainable manufacturing practices.',
        url: 'https://example.com/news/namm-2025-highlights',
        source: 'NAMM Show',
        source_logo: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=100',
        published_date: '2025-01-19T16:45:00Z',
        featured: false
      },
      {
        id: '4',
        title: 'Wireless Audio Technology Reaches New Milestone',
        excerpt: 'Latest developments in RF spectrum efficiency enable more channels with better quality for professional wireless microphone systems.',
        url: 'https://example.com/news/wireless-audio-milestone',
        source: 'Audio Engineering Society',
        source_logo: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=100',
        published_date: '2025-01-19T14:20:00Z',
        featured: false
      },
      {
        id: '5',
        title: 'LED Lighting Efficiency Breaks 200 Lumens Per Watt Barrier',
        excerpt: 'New generation of LED fixtures delivers unprecedented efficiency while maintaining color accuracy crucial for professional stage applications.',
        url: 'https://example.com/news/led-efficiency-breakthrough',
        source: 'Lighting Technology News',
        source_logo: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=100',
        published_date: '2025-01-19T11:30:00Z',
        featured: false
      },
      {
        id: '6',
        title: 'AI-Powered Mixing Consoles Transform Live Sound',
        excerpt: 'Machine learning algorithms now assist sound engineers with automatic gain staging and frequency response optimization in real-time.',
        url: 'https://example.com/news/ai-mixing-consoles',
        source: 'Pro Sound News',
        source_logo: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=100',
        published_date: '2025-01-18T15:00:00Z',
        featured: false
      }
    ];
    
    setNewsItems(demoNews);
  }, []);

  return (
    <section className="py-16 bg-white dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
              Latest Industry News
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mt-2">
              Stay updated with the latest developments in sound, lighting, and event tech
            </p>
          </div>
          <Link href="/news">
            <Button variant="outline">
              View All News
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="elevated" className="h-full group cursor-pointer">
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Image
                          src={item.source_logo}
                          alt={item.source}
                          width={32}
                          height={32}
                          className="rounded-lg"
                        />
                        <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                          {item.source}
                        </span>
                      </div>
                      {item.featured && (
                        <Star className="w-4 h-4 fill-accent-500 text-accent-500" />
                      )}
                    </div>

                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-3">
                      {item.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-neutral-500 dark:text-neutral-500">
                        <Clock className="w-4 h-4 mr-1" />
                        {formatDate(item.published_date)}
                      </div>
                      <ExternalLink className="w-4 h-4 text-neutral-400 group-hover:text-primary-600 transition-colors" />
                    </div>
                  </CardContent>
                </a>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}