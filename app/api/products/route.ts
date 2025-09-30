// app/api/products/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Product } from '@/lib/models';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const category = searchParams.get('category');
    const brand = searchParams.get('brand');
    const priceMin = searchParams.get('priceMin');
    const priceMax = searchParams.get('priceMax');
    const useCase = searchParams.get('useCase');
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') === 'asc' ? 1 : -1;
    const featured = searchParams.get('featured') === 'true';
    const search = searchParams.get('q');

    // Build filter query
    const filter: any = { isActive: true };
    
    if (category) filter.category = category;
    if (brand) filter.brand = brand;
    if (useCase) filter.useCases = { $in: [useCase] };
    if (featured) filter.isFeatured = true;
    
    if (priceMin || priceMax) {
      filter['price.amount'] = {};
      if (priceMin) filter['price.amount'].$gte = parseFloat(priceMin);
      if (priceMax) filter['price.amount'].$lte = parseFloat(priceMax);
    }

    if (search) {
      filter.$text = { $search: search };
    }

    // Calculate skip for pagination
    const skip = (page - 1) * limit;

    // Execute query
    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter)
    ]);

    // Calculate pagination info
    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    return NextResponse.json({
      products,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems: total,
        itemsPerPage: limit,
        hasNextPage,
        hasPrevPage
      }
    });

  } catch (error) {
    console.error('Products API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const body = await request.json();
    
    // Basic validation
    if (!body.title || !body.category || !body.brand || !body.sku) {
      return NextResponse.json(
        { error: 'Missing required fields: title, category, brand, sku' },
        { status: 400 }
      );
    }

    // Check if SKU already exists
    const existingProduct = await Product.findOne({ sku: body.sku });
    if (existingProduct) {
      return NextResponse.json(
        { error: 'Product with this SKU already exists' },
        { status: 409 }
      );
    }

    const product = new Product(body);
    await product.save();

    return NextResponse.json(product, { status: 201 });

  } catch (error) {
    console.error('Product creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    );
  }
}

// app/api/products/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Product } from '@/lib/models';
import mongoose from 'mongoose';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    
    if (!mongoose.Types.ObjectId.isValid(params.id)) {
      return NextResponse.json(
        { error: 'Invalid product ID' },
        { status: 400 }
      );
    }

    const product = await Product.findById(params.id);
    
    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    // Get related products
    const relatedProducts = await Product.find({
      _id: { $ne: product._id },
      $or: [
        { category: product.category },
        { brand: product.brand },
        { tags: { $in: product.tags } }
      ],
      isActive: true
    })
    .limit(6)
    .select('title brand price images rating reviewCount');

    return NextResponse.json({
      product,
      relatedProducts
    });

  } catch (error) {
    console.error('Product fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    );
  }
}

// app/api/news/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Article } from '@/lib/models';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const category = searchParams.get('category');
    const source = searchParams.get('source');
    const featured = searchParams.get('featured') === 'true';
    const search = searchParams.get('q');

    // Build filter
    const filter: any = { 
      isPublished: true, 
      isHidden: false 
    };
    
    if (category) filter.category = category;
    if (source) filter['source.name'] = source;
    if (featured) filter.isFeatured = true;
    
    if (search) {
      filter.$text = { $search: search };
    }

    const skip = (page - 1) * limit;

    const [articles, total] = await Promise.all([
      Article.find(filter)
        .sort({ publishedAt: -1 })
        .skip(skip)
        .limit(limit)
        .select('title slug excerpt source category tags heroImage publishedAt isFeatured')
        .lean(),
      Article.countDocuments(filter)
    ]);

    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      articles,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems: total,
        itemsPerPage: limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    });

  } catch (error) {
    console.error('News API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch articles' },
      { status: 500 }
    );
  }
}

// app/api/events/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Event } from '@/lib/models';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const eventType = searchParams.get('eventType');
    const upcoming = searchParams.get('upcoming') === 'true';
    const featured = searchParams.get('featured') === 'true';
    const city = searchParams.get('city');

    // Build filter
    const filter: any = { isActive: true };
    
    if (eventType) filter.eventType = eventType;
    if (featured) filter.isFeatured = true;
    if (city) filter['location.city'] = city;
    
    if (upcoming) {
      filter.startDate = { $gte: new Date() };
    }

    const skip = (page - 1) * limit;

    const [events, total] = await Promise.all([
      Event.find(filter)
        .sort({ startDate: 1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Event.countDocuments(filter)
    ]);

    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      events,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems: total,
        itemsPerPage: limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    });

  } catch (error) {
    console.error('Events API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}

// app/api/search/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Product, Article, Event } from '@/lib/models';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const limit = parseInt(searchParams.get('limit') || '5');
    
    if (!query) {
      return NextResponse.json(
        { error: 'Search query is required' },
        { status: 400 }
      );
    }

    // Search across all content types with different weights
    const [products, articles, events] = await Promise.all([
      Product.find({
        $text: { $search: query },
        isActive: true
      })
      .select('title brand category price images rating')
      .limit(limit)
      .lean(),
      
      Article.find({
        $text: { $search: query },
        isPublished: true,
        isHidden: false
      })
      .select('title slug excerpt category source publishedAt')
      .limit(limit)
      .lean(),
      
      Event.find({
        $text: { $search: query },
        isActive: true
      })
      .select('title slug description startDate location eventType')
      .limit(limit)
      .lean()
    ]);

    // Combine and weight results (products get highest priority)
    const results = [
      ...products.map(item => ({ ...item, type: 'product', weight: 3 })),
      ...events.map(item => ({ ...item, type: 'event', weight: 2 })),
      ...articles.map(item => ({ ...item, type: 'article', weight: 1 }))
    ];

    // Sort by weight and limit total results
    results.sort((a, b) => b.weight - a.weight);
    const totalResults = results.slice(0, limit * 3);

    return NextResponse.json({
      query,
      results: totalResults,
      counts: {
        products: products.length,
        articles: articles.length,
        events: events.length,
        total: totalResults.length
      }
    });

  } catch (error) {
    console.error('Search API Error:', error);
    return NextResponse.json(
      { error: 'Search failed' },
      { status: 500 }
    );
  }
}

// app/api/rss/aggregate/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { RSSAggregator } from '@/lib/rss-aggregator';

export async function POST(request: NextRequest) {
  try {
    const aggregator = RSSAggregator.getInstance();
    const results = await aggregator.fetchAllFeeds();
    
    return NextResponse.json({
      message: 'RSS aggregation completed',
      ...results
    });
    
  } catch (error) {
    console.error('RSS aggregation error:', error);
    return NextResponse.json(
      { error: 'RSS aggregation failed' },
      { status: 500 }
    );
  }
}

// app/api/rss/sources/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { RSSSource } from '@/lib/models';
import { RSSAggregator } from '@/lib/rss-aggregator';

export async function GET() {
  try {
    await connectDB();
    
    const aggregator = RSSAggregator.getInstance();
    const stats = await aggregator.getSourceStats();
    
    return NextResponse.json({ sources: stats });
    
  } catch (error) {
    console.error('RSS sources error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch RSS sources' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const body = await request.json();
    
    if (!body.name || !body.feedUrl) {
      return NextResponse.json(
        { error: 'Name and feedUrl are required' },
        { status: 400 }
      );
    }

    const source = new RSSSource(body);
    await source.save();

    return NextResponse.json(source, { status: 201 });
    
  } catch (error) {
    console.error('RSS source creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create RSS source' },
      { status: 500 }
    );
  }
}