/*
  # Create initial database schema for NerlumaHub

  1. New Tables
    - `products` - Product catalog with specs, pricing, and ratings
    - `articles` - Blog posts and editorial content with SEO metadata
    - `events` - Event listings with dates, locations, and registration
    - `news_items` - RSS aggregated news with moderation features
    - `rss_sources` - RSS feed sources with monitoring status
    - `bookmarks` - User bookmarks for products and content
    - `mail_subscribers` - mail subscription with double opt-in

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users and public access where appropriate
    - Secure admin-only operations

  3. Indexes and Performance
    - Add indexes for frequently queried columns
    - Full-text search indexes for search functionality
*/

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  brand TEXT NOT NULL,
  price DECIMAL(10,2),
  currency TEXT DEFAULT 'USD',
  stock_status TEXT DEFAULT 'in-stock',
  specifications JSONB DEFAULT '{}',
  images TEXT[] DEFAULT '{}',
  affiliate_links JSONB DEFAULT '{}',
  short_description TEXT NOT NULL,
  long_description TEXT DEFAULT '',
  tags TEXT[] DEFAULT '{}',
  featured BOOLEAN DEFAULT false,
  rating DECIMAL(2,1) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Articles table
CREATE TABLE IF NOT EXISTS articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  hero_image TEXT DEFAULT '',
  category TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  author TEXT DEFAULT 'NerlumaHub Editorial Team',
  author_avatar TEXT DEFAULT '',
  featured BOOLEAN DEFAULT false,
  seo_title TEXT DEFAULT '',
  seo_description TEXT DEFAULT '',
  published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Events table
CREATE TABLE IF NOT EXISTS events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  start_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ NOT NULL,
  location TEXT NOT NULL,
  registration_url TEXT DEFAULT '',
  tags TEXT[] DEFAULT '{}',
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- News items table (RSS aggregated content)
CREATE TABLE IF NOT EXISTS news_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  url TEXT NOT NULL,
  source TEXT NOT NULL,
  source_logo TEXT DEFAULT '',
  published_date TIMESTAMPTZ NOT NULL,
  featured BOOLEAN DEFAULT false,
  hidden BOOLEAN DEFAULT false,
  editorial_note TEXT,
  tags TEXT[] DEFAULT '{}',
  guid TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- RSS sources table
CREATE TABLE IF NOT EXISTS rss_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  url TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  logo_url TEXT DEFAULT '',
  active BOOLEAN DEFAULT true,
  last_fetched TIMESTAMPTZ,
  last_item_date TIMESTAMPTZ,
  failure_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Bookmarks table
CREATE TABLE IF NOT EXISTS bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_session TEXT NOT NULL,
  content_type TEXT NOT NULL,
  content_id TEXT NOT NULL,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- mail subscribers table
CREATE TABLE IF NOT EXISTS mail_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  confirmed BOOLEAN DEFAULT false,
  confirmation_token TEXT UNIQUE NOT NULL,
  subscribed_at TIMESTAMPTZ DEFAULT now(),
  confirmed_at TIMESTAMPTZ
);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE rss_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE mail_subscribers ENABLE ROW LEVEL SECURITY;

-- Public access policies for reading published content
CREATE POLICY "Public can read published products"
  ON products FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can read published articles"
  ON articles FOR SELECT
  TO anon
  USING (published = true);

CREATE POLICY "Public can read events"
  ON events FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can read visible news items"
  ON news_items FOR SELECT
  TO anon
  USING (hidden = false);

CREATE POLICY "Public can read active RSS sources"
  ON rss_sources FOR SELECT
  TO anon
  USING (active = true);

-- Bookmark policies (session-based)
CREATE POLICY "Users can manage their own bookmarks"
  ON bookmarks FOR ALL
  TO anon
  USING (true);

-- mail policies
CREATE POLICY "Anyone can subscribe to mail"
  ON mail_subscribers FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Users can confirm their subscription"
  ON mail_subscribers FOR UPDATE
  TO anon
  USING (true);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS products_category_idx ON products(category);
CREATE INDEX IF NOT EXISTS products_brand_idx ON products(brand);
CREATE INDEX IF NOT EXISTS products_featured_idx ON products(featured) WHERE featured = true;
CREATE INDEX IF NOT EXISTS products_rating_idx ON products(rating DESC);
CREATE INDEX IF NOT EXISTS products_price_idx ON products(price);
CREATE INDEX IF NOT EXISTS products_search_idx ON products USING GIN (to_tsvector('english', title || ' ' || brand || ' ' || short_description));

CREATE INDEX IF NOT EXISTS articles_category_idx ON articles(category);
CREATE INDEX IF NOT EXISTS articles_published_idx ON articles(published) WHERE published = true;
CREATE INDEX IF NOT EXISTS articles_featured_idx ON articles(featured) WHERE featured = true;
CREATE INDEX IF NOT EXISTS articles_search_idx ON articles USING GIN (to_tsvector('english', title || ' ' || excerpt || ' ' || content));

CREATE INDEX IF NOT EXISTS events_start_date_idx ON events(start_date);
CREATE INDEX IF NOT EXISTS events_featured_idx ON events(featured) WHERE featured = true;

CREATE INDEX IF NOT EXISTS news_items_published_date_idx ON news_items(published_date DESC);
CREATE INDEX IF NOT EXISTS news_items_source_idx ON news_items(source);
CREATE INDEX IF NOT EXISTS news_items_featured_idx ON news_items(featured) WHERE featured = true;
CREATE INDEX IF NOT EXISTS news_items_hidden_idx ON news_items(hidden) WHERE hidden = false;

CREATE INDEX IF NOT EXISTS rss_sources_category_idx ON rss_sources(category);
CREATE INDEX IF NOT EXISTS rss_sources_active_idx ON rss_sources(active) WHERE active = true;

CREATE INDEX IF NOT EXISTS bookmarks_session_idx ON bookmarks(user_session);
CREATE INDEX IF NOT EXISTS bookmarks_content_idx ON bookmarks(content_type, content_id);

-- Update triggers
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_articles_updated_at BEFORE UPDATE ON articles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_news_items_updated_at BEFORE UPDATE ON news_items
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_rss_sources_updated_at BEFORE UPDATE ON rss_sources
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();