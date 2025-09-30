// scripts/seed-database.ts
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env.local
dotenv.config({ path: path.join(process.cwd(), '.env.local') });

// Debug: Check if the environment variable is loaded
console.log('MongoDB URI loaded:', process.env.MONGODB_URI ? 'Yes' : 'No');

import connectDB from '../lib/mongodb';
import { seedDatabase } from '../lib/seed-data';
import { Article } from '../lib/models';

// Rest of your existing code...
const blogArticles = [
  {
    title: "Trends in Professional Sound Systems for 2025",
    slug: "trends-professional-sound-systems-2025",
    content: `The year 2025 is proving to be transformative for sound systems. Manufacturers are moving toward AI-assisted mixing, immersive 3D sound, and wireless freedom. Professional venues now integrate "smart speakers" with onboard DSP that can auto-tune themselves to the room. Line-array systems are becoming lighter, modular, and more power-efficient, reducing setup times for live engineers. In addition, spatial audio — once a niche in film — is now standard in concerts and corporate events, creating 360° soundscapes. For event planners, investing in gear that supports Dante or AV-over-IP is essential, as networked audio has replaced legacy cabling in many venues. Future-proofing means choosing scalable systems that support software updates, AI processing, and remote monitoring.`,
    excerpt: "The year 2025 is proving to be transformative for sound systems with AI-assisted mixing, immersive 3D sound, and wireless freedom becoming standard.",
    category: "Guides",
    tags: ["sound-systems", "2025-trends", "ai-mixing", "spatial-audio", "dante"],
    publishedAt: new Date('2024-11-15'),
    isPublished: true,
    isFeatured: true
  },
  // ... rest of your blog articles
];

async function seedBlogArticles() {
  console.log('Seeding blog articles...');
  
  for (const article of blogArticles) {
    const articleData = {
      ...article,
      author: {
        name: "NerlumaHub Editorial Team",
        email: "editorial@nerluma.events"
      },
      source: {
        name: "NerlumaHub",
        url: "https://nerluma-hub.com",
        isRss: false
      },
      seo: {
        metaTitle: article.title + " | NerlumaHub",
        metaDescription: article.excerpt,
        keywords: article.tags
      },
      heroImage: {
        url: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=800",
        alt: article.title
      }
    };

    await Article.findOneAndUpdate(
      { slug: article.slug },
      articleData,
      { upsert: true, new: true }
    );
  }
  
  console.log(`✅ Seeded ${blogArticles.length} blog articles`);
}

async function main() {
  try {
    console.log('🌱 Starting database initialization...');
    
    // Check if MongoDB URI is available
    if (!process.env.MONGODB_URI) {
      console.error('❌ MONGODB_URI environment variable is not set');
      console.log('Make sure your .env.local file exists and contains the MONGODB_URI');
      process.exit(1);
    }
    
    await connectDB();
    console.log('✅ Connected to database');
    
    // Seed initial data
    await seedDatabase();
    
    // Seed blog articles
    await seedBlogArticles();
    
    console.log('🎉 Database initialization completed successfully!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    process.exit(1);
  }
}

main();