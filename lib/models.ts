// lib/mongodb.ts
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error(
    'Please define the MONGODB_URI environment variable inside .env.local'
  );
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongoose: MongooseCache | undefined;
}

let cached: MongooseCache = global.mongoose || { conn: null, promise: null };

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      console.log('✅ Connected to MongoDB');
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default connectDB;

// lib/seed-data.ts - Demo content seeder
import { Product, Article, Event, RSSSource } from './models';

export const seedProducts = [
  {
    sku: 'QST-EVOLVE-S12',
    title: 'Q-Stage EVOLVE S12',
    category: 'Sound Systems',
    subcategory: 'Column PA',
    brand: 'Q-Stage',
    price: {
      amount: 2499,
      currency: 'USD',
      displayPrice: '$2,499'
    },
    images: [
      {
        url: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Q-Stage EVOLVE S12 Column PA System',
        isPrimary: true
      }
    ],
    specifications: new Map([
      ['Power', '200W RMS'],
      ['Frequency Response', '45Hz - 20kHz'],
      ['SPL Max', '118 dB'],
      ['Connectivity', 'Bluetooth 5.0, XLR, 1/4"'],
      ['Weight', '12 kg'],
      ['Dimensions', '120 x 20 x 20 cm']
    ]),
    features: [
      'Bluetooth wireless streaming',
      'Built-in DSP with presets',
      'Pole mount compatible',
      'LED status indicators'
    ],
    description: {
      short: 'Compact column PA system perfect for small gigs with clear mids and wireless capability',
      long: 'The Q-Stage EVOLVE S12 represents the perfect balance of portability and performance for small to medium venues. With 200W of clean power and advanced DSP processing, it delivers crystal-clear audio reproduction across the full frequency spectrum.'
    },
    prosAndCons: {
      pros: ['Compact and portable', 'Clear mid-range reproduction', 'Easy setup', 'Bluetooth connectivity'],
      cons: ['Limited sub-bass response', 'Not suitable for large venues', 'No battery option']
    },
    affiliateLinks: [
      {
        provider: 'Amazon',
        url: 'https://amazon.com/sample-link',
        trackingId: 'nerlumahub-20'
      }
    ],
    manufacturerInfo: {
      name: 'Q-Stage Audio',
      website: 'https://qstageaudio.com',
      supportUrl: 'https://qstageaudio.com/support'
    },
    tags: ['portable', 'bluetooth', 'column-array', 'small-venues'],
    useCases: ['live', 'corporate', 'wedding'],
    rating: 4.5,
    reviewCount: 127,
    isFeatured: true
  },
  {
    sku: 'JBL-XLR-12A',
    title: 'JBL Pro XLR-12A',
    category: 'Sound Systems',
    subcategory: '2-Way Active Speaker',
    brand: 'JBL Professional',
    price: {
      amount: 1899,
      currency: 'USD',
      displayPrice: '$1,899'
    },
    images: [
      {
        url: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'JBL Pro XLR-12A Active Loudspeaker',
        isPrimary: true
      }
    ],
    specifications: new Map([
      ['Power', '1000W Peak / 500W RMS'],
      ['Driver', '12" Woofer + 1" Titanium Tweeter'],
      ['Frequency Response', '38Hz - 20kHz'],
      ['SPL Max', '127 dB'],
      ['Inputs', 'XLR/TRS Combo, RCA'],
      ['Weight', '18.5 kg']
    ]),
    description: {
      short: '12" 2-way active loudspeaker with 1000W peak power for professional applications',
      long: 'The JBL Pro XLR-12A delivers exceptional sound quality with its high-output 12" woofer and precision titanium compression driver. Built for touring and fixed installations.'
    },
    tags: ['professional', 'high-power', 'touring', 'fixed-install'],
    useCases: ['live', 'rental', 'studio'],
    rating: 4.8,
    reviewCount: 89,
    isFeatured: true
  }
];

export const seedEvents = [
  {
    title: 'Nerluma Stage Expo 2026',
    slug: 'nerluma-stage-expo-2026',
    description: {
      short: 'Premier showcase of professional sound, lighting, and event technology',
      long: 'Join industry leaders, manufacturers, and professionals for three days of product demonstrations, workshops, and networking. Discover the latest innovations in professional audio, lighting systems, and event technology.'
    },
    startDate: new Date('2026-01-20'),
    endDate: new Date('2026-01-22'),
    location: {
      venue: 'Hyderabad Convention Center',
      address: 'HITEC City',
      city: 'Hyderabad',
      country: 'India',
      coordinates: {
        lat: 17.4435,
        lng: 78.3772
      }
    },
    eventType: 'exhibition',
    registrationUrl: 'https://nerluma.events/register',
    website: 'https://nerluma.events/expo-2026',
    organizer: {
      name: 'NerlumaHub Events',
      website: 'https://nerluma.events',
      contact: 'expo@nerluma.events'
    },
    tags: ['trade-show', 'sound', 'lighting', 'networking', 'hyderabad'],
    heroImage: {
      url: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Nerluma Stage Expo 2026 - Convention Center Setup'
    },
    isFeatured: true
  }
];

export const rssSources = [
  // Sound & Pro Audio (10 sources)
  { name: 'QSC Blog', url: 'https://qsc.com', feedUrl: 'https://qsc.com/blog/feed/', category: 'Sound' },
  { name: 'JBL Professional', url: 'https://jblpro.com', feedUrl: 'https://jblpro.com/feed/', category: 'Sound' },
  { name: 'Yamaha Pro Audio', url: 'https://yamahapro.com', feedUrl: 'https://yamahapro.com/news/feed/', category: 'Sound' },
  { name: 'Shure Insights', url: 'https://shure.com', feedUrl: 'https://shure.com/insights/feed/', category: 'Sound' },
  { name: 'Electro-Voice', url: 'https://electrovoice.com', feedUrl: 'https://electrovoice.com/blog/feed/', category: 'Sound' },
  { name: 'Mackie News', url: 'https://mackie.com', feedUrl: 'https://mackie.com/news/feed/', category: 'Sound' },
  { name: 'Sennheiser Pro', url: 'https://sennheiser.com', feedUrl: 'https://sennheiser.com/newsroom/feed/', category: 'Sound' },
  { name: 'Bose Professional', url: 'https://bose.com', feedUrl: 'https://bose.com/professional/feed/', category: 'Sound' },
  { name: 'Behringer News', url: 'https://behringer.com', feedUrl: 'https://behringer.com/news/feed/', category: 'Sound' },
  { name: 'RCF Audio', url: 'https://rcf.it', feedUrl: 'https://rcf.it/news/feed/', category: 'Sound' },
  
  // Lighting & Stage (10 sources)
  { name: 'Robe Lighting', url: 'https://robe.cz', feedUrl: 'https://robe.cz/news/feed/', category: 'Lighting' },
  { name: 'Martin Professional', url: 'https://martin.com', feedUrl: 'https://martin.com/news/feed/', category: 'Lighting' },
  { name: 'Chauvet Professional', url: 'https://chauvetprofessional.com', feedUrl: 'https://chauvetprofessional.com/news/feed/', category: 'Lighting' },
  { name: 'Elation Professional', url: 'https://elationlighting.com', feedUrl: 'https://elationlighting.com/news/feed/', category: 'Lighting' },
  { name: 'Clay Paky', url: 'https://claypaky.it', feedUrl: 'https://claypaky.it/news/feed/', category: 'Lighting' },
  { name: 'ADJ Products', url: 'https://adj.com', feedUrl: 'https://adj.com/news/feed/', category: 'Lighting' },
  { name: 'ETC Lighting', url: 'https://etcconnect.com', feedUrl: 'https://etcconnect.com/news/feed/', category: 'Lighting' },
  { name: 'Signify Pro', url: 'https://signify.com', feedUrl: 'https://signify.com/professional/feed/', category: 'Lighting' },
  { name: 'High End Systems', url: 'https://highend.com', feedUrl: 'https://highend.com/news/feed/', category: 'Lighting' },
  { name: 'Vari-Lite', url: 'https://vari-lite.com', feedUrl: 'https://vari-lite.com/news/feed/', category: 'Lighting' },
  
  // Events/Expos (10 sources)
  { name: 'NAMM Show', url: 'https://namm.org', feedUrl: 'https://namm.org/news/feed/', category: 'Events' },
  { name: 'Prolight + Sound', url: 'https://prolight-sound.com', feedUrl: 'https://prolight-sound.com/news/feed/', category: 'Events' },
  { name: 'InfoComm', url: 'https://infocommshow.org', feedUrl: 'https://infocommshow.org/news/feed/', category: 'Events' },
  { name: 'ISE Show', url: 'https://iseurope.org', feedUrl: 'https://iseurope.org/news/feed/', category: 'Events' },
  { name: 'Musikmesse', url: 'https://musikmesse.com', feedUrl: 'https://musikmesse.com/news/feed/', category: 'Events' },
  { name: 'PLASA', url: 'https://plasa.org', feedUrl: 'https://plasa.org/news/feed/', category: 'Events' },
  { name: 'AES Audio', url: 'https://aes.org', feedUrl: 'https://aes.org/news/feed/', category: 'Events' },
  { name: 'Sound & Light India', url: 'https://soundlight.in', feedUrl: 'https://soundlight.in/news/feed/', category: 'Events' },
  { name: 'EventTech Live', url: 'https://eventtechlive.com', feedUrl: 'https://eventtechlive.com/news/feed/', category: 'Events' },
  { name: 'Live Events India', url: 'https://liveevents.in', feedUrl: 'https://liveevents.in/feed/', category: 'Events' }
];

export async function seedDatabase() {
  try {
    // Seed RSS Sources
    for (const source of rssSources) {
      await RSSSource.findOneAndUpdate(
        { feedUrl: source.feedUrl },
        source,
        { upsert: true, new: true }
      );
    }

    // Seed Products
    for (const product of seedProducts) {
      await Product.findOneAndUpdate(
        { sku: product.sku },
        product,
        { upsert: true, new: true }
      );
    }

    // Seed Events
    for (const event of seedEvents) {
      await Event.findOneAndUpdate(
        { slug: event.slug },
        event,
        { upsert: true, new: true }
      );
    }

    console.log('✅ Database seeded successfully');
  } catch (error) {
    console.error('❌ Database seeding failed:', error);
  }
}