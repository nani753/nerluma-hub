# NerlumaHub - Professional Audio & Event Tech Platform

A comprehensive content aggregation platform for sound systems, lighting equipment, and event technology. Built with Next.js, TypeScript, and MongoDB.

## 🚀 Features

- **RSS Aggregation**: Automatic content ingestion from 30+ industry sources
- **Product Catalog**: Comprehensive database with specifications, reviews, and affiliate links
- **Event Listings**: Industry events, trade shows, and workshops
- **Blog/CMS**: Editorial content and guides
- **Admin Panel**: Content management with real-time animations
- **Search**: Global search across all content types
- **Modern UI**: Responsive design with Framer Motion animations
- **Theme Support**: Light and dark mode with system preference detection

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Styling**: Tailwind CSS + Tailwind UI
- **Animations**: Framer Motion
- **RSS Parsing**: RSS Parser
- **Cron Jobs**: Node-cron
- **Authentication**: JWT (for admin)
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18.17.0 or higher
- MongoDB Atlas account (or local MongoDB)
- Git

## ⚡ Quick Start

### 1. Clone and Install

```bash
git clone https://github.com/your-username/nerluma-hub.git
cd nerluma-hub
npm install
```

### 2. Environment Setup

Copy the environment template:

```bash
cp .env.sample .env.local
```

Update `.env.local` with your values:

```env
# Required
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nerluma-hub?retryWrites=true&w=majority
NEXT_PUBLIC_SITE_NAME=NerlumaHub
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Optional (for production)
MAILCHIMP_API_KEY=your_mailchimp_api_key
GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
ADMIN_EMAIL=admin@nerluma.events
ADMIN_PASSWORD=your_secure_password
```

### 3. Database Setup

Initialize the database with sample data:

```bash
npm run seed
```

This will:
- Create all database collections
- Seed 30 RSS sources (industry feeds)
- Add sample products and events
- Load 10 prewritten blog articles
- Configure indexes for performance

### 4. Start Development

```bash
npm run dev
```

Visit:
- **Main site**: http://localhost:3000
- **Admin panel**: http://localhost:3000/admin

## 📁 Project Structure

```
nerluma-hub/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── products/      # Product endpoints
│   │   ├── news/          # News/articles endpoints
│   │   ├── events/        # Events endpoints
│   │   ├── search/        # Global search
│   │   └── rss/           # RSS management
│   ├── admin/             # Admin panel pages
│   ├── products/          # Product catalog
│   ├── news/              # News listing
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── layout/            # Header, footer, navigation
│   ├── home/              # Homepage sections
│   ├── ui/                # Reusable UI components
│   └── admin/             # Admin panel components
├── lib/                   # Utilities and configs
│   ├── models/            # Database models
│   ├── mongodb.ts         # Database connection
│   ├── rss-aggregator.ts  # RSS processing
│   └── seed-data.ts       # Database seeding
└── scripts/               # Build and maintenance scripts
```

## 🗄️ Database Schema

### Core Models

- **Products**: Audio/lighting equipment with specs, images, reviews
- **Articles**: RSS articles and blog posts with moderation
- **Events**: Industry events, trade shows, workshops
- **RSSSource**: Configuration for RSS feeds
- **Users**: Admin users and subscribers
- **Newsletter**: Email subscription management

## 🔄 RSS Aggregation

The platform automatically fetches content from 30 industry sources:

### Sound & Pro Audio (10 sources)
- QSC, JBL Professional, Yamaha Pro Audio
- Shure, Electro-Voice, Mackie
- Sennheiser Pro, Bose Professional
- Behringer, RCF Audio

### Lighting & Stage (10 sources)
- Robe Lighting, Martin Professional
- Chauvet Professional, Elation Professional
- Clay Paky, ADJ Products, ETC Lighting
- Signify Pro, High End Systems, Vari-Lite

### Events/Expos (10 sources)
- NAMM Show, Prolight + Sound, InfoComm
- ISE Show, Musikmesse, PLASA
- AES Audio, Sound & Light India
- EventTech Live, Live Events India

### RSS Features
- **Auto-deduplication**: Prevents duplicate content
- **Content categorization**: AI-powered classification
- **Moderation queue**: Admin approval workflow
- **Error handling**: Robust retry mechanisms
- **Performance monitoring**: Success rate tracking

## 🎨 Design System

### Color Palette
- **Primary**: Deep indigo/navy (#0B3D91)
- **Accent**: Warm orange (#FF6A00)
- **Neutral Dark**: #111827
- **Neutral Light**: #F7F7FA

### Typography
- **UI Font**: Inter (variable weight)
- **Headings**: Merriweather (optional)

### Animations
- **Micro-interactions**: Hover effects, button feedback
- **Page transitions**: Smooth route changes
- **Scroll animations**: Elements reveal on scroll
- **Loading states**: Skeleton screens and spinners

## 🔧 API Endpoints

### Products
- `GET /api/products` - List products with filters
- `GET /api/products/[id]` - Product details + related
- `POST /api/products` - Create product (admin)

### News/Articles
- `GET /api/news` - List articles with filters
- `GET /api/news/[slug]` - Article details

### Events
- `GET /api/events` - List events
- `GET /api/events/[id]` - Event details

### Search
- `GET /api/search?q=query` - Global search

### RSS Management
- `GET /api/rss/sources` - RSS source stats
- `POST /api/rss/aggregate` - Trigger manual fetch

## 👤 Admin Panel

Access at `/admin` with comprehensive management tools:

### Features
- **Dashboard**: Real-time stats and RSS health monitoring
- **Product Management**: CRUD operations, CSV import/export
- **Content Moderation**: RSS article approval workflow
- **Event Management**: Event creation and scheduling
- **User Management**: Admin and subscriber management
- **RSS Monitoring**: Feed status and error tracking

### RSS Management
- View all 30 configured sources
- Monitor fetch success rates
- Trigger manual aggregation
- Handle feed errors and downtime

## 🔐 Authentication & Security

- **Admin Authentication**: JWT-based session management
- **Input Sanitization**: HTML cleaning for RSS content
- **Rate Limiting**: API endpoint protection
- **CORS Configuration**: Secure cross-origin requests
- **Environment Variables**: Secure credential storage

## 📱 Responsive Design

- **Mobile-first**: Optimized for all device sizes
- **Touch-friendly**: Proper tap targets and gestures
- **Performance**: Optimized images and lazy loading
- **Accessibility**: WCAG AA compliance

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub repository
2. Connect to Vercel
3. Configure environment variables
4. Deploy automatically

### Environment Variables (Production)
```env
MONGODB_URI=your_production_mongodb_uri
NEXT_PUBLIC_SITE_URL=https://your-domain.com
MAILCHIMP_API_KEY=your_mailchimp_key
GOOGLE_ANALYTICS_ID=your_ga_id
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=secure_admin_password
```

### Database (MongoDB Atlas)
1. Create MongoDB Atlas cluster
2. Configure network access
3. Create database user
4. Get connection string

## 📊 Performance Optimization

- **Database Indexes**: Optimized queries for products, articles, events
- **Image Optimization**: Next.js Image component with WebP
- **Caching**: RSS content caching to reduce API calls
- **Code Splitting**: Automatic page-level code splitting
- **Bundle Analysis**: Webpack bundle analyzer integration

## 🔍 SEO Features

- **Meta Tags**: Dynamic title, description, keywords
- **OpenGraph**: Social media sharing optimization  
- **Twitter Cards**: Enhanced Twitter sharing
- **Structured Data**: JSON-LD for products and articles
- **Sitemap**: Auto-generated XML sitemap
- **Robots.txt**: Search engine crawling instructions

## 📈 Analytics Integration

- **Google Analytics**: Page views, user behavior
- **Meta Pixel**: Facebook advertising integration
- **Custom Events**: Track user interactions
- **Performance Monitoring**: Core web vitals

## 🛠️ Development Commands

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production  
npm run start           # Start production server
```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production  
npm run start           # Start production server
npm run lint            # Run ESLint
npm run type-check      # TypeScript type checking
npm run seed            # Initialize database with sample data

# Database
npm run seed            # Seed database with initial data
```

## 🧪 Testing

```bash
# Install testing dependencies
npm install --save-dev @testing-library/react @testing-library/jest-dom jest

# Run tests
npm test                # Run test suite
npm run test:watch      # Watch mode
npm run test:coverage   # Coverage report
```

## 🔧 Configuration Files

### `next.config.js`
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      }
    ],
  },
  async rewrites() {
    return [
      {
        source: '/sitemap.xml',
        destination: '/api/sitemap'
      },
      {
        source: '/robots.txt',
        destination: '/api/robots'
      }
    ];
  }
};

module.exports = nextConfig;
```

### `tailwind.config.js`
Pre-configured with:
- Custom color palette (Primary: #0B3D91, Accent: #FF6A00)
- Animation utilities
- Component variants
- Dark mode support

## 📝 Content Management

### Blog Articles (Pre-loaded)
The platform comes with 10 professionally written articles:

1. **Trends in Professional Sound Systems for 2025**
2. **How Smart Lighting is Transforming Live Events**  
3. **Best Compact Speakers for DJs and Small Gigs**
4. **Guide to Choosing the Right Stage Lights**
5. **Innovations in Wireless Audio Technology**
6. **Cost-Effective Lighting Ideas for Corporate Events**
7. **Building the Perfect Sound System Setup for Weddings**
8. **Future of Laser Shows in Live Concerts**
9. **Tips for Maintaining Audio Equipment for Longevity**
10. **How to Plan a Sound & Lighting Setup for Outdoor Festivals**

### Sample Products (Pre-loaded)
- **Q-Stage EVOLVE S12**: Column PA system ($2,499)
- **JBL Pro XLR-12A**: 12" active loudspeaker ($1,899)
- **Robe BeamMaster 300**: Moving head light (Contact for price)
- **Elation PixelAura 18**: LED wash light ($899)
- **Mackie MixStation 8**: 8-channel mixer ($599)

### Demo Event
- **Nerluma Stage Expo 2026**: Jan 20-22, 2026, Hyderabad

## 🚨 Troubleshooting

### Common Issues

**Database Connection Error**
```bash
Error: MongooseError: The `uri` parameter must be a string
```
- Check `MONGODB_URI` in `.env.local`
- Ensure MongoDB Atlas cluster is running
- Verify network access settings

**RSS Feeds Not Loading**
```bash
Error: RSS source fetch failed
```
- Check internet connection
- Some feeds may be temporarily unavailable
- Monitor admin panel for feed status

**Build Errors**
```bash
TypeError: Cannot read properties of undefined
```
- Run `npm run type-check` to identify TypeScript errors
- Ensure all required environment variables are set
- Check import paths and component exports

**Animation Performance Issues**
- Reduce animation complexity on older devices
- Enable hardware acceleration in browser
- Consider disabling animations for users with reduced motion preference

## 🔒 Security Checklist

### Production Security
- [ ] Change default admin credentials
- [ ] Enable HTTPS with valid SSL certificate
- [ ] Configure CORS properly
- [ ] Set up rate limiting
- [ ] Enable MongoDB authentication
- [ ] Sanitize all user inputs
- [ ] Implement proper error handling
- [ ] Set secure HTTP headers

### Environment Variables
- [ ] Never commit `.env.local` to repository
- [ ] Use strong, unique passwords
- [ ] Rotate API keys regularly
- [ ] Use least-privilege principle for database access

## 📊 Monitoring & Analytics

### Performance Metrics
- **Core Web Vitals**: FCP, LCP, CLS tracking
- **RSS Aggregation**: Success rates, error tracking
- **Database Performance**: Query optimization
- **User Engagement**: Page views, session duration

### Admin Monitoring
Access comprehensive monitoring via admin panel:
- RSS feed health status
- Content moderation queue
- User activity metrics
- System performance alerts

## 🎯 Future Enhancements

### Phase 1 (Immediate)
- [ ] User authentication and bookmarking
- [ ] Advanced search with filters
- [ ] Newsletter integration (Mailchimp/Brevo)
- [ ] Product comparison tool
- [ ] Event calendar integration

### Phase 2 (Next Quarter)
- [ ] WhatsApp Business API integration
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Advanced caching layer

### Phase 3 (Long-term)
- [ ] AI-powered content recommendations
- [ ] Video content integration
- [ ] Marketplace functionality
- [ ] API for third-party integrations
- [ ] Advanced SEO automation

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

### Code Standards
- Use TypeScript for type safety
- Follow ESLint configuration
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

## 📞 Support

### Documentation
- **API Reference**: `/docs/api`
- **Component Library**: `/docs/components`
- **Database Schema**: `/docs/schema`

### Contact
- **Email**: support@nerluma.events
- **GitHub Issues**: Create issue for bugs/features
- **Discord**: [Community Server](https://discord.gg/nerlumahub)

## 📜 License

MIT License - see `LICENSE` file for details

## 🙏 Acknowledgments

- **Next.js** team for the excellent framework
- **Framer Motion** for smooth animations
- **Tailwind CSS** for utility-first styling
- **MongoDB** for flexible data storage
- **RSS Parser** for reliable feed processing
- **Industry Partners** for RSS feed access

---

**Built with ❤️ for the professional audio and lighting industry**

*NerlumaHub - Your Hub for Sound, Lighting & Event Tech Updates*