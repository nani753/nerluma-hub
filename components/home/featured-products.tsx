'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, ExternalLink } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';

interface Product {
  id: string;
  title: string;
  slug: string;
  category: string;
  brand: string;
  price: number | null;
  currency: string;
  images: string[];
  short_description: string;
  rating: number;
  review_count: number;
}

export function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Demo products - in a real app, this would fetch from your API
  useEffect(() => {
    const demoProducts: Product[] = [
      {
        id: '1',
        title: 'Q-Stage EVOLVE S12',
        slug: 'q-stage-evolve-s12',
        category: 'Sound Systems',
        brand: 'QSC',
        price: 1299,
        currency: 'USD',
        images: ['https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=500'],
        short_description: 'Column PA system with 200W power and Bluetooth connectivity, perfect for small gigs.',
        rating: 4.5,
        review_count: 23
      },
      {
        id: '2',
        title: 'JBL Pro XLR-12A',
        slug: 'jbl-pro-xlr-12a',
        category: 'Sound Systems',
        brand: 'JBL Professional',
        price: 899,
        currency: 'USD',
        images: ['https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=500'],
        short_description: '12" 2-way active loudspeaker with 1000W peak power for professional applications.',
        rating: 4.7,
        review_count: 41
      },
      {
        id: '3',
        title: 'Robe BeamMaster 300',
        slug: 'robe-beammaster-300',
        category: 'Lighting Systems',
        brand: 'Robe Lighting',
        price: 2499,
        currency: 'USD',
        images: ['https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=500'],
        short_description: 'Moving head with 300W lamp and zoom range 3–35°, IP20 rated.',
        rating: 4.8,
        review_count: 15
      },
      {
        id: '4',
        title: 'Elation PixelAura 18',
        slug: 'elation-pixelaura-18',
        category: 'Lighting Systems',
        brand: 'Elation Professional',
        price: 1799,
        currency: 'USD',
        images: ['https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=500'],
        short_description: 'LED wash light with pixel mapping and weather-resistant IP65 option.',
        rating: 4.6,
        review_count: 28
      },
      {
        id: '5',
        title: 'Mackie MixStation 8',
        slug: 'mackie-mixstation-8',
        category: 'Event Gear',
        brand: 'Mackie',
        price: 599,
        currency: 'USD',
        images: ['https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=500'],
        short_description: '8-channel mixer designed for live streaming and small events.',
        rating: 4.4,
        review_count: 35
      }
    ];
    
    setProducts(demoProducts);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.max(1, products.length - 2));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.max(1, products.length - 2)) % Math.max(1, products.length - 2));
  };

  return (
    <section className="py-16 bg-neutral-50 dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
              Featured Products
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mt-2">
              Discover the latest professional audio and lighting equipment
            </p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={prevSlide}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={nextSlide}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <motion.div
            className="flex space-x-6"
            animate={{ x: -currentIndex * 100 + '%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{ width: `${products.length * 33.333}%` }}
          >
            {products.map((product) => (
              <Card
                key={product.id}
                variant="elevated"
                className="flex-shrink-0 w-full max-w-sm group cursor-pointer"
              >
                <Link href={`/products/${product.slug}`}>
                  <div className="relative h-48 rounded-t-xl overflow-hidden">
                    <Image
                      src={product.images[0]}
                      alt={product.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">
                        {product.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-accent-600">{product.brand}</span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{product.rating}</span>
                        <span className="text-xs text-neutral-500">({product.review_count})</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2 group-hover:text-primary-600 transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-2">
                      {product.short_description}
                    </p>
                    <div className="flex items-center justify-between">
                      {product.price && (
                        <span className="text-xl font-bold text-primary-600">
                          {formatPrice(product.price, product.currency)}
                        </span>
                      )}
                      <Button variant="ghost" size="sm" className="text-primary-600 hover:text-primary-700">
                        View Details
                        <ExternalLink className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </motion.div>
        </div>

        <div className="text-center mt-12">
          <Link href="/products">
            <Button variant="primary" size="lg">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}