'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Heart, ShoppingCart, Eye, Zap, Volume2, Lightbulb } from 'lucide-react';
import { StaggerContainer, StaggerItem, AnimatedCard } from '../../../components/page-transition';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  isNew: boolean;
  isFeatured: boolean;
  icon: any;
}

export function FeaturedProducts() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const products: Product[] = [
    {
      id: 1,
      name: "ProStage X1 Mixing Console",
      category: "Audio Equipment",
      price: 2499,
      rating: 4.8,
      reviews: 127,
      image: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=500",
      isNew: true,
      isFeatured: true,
      icon: Volume2
    },
    {
      id: 2,
      name: "LED Matrix Pro 500W",
      category: "Lighting Systems",
      price: 1899,
      rating: 4.9,
      reviews: 89,
      image: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=500",
      isNew: false,
      isFeatured: true,
      icon: Lightbulb
    },
    {
      id: 3,
      name: "EventSync Wireless System",
      category: "Event Technology",
      price: 3299,
      rating: 4.7,
      reviews: 156,
      image: "https://images.pexels.com/photos/1190299/pexels-photo-1190299.jpeg?auto=compress&cs=tinysrgb&w=500",
      isNew: true,
      isFeatured: true,
      icon: Zap
    }
  ];

  return (
    <motion.section
      ref={ref}
      style={{ opacity }}
      className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 relative overflow-hidden"
    >
      {/* Background Animation */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 opacity-5"
      >
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary-500 rounded-full filter blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-500 rounded-full filter blur-3xl" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.02, 1],
              rotate: [0, 1, 0]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center px-4 py-2 bg-primary-100 dark:bg-primary-900 rounded-full text-primary-600 dark:text-primary-400 text-sm font-medium mb-4"
          >
            <Zap className="w-4 h-4 mr-2" />
            Featured Products
          </motion.div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Latest Professional
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-500">
              Audio & Lighting Equipment
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover cutting-edge technology from industry-leading brands. 
            Each product is carefully selected for professional performance and reliability.
          </p>
        </motion.div>

        {/* Products Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <StaggerItem key={product.id}>
              <AnimatedCard className="group">
                <motion.div
                  onHoverStart={() => setHoveredProduct(product.id)}
                  onHoverEnd={() => setHoveredProduct(null)}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700"
                >
                  {/* Product Image */}
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    {/* Overlay on hover */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ 
                        opacity: hoveredProduct === product.id ? 1 : 0 
                      }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 bg-black/40 flex items-center justify-center space-x-4"
                    >
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                      >
                        <Eye className="w-5 h-5" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                      >
                        <Heart className="w-5 h-5" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 bg-primary-500 rounded-full text-white hover:bg-primary-600 transition-colors"
                      >
                        <ShoppingCart className="w-5 h-5" />
                      </motion.button>
                    </motion.div>

                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col space-y-2">
                      {product.isNew && (
                        <motion.span
                          animate={{ 
                            scale: [1, 1.05, 1],
                            boxShadow: [
                              '0 0 0 0 rgba(34, 197, 94, 0.7)',
                              '0 0 0 4px rgba(34, 197, 94, 0.1)',
                              '0 0 0 0 rgba(34, 197, 94, 0)'
                            ]
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="px-2 py-1 bg-green-500 text-white text-xs font-semibold rounded-full"
                        >
                          NEW
                        </motion.span>
                      )}
                      {product.isFeatured && (
                        <span className="px-2 py-1 bg-accent-500 text-white text-xs font-semibold rounded-full">
                          FEATURED
                        </span>
                      )}
                    </div>

                    {/* Category Icon */}
                    <motion.div
                      animate={{ 
                        rotate: hoveredProduct === product.id ? 360 : 0 
                      }}
                      transition={{ duration: 0.5 }}
                      className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full"
                    >
                      <product.icon className="w-5 h-5 text-white" />
                    </motion.div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-primary-600 dark:text-primary-400 font-medium">
                        {product.category}
                      </span>
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="flex items-center space-x-1 text-yellow-500"
                      >
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {product.rating}
                        </span>
                      </motion.div>
                    </div>

                    <Link href={`/products/${product.id}`}>
                      <motion.h3
                        whileHover={{ color: '#3B82F6' }}
                        className="text-lg font-bold text-gray-900 dark:text-white mb-2 cursor-pointer transition-colors"
                      >
                        {product.name}
                      </motion.h3>
                    </Link>

                    <div className="flex items-center justify-between">
                      <div>
                        <motion.p
                          animate={{ 
                            scale: hoveredProduct === product.id ? 1.05 : 1 
                          }}
                          className="text-2xl font-bold text-gray-900 dark:text-white"
                        >
                          ${product.price.toLocaleString()}
                        </motion.p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {product.reviews} reviews
                        </p>
                      </div>

                      <motion.button
                        whileHover={{ 
                          scale: 1.1,
                          backgroundColor: '#3B82F6'
                        }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-primary-500 text-white rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200"
                      >
                        View Details
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </AnimatedCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <Link href="/products">
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
              }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold rounded-full shadow-lg relative overflow-hidden group"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-accent-500 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <span className="relative z-10">View All Products</span>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
}