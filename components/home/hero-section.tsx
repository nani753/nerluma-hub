'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Zap, Users, TrendingUp } from 'lucide-react';

export function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const stats = [
    { icon: Zap, value: '500+', label: 'Products' },
    { icon: TrendingUp, value: '30+', label: 'Industry Sources' },
    { icon: Users, value: '10K+', label: 'Professionals' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const floatingAnimation = {
    animate: {
      y: [0, -20, 0],
      rotate: [0, 5, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.section 
      ref={ref}
      style={{ y, opacity }}
      className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white min-h-screen flex items-center"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Primary gradient orbs */}
        <motion.div 
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-0 w-96 h-96 bg-accent-500 rounded-full filter blur-3xl opacity-20"
        />
        <motion.div 
          animate={{ 
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1.2, 1, 1.2]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-primary-400 rounded-full filter blur-3xl opacity-15"
        />
        
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.sin(i) * 20, 0],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut"
            }}
            className={`absolute w-2 h-2 bg-accent-400 rounded-full`}
            style={{
              top: `${20 + i * 10}%`,
              left: `${10 + i * 15}%`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Content */}
          <div className="space-y-8">
            <motion.div variants={itemVariants} className="space-y-4">
              <motion.h1 
                className="text-5xl lg:text-6xl font-bold leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Your Hub for{' '}
                <motion.span 
                  className="text-accent-400 inline-block"
                  whileHover={{ scale: 1.05, color: "#f59e0b" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  Sound
                </motion.span>,{' '}
                <motion.span 
                  className="text-accent-400 inline-block"
                  whileHover={{ scale: 1.05, color: "#f59e0b" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  Lighting
                </motion.span> &{' '}
                <motion.span 
                  className="text-accent-400 inline-block"
                  whileHover={{ scale: 1.05, color: "#f59e0b" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  Event Tech
                </motion.span> Updates
              </motion.h1>
              <motion.p 
                className="text-xl text-primary-100 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Discover the latest professional audio equipment, lighting systems, and event technology.
                Stay ahead with industry news, product reviews, and expert guides.
              </motion.p>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/products">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" variant="secondary" className="group">
                    Browse Products
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </motion.div>
                  </Button>
                </motion.div>
              </Link>
              <Link href="/news">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Play className="mr-2 w-5 h-5" />
                    </motion.div>
                    Latest News
                  </Button>
                </motion.div>
              </Link>
            </motion.div>

            {/* Animated Stats */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-8 pt-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.1,
                    transition: { type: "spring", stiffness: 300 }
                  }}
                  className="text-center sm:text-left cursor-pointer"
                >
                  <div className="flex items-center justify-center sm:justify-start mb-2">
                    <motion.div
                      animate={{ rotate: [0, 10, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                    >
                      <stat.icon className="w-6 h-6 text-accent-400 mr-3" />
                    </motion.div>
                    <motion.span 
                      className="text-3xl font-bold"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 1, delay: 1 + index * 0.2 }}
                    >
                      {stat.value}
                    </motion.span>
                  </div>
                  <p className="text-primary-200">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Enhanced Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative perspective-1000"
          >
            <motion.div
              whileHover={{ 
                rotateY: 5,
                rotateX: 5,
                scale: 1.02
              }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative z-10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 transform-gpu"
            >
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Zap, title: "Professional Audio", desc: "Latest sound systems and mixing equipment", color: "accent" },
                  { icon: null, title: "Stage Lighting", desc: "Advanced lighting control and LED systems", color: "primary" },
                  { icon: Users, title: "Event Tech", desc: "Complete solutions for live events", color: "white" },
                  { icon: TrendingUp, title: "Industry Trends", desc: "Stay ahead with market insights", color: "accent" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    whileHover={{ 
                      scale: 1.05,
                      transition: { type: "spring", stiffness: 400 }
                    }}
                    className="space-y-4 cursor-pointer"
                  >
                    <motion.div 
                      className={`h-24 bg-${item.color === 'accent' ? 'accent' : item.color === 'primary' ? 'primary' : 'white'}-${item.color === 'white' ? '10' : '500/20'} rounded-xl flex items-center justify-center relative overflow-hidden`}
                      whileHover={{ scale: 1.1 }}
                    >
                      {/* Animated background */}
                      <motion.div
                        animate={{ 
                          scale: [1, 1.2, 1],
                          opacity: [0.1, 0.3, 0.1]
                        }}
                        transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                        className={`absolute inset-0 bg-${item.color === 'accent' ? 'accent' : item.color === 'primary' ? 'primary' : 'white'}-400 rounded-xl`}
                      />
                      {item.icon ? (
                        <motion.div
                          animate={{ 
                            rotate: [0, 360],
                            scale: [1, 1.1, 1]
                          }}
                          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        >
                          <item.icon className={`w-12 h-12 text-${item.color === 'accent' ? 'accent' : item.color === 'primary' ? 'primary' : 'white'}-400 relative z-10`} />
                        </motion.div>
                      ) : (
                        <motion.div 
                          animate={{ 
                            rotateY: [0, 180, 360],
                            scale: [1, 1.1, 1]
                          }}
                          transition={{ duration: 6, repeat: Infinity }}
                          className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg relative z-10"
                        />
                      )}
                    </motion.div>
                    <div>
                      <h3 className="font-semibold text-lg">{item.title}</h3>
                      <p className="text-primary-200 text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Enhanced Floating Elements */}
            <motion.div
              {...floatingAnimation}
              className="absolute -top-4 -right-4 w-16 h-16 bg-accent-500 rounded-2xl opacity-60"
            />
            <motion.div
              animate={{ 
                y: [0, 15, 0],
                rotate: [0, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute -bottom-4 -left-4 w-12 h-12 bg-primary-400 rounded-xl opacity-40"
            />
            <motion.div
              animate={{ 
                y: [0, -8, 0],
                x: [0, 8, 0],
                rotate: [0, 180, 360]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 -right-8 w-8 h-8 bg-accent-400 rounded-full opacity-30"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white/50 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </motion.section>
  );
}