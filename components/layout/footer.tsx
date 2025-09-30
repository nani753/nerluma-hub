'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { 
  Zap, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Youtube,
  ArrowUp,
   MailIcon 
} from 'lucide-react';
import { StaggerContainer, StaggerItem } from '../page-transition';

export function Footer() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerSections = {
    products: [
      { name: 'Audio Equipment', href: '/products/audio' },
      { name: 'Lighting Systems', href: '/products/lighting' },
      { name: 'Event Technology', href: '/products/event-tech' },
      { name: 'Accessories', href: '/products/accessories' }
    ],
    resources: [
      { name: 'Product Guides', href: '/guides' },
      { name: 'Industry News', href: '/news' },
      { name: 'Event Calendar', href: '/events' },
      { name: 'Technical Support', href: '/support' }
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Press Kit', href: '/press' },
      { name: 'Contact', href: '/contact' }
    ]
  };

  const socialMedia = [
    { icon: Facebook, href: '#', name: 'Facebook' },
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Instagram, href: '#', name: 'Instagram' },
    { icon: Linkedin, href: '#', name: 'LinkedIn' },
    { icon: Youtube, href: '#', name: 'YouTube' }
  ];

  return (
    <motion.footer
      ref={ref}
      style={{ y, opacity }}
      className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full"
        />
        <motion.div
          animate={{ 
            rotate: [360, 0],
            scale: [1.1, 1, 1.1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/5 rounded-full"
        />
      </div>

      <div className="relative z-10">
        {/* mail Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-b border-gray-700 py-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <motion.div
                animate={{ 
                  scale: [1, 1.05, 1],
                  rotate: [0, 5, 0]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="inline-flex items-center mb-6"
              >
                <div className="p-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl mr-4">
                  <mail className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold">Stay Updated</h3>
              </motion.div>
              
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Get the latest industry news, product launches, and exclusive deals delivered to your inbox.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <div className="flex-1">
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
                <motion.button
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)'
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Footer Content */}
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              {/* Brand Section */}
              <StaggerItem className="lg:col-span-2">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="space-y-6"
                >
                  <Link href="/" className="inline-flex items-center space-x-3">
                    <motion.div
                      animate={{ rotate: [0, 10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="p-2 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl"
                    >
                      <Zap className="w-8 h-8 text-white" />
                    </motion.div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                      NerlumaHub
                    </span>
                  </Link>
                  
                  <p className="text-gray-400 max-w-md leading-relaxed">
                    Your premier destination for professional audio equipment, lighting systems, 
                    and event technology. Connecting professionals with the tools they need to create 
                    extraordinary experiences.
                  </p>

                  <div className="space-y-2 text-gray-400">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-4 h-4 text-primary-400" />
                      <span>+1 (555) 123-4567</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-4 h-4 text-primary-400" />
                      <span>info@nerlumahub.com</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-4 h-4 text-primary-400" />
                      <span>123 Tech Street, Innovation City</span>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>

              {/* Products */}
              <StaggerItem>
                <div>
                  <h4 className="text-lg font-semibold mb-6 text-white">Products</h4>
                  <ul className="space-y-3">
                    {footerSections.products.map((item, index) => (
                      <motion.li
                        key={item.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Link href={item.href}>
                          <motion.span
                            whileHover={{ 
                              color: '#3B82F6',
                              x: 5
                            }}
                            className="text-gray-400 hover:text-primary-400 transition-all duration-200 block"
                          >
                            {item.name}
                          </motion.span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>

              {/* Company */}
              <StaggerItem>
                <div>
                  <h4 className="text-lg font-semibold mb-6 text-white">Company</h4>
                  <ul className="space-y-3">
                    {footerSections.company.map((item, index) => (
                      <motion.li
                        key={item.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Link href={item.href}>
                          <motion.span
                            whileHover={{ 
                              color: '#3B82F6',
                              x: 5
                            }}
                            className="text-gray-400 hover:text-primary-400 transition-all duration-200 block"
                          >
                            {item.name}
                          </motion.span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            </StaggerContainer>

            {/* Social Media & Back to Top */}
            <div className="mt-16 pt-8 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center">
              <StaggerContainer className="flex space-x-6 mb-6 sm:mb-0">
                {socialMedia.map((social, index) => (
                  <StaggerItem key={social.name}>
                    <motion.a
                      href={social.href}
                      whileHover={{ 
                        scale: 1.2,
                        y: -5,
                        color: '#3B82F6'
                      }}
                      whileTap={{ scale: 0.9 }}
                      className="text-gray-400 hover:text-primary-400 transition-all duration-200"
                      aria-label={social.name}
                    >
                      <social.icon className="w-6 h-6" />
                    </motion.a>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              {/* Back to Top Button */}
              <motion.button
                onClick={scrollToTop}
                whileHover={{ 
                  scale: 1.1,
                  y: -5,
                  boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)'
                }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <ArrowUp className="w-4 h-4" />
                <span>Back to Top</span>
              </motion.button>
            </div>

            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400"
            >
              <p>&copy; 2024 NerlumaHub. All rights reserved. Built with passion for the audio & lighting industry.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
