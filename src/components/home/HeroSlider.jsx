import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';

const slides = [
  {
    image: 'https://picsum.photos/seed/travel1/1920/1080',
    tagline: 'Welcome to SK Holidays',
    title: 'Explore the World\nwith SK Holidays',
    description:
      'South India\'s #1 travel brand — crafting unforgettable journeys to the world\'s most breathtaking destinations.',
  },
  {
    image: 'https://picsum.photos/seed/beach/1920/1080',
    tagline: 'Incredible India Awaits',
    title: 'Discover\nIncredible India',
    description:
      'From the backwaters of Kerala to the palaces of Rajasthan — experience the magic of India with our curated packages.',
  },
  {
    image: 'https://picsum.photos/seed/mountain/1920/1080',
    tagline: 'Dream Vacations',
    title: 'Your Dream\nVacation Awaits',
    description:
      'Whether it\'s mountains, beaches, or cultural escapes — we make your travel dreams a reality.',
  },
  {
    image: 'https://picsum.photos/seed/temple/1920/1080',
    tagline: 'Exclusive Deals',
    title: 'Premium Holiday\nPackages',
    description:
      'Handpicked luxury and budget-friendly packages with guaranteed best prices and 24/7 support.',
  },
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <section className="relative h-screen min-h-[600px] max-h-[900px] w-full overflow-hidden bg-[#1a2b48]">
      {/* Background images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="max-w-2xl"
            >
              {/* Tagline */}
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 backdrop-blur-sm rounded-full px-4 py-1.5 text-amber-400 text-sm font-medium font-[Poppins] mb-6"
              >
                <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                {slide.tagline}
              </motion.span>

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-100 font-[Playfair_Display] leading-[1.1] whitespace-pre-line">
                {slide.title}
              </h1>

              {/* Description */}
              <p className="mt-5 text-base sm:text-lg text-gray-300 leading-relaxed max-w-lg font-[Poppins]">
                {slide.description}
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <Button as={Link} to="/packages" variant="primary" size="lg">
                  Explore Packages
                </Button>
                <Button as={Link} to="/contact" variant="outline" size="lg">
                  Contact Us
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-24 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`transition-all duration-300 rounded-full ${
              i === current
                ? 'w-8 h-3 bg-amber-500'
                : 'w-3 h-3 bg-gray-100/40 hover:bg-gray-100/60'
            }`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-gray-100/50 text-xs font-[Poppins] tracking-wider">SCROLL</span>
        <div className="w-5 h-8 border-2 border-gray-100/30 rounded-full flex justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-1 bg-gray-100 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSlider;
