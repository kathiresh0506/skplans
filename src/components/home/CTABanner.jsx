import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../ui/Button';

const CTABanner = () => {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://picsum.photos/seed/cta-travel/1920/800"
          alt="Travel backdrop"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a2b48]/90 via-[#1a2b48]/80 to-[#1a2b48]/70" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full -translate-x-1/2 translate-y-1/2 blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 backdrop-blur-sm rounded-full px-4 py-1.5 text-amber-400 text-sm font-medium font-[Poppins] mb-6">
            <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            Limited Time Offer
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 font-[Playfair_Display] leading-tight">
            Ready to Start Your{' '}
            <span className="text-amber-400">Journey?</span>
          </h2>

          <p className="mt-5 text-gray-300 text-base md:text-lg max-w-2xl mx-auto font-[Poppins] leading-relaxed">
            Book your dream vacation today and get exclusive deals with up to 30%
            off on select packages. Let us create memories that last a lifetime.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button as={Link} to="/packages" variant="primary" size="lg">
              Explore Packages
            </Button>
            <Button as={Link} to="/contact" variant="outline" size="lg">
              Contact Us
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;
