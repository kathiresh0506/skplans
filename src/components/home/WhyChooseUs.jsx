import React from 'react';
import { motion } from 'framer-motion';
import {
  FaMapMarkedAlt,
  FaTag,
  FaHeadset,
  FaUserTie,
  FaShieldAlt,
  FaGlobeAsia,
} from 'react-icons/fa';
import SectionTitle from '../ui/SectionTitle';

const features = [
  {
    icon: FaMapMarkedAlt,
    title: 'Customized Tours',
    description:
      'Tailor-made itineraries designed around your preferences, pace, and budget for a truly personal experience.',
  },
  {
    icon: FaTag,
    title: 'Best Price Guarantee',
    description:
      'We match or beat any competitor\'s price. Get the best value without compromising on quality or comfort.',
  },
  {
    icon: FaHeadset,
    title: '24/7 Support',
    description:
      'Round-the-clock assistance before, during, and after your trip. We\'re just a call or message away.',
  },
  {
    icon: FaUserTie,
    title: 'Experienced Guides',
    description:
      'Professional, multilingual guides with deep local knowledge to enrich every moment of your journey.',
  },
  {
    icon: FaShieldAlt,
    title: 'Secure Booking',
    description:
      'SSL-encrypted payments, verified hotels, and transparent pricing. Your bookings are 100% safe with us.',
  },
  {
    icon: FaGlobeAsia,
    title: '500+ Destinations',
    description:
      'From hidden gems to iconic landmarks — explore over 500 destinations across India and the world.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const WhyChooseUs = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionTitle
          subtitle="WHY CHOOSE US"
          title="Why Travel with SK Holidays"
          description="With 15+ years of experience and thousands of happy travelers, here's what sets us apart."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="group bg-gray-100 rounded-2xl p-7 md:p-8 shadow-sm hover:shadow-xl border border-gray-100 hover:border-amber-200 transition-all duration-300 hover:-translate-y-1 cursor-default"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-amber-50 flex items-center justify-center mb-5 group-hover:bg-amber-500 transition-colors duration-300">
                  <Icon
                    size={24}
                    className="text-amber-500 group-hover:text-gray-100 transition-colors duration-300"
                  />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-[#1a2b48] font-[Poppins] mb-2 group-hover:text-amber-600 transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-500 leading-relaxed font-[Poppins]">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
