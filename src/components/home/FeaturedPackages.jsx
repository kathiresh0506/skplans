import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import PackageCard from '../packages/PackageCard';

// Fallback data
const fallbackPackages = [
  {
    id: 1,
    title: 'Enchanting Kerala Backwaters',
    destination: 'Kerala, India',
    image: 'https://picsum.photos/seed/kerala-pkg/800/600',
    duration: '5 Days / 4 Nights',
    price: 18999,
    originalPrice: 24999,
    rating: 4.8,
    reviews: 234,
    category: 'Adventure',
    featured: true,
    highlights: ['Houseboat Stay', 'Munnar Tea Gardens', 'Alleppey Backwaters'],
  },
  {
    id: 2,
    title: 'Royal Rajasthan Explorer',
    destination: 'Rajasthan, India',
    image: 'https://picsum.photos/seed/rajasthan-pkg/800/600',
    duration: '7 Days / 6 Nights',
    price: 25999,
    originalPrice: 32999,
    rating: 4.9,
    reviews: 189,
    category: 'Cultural',
    featured: true,
    highlights: ['Jaipur Forts', 'Desert Safari', 'Udaipur Lake Palace'],
  },
  {
    id: 3,
    title: 'Magical Bali Getaway',
    destination: 'Bali, Indonesia',
    image: 'https://picsum.photos/seed/bali-pkg/800/600',
    duration: '6 Days / 5 Nights',
    price: 34999,
    originalPrice: 44999,
    rating: 4.7,
    reviews: 312,
    category: 'Beach',
    featured: true,
    highlights: ['Ubud Rice Terraces', 'Beach Resorts', 'Temple Visits'],
  },
  {
    id: 4,
    title: 'Kashmir Paradise Tour',
    destination: 'Kashmir, India',
    image: 'https://picsum.photos/seed/kashmir-pkg/800/600',
    duration: '6 Days / 5 Nights',
    price: 22999,
    originalPrice: 29999,
    rating: 4.8,
    reviews: 156,
    category: 'Nature',
    featured: true,
    highlights: ['Dal Lake Shikara', 'Gulmarg Gondola', 'Pahalgam Valley'],
  },
  {
    id: 5,
    title: 'Goa Beach Holiday',
    destination: 'Goa, India',
    image: 'https://picsum.photos/seed/goa-pkg/800/600',
    duration: '4 Days / 3 Nights',
    price: 12999,
    originalPrice: 17999,
    rating: 4.6,
    reviews: 421,
    category: 'Beach',
    featured: true,
    highlights: ['Beach Parties', 'Water Sports', 'Old Goa Churches'],
  },
  {
    id: 6,
    title: 'Andaman Island Escape',
    destination: 'Andaman, India',
    image: 'https://picsum.photos/seed/andaman-pkg/800/600',
    duration: '5 Days / 4 Nights',
    price: 27999,
    originalPrice: 35999,
    rating: 4.9,
    reviews: 98,
    category: 'Beach',
    featured: true,
    highlights: ['Scuba Diving', 'Havelock Island', 'Radhanagar Beach'],
  },
];

let importedPackages;
try {
  importedPackages = require('../../data/packages').default;
} catch {
  importedPackages = null;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const FeaturedPackages = () => {
  const allPackages = importedPackages || fallbackPackages;
  const featured = allPackages.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="py-16 md:py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionTitle
          subtitle="TOP PICKS"
          title="Featured Tour Packages"
          description="Explore our most popular and carefully curated travel packages designed for every type of traveler."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {featured.map((pkg) => (
            <motion.div key={pkg.id} variants={cardVariants}>
              <PackageCard pkg={pkg} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedPackages;
