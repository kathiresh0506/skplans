import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';

// Fallback data if the data file doesn't exist yet
const fallbackDestinations = [
  {
    id: 1,
    name: 'Kerala',
    country: 'India',
    image: 'https://picsum.photos/seed/kerala/800/600',
    packages: 24,
    popular: true,
  },
  {
    id: 2,
    name: 'Goa',
    country: 'India',
    image: 'https://picsum.photos/seed/goa/800/600',
    packages: 18,
    popular: true,
  },
  {
    id: 3,
    name: 'Kashmir',
    country: 'India',
    image: 'https://picsum.photos/seed/kashmir/800/600',
    packages: 15,
    popular: true,
  },
  {
    id: 4,
    name: 'Bali',
    country: 'Indonesia',
    image: 'https://picsum.photos/seed/bali/800/600',
    packages: 12,
    popular: true,
  },
  {
    id: 5,
    name: 'Maldives',
    country: 'Maldives',
    image: 'https://picsum.photos/seed/maldives/800/600',
    packages: 10,
    popular: true,
  },
  {
    id: 6,
    name: 'Rajasthan',
    country: 'India',
    image: 'https://picsum.photos/seed/rajasthan/800/600',
    packages: 20,
    popular: true,
  },
];

let importedDestinations;
try {
  importedDestinations = require('../../data/destinations').default;
} catch {
  importedDestinations = null;
}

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

const PopularDestinations = () => {
  const allDestinations = importedDestinations || fallbackDestinations;
  const destinations = allDestinations
    .filter((d) => d.popular)
    .slice(0, 6);

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionTitle
          subtitle="EXPLORE DESTINATIONS"
          title="Popular Destinations"
          description="Discover the world's most sought-after destinations handpicked by our travel experts for unforgettable experiences."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {destinations.map((dest, index) => (
            <motion.div
              key={dest.id}
              variants={cardVariants}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                index === 0 ? 'sm:row-span-2' : ''
              }`}
            >
              <Link to={`/destinations`} className="block">
                <div
                  className={`relative overflow-hidden ${
                    index === 0 ? 'h-64 sm:h-full min-h-[300px]' : 'h-64'
                  }`}
                >
                  {/* Image */}
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Package count badge */}
                  <span className="absolute top-4 right-4 bg-amber-500 text-gray-100 text-xs font-bold px-3 py-1 rounded-full font-[Poppins] shadow-lg">
                    {dest.packages} Packages
                  </span>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-amber-400 text-xs font-semibold tracking-wider uppercase font-[Poppins] mb-1">
                      {dest.country}
                    </p>
                    <h3
                      className={`text-gray-100 font-bold font-[Playfair_Display] ${
                        index === 0 ? 'text-3xl' : 'text-2xl'
                      }`}
                    >
                      {dest.name}
                    </h3>

                    {/* Hover explore link */}
                    <div className="mt-2 overflow-hidden h-0 group-hover:h-8 transition-all duration-300">
                      <span className="text-amber-400 text-sm font-medium font-[Poppins] flex items-center gap-1">
                        Explore →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PopularDestinations;
