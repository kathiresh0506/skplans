import { useState } from 'react';
import { motion } from 'framer-motion';
import DestinationCard from '../components/destinations/DestinationCard';
import SectionTitle from '../components/ui/SectionTitle';
import destinations from '../data/destinations';

const regions = ['All', 'South India', 'North India', 'International', 'Islands'];

export default function Destinations() {
  const [activeRegion, setActiveRegion] = useState('All');

  const filtered =
    activeRegion === 'All' ? destinations : destinations.filter((d) => d.region === activeRegion);

  return (
    <main className="pt-20">
      {/* Hero Banner */}
      <div className="relative h-64 md:h-80 bg-primary-800 overflow-hidden">
        <img
          src="https://picsum.photos/seed/destinations-banner/1920/600"
          alt="Destinations"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 to-primary-800/60" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-display font-bold text-gray-100 mb-4 text-shadow-lg"
            >
              Explore Destinations
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-100/80 text-lg max-w-2xl mx-auto"
            >
              Find your perfect getaway from our curated collection of breathtaking destinations
            </motion.p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto section-padding">
        {/* Region Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setActiveRegion(region)}
              className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                activeRegion === region
                  ? 'bg-primary-800 text-gray-100 shadow-lg shadow-primary-800/30'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        {/* Destination Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((destination, index) => (
            <motion.div
              key={destination.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <DestinationCard destination={destination} />
            </motion.div>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No destinations found for this region.</p>
          </div>
        )}
      </div>
    </main>
  );
}
