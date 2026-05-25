import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import PackageCard from '../components/packages/PackageCard';
import PackageFilter from '../components/packages/PackageFilter';
import SectionTitle from '../components/ui/SectionTitle';
import packages from '../data/packages';
import { FaFilter, FaTimes } from 'react-icons/fa';

export default function Packages() {
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    regions: [],
    categories: [],
    priceMin: '',
    priceMax: '',
    duration: '',
  });

  const filteredPackages = useMemo(() => {
    return packages.filter((pkg) => {
      if (filters.regions.length > 0 && !filters.regions.includes(pkg.region)) return false;
      if (filters.categories.length > 0 && !filters.categories.includes(pkg.category)) return false;
      if (filters.priceMin && pkg.price < Number(filters.priceMin)) return false;
      if (filters.priceMax && pkg.price > Number(filters.priceMax)) return false;
      if (filters.duration) {
        const days = parseInt(pkg.duration);
        if (filters.duration === 'short' && days > 4) return false;
        if (filters.duration === 'medium' && (days < 5 || days > 7)) return false;
        if (filters.duration === 'long' && days < 8) return false;
      }
      return true;
    });
  }, [filters]);

  return (
    <main className="pt-20">
      {/* Hero Banner */}
      <div className="relative h-64 md:h-80 bg-primary-800 overflow-hidden">
        <img
          src="https://picsum.photos/seed/packages-hero/1920/600"
          alt="Tour Packages"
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
              Tour Packages
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-100/80 text-lg max-w-2xl mx-auto"
            >
              Discover our handcrafted tour packages designed for every type of traveler
            </motion.p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Mobile filter toggle */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-800 text-gray-100 rounded-lg"
          >
            {showFilter ? <FaTimes /> : <FaFilter />}
            {showFilter ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter Sidebar */}
          <div className={`lg:w-72 flex-shrink-0 ${showFilter ? 'block' : 'hidden lg:block'}`}>
            <PackageFilter filters={filters} setFilters={setFilters} />
          </div>

          {/* Package Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                Showing <span className="font-semibold text-primary-800">{filteredPackages.length}</span> packages
              </p>
            </div>

            {filteredPackages.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredPackages.map((pkg, index) => (
                  <motion.div
                    key={pkg.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <PackageCard pkg={pkg} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg">No packages found matching your filters.</p>
                <button
                  onClick={() =>
                    setFilters({ regions: [], categories: [], priceMin: '', priceMax: '', duration: '' })
                  }
                  className="mt-4 text-accent hover:text-accent-dark font-medium"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
