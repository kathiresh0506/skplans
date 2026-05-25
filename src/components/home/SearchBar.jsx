import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaMapMarkerAlt, FaCalendarAlt, FaUsers, FaWallet } from 'react-icons/fa';

const destinations = [
  'Kerala',
  'Goa',
  'Kashmir',
  'Rajasthan',
  'Andaman',
  'Bali',
  'Maldives',
  'Thailand',
  'Dubai',
  'Singapore',
  'Europe',
  'Australia',
];

const budgetOptions = [
  { label: 'Any Budget', value: '' },
  { label: 'Under ₹15,000', value: '0-15000' },
  { label: '₹15,000 – ₹30,000', value: '15000-30000' },
  { label: '₹30,000 – ₹60,000', value: '30000-60000' },
  { label: '₹60,000 – ₹1,00,000', value: '60000-100000' },
  { label: 'Above ₹1,00,000', value: '100000+' },
];

const SearchBar = () => {
  const [form, setForm] = useState({
    destination: '',
    date: '',
    travelers: 2,
    budget: '',
  });

  const update = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
      className="relative z-20 max-w-6xl mx-auto px-4 -mt-24 md:-mt-16 mb-12 md:mb-0"
    >
      <div className="bg-gray-100/90 backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/10 p-4 md:p-6 border border-gray-100/60">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Destination */}
          <div className="relative">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block font-[Poppins]">
              Destination
            </label>
            <div className="relative">
              <FaMapMarkerAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500" size={14} />
              <select
                value={form.destination}
                onChange={(e) => update('destination', e.target.value)}
                className="w-full pl-9 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-sm text-[#1a2b48] font-[Poppins] focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all appearance-none cursor-pointer"
              >
                <option value="">Where to?</option>
                {destinations.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Travel Date */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block font-[Poppins]">
              Travel Date
            </label>
            <div className="relative">
              <FaCalendarAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500" size={14} />
              <input
                type="date"
                value={form.date}
                onChange={(e) => update('date', e.target.value)}
                className="w-full pl-9 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-sm text-[#1a2b48] font-[Poppins] focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all"
              />
            </div>
          </div>

          {/* Travelers */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block font-[Poppins]">
              Travelers
            </label>
            <div className="relative">
              <FaUsers className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500" size={14} />
              <input
                type="number"
                min={1}
                max={20}
                value={form.travelers}
                onChange={(e) => update('travelers', e.target.value)}
                className="w-full pl-9 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-sm text-[#1a2b48] font-[Poppins] focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all"
              />
            </div>
          </div>

          {/* Budget */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block font-[Poppins]">
              Budget
            </label>
            <div className="relative">
              <FaWallet className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500" size={14} />
              <select
                value={form.budget}
                onChange={(e) => update('budget', e.target.value)}
                className="w-full pl-9 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 text-sm text-[#1a2b48] font-[Poppins] focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all appearance-none cursor-pointer"
              >
                {budgetOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Search Button */}
          <div className="flex items-end">
            <button
              type="button"
              className="w-full py-3 px-6 bg-amber-500 hover:bg-amber-600 text-gray-100 font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 font-[Poppins]"
            >
              <FaSearch size={14} />
              Search
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SearchBar;
