import React from 'react';
import { FaFilter, FaTimes } from 'react-icons/fa';

const regions = [
  'South India',
  'North India',
  'East India',
  'West India',
  'International',
];

const categories = [
  'Adventure',
  'Beach',
  'Cultural',
  'Honeymoon',
  'Luxury',
  'Nature',
  'Pilgrimage',
  'Wildlife',
];

const durations = [
  { label: 'Any Duration', value: '' },
  { label: '1–3 Days', value: '1-3' },
  { label: '4–6 Days', value: '4-6' },
  { label: '7–10 Days', value: '7-10' },
  { label: '10+ Days', value: '10+' },
];

const PackageFilter = ({ filters, setFilters }) => {
  const {
    regions: selectedRegions = [],
    categories: selectedCategories = [],
    priceMin = '',
    priceMax = '',
    duration = '',
  } = filters;

  const toggleItem = (key, item) => {
    const list = filters[key] || [];
    const next = list.includes(item)
      ? list.filter((x) => x !== item)
      : [...list, item];
    setFilters({ ...filters, [key]: next });
  };

  const updateField = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const clearAll = () =>
    setFilters({
      regions: [],
      categories: [],
      priceMin: '',
      priceMax: '',
      duration: '',
    });

  const hasFilters =
    selectedRegions.length > 0 ||
    selectedCategories.length > 0 ||
    priceMin ||
    priceMax ||
    duration;

  return (
    <div className="bg-gray-100 rounded-2xl border border-gray-200 p-6 sticky top-28 font-[Poppins]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 text-[#1a2b48]">
          <FaFilter size={14} className="text-amber-500" />
          <h3 className="font-bold text-lg">Filters</h3>
        </div>
        {hasFilters && (
          <button
            onClick={clearAll}
            className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1 transition-colors"
          >
            <FaTimes size={10} />
            Clear All
          </button>
        )}
      </div>

      {/* Region */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-[#1a2b48] mb-3">Region</h4>
        <div className="space-y-2">
          {regions.map((region) => (
            <label
              key={region}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={selectedRegions.includes(region)}
                onChange={() => toggleItem('regions', region)}
                className="w-4 h-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500 cursor-pointer"
              />
              <span className="text-sm text-gray-600 group-hover:text-[#1a2b48] transition-colors">
                {region}
              </span>
            </label>
          ))}
        </div>
      </div>

      <hr className="border-gray-100 my-5" />

      {/* Category */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-[#1a2b48] mb-3">Category</h4>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label
              key={cat}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => toggleItem('categories', cat)}
                className="w-4 h-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500 cursor-pointer"
              />
              <span className="text-sm text-gray-600 group-hover:text-[#1a2b48] transition-colors">
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      <hr className="border-gray-100 my-5" />

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-[#1a2b48] mb-3">
          Price Range (₹)
        </h4>
        <div className="flex gap-3">
          <input
            type="number"
            placeholder="Min"
            value={priceMin}
            onChange={(e) => updateField('priceMin', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all"
          />
          <span className="self-center text-gray-300">–</span>
          <input
            type="number"
            placeholder="Max"
            value={priceMax}
            onChange={(e) => updateField('priceMax', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all"
          />
        </div>
      </div>

      <hr className="border-gray-100 my-5" />

      {/* Duration */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-[#1a2b48] mb-3">Duration</h4>
        <select
          value={duration}
          onChange={(e) => updateField('duration', e.target.value)}
          className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all appearance-none cursor-pointer bg-gray-100"
        >
          {durations.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
      </div>

      {/* Apply Button */}
      <button
        type="button"
        className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-gray-100 font-semibold rounded-lg transition-colors duration-200 text-sm shadow-sm"
      >
        Apply Filters
      </button>
    </div>
  );
};

export default PackageFilter;
