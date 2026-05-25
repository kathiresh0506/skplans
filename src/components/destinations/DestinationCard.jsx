import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaSuitcase, FaArrowRight } from 'react-icons/fa';

const DestinationCard = ({ destination }) => {
  const {
    id,
    name,
    country,
    image,
    packages = 0,
    startingPrice = 0,
  } = destination;

  const formatPrice = (p) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(p);

  return (
    <Link
      to={`/destinations/${id || ''}`}
      className="group block relative overflow-hidden rounded-2xl h-72 md:h-80 cursor-pointer"
    >
      {/* Background image */}
      <img
        src={image}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Default gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-all duration-300 group-hover:from-black/90 group-hover:via-black/50" />

      {/* Content always visible */}
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 z-10">
        {/* Country */}
        <div className="flex items-center gap-1.5 mb-1">
          <FaMapMarkerAlt size={11} className="text-amber-400" />
          <span className="text-amber-400 text-xs font-semibold tracking-wider uppercase font-[Poppins]">
            {country}
          </span>
        </div>

        {/* Name */}
        <h3 className="text-2xl md:text-3xl font-bold text-gray-100 font-[Playfair_Display] leading-tight">
          {name}
        </h3>

        {/* Meta info */}
        <div className="flex items-center gap-4 mt-2 text-gray-300 text-sm font-[Poppins]">
          {packages > 0 && (
            <span className="flex items-center gap-1.5">
              <FaSuitcase size={11} className="text-amber-400" />
              {packages} Packages
            </span>
          )}
          {startingPrice > 0 && (
            <span>From {formatPrice(startingPrice)}</span>
          )}
        </div>

        {/* Explore button – appears on hover */}
        <div className="overflow-hidden max-h-0 group-hover:max-h-16 transition-all duration-300 ease-in-out">
          <div className="mt-4 inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-gray-100 text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors font-[Poppins]">
            Explore
            <FaArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default DestinationCard;
