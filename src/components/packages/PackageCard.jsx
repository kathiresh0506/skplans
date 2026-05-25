import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaStarHalfAlt, FaRegStar, FaClock, FaCheck, FaMapMarkerAlt } from 'react-icons/fa';

const categoryColors = {
  Adventure: 'bg-green-500',
  Cultural: 'bg-purple-500',
  Beach: 'bg-blue-500',
  Nature: 'bg-emerald-500',
  Luxury: 'bg-amber-500',
  Honeymoon: 'bg-pink-500',
  Pilgrimage: 'bg-orange-500',
  Wildlife: 'bg-teal-500',
};

const renderStars = (rating) => {
  const stars = [];
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;

  for (let i = 0; i < full; i++) {
    stars.push(<FaStar key={`full-${i}`} className="text-amber-400" size={12} />);
  }
  if (half) {
    stars.push(<FaStarHalfAlt key="half" className="text-amber-400" size={12} />);
  }
  const remaining = 5 - stars.length;
  for (let i = 0; i < remaining; i++) {
    stars.push(<FaRegStar key={`empty-${i}`} className="text-amber-400" size={12} />);
  }
  return stars;
};

const PackageCard = ({ pkg }) => {
  const {
    id,
    title,
    destination,
    image,
    duration,
    price,
    originalPrice,
    rating = 4.5,
    reviews = 0,
    category = 'Adventure',
    highlights = [],
  } = pkg;

  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const formatPrice = (p) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(p);

  return (
    <div className="group bg-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Duration badge */}
        <span className="absolute top-4 left-4 bg-gray-100/90 backdrop-blur-sm text-[#1a2b48] text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm font-[Poppins]">
          <FaClock size={10} className="text-amber-500" />
          {duration}
        </span>

        {/* Category badge */}
        <span
          className={`absolute top-4 right-4 ${
            categoryColors[category] || 'bg-gray-500'
          } text-gray-100 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm font-[Poppins]`}
        >
          {category}
        </span>

        {/* Discount badge */}
        {discount > 0 && (
          <span className="absolute bottom-4 left-4 bg-[#FA5636] text-gray-100 text-xs font-bold px-2.5 py-1 rounded-lg font-[Poppins]">
            {discount}% OFF
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 md:p-6 flex flex-col flex-1">
        {/* Rating */}
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-0.5">{renderStars(rating)}</div>
          <span className="text-xs text-gray-400 font-[Poppins]">
            {rating} ({reviews} reviews)
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-[#1a2b48] font-[Poppins] group-hover:text-amber-600 transition-colors leading-snug line-clamp-2">
          {title}
        </h3>

        {/* Destination */}
        <p className="text-sm text-gray-400 mt-1 flex items-center gap-1 font-[Poppins]">
          <FaMapMarkerAlt size={11} className="text-amber-500" />
          {destination}
        </p>

        {/* Highlights */}
        {highlights.length > 0 && (
          <div className="mt-4 space-y-1.5">
            {highlights.slice(0, 3).map((h, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-sm text-gray-500 font-[Poppins]"
              >
                <FaCheck size={10} className="text-green-500 shrink-0" />
                <span className="truncate">{h}</span>
              </div>
            ))}
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Price + CTA */}
        <div className="mt-5 pt-4 border-t border-gray-100 flex items-end justify-between">
          <div>
            <span className="text-xs text-gray-400 font-[Poppins]">
              Starting from
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-amber-500 font-[Poppins]">
                {formatPrice(price)}
              </span>
              {originalPrice && (
                <span className="text-sm text-gray-400 line-through font-[Poppins]">
                  {formatPrice(originalPrice)}
                </span>
              )}
            </div>
            <span className="text-xs text-gray-400 font-[Poppins]">
              per person
            </span>
          </div>

          <Link
            to={`/packages/${id || ''}`}
            className="px-4 py-2.5 bg-[#1a2b48] hover:bg-amber-500 text-gray-100 text-sm font-semibold rounded-lg transition-colors duration-200 font-[Poppins] whitespace-nowrap"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;
