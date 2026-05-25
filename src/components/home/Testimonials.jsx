import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import SectionTitle from '../ui/SectionTitle';

const fallbackTestimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    image: 'https://picsum.photos/seed/person1/200/200',
    rating: 5,
    review:
      'SK Holidays made our Kerala trip absolutely magical! From the houseboat stay to the tea garden visit, everything was perfectly organized. The guides were knowledgeable and friendly. Highly recommended!',
    destination: 'Kerala Backwaters',
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    location: 'Bangalore, India',
    image: 'https://picsum.photos/seed/person2/200/200',
    rating: 5,
    review:
      'Our family trip to Rajasthan was extraordinary. The hotels, transportation, and sightseeing — everything exceeded our expectations. SK Holidays truly lives up to being South India\'s #1 travel brand.',
    destination: 'Royal Rajasthan',
  },
  {
    id: 3,
    name: 'Anita Menon',
    location: 'Chennai, India',
    image: 'https://picsum.photos/seed/person3/200/200',
    rating: 4,
    review:
      'Bali was a dream come true! The itinerary was well-planned with the perfect mix of adventure and relaxation. The team was available 24/7 for any queries. Will definitely book with SK Holidays again.',
    destination: 'Bali Paradise',
  },
  {
    id: 4,
    name: 'Vikram Singh',
    location: 'Hyderabad, India',
    image: 'https://picsum.photos/seed/person4/200/200',
    rating: 5,
    review:
      'Kashmir was breathtaking and SK Holidays made the entire trip hassle-free. The shikara ride on Dal Lake was the highlight. Great value for money and exceptional service throughout.',
    destination: 'Kashmir Paradise',
  },
];

let importedTestimonials;
try {
  importedTestimonials = require('../../data/testimonials').default;
} catch {
  importedTestimonials = null;
}

const Testimonials = () => {
  const testimonials = importedTestimonials || fallbackTestimonials;
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  const testimonial = testimonials[current];

  return (
    <section className="py-16 md:py-24 bg-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionTitle
          subtitle="TESTIMONIALS"
          title="What Our Travelers Say"
          description="Real stories from real travelers who experienced the SK Holidays difference."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Quote decoration */}
          <FaQuoteLeft
            size={80}
            className="absolute -top-4 -left-4 md:left-0 text-amber-100 z-0"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="relative z-10 text-center px-4 md:px-16"
            >
              {/* Avatar */}
              <div className="mx-auto mb-6 relative inline-block">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-4 border-gray-100 shadow-xl"
                />
                <span className="absolute -bottom-1 -right-1 w-7 h-7 bg-amber-500 rounded-full flex items-center justify-center">
                  <FaQuoteLeft size={10} className="text-gray-100" />
                </span>
              </div>

              {/* Stars */}
              <div className="flex items-center justify-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar
                    key={i}
                    size={16}
                    className={
                      i < testimonial.rating
                        ? 'text-amber-400'
                        : 'text-gray-200'
                    }
                  />
                ))}
              </div>

              {/* Review text */}
              <p className="text-gray-600 text-base md:text-lg leading-relaxed font-[Poppins] italic max-w-2xl mx-auto">
                &ldquo;{testimonial.review}&rdquo;
              </p>

              {/* Name & Location */}
              <div className="mt-6">
                <h4 className="text-lg font-bold text-[#1a2b48] font-[Poppins]">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-gray-400 font-[Poppins]">
                  {testimonial.location}
                </p>
                <span className="inline-block mt-2 text-xs font-medium bg-amber-50 text-amber-600 px-3 py-1 rounded-full font-[Poppins]">
                  Traveled to {testimonial.destination}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-8 w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-100 shadow-lg border border-gray-100 flex items-center justify-center text-[#1a2b48] hover:bg-amber-500 hover:text-gray-100 hover:border-amber-500 transition-all duration-200"
            aria-label="Previous testimonial"
          >
            <FaChevronLeft size={14} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-8 w-10 h-10 md:w-12 md:h-12 rounded-full bg-gray-100 shadow-lg border border-gray-100 flex items-center justify-center text-[#1a2b48] hover:bg-amber-500 hover:text-gray-100 hover:border-amber-500 transition-all duration-200"
            aria-label="Next testimonial"
          >
            <FaChevronRight size={14} />
          </button>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  i === current
                    ? 'w-8 h-2.5 bg-amber-500'
                    : 'w-2.5 h-2.5 bg-gray-200 hover:bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
