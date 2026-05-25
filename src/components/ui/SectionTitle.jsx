import React from 'react';
import { motion } from 'framer-motion';

const SectionTitle = ({
  subtitle,
  title,
  description,
  align = 'center',
  light = false,
}) => {
  const alignClasses = {
    center: 'text-center items-center',
    left: 'text-left items-start',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`flex flex-col ${alignClasses[align]} mb-12 md:mb-16`}
    >
      {subtitle && (
        <div className={`flex items-center gap-3 mb-4 ${align === 'center' ? 'justify-center' : ''}`}>
          <span className="h-[2px] w-8 bg-amber-500" />
          <span className="text-amber-500 text-sm font-semibold tracking-[0.2em] uppercase font-[Poppins]">
            {subtitle}
          </span>
          <span className="h-[2px] w-8 bg-amber-500" />
        </div>
      )}

      {title && (
        <h2
          className={`text-3xl md:text-4xl lg:text-[2.75rem] font-bold leading-tight font-[Playfair_Display] ${
            light ? 'text-gray-100' : 'text-[#1a2b48]'
          }`}
        >
          {title}
        </h2>
      )}

      {description && (
        <p
          className={`mt-4 max-w-2xl text-base md:text-lg leading-relaxed font-[Poppins] ${
            light ? 'text-gray-300' : 'text-gray-500'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SectionTitle;
