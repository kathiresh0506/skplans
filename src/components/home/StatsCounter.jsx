import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  FaPlane,
  FaMapMarkerAlt,
  FaCalendarCheck,
  FaSmile,
} from 'react-icons/fa';

const stats = [
  {
    icon: FaPlane,
    target: 40000,
    suffix: '+',
    label: 'Tours Completed',
  },
  {
    icon: FaMapMarkerAlt,
    target: 3000,
    suffix: '+',
    label: 'Destinations',
  },
  {
    icon: FaCalendarCheck,
    target: 15,
    suffix: '+',
    label: 'Years Experience',
  },
  {
    icon: FaSmile,
    target: 50000,
    suffix: '+',
    label: 'Happy Customers',
  },
];

const useCountUp = (target, inView, duration = 2000) => {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const start = 0;
    const end = target;
    const startTime = performance.now();

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(start + (end - start) * eased));

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [inView, target, duration]);

  return count;
};

const StatItem = ({ stat, inView }) => {
  const count = useCountUp(stat.target, inView);
  const Icon = stat.icon;

  const formatNumber = (num) => {
    return num.toLocaleString('en-IN');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center group"
    >
      <div className="w-16 h-16 rounded-full bg-gray-100/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-500/20 transition-colors duration-300">
        <Icon size={28} className="text-amber-400" />
      </div>
      <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 font-[Poppins] mb-1">
        {formatNumber(count)}
        <span className="text-amber-400">{stat.suffix}</span>
      </div>
      <p className="text-gray-300 text-sm md:text-base font-[Poppins]">
        {stat.label}
      </p>
    </motion.div>
  );
};

const StatsCounter = () => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-16 md:py-24 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a2b48] via-[#1e3a5f] to-[#0f172a]" />
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/pattern/1920/400')] opacity-5 bg-cover bg-center" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <StatItem key={i} stat={stat} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
