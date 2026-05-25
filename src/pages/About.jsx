import { motion } from 'framer-motion';
import { FaAward, FaUsers, FaGlobeAsia, FaHeart, FaCheckCircle, FaHandshake } from 'react-icons/fa';
import SectionTitle from '../components/ui/SectionTitle';
import StatsCounter from '../components/home/StatsCounter';
import Timeline from '../components/about/Timeline';

const values = [
  {
    icon: FaHeart,
    title: 'Customer First',
    description: 'Every decision we make is driven by our commitment to delivering exceptional travel experiences.',
  },
  {
    icon: FaCheckCircle,
    title: 'Quality Assurance',
    description: 'We personally vet every hotel, transport, and experience to ensure the highest standards.',
  },
  {
    icon: FaHandshake,
    title: 'Trust & Transparency',
    description: 'No hidden charges, no surprises. We believe in building lasting relationships through honesty.',
  },
  {
    icon: FaGlobeAsia,
    title: 'Local Expertise',
    description: 'Our team of 300+ travel experts brings deep local knowledge to craft authentic experiences.',
  },
];

export default function About() {
  return (
    <main className="pt-20">
      {/* Hero Banner */}
      <div className="relative h-64 md:h-96 bg-primary-800 overflow-hidden">
        <img
          src="https://picsum.photos/seed/about-travel/1920/800"
          alt="About SK Holidays"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-primary-800/70" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-display font-bold text-gray-100 mb-4 text-shadow-lg"
            >
              About SK Holidays
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-100/80 text-lg max-w-3xl mx-auto"
            >
              South India's most trusted travel partner since 2009, crafting unforgettable journeys for over 50,000 happy travelers
            </motion.p>
          </div>
        </div>
      </div>

      {/* Our Story */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                <img
                  src="https://picsum.photos/seed/team-office/700/500"
                  alt="SK Holidays Team"
                  className="rounded-2xl shadow-2xl w-full"
                />
                <div className="absolute -bottom-6 -right-6 bg-accent text-primary-800 px-8 py-4 rounded-xl shadow-lg hidden md:block">
                  <p className="text-3xl font-bold">15+</p>
                  <p className="text-sm font-medium">Years of Excellence</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-800 mt-3 mb-6">
                Building Dreams, One Journey at a Time
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded as a college student project, SK Holidays is a demonstration of modern web development using React, Vite, and Tailwind CSS.
                </p>
                <p>
                  The goal of this project is to showcase front-end development skills by creating a fully responsive, interactive, and premium-looking travel agency website.
                </p>
                <p>
                  While the tours and destinations listed here are for demonstration purposes, the design principles and component architecture reflect industry standards.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            subtitle="WHAT DRIVES US"
            title="Our Core Values"
            description="The principles that guide everything we do at SK Holidays"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-100 rounded-2xl p-8 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                  <value.icon className="text-2xl text-accent group-hover:text-gray-100 transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-primary-800 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="max-w-5xl mx-auto">
          <SectionTitle
            subtitle="OUR JOURNEY"
            title="Milestones & Achievements"
            description="Key moments that shaped SK Holidays into the brand it is today"
          />
          <div className="mt-16">
            <Timeline />
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            subtitle="RECOGNITION"
            title="Awards & Achievements"
            description="Recognized by the industry for our commitment to excellence"
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            {[
              { title: 'Best Travel Agency', subtitle: 'South India Tourism Awards 2023' },
              { title: 'Excellence in Service', subtitle: 'National Tourism Award 2022' },
              { title: 'Top 10 Tour Operators', subtitle: 'Travel & Leisure India 2023' },
              { title: '5-Star Rating', subtitle: 'Google Business Reviews' },
            ].map((award, index) => (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-100 rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <FaAward className="text-accent text-4xl mx-auto mb-4" />
                <h3 className="font-bold text-primary-800 mb-1 text-sm">{award.title}</h3>
                <p className="text-gray-500 text-xs">{award.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsCounter />
    </main>
  );
}
