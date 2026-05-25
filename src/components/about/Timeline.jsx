import { motion } from 'framer-motion';

const milestones = [
  {
    year: '2009',
    title: 'The Beginning',
    description: 'SK Holidays was founded in Chennai with a vision to make travel accessible and enjoyable for everyone across South India.',
  },
  {
    year: '2012',
    title: 'Expanding Horizons',
    description: 'Expanded operations to cover international destinations, opening doors to exotic locations across Asia and Europe.',
  },
  {
    year: '2015',
    title: '10,000 Tours Milestone',
    description: 'Celebrated organizing over 10,000 successful tours, earning the trust of thousands of happy travelers.',
  },
  {
    year: '2018',
    title: 'Award-Winning Service',
    description: 'Recognized as the Best Travel Agency in South India, receiving multiple industry awards for excellence.',
  },
  {
    year: '2021',
    title: 'Digital Transformation',
    description: 'Launched our digital platform enabling seamless online booking, virtual tours, and 24/7 customer support.',
  },
  {
    year: '2024',
    title: '40,000+ Tours & Growing',
    description: 'Crossed the milestone of 40,000 tours with a team of 300+ travel experts serving customers worldwide.',
  },
];

export default function Timeline() {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-accent via-primary-800 to-accent hidden md:block" />
      <div className="absolute left-4 w-0.5 h-full bg-gradient-to-b from-accent via-primary-800 to-accent md:hidden" />

      <div className="space-y-12">
        {milestones.map((milestone, index) => (
          <motion.div
            key={milestone.year}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative flex flex-col md:flex-row items-start md:items-center ${
              index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            }`}
          >
            {/* Content */}
            <div className={`ml-12 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
              <div className="bg-gray-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <span className="inline-block bg-accent/10 text-accent font-bold px-4 py-1 rounded-full text-sm mb-3">
                  {milestone.year}
                </span>
                <h3 className="text-xl font-bold text-primary-800 mb-2">{milestone.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{milestone.description}</p>
              </div>
            </div>

            {/* Center dot */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-accent rounded-full border-4 border-gray-100 shadow-lg flex items-center justify-center z-10">
              <div className="w-2 h-2 bg-gray-100 rounded-full" />
            </div>

            {/* Spacer for opposite side */}
            <div className="hidden md:block md:w-5/12" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
