import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaDirections } from 'react-icons/fa';
import ContactForm from '../components/contact/ContactForm';
import SectionTitle from '../components/ui/SectionTitle';

const phone = import.meta.env.VITE_CONTACT_PHONE || '+91 9940882200';
const email = import.meta.env.VITE_CONTACT_EMAIL || 'mail@skholidays.in';
const address = import.meta.env.VITE_ADDRESS || 'No.1, Gemini Parsn, Kodambakkam High Road, Nungambakkam, Chennai - 600034';

const branches = [
  { city: 'Chennai (Head Office)', address: 'No.1, Gemini Parsn, Kodambakkam High Road, Nungambakkam', phone: '+91 9940882200' },
  { city: 'Coimbatore', address: '100 Feet Road, Gandhipuram, Coimbatore', phone: '+91 9940882211' },
  { city: 'Madurai', address: 'Bypass Road, K.K. Nagar, Madurai', phone: '+91 9940882222' },
  { city: 'Bangalore', address: 'MG Road, Brigade Gateway, Bangalore', phone: '+91 9940882233' },
];

export default function Contact() {
  return (
    <main className="pt-20">
      {/* Hero Banner */}
      <div className="relative h-64 md:h-80 bg-primary-800 overflow-hidden">
        <img
          src="https://picsum.photos/seed/contact-hero/1920/600"
          alt="Contact Us"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 to-primary-800/60" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-display font-bold text-gray-100 mb-4 text-shadow-lg"
            >
              Contact Us
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-100/80 text-lg max-w-2xl mx-auto"
            >
              Get in touch with our travel experts and start planning your dream vacation today
            </motion.p>
          </div>
        </div>
      </div>

      {/* Contact Info Cards */}
      <section className="max-w-7xl mx-auto px-4 -mt-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: FaPhoneAlt,
              title: 'Call Us',
              info: phone,
              sub: 'Mon - Sat: 9AM - 7PM',
              color: 'bg-blue-500',
            },
            {
              icon: FaEnvelope,
              title: 'Email Us',
              info: email,
              sub: 'We reply within 24 hours',
              color: 'bg-green-500',
            },
            {
              icon: FaMapMarkerAlt,
              title: 'Visit Us',
              info: 'Chennai Head Office',
              sub: address,
              color: 'bg-accent',
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-100 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 flex items-start gap-4"
            >
              <div className={`${item.color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}>
                <item.icon className="text-gray-100 text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-primary-800 mb-1">{item.title}</h3>
                <p className="text-gray-800 font-medium text-sm">{item.info}</p>
                <p className="text-gray-500 text-xs mt-1">{item.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Form + Map */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-display font-bold text-primary-800 mb-2">
                Send Us an Enquiry
              </h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and our travel experts will get back to you within 24 hours.
              </p>
              <ContactForm />
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col"
            >
              <h2 className="text-3xl font-display font-bold text-primary-800 mb-2">
                Find Us Here
              </h2>
              <p className="text-gray-600 mb-8">
                Visit our head office in Chennai or any of our branches across South India.
              </p>
              <div className="flex-1 min-h-[400px] rounded-2xl overflow-hidden shadow-xl border border-gray-200">
                <iframe
                  title="SK Holidays Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.6631918508!2d80.24070947489!3d13.058693987275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267c25ec3b519%3A0x5407b6a8b3c1e5b0!2sGemini%20Parsn%20Apartments!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Branch Offices */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            subtitle="OUR OFFICES"
            title="Branch Locations"
            description="Visit any of our offices for personalized travel planning assistance"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {branches.map((branch, index) => (
              <motion.div
                key={branch.city}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-100 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="w-10 h-10 bg-primary-800 rounded-lg flex items-center justify-center mb-4">
                  <FaMapMarkerAlt className="text-accent" />
                </div>
                <h3 className="font-bold text-primary-800 mb-2">{branch.city}</h3>
                <p className="text-gray-600 text-sm mb-3">{branch.address}</p>
                <div className="flex items-center gap-2 text-sm">
                  <FaPhoneAlt className="text-accent text-xs" />
                  <span className="text-gray-700">{branch.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm mt-1">
                  <FaClock className="text-accent text-xs" />
                  <span className="text-gray-500">Mon - Sat: 9AM - 7PM</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
