import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPaperPlane, FaCheckCircle } from 'react-icons/fa';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log('Form data:', data);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      reset();
    }, 4000);
  };

  const inputClasses =
    'w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all duration-300 bg-gray-50/50 hover:bg-gray-100 text-sm';
  const labelClasses = 'block text-sm font-medium text-gray-700 mb-1.5';
  const errorClasses = 'text-accent-red text-xs mt-1';

  return (
    <div className="relative">
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute inset-0 bg-gray-100 rounded-2xl flex flex-col items-center justify-center z-10 shadow-xl"
          >
            <FaCheckCircle className="text-green-500 text-6xl mb-4" />
            <h3 className="text-2xl font-bold text-primary-800 mb-2">Thank You!</h3>
            <p className="text-gray-600 text-center">
              Your enquiry has been submitted successfully.
              <br />
              Our team will contact you within 24 hours.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Name */}
          <div>
            <label className={labelClasses}>Full Name *</label>
            <input
              type="text"
              placeholder="John Doe"
              className={inputClasses}
              {...register('name', { required: 'Name is required' })}
            />
            {errors.name && <p className={errorClasses}>{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label className={labelClasses}>Email Address *</label>
            <input
              type="email"
              placeholder="john@example.com"
              className={inputClasses}
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' },
              })}
            />
            {errors.email && <p className={errorClasses}>{errors.email.message}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className={labelClasses}>Phone Number *</label>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              className={inputClasses}
              {...register('phone', { required: 'Phone is required' })}
            />
            {errors.phone && <p className={errorClasses}>{errors.phone.message}</p>}
          </div>

          {/* Destination */}
          <div>
            <label className={labelClasses}>Preferred Destination</label>
            <select className={inputClasses} {...register('destination')}>
              <option value="">Select Destination</option>
              <option value="kerala">Kerala</option>
              <option value="goa">Goa</option>
              <option value="kashmir">Kashmir</option>
              <option value="rajasthan">Rajasthan</option>
              <option value="andaman">Andaman</option>
              <option value="himachal">Himachal Pradesh</option>
              <option value="bali">Bali</option>
              <option value="maldives">Maldives</option>
              <option value="singapore">Singapore</option>
              <option value="dubai">Dubai</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Travel Date */}
          <div>
            <label className={labelClasses}>Travel Date</label>
            <input type="date" className={inputClasses} {...register('travelDate')} />
          </div>

          {/* Travelers */}
          <div>
            <label className={labelClasses}>Number of Travelers</label>
            <select className={inputClasses} {...register('travelers')}>
              <option value="">Select</option>
              <option value="1">1 Person</option>
              <option value="2">2 People</option>
              <option value="3-5">3-5 People</option>
              <option value="6-10">6-10 People</option>
              <option value="10+">10+ People (Group)</option>
            </select>
          </div>
        </div>

        {/* Message */}
        <div>
          <label className={labelClasses}>Your Message</label>
          <textarea
            rows={4}
            placeholder="Tell us about your dream vacation..."
            className={inputClasses + ' resize-none'}
            {...register('message')}
          />
        </div>

        {/* Submit */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full btn-primary flex items-center justify-center gap-2 text-base"
        >
          <FaPaperPlane />
          Send Enquiry
        </motion.button>

        <p className="text-xs text-gray-400 text-center">
          By submitting this form, you agree to our privacy policy and terms of service.
        </p>
      </form>
    </div>
  );
}
