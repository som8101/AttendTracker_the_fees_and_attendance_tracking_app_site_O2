'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Owner, Sharma Classes',
    initial: 'R',
    content: 'AttendTracker has completely changed how we manage our institute. The automated fee remainders and PDF reports save me hours every week. Highly recommended!',
    color: '#3B82F6',
  },
  {
    name: 'Priya Patel',
    role: 'Director, Excel Academy',
    initial: 'P',
    content: 'The customized app branding makes our institute look extremely professional. Parents love the instant notifications and the swipe attendance interface is incredibly fast.',
    color: '#10B981',
  },
  {
    name: 'Amit Kumar',
    role: 'Founder, Bright Future',
    initial: 'A',
    content: 'Switching to AttendTracker was the best decision. Tracking extra classes and managing pending dues used to be a headache, but now it is all seamlessly handled on my phone.',
    color: '#8B5CF6',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: 'easeOut' as const } 
  },
};

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="section-padding bg-surface relative overflow-hidden"
    >
      {/* Decorative Orbs */}
      <div className="orb orb-primary top-10 left-[10%] w-[300px] h-[300px]" />
      <div className="orb orb-secondary bottom-10 right-[10%] w-[250px] h-[250px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h2 className="section-heading font-heading mb-4">
            Loved By <span className="gradient-text">Educators</span>
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            See what coaching institute owners are saying about AttendTracker.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
            >
              <div className="flex gap-1 mb-6 text-yellow-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <blockquote className="text-text-body leading-relaxed mb-8 flex-grow italic font-medium">
                "{testimonial.content}"
              </blockquote>
              
              <div className="flex items-center gap-4 mt-auto">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-heading font-bold text-lg"
                  style={{ backgroundColor: testimonial.color }}
                >
                  {testimonial.initial}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-text-heading leading-tight">
                    {testimonial.name}
                  </h4>
                  <p className="text-text-muted text-sm mt-1">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
