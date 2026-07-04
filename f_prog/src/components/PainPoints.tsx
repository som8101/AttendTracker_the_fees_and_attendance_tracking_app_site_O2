'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const painPoints = [
  {
    title: 'Attendance Registers',
    description:
      'Paper registers get lost, damaged, and are impossible to analyze. Tracking trends is a nightmare.',
  },
  {
    title: 'Missed Fee Collections',
    description:
      'No reminders, no tracking — students slip through the cracks and fees go uncollected for months.',
  },
  {
    title: 'Timetable Confusion',
    description:
      'Managing multiple batches on paper leads to scheduling clashes and miscommunication every week.',
  },
  {
    title: 'Managing Multiple Batches',
    description:
      "Separate records for each batch? It's chaotic, error-prone, and eats up hours of your day.",
  },
  {
    title: 'Student Record Chaos',
    description:
      'Names, numbers, fees, attendance — all scattered across notebooks, WhatsApp, and spreadsheets.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const bannerVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.5 },
  },
};

export default function PainPoints() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="pain-points"
      ref={sectionRef}
      className="section-padding bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <h2 className="section-heading font-heading mb-4">
            Still Managing Everything with
            <br />
            <span className="gradient-text">Registers?</span>
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            Most coaching centers still rely on outdated methods that waste time
            and money.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {painPoints.map((point, i) => (
            <motion.div
              key={point.title}
              variants={cardVariants}
              className={`group bg-rose-50 border border-rose-100 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${
                i >= 3 ? 'sm:col-span-1 lg:col-span-1' : ''
              }`}
              /* Center the last two on lg when we have 5 cards (3-column grid) */
              style={
                i === 3
                  ? { gridColumn: undefined }
                  : undefined
              }
            >
              <div className="flex items-start gap-3 mb-3">
                <span className="text-2xl leading-none mt-0.5">❌</span>
                <h3 className="text-lg font-heading font-bold text-text-heading">
                  {point.title}
                </h3>
              </div>
              <p className="text-text-muted text-sm leading-relaxed pl-9">
                {point.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Resolution banner */}
        <motion.div
          variants={bannerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mt-12 rounded-2xl p-6 sm:p-8 gradient-cta text-white text-center flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <p className="text-lg sm:text-xl font-heading font-semibold">
            AttendTracker solves all of these in one place.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
