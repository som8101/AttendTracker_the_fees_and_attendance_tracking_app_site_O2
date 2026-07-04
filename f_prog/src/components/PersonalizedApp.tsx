'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const features = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: 'Custom App Name',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Custom Logo',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: 'Personalized Branding',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: 'Unique Institute Identity',
  },
];

const brandedApps = [
  {
    name: 'Sharma Classes',
    tagline: 'Excellence in Education',
    accent: '#3B82F6',
    accentLight: 'rgba(59, 130, 246, 0.2)',
  },
  {
    name: 'Excel Academy',
    tagline: 'Learn. Grow. Excel.',
    accent: '#8B5CF6',
    accentLight: 'rgba(139, 92, 246, 0.2)',
  },
  {
    name: 'Bright Future Institute',
    tagline: 'Building Tomorrow\'s Leaders',
    accent: '#F59E0B',
    accentLight: 'rgba(245, 158, 11, 0.2)',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function PersonalizedApp() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="personalized"
      ref={sectionRef}
      className="section-padding gradient-cta relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-[-80px] right-[-80px] w-[300px] h-[300px] rounded-full border border-white/10 pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[200px] h-[200px] rounded-full border border-white/5 pointer-events-none" />
      <div className="absolute bottom-[-60px] left-[-60px] w-[250px] h-[250px] rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute top-[40%] left-[5%] w-[120px] h-[120px] rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[15%] w-16 h-16 rounded-full bg-white/10 pointer-events-none" />
      <div className="absolute top-[15%] left-[30%] w-8 h-8 rounded-full bg-white/10 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center text-white"
        >
          {/* Badge */}
          <span className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-5 py-2 text-sm font-semibold mb-6">
            ⭐ Premium Feature
          </span>

          <h2 className="text-4xl md:text-5xl font-heading font-bold leading-tight">
            Get Your Own Personalized
            <br />
            Coaching App
          </h2>
          <p className="mt-5 text-lg text-white/80 max-w-2xl mx-auto">
            Your Institute Name. Your Logo. Your Branding. Stand out from the crowd with a fully
            customized app experience.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 transition-all duration-300 hover:bg-white/15"
            >
              <div className="flex justify-center text-white mb-3">
                {feature.icon}
              </div>
              <p className="text-white font-semibold text-sm">
                {feature.title}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Branded App Mockups */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
          className="flex justify-center items-end gap-4 md:gap-6 mt-16"
        >
          {brandedApps.map((app, index) => (
            <motion.div
              key={app.name}
              initial={{ opacity: 0, y: 30, rotate: index === 0 ? -5 : index === 2 ? 5 : 0 }}
              animate={
                isInView
                  ? {
                    opacity: 1,
                    y: 0,
                    rotate: index === 0 ? -5 : index === 2 ? 5 : 0,
                  }
                  : {}
              }
              transition={{ duration: 0.6, delay: 0.5 + index * 0.12 }}
              className={`bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/10 w-[200px] md:w-[240px] flex-shrink-0 ${index === 1 ? 'scale-105 z-10' : ''
                }`}
            >
              {/* App Header */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-heading font-bold text-sm"
                  style={{ backgroundColor: app.accent }}
                >
                  {app.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm leading-tight">
                    {app.name}
                  </p>
                  <p className="text-white/50 text-xs">{app.tagline}</p>
                </div>
              </div>

              {/* Fake content lines */}
              <div className="space-y-2.5">
                <div
                  className="h-2 rounded-full w-full"
                  style={{ backgroundColor: app.accentLight }}
                />
                <div
                  className="h-2 rounded-full w-3/4"
                  style={{ backgroundColor: app.accentLight }}
                />
                <div
                  className="h-2 rounded-full w-5/6"
                  style={{ backgroundColor: app.accentLight }}
                />
                <div className="flex gap-2 mt-3">
                  <div
                    className="h-8 rounded-lg flex-1"
                    style={{ backgroundColor: app.accentLight }}
                  />
                  <div
                    className="h-8 rounded-lg flex-1"
                    style={{ backgroundColor: app.accentLight }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
