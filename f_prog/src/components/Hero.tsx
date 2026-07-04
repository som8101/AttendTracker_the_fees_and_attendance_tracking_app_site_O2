'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const WHATSAPP_URL = 'https://wa.me/918101020522';

const benefits = [
  'Swipe Attendance',
  'Fee Management',
  'Pending Fee Dashboard',
  'Weekly Timetable',
  'Cloud Backup',
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 },
  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="gradient-hero relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background orbs */}
      <div className="orb orb-primary absolute -top-20 -left-20 w-[350px] h-[350px] lg:w-[400px] lg:h-[400px]" />
      <div className="orb orb-secondary absolute bottom-10 right-0 w-[300px] h-[300px] lg:w-[350px] lg:h-[350px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-16 lg:pt-32 lg:pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left content */}
          <motion.div
            className="lg:w-1/2 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                <span>✨</span>
                #1 Coaching Center Management App
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold tracking-tight text-text-heading leading-[1.1] mb-6"
            >
              Run Your Coaching Center
              <br />
              <span className="gradient-text">Digitally</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              className="text-lg sm:text-xl text-text-muted max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Manage Attendance, Fees, Timetables, and Extra Classes from One
              Powerful App.
            </motion.p>

            {/* Benefits row */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8"
            >
              {benefits.map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1.5 text-sm text-text-body bg-white/70 border border-primary/10 rounded-full px-3.5 py-1.5 shadow-sm"
                >
                  <svg className="w-4 h-4 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {b}
                </span>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8"
            >
              <a href="#cta" className="btn-primary w-full sm:w-auto">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Book Free Demo
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full sm:w-auto"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Now
              </a>
            </motion.div>

            {/* Trust line */}
            <motion.div
              variants={fadeUp}
              className="flex items-center justify-center lg:justify-start gap-3"
            >
              <div className="flex -space-x-2">
                {[
                  'bg-primary',
                  'bg-accent-blue',
                  'bg-accent-purple',
                  'bg-accent-amber',
                ].map((color, i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full ${color} border-2 border-white flex items-center justify-center text-white text-xs font-bold`}
                  >
                    {['S', 'A', 'R', 'M'][i]}
                  </div>
                ))}
              </div>
              <p className="text-sm text-text-muted">
                Trusted by <span className="font-semibold text-text-heading">150+</span> Coaching
                Centers across India
              </p>
            </motion.div>
          </motion.div>

          {/* Right — phone mockup */}
          <motion.div
            className="lg:w-1/2 flex justify-center"
            variants={fadeLeft}
            initial="hidden"
            animate="visible"
          >
            <div className="relative">
              {/* Floating cards */}
              <div className="floating-card animate-float absolute -top-4 -left-12 sm:-left-16 z-20 flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-text-heading leading-none">150+</p>
                  <p className="text-xs text-text-muted">Students Managed</p>
                </div>
              </div>

              <div className="floating-card animate-float-delayed absolute top-1/3 -right-10 sm:-right-16 z-20 flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-accent-amber/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-accent-amber" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-text-heading leading-none">Pending</p>
                  <p className="text-xs text-text-muted">Fees Tracked</p>
                </div>
              </div>

              <div className="floating-card animate-float-slow absolute -bottom-2 -left-8 sm:-left-12 z-20 flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-accent-purple/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-accent-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-text-heading leading-none">Multiple</p>
                  <p className="text-xs text-text-muted">Batches</p>
                </div>
              </div>

              {/* Phone */}
              <div className="phone-mockup">
                <div className="phone-mockup-screen">
                  <Image
                    src="/screenshots/dashboard.png"
                    alt="AttendTracker Dashboard"
                    width={280}
                    height={570}
                    priority
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
