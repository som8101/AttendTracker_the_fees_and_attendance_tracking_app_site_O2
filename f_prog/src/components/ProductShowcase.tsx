'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const tabs = [
  {
    name: 'Dashboard',
    screenshot: '/screenshots/dashboard.png',
    description: 'Complete overview of your class with attendance, fees, and schedule',
  },
  {
    name: 'Classes',
    screenshot: '/screenshots/classes.png',
    description: 'Manage all your classes and batches in one organized view',
  },
  {
    name: 'Attendance',
    screenshot: '/screenshots/attendance.png',
    description: 'Swipe-based attendance marking with student details',
  },
  {
    name: 'Fee Management',
    screenshot: '/screenshots/fees.png',
    description: 'Monthly fee tracking with paid and unpaid status',
  },
  {
    name: 'Dues',
    screenshot: '/screenshots/dues.png',
    description: 'Track and manage overdue fees and easily send payment reminders',
  },
  {
    name: 'Extra Classes',
    screenshot: '/screenshots/extra-class.png',
    description: 'Schedule extra sessions with date and time picker',
  },
  {
    name: 'Report Summary',
    screenshot: '/screenshots/report-summary.jpeg',
    description: 'Quick snapshot of student attendance stats and monthly calendar',
  },
  {
    name: 'Report Details',
    screenshot: '/screenshots/report-details.jpeg',
    description: 'Detailed daily log of student attendance and status',
  },
];

export default function ProductShowcase() {
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="section-padding bg-white relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          <h2 className="section-heading font-heading font-bold">
            See the App in
            <br />
            <span className="gradient-text">Action</span>
          </h2>
          <p className="text-text-muted mt-4 text-lg max-w-xl mx-auto">
            Explore every feature of AttendTracker through our real app interface.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          className="flex gap-3 justify-center flex-wrap mb-12"
        >
          {tabs.map((tab, index) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(index)}
              className={`rounded-full px-6 py-3 font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap ${activeTab === index
                ? 'bg-primary text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              {tab.name}
            </button>
          ))}
        </motion.div>

        {/* Phone Mockup Display */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
          className="flex justify-center relative"
        >
          {/* Decorative gradient orbs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
          <div className="absolute top-1/3 left-1/4 w-[200px] h-[200px] rounded-full bg-primary-light/15 blur-[80px] pointer-events-none" />
          <div className="absolute bottom-1/3 right-1/4 w-[250px] h-[250px] rounded-full bg-primary-dark/10 blur-[90px] pointer-events-none" />

          <div className="phone-mockup relative z-10">
            <div className="phone-mockup-screen">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full"
                >
                  <Image
                    src={tabs[activeTab].screenshot}
                    alt={`${tabs[activeTab].name} screenshot`}
                    width={560}
                    height={1120}
                    className="w-full h-full object-cover object-top"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Caption */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
          className="text-center mt-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <h3 className="font-heading font-bold text-xl text-text-heading">
                {tabs[activeTab].name}
              </h3>
              <p className="text-text-muted mt-2 max-w-md mx-auto">
                {tabs[activeTab].description}
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
