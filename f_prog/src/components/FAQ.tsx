'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const faqItems = [
  {
    question: 'Who is AttendTracker for?',
    answer:
      'AttendTracker is built for coaching centers, private tutors, tuition teachers, spoken English centers, computer training institutes, and any educational institution that needs to manage students, attendance, and fees efficiently.',
  },
  {
    question: 'Can I manage multiple classes and batches?',
    answer:
      'Absolutely! AttendTracker supports unlimited classes and batches. You can organize students by class, subject, or batch and manage each one independently with its own schedule and fee structure.',
  },
  {
    question: 'How does fee tracking work?',
    answer:
      "Our fee management system lets you set monthly fees for each class, track payments, view pending dues, and get a complete financial overview. You can see exactly who has paid and who hasn't at a glance.",
  },
  {
    question: 'Can I customize the app with my institute branding?',
    answer:
      'Yes! With our premium plan, you can get a fully personalized app with your institute name, logo, and branding. It gives your coaching center a professional digital identity.',
  },
  {
    question: 'Does AttendTracker work on mobile devices?',
    answer:
      'Yes, AttendTracker is designed mobile-first. It works seamlessly on any Android smartphone, so you can manage your coaching center from anywhere, anytime.',
  },
  {
    question: 'Can I get a free demo before purchasing?',
    answer:
      'Of course! We offer a completely free demo where we walk you through all the features. Just click the "Book Free Demo" button or reach out to us on WhatsApp to schedule one.',
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" ref={sectionRef} className="bg-white section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <h2 className="section-heading font-heading font-bold">
            Frequently Asked
            <br />
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-text-muted text-lg mt-4 max-w-2xl mx-auto">
            Everything you need to know about AttendTracker.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          className="max-w-3xl mx-auto space-y-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
        >
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="bg-surface rounded-2xl border border-gray-100 overflow-hidden"
            >
              {/* Question Button */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-6 flex justify-between items-center cursor-pointer"
              >
                <span className="font-heading font-semibold text-lg text-text-heading pr-4">
                  {item.question}
                </span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`text-text-muted flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {/* Answer */}
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      height: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
                      opacity: { duration: 0.25, ease: 'easeInOut' },
                    }}
                  >
                    <p className="px-6 pb-6 text-text-muted leading-relaxed">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
