'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export default function DemoVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section
      id="demo"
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
            See AttendTracker
            <br />
            <span className="gradient-text">in Action</span>
          </h2>
          <p className="text-text-muted mt-4 text-lg max-w-xl mx-auto">
            Watch how easy it is to manage your coaching center with AttendTracker.
          </p>
        </motion.div>

        {/* Video Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="max-w-4xl mx-auto"
        >
          <div
            className="rounded-3xl overflow-hidden aspect-video relative group bg-black"
            style={{
              boxShadow: '0 0 60px rgba(16, 185, 129, 0.15), 0 20px 60px rgba(0, 0, 0, 0.3)',
            }}
          >
            {isPlaying ? (
              <video
                src="/screenshots/MASTER_AI_VIDEO_PROMPT_–_Atten.mp4"
                className="w-full h-full object-cover"
                autoPlay
                controls
              />
            ) : (
              <div 
                className="absolute inset-0 w-full h-full cursor-pointer"
                onClick={() => setIsPlaying(true)}
                style={{
                  background: 'linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)',
                }}
              >
                {/* Grid pattern overlay */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                  }}
                />

                {/* Gradient shimmer */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />

                {/* Pulsing Rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Outer ring 3 */}
              <motion.div
                className="absolute w-40 h-40 rounded-full border border-primary/20"
                animate={{
                  scale: [1, 1.6, 1],
                  opacity: [0.3, 0, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeOut',
                  delay: 0.6,
                }}
              />
              {/* Outer ring 2 */}
              <motion.div
                className="absolute w-36 h-36 rounded-full border border-primary/25"
                animate={{
                  scale: [1, 1.45, 1],
                  opacity: [0.4, 0, 0.4],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeOut',
                  delay: 0.3,
                }}
              />
              {/* Outer ring 1 */}
              <motion.div
                className="absolute w-32 h-32 rounded-full border border-primary/30"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              />

              {/* Play Button */}
              <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center relative z-10 shadow-lg shadow-primary/40 group-hover:scale-110 transition-transform duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-10 h-10 text-white ml-1"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            {/* Text below play button */}
            <div className="absolute bottom-8 left-0 right-0 text-center">
              <p className="text-white/70 text-sm font-medium">Click to Play Demo</p>
            </div>
            </div>
            )}
          </div>
        </motion.div>

        {/* Mini Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="flex flex-wrap justify-center gap-4 mt-10"
        >
          {/* 2 Min Demo */}
          <div className="bg-surface rounded-full px-6 py-3 flex items-center gap-2 text-sm font-medium text-text-heading">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            2 Min Demo
          </div>

          {/* Easy Setup */}
          <div className="bg-surface rounded-full px-6 py-3 flex items-center gap-2 text-sm font-medium text-text-heading">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Easy Setup
          </div>

          {/* Free Trial */}
          <div className="bg-surface rounded-full px-6 py-3 flex items-center gap-2 text-sm font-medium text-text-heading">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
            </svg>
            Free Trial
          </div>
        </motion.div>
      </div>
    </section>
  );
}
