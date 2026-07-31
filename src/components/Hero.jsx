import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroImg from '../assets/hero.png';

export default function Hero() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Shutter raise transformation: lifts the shutter upwards as user scrolls
  const shutterY = useTransform(scrollYProgress, [0, 1], ['0%', '-100%']);
  const shutterScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const shutterOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.9, 0]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-[200vh]">
      {/* Sticky Shutter Panel (Lifts up like a bakery shutter to reveal Page 2 behind it) */}
      <motion.div
        style={{ y: shutterY, scale: shutterScale, opacity: shutterOpacity }}
        className="sticky top-0 z-30 w-full h-screen bg-[#2E211A] shadow-2xl overflow-hidden border-b-4 border-[#2E211A]"
      >
        {/* Edge-to-Edge Photography */}
        <div className="absolute inset-0 z-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative w-full h-full"
          >
            <img
              src={heroImg}
              alt="Artisanal sourdough bread freshly baked on oak cutting board"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/25" />
          </motion.div>
        </div>

        {/* Hero Content Overlay - Slightly Lowered Position */}
        <div className="relative z-20 max-w-5xl mx-auto px-6 md:px-12 pt-28 sm:pt-36 h-full text-center text-white flex flex-col items-center justify-center">
          {/* White Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-2 sm:mb-4 inline-flex items-center space-x-2 sm:space-x-3 text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase text-white font-mono font-semibold"
          >
            <span className="w-4 sm:w-6 h-[1px] bg-white/70" />
            <span>EST. 1974 · ARTISANAL BAKEHOUSE</span>
            <span className="w-4 sm:w-6 h-[1px] bg-white/70" />
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-serif text-3xl sm:text-6xl lg:text-8xl tracking-tight leading-[1.05] font-light max-w-4xl text-white drop-shadow-md"
          >
            Everyday Bread.
          </motion.h1>

          {/* Subhead Copy */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-2 sm:mt-6 text-sm sm:text-xl lg:text-2xl text-white font-serif italic max-w-2xl font-light leading-relaxed drop-shadow-sm"
          >
            Crafted with over five decades of baking expertise.
          </motion.p>

          {/* CTA Buttons - Small Compact Stacked Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-6 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-5 w-full sm:w-auto"
          >
            <button
              onClick={() => scrollToSection('collection')}
              className="w-44 sm:w-auto px-5 py-2.5 sm:px-8 sm:py-4 bg-[#2E211A] text-white border border-white/40 font-sans text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] font-semibold rounded-full hover:bg-white hover:text-[#2E211A] transition-all duration-300 shadow-xl cursor-pointer"
            >
              Explore Collection
            </button>
            <button
              onClick={() => scrollToSection('where-to-buy')}
              className="w-44 sm:w-auto px-5 py-2.5 sm:px-8 sm:py-4 border border-white text-white font-sans text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] font-medium rounded-full hover:bg-white hover:text-[#2E211A] transition-all duration-300 cursor-pointer"
            >
              Find Nearby
            </button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
