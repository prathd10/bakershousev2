import React from 'react';
import { motion } from 'framer-motion';
import heritageImg from '../assets/heritage.png';

export default function Heritage() {
  return (
    <section id="heritage" className="relative w-full py-20 sm:py-32 lg:py-44 overflow-hidden bg-[#2E211A] text-white">
      {/* Expanded Full-Page Edge-to-Edge Archival Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={heritageImg}
          alt="Vintage 1974 archival photo of master baker kneading dough by hand"
          className="w-full h-full object-cover object-center filter contrast-[1.1] brightness-[0.75] sepia-[0.1]"
        />
        {/* Dark Vignette Overlay for High-Contrast White Text */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2E211A]/95 via-[#2E211A]/85 to-[#2E211A]/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-3xl space-y-6 sm:space-y-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-3 sm:space-y-4"
          >
            <div className="inline-flex items-center space-x-2 sm:space-x-3 text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase text-white font-mono font-bold">
              <span>EST. 1974 · HERITAGE & TRUST</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-6xl lg:text-7xl font-light text-white leading-[1.1]">
              Five Decades of Uncompromised Craft.
            </h2>
          </motion.div>

          {/* Subhead & Main Copy in Crisp White */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif italic text-lg sm:text-3xl text-stone-200 font-light leading-relaxed"
          >
            Founded in 1974, Bakers House has spent over half a century perfecting one humble ritual: baking fresh, honest everyday bread.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xs sm:text-lg text-stone-300 font-sans font-light leading-relaxed max-w-2xl"
          >
            We reject industrial shortcuts. Every loaf starts with unbleached grain, pristine water, and patient fermentation. No artificial softeners, no chemical preservatives—just the timeless wisdom of master bakers passed down through generations.
          </motion.p>

          {/* 3-Column Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 gap-3 sm:gap-8 pt-6 sm:pt-8 border-t border-white/20 max-w-2xl"
          >
            <div>
              <span className="font-serif text-2xl sm:text-4xl font-light text-white block">50+</span>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest font-mono text-stone-300 mt-1 block font-semibold">Years Baking</span>
            </div>
            <div>
              <span className="font-serif text-2xl sm:text-4xl font-light text-white block">100%</span>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest font-mono text-stone-300 mt-1 block font-semibold">Pure Flour</span>
            </div>
            <div>
              <span className="font-serif text-2xl sm:text-4xl font-light text-white block">Zero</span>
              <span className="text-[10px] sm:text-xs uppercase tracking-widest font-mono text-stone-300 mt-1 block font-semibold">Preservatives</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
