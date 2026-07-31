import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import parallaxImg from '../assets/parallax.png';

export default function ParallaxSection() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Enhanced, pronounced parallax movement (-28% to +28%) and dynamic depth scale
  const y = useTransform(scrollYProgress, [0, 1], ['-28%', '28%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.0, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.5]);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[70vh] min-h-[550px] max-h-[850px] overflow-hidden bg-[#2E211A] flex items-center justify-center"
    >
      {/* Pronounced Parallax Background Image with Motion Transform */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 w-full h-[150%] -top-[25%] z-0 pointer-events-none"
      >
        <img
          src={parallaxImg}
          alt="Artisanal flour dusting on wooden bakery table in morning light"
          className="w-full h-full object-cover filter brightness-[0.75] contrast-[1.12]"
        />
        {/* Rich warm mahogany vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2E211A]/85 via-[#2E211A]/50 to-[#2E211A]/85" />
      </motion.div>

      {/* Atmospheric Editorial Overlay Statement */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white flex flex-col items-center"
      >
        <span className="text-xs uppercase tracking-[0.4em] font-mono text-[#F3CB8B] mb-6 font-semibold">
          Atmosphere & Patience
        </span>

        <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-tight text-[#FFF8ED]">
          Freshly Baked.<br />Shared Every Day.
        </h2>

        <p className="mt-8 font-serif italic text-xl sm:text-2xl text-[#EBD9BF] font-light max-w-lg">
          "Bread is not merely flour and water. It is the patience of time and the warmth of community."
        </p>

        <div className="mt-10 w-16 h-[1px] bg-[#F3CB8B]/50" />
      </motion.div>
    </section>
  );
}
