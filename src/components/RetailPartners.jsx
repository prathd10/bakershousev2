import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, Building2 } from 'lucide-react';

import parallaxImg from '../assets/parallax.png';

export default function RetailPartners() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="partners" className="relative w-full py-16 sm:py-28 lg:py-40 bg-[#2E211A] text-white overflow-hidden">
      {/* Full-Bleed Edge-to-Edge Archival Photo Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={parallaxImg}
          alt="Baker hands dusting sourdough loaves with flour"
          className="w-full h-full object-cover object-center filter brightness-[0.55] contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2E211A]/95 via-[#2E211A]/80 to-[#2E211A]/65" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-16 items-center">
          {/* Left Column: Magazine Statement Quote & B2B Heritage */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-8">
            <div className="inline-flex items-center space-x-2 sm:space-x-3 text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase text-white font-mono font-bold">
              <span>RETAIL & WHOLESALE PARTNERSHIPS</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-6xl font-light text-white leading-[1.1]">
              Bring Bakers House To Your Shelves.
            </h2>

            <p className="font-serif italic text-lg sm:text-2xl text-white/90 font-light leading-relaxed">
              "We partner with boutique grocers, luxury hotels, specialty cafes, and quality distributors who value uncompromising freshness."
            </p>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 pt-4 border-t border-white/20">
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-light text-white block">05:30 AM</span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest font-mono text-white/70 mt-0.5 sm:mt-1 block font-semibold">Daily Dispatch</span>
              </div>
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-light text-white block">100%</span>
                <span className="text-[10px] sm:text-xs uppercase tracking-widest font-mono text-white/70 mt-0.5 sm:mt-1 block font-semibold">Zero Preservatives</span>
              </div>
            </div>
          </div>

          {/* Right Column: Luxury Glassmorphism Form Card */}
          <div className="lg:col-span-6">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-5 sm:p-12 rounded-2xl sm:rounded-3xl shadow-2xl text-white">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 sm:py-12 space-y-3 sm:space-y-4"
                >
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white text-[#2E211A] flex items-center justify-center mx-auto shadow-lg">
                    <CheckCircle2 className="w-6 h-6 sm:w-8 sm:h-8" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-white">Enquiry Received</h3>
                  <p className="text-xs sm:text-sm text-white/80 max-w-sm mx-auto font-medium">
                    Our wholesale team will review your business details and contact you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
                  <div className="flex items-center space-x-2 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-white font-bold mb-1 sm:mb-2">
                    <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                    <span>Direct Wholesale Partner Application</span>
                  </div>

                  <div>
                    <label className="block text-[10px] sm:text-[11px] uppercase font-mono tracking-widest text-white/90 font-bold mb-1">
                      Business Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Gourmet Pantry Cafe"
                      className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-white/10 backdrop-blur-xs border border-white/25 rounded-xl text-xs sm:text-sm text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/20 font-medium transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] sm:text-[11px] uppercase font-mono tracking-widest text-white/90 font-bold mb-1">
                        Contact Person
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-white/10 backdrop-blur-xs border border-white/25 rounded-xl text-xs sm:text-sm text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/20 font-medium transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] sm:text-[11px] uppercase font-mono tracking-widest text-white/90 font-bold mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-white/10 backdrop-blur-xs border border-white/25 rounded-xl text-xs sm:text-sm text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/20 font-medium transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] sm:text-[11px] uppercase font-mono tracking-widest text-white/90 font-bold mb-1">
                      City & Location
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Bengaluru, Indiranagar"
                      className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-white/10 backdrop-blur-xs border border-white/25 rounded-xl text-xs sm:text-sm text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/20 font-medium transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 sm:py-4 bg-white text-[#2E211A] text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] font-mono font-bold rounded-xl hover:bg-[#F7EFE5] transition-colors flex items-center justify-center space-x-2 cursor-pointer shadow-lg mt-2"
                  >
                    <span>Submit Partner Inquiry</span>
                    <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
