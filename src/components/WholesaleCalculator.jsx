import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Gift, Send } from 'lucide-react';

import ingredientsImg from '../assets/ingredients.png';
import whiteBreadImg from '../assets/white-bread.png';
import brownBreadImg from '../assets/brown-bread.png';
import multigrainBreadImg from '../assets/multigrain-bread.png';
import milkBreadImg from '../assets/milk-bread.png';

const BREAD_CHOICES = [
  { id: 'white', name: 'Artisanal White', image: whiteBreadImg },
  { id: 'brown', name: 'Whole Wheat Brown', image: brownBreadImg },
  { id: 'multigrain', name: '7-Grain Multigrain', image: multigrainBreadImg },
  { id: 'milk', name: 'Shokupan Milk Bread', image: milkBreadImg },
];

export default function WholesaleCalculator() {
  const [weeklyLoaves, setWeeklyLoaves] = useState(75);
  const [selectedBreads, setSelectedBreads] = useState(['white', 'brown']);
  const [requestedSample, setRequestedSample] = useState(false);
  const [b2bFormData, setB2bFormData] = useState({
    businessName: '',
    contactName: '',
    phone: '',
    email: '',
    city: '',
  });

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-25%', '25%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1.05]);

  const toggleBreadChoice = (id) => {
    if (selectedBreads.includes(id)) {
      if (selectedBreads.length > 1) {
        setSelectedBreads(selectedBreads.filter((item) => item !== id));
      }
    } else {
      if (selectedBreads.length < 2) {
        setSelectedBreads([...selectedBreads, id]);
      } else {
        setSelectedBreads([selectedBreads[1], id]);
      }
    }
  };

  const getTierDetails = (qty) => {
    if (qty < 50) {
      return {
        tier: 'Boutique Partner',
        deliveries: '3x Weekly Morning Slots',
        sampleBox: 'Complimentary 2-Loaf Sample Pack',
      };
    } else if (qty <= 150) {
      return {
        tier: 'Premier Cafe Partner',
        deliveries: 'Daily 05:30 AM Morning Slot',
        sampleBox: 'Complimentary 4-Loaf Variety Pack',
      };
    } else {
      return {
        tier: 'Distributor & Hotel Partner',
        deliveries: 'Dedicated Morning & Evening Dispatch',
        sampleBox: 'Full Loaf Collection Tasting Box',
      };
    }
  };

  const currentTier = getTierDetails(weeklyLoaves);

  const handleSubmit = (e) => {
    e.preventDefault();
    setRequestedSample(true);
  };

  return (
    <section ref={containerRef} className="relative w-full py-16 sm:py-28 lg:py-40 bg-[#2E211A] text-white overflow-hidden">
      {/* Full-Bleed Edge-to-Edge Scroll-Driven Parallax Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div style={{ y, scale }} className="absolute inset-0 w-full h-[150%] -top-[25%]">
          <img
            src={ingredientsImg}
            alt="Artisanal raw baking ingredients and flour macro photography"
            className="w-full h-full object-cover object-center filter brightness-[0.5] contrast-[1.1]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#2E211A]/95 via-[#2E211A]/85 to-[#2E211A]/95 z-10 pointer-events-none" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Luxury Glassmorphism Configurator Card */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl sm:rounded-3xl shadow-2xl p-5 sm:p-12 text-white">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] font-mono text-white font-bold block mb-2 sm:mb-3">
              INTERACTIVE B2B CONFIGURATOR
            </span>
            <h3 className="font-serif text-2xl sm:text-5xl text-white font-normal">
              Build Your Partner Tasting Box.
            </h3>
            <p className="text-xs sm:text-sm text-white/80 font-sans mt-2 sm:mt-3 font-medium">
              Select 2 signature loaves below to customize your complimentary cafe tasting box preview.
            </p>
          </div>

          {/* Step 1: Interactive Visual Loaf Selector */}
          <div className="mb-8 sm:mb-12">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <span className="text-[10px] sm:text-xs uppercase font-mono tracking-widest text-white/90 font-bold">
                Step 1: Choose Any 2 Loaves For Sample Pack
              </span>
              <span className="text-[10px] sm:text-xs font-mono text-white/80 font-semibold">
                Selected: {selectedBreads.length} / 2
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {BREAD_CHOICES.map((bread) => {
                const isSelected = selectedBreads.includes(bread.id);

                return (
                  <div
                    key={bread.id}
                    onClick={() => toggleBreadChoice(bread.id)}
                    className={`group relative h-36 sm:h-48 rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer border transition-all duration-300 ${
                      isSelected
                        ? 'border-white ring-2 ring-white shadow-lg scale-[1.02]'
                        : 'border-white/30 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={bread.image}
                      alt={bread.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2E211A]/90 via-[#2E211A]/30 to-transparent" />

                    <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white flex items-center justify-between">
                      <span className="font-serif text-xs sm:text-sm font-normal">{bread.name}</span>
                      {isSelected && (
                        <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white text-[#2E211A] flex items-center justify-center text-[9px] sm:text-[10px] font-bold">
                          ✓
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 2: Interactive Volume Slider & Tier Status */}
          <div className="bg-white/10 backdrop-blur-md p-5 sm:p-8 rounded-xl sm:rounded-2xl border border-white/20 mb-8 sm:mb-12 space-y-4 sm:space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] sm:text-xs uppercase font-mono tracking-widest text-white font-bold">
                Step 2: Weekly Requirement Slider
              </span>
              <span className="font-serif text-xl sm:text-3xl text-white font-bold">
                {weeklyLoaves} <span className="text-xs sm:text-sm font-sans font-normal text-white/80">Loaves / Wk</span>
              </span>
            </div>

            <input
              type="range"
              min="20"
              max="350"
              step="5"
              value={weeklyLoaves}
              onChange={(e) => setWeeklyLoaves(parseInt(e.target.value))}
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
            />

            <div className="flex justify-between text-[10px] sm:text-[11px] font-mono text-white/80 font-semibold">
              <span>20 Loaves</span>
              <span>150 Loaves</span>
              <span>350+ Loaves</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-3 sm:pt-4 border-t border-white/20">
              <div className="p-3 sm:p-4 rounded-xl bg-white/10 border border-white/20">
                <span className="text-[9px] sm:text-[10px] font-mono uppercase text-white/70 font-bold block mb-0.5 sm:mb-1">Tier Status</span>
                <span className="font-serif text-sm sm:text-lg text-white font-bold">{currentTier.tier}</span>
              </div>
              <div className="p-3 sm:p-4 rounded-xl bg-white/10 border border-white/20">
                <span className="text-[9px] sm:text-[10px] font-mono uppercase text-white/70 font-bold block mb-0.5 sm:mb-1">Delivery Schedule</span>
                <span className="font-serif text-sm sm:text-lg text-white font-bold">{currentTier.deliveries}</span>
              </div>
              <div className="p-3 sm:p-4 rounded-xl bg-white/10 border border-white/20">
                <span className="text-[9px] sm:text-[10px] font-mono uppercase text-white/70 font-bold block mb-0.5 sm:mb-1">Sample Allocation</span>
                <span className="font-serif text-sm sm:text-lg text-white font-bold">{currentTier.sampleBox}</span>
              </div>
            </div>
          </div>

          {/* Step 3: Request Form */}
          <div className="bg-white/10 backdrop-blur-md p-5 sm:p-10 rounded-xl sm:rounded-2xl border border-white/20">
            {requestedSample ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6 sm:py-8 space-y-3 sm:space-y-4"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white text-[#2E211A] flex items-center justify-center mx-auto shadow-md">
                  <Gift className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <h4 className="font-serif text-2xl sm:text-3xl text-white">Tasting Box Confirmed</h4>
                <p className="text-xs sm:text-sm text-white/90 max-w-md mx-auto font-medium">
                  We are preparing your custom tasting box with <span className="font-semibold">{selectedBreads.map(id => BREAD_CHOICES.find(b => b.id === id)?.name).join(' & ')}</span> for dispatch to <span className="font-semibold">{b2bFormData.city || 'your address'}</span>.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="flex items-center space-x-2 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-white font-bold mb-1">
                  <Gift className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                  <span>Dispatch Custom Tasting Sample Box</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Business Name (e.g. Hearth Cafe)"
                    value={b2bFormData.businessName}
                    onChange={(e) => setB2bFormData({ ...b2bFormData, businessName: e.target.value })}
                    className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-white/10 backdrop-blur-xs border border-white/25 rounded-xl text-xs sm:text-sm text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/20 font-medium transition-all"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Contact Person Name"
                    value={b2bFormData.contactName}
                    onChange={(e) => setB2bFormData({ ...b2bFormData, contactName: e.target.value })}
                    className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-white/10 backdrop-blur-xs border border-white/25 rounded-xl text-xs sm:text-sm text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/20 font-medium transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <input
                    type="email"
                    required
                    placeholder="Work Email Address"
                    value={b2bFormData.email}
                    onChange={(e) => setB2bFormData({ ...b2bFormData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-white/10 backdrop-blur-xs border border-white/25 rounded-xl text-xs sm:text-sm text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/20 font-medium transition-all"
                  />
                  <input
                    type="text"
                    required
                    placeholder="City / Address"
                    value={b2bFormData.city}
                    onChange={(e) => setB2bFormData({ ...b2bFormData, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-white/10 backdrop-blur-xs border border-white/25 rounded-xl text-xs sm:text-sm text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/20 font-medium transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 sm:py-4 bg-white text-[#2E211A] text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] font-mono font-bold rounded-xl hover:bg-[#F7EFE5] transition-colors flex items-center justify-center space-x-2 cursor-pointer shadow-lg mt-2"
                >
                  <span>Request Custom Tasting Box</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
