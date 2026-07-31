import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import ingredientsImg from '../assets/ingredients.png';
import stage1Img from '../assets/stage1.png';
import stage2Img from '../assets/stage2.png';
import stage3Img from '../assets/stage3.png';
import stage4Img from '../assets/stage4.png';

const PILLARS = [
  {
    id: 'flour',
    name: 'Unbleached Spring Wheat',
    tagline: 'Stone-Ground Heirloom Grain',
    description: 'Harvested from high-altitude spring wheat fields. Milled slowly on granite stones to retain the natural germ, vitamin E, and rich wheat aromatics without chemical bleaching or synthetic bromates.',
    origin: 'Northern Spring Grain Belt',
    detail: '100% Whole Grain Germ Preserved',
  },
  {
    id: 'water',
    name: 'Pristine Filtered Water',
    tagline: 'Mineral-Balanced Springs',
    description: 'Water is half the bread. Our water passes through five-stage micro-filtration to match the natural mineral hardness of Scandinavian mountain springs, essential for gluten elasticity.',
    origin: 'Pure Deep Aquifer',
    detail: 'pH 7.2 Balanced Mineral Softness',
  },
  {
    id: 'starter',
    name: '50-Year Mother Starter',
    tagline: 'Wild Heirloom Yeast Culture',
    description: 'Nurtured continuously since 1974. A thriving wild ecosystem of lactobacillus bacteria and heirloom wild yeasts that naturally pre-digests gluten and develops rich complex sour notes.',
    origin: 'Bakers House Hearth (1974)',
    detail: '36-Hour Lactic Fermentation',
  },
  {
    id: 'salt',
    name: 'Hand-Harvested Sea Salt',
    tagline: 'Unrefined Mineral Crust Salt',
    description: 'Collected by hand from sun-evaporated coastal salt pans. Free from anticaking additives, providing clean mineral richness that enhances the golden crust Maillard reaction.',
    origin: 'Natural Solar Salt Pans',
    detail: 'Rich in Trace Ocean Minerals',
  },
];

const FERMENTATION_STAGES = [
  {
    stage: '01',
    time: '00:00 HR',
    title: 'Autolyse & Hydration',
    caption: 'Pure unbleached grain rests with mineral water to naturally unlock gluten.',
    image: stage1Img,
  },
  {
    stage: '02',
    time: '04:00 HR',
    title: 'Mother Starter Fold',
    caption: 'Our 50-year wild mother starter is folded into dough by hand with sea salt.',
    image: stage2Img,
  },
  {
    stage: '03',
    time: '12:00 HR',
    title: 'Bulking & Stretch',
    caption: 'Hourly stretches develop delicate gas pockets and airy interior crumb.',
    image: stage3Img,
  },
  {
    stage: '04',
    time: '36:00 HR',
    title: 'Woodfired Hearth Bake',
    caption: '24-hour cold retardation followed by woodfired hearth crust blistering.',
    image: stage4Img,
  },
];

export default function IngredientsBreakdown() {
  const [activePillar, setActivePillar] = useState(PILLARS[0]);

  return (
    <section className="py-16 sm:py-24 lg:py-36 bg-[#F7EFE5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] font-mono text-[#2E211A] font-bold block mb-2 sm:mb-3">
            Purity & Philosophy
          </span>
          <h2 className="font-serif text-3xl sm:text-6xl font-normal text-[#2E211A]">
            Four Ingredients. Zero Shortcuts.
          </h2>
          <p className="mt-3 sm:mt-6 text-sm sm:text-lg text-[#2E211A] font-serif italic max-w-xl mx-auto font-normal">
            We believe extraordinary bread requires only pure grain, pristine water, time, and patient hands.
          </p>
        </div>

        {/* 4 Pillars Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch mb-16 sm:mb-28">
          {/* Left Column: 4 Tab Buttons */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-4 h-full">
            {PILLARS.map((pillar) => {
              const isSelected = activePillar.id === pillar.id;

              return (
                <button
                  key={pillar.id}
                  onClick={() => setActivePillar(pillar)}
                  className={`p-4 sm:p-6 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-[#2E211A] text-white border-[#2E211A] shadow-md'
                      : 'bg-white text-[#2E211A] border-[#2E211A]/20 hover:bg-[#FAF4E8]'
                  }`}
                >
                  <div>
                    <h4 className="font-serif text-lg sm:text-2xl font-normal leading-tight">
                      {pillar.name}
                    </h4>
                    <p className={`text-[10px] sm:text-xs font-mono mt-1 font-semibold ${isSelected ? 'text-white/80' : 'text-[#2E211A]/70'}`}>
                      {pillar.tagline}
                    </p>
                  </div>
                  <span className="text-xs sm:text-sm font-mono font-bold ml-2 sm:ml-4">→</span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Detail Content Box */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-[#2E211A]/20 shadow-sm flex flex-col justify-between h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col justify-between h-full space-y-4 sm:space-y-6"
              >
                <div>
                  <div className="w-full h-40 sm:h-64 rounded-2xl overflow-hidden border border-[#2E211A]/20 mb-4 sm:mb-6">
                    <img
                      src={ingredientsImg}
                      alt="Macro photography of raw artisanal flour and sourdough starter"
                      className="w-full h-full object-cover filter contrast-[1.08]"
                    />
                  </div>

                  <span className="text-[10px] sm:text-[11px] uppercase font-mono tracking-widest text-[#2E211A] font-bold block mb-1">
                    {activePillar.origin}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-4xl text-[#2E211A] font-normal">
                    {activePillar.name}
                  </h3>

                  <p className="text-xs sm:text-base text-[#2E211A] font-sans leading-relaxed font-normal mt-2 sm:mt-3">
                    {activePillar.description}
                  </p>
                </div>

                <div className="pt-3 sm:pt-4 border-t border-[#2E211A]/20 flex items-center justify-between text-[10px] sm:text-xs font-mono text-[#2E211A]">
                  <span className="font-bold">{activePillar.detail}</span>
                  <span className="uppercase tracking-widest text-[#2E211A] font-bold">Pure Sourcing</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 36-Hour Fermentation Cycle - 2 Cards Per Row on Mobile */}
        <div className="bg-white p-6 sm:p-12 rounded-3xl border border-[#2E211A]/20">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-14">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] font-mono text-[#2E211A] font-bold block mb-2 sm:mb-3">
              Slow Craft Process
            </span>
            <h3 className="font-serif text-3xl sm:text-5xl font-normal text-[#2E211A]">
              The 36-Hour Fermentation Cycle
            </h3>
            <p className="text-xs sm:text-sm text-[#2E211A] font-sans mt-2 sm:mt-3 font-medium">
              Four distinct craft stages captured in raw artisanal photography.
            </p>
          </div>

          {/* 4 Pictorial Photo Stage Cards Grid — 2 Per Row on Mobile */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {FERMENTATION_STAGES.map((item) => (
              <div
                key={item.stage}
                className="group bg-[#F7EFE5] border border-[#2E211A]/20 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                {/* Stage Photo */}
                <div className="relative w-full h-36 sm:h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  {/* Floating Stage Badge */}
                  <div className="absolute top-2 left-2 bg-[#2E211A] text-white font-mono text-[9px] sm:text-[11px] font-bold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full shadow-md">
                    STAGE {item.stage} · {item.time}
                  </div>
                </div>

                {/* Caption Content */}
                <div className="p-3 sm:p-6 flex-1 flex flex-col justify-between space-y-2 sm:space-y-3">
                  <h4 className="font-serif text-base sm:text-2xl text-[#2E211A] font-normal leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-[10px] sm:text-sm text-[#2E211A] font-sans leading-relaxed font-medium">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
