import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

import whiteBreadImg from '../assets/white-bread.png';
import brownBreadImg from '../assets/brown-bread.png';
import multigrainBreadImg from '../assets/multigrain-bread.png';
import milkBreadImg from '../assets/milk-bread.png';
import heroBreadImg from '../assets/hero.png';

const BREADS = [
  {
    id: 'white-bread',
    name: 'White Bread',
    shortDesc: 'Golden crust with a cloud-like interior crumb, baked fresh daily.',
    image: whiteBreadImg,
    cardBg: 'bg-[#FFF9EE] border-[#F2E4CD]',
    imagePosition: 'right',
  },
  {
    id: 'brown-bread',
    name: 'Brown Bread',
    shortDesc: 'Slow-milled whole wheat flour blended with a delicate touch of raw honey.',
    image: brownBreadImg,
    cardBg: 'bg-[#F9EFE3] border-[#E8D4C0]',
    imagePosition: 'left',
  },
  {
    id: 'multigrain-bread',
    name: 'Multigrain Bread',
    shortDesc: 'Artisanal blend of seven heirloom grains with toasted sunflower & flaxseeds.',
    image: multigrainBreadImg,
    cardBg: 'bg-[#F6ECE0] border-[#E5D0B8]',
    imagePosition: 'right',
  },
  {
    id: 'milk-bread',
    name: 'Milk Bread',
    shortDesc: 'Shokupan technique using pure whole milk and sweet butter for pillowy soft slices.',
    image: milkBreadImg,
    cardBg: 'bg-[#FAF3E5] border-[#EAD3B9]',
    imagePosition: 'left',
  },
  {
    id: 'sourdough-loaf',
    name: 'Country Sourdough',
    shortDesc: '36-hour slow fermentation with our 50-year mother starter for a woodfired crust.',
    image: heroBreadImg,
    cardBg: 'bg-[#F4E8D9] border-[#DFC7AF]',
    imagePosition: 'right',
  },
];

export default function Collection({ onSelectBread }) {
  const handleOrderNow = (bread) => {
    if (onSelectBread) {
      onSelectBread(bread);
    }
    const element = document.getElementById('where-to-buy');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="collection" className="py-16 sm:py-24 lg:py-36 bg-[#FAF4E8]">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mb-10 sm:mb-20 lg:mb-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#EADBC8] pb-6 sm:pb-10">
          <div>
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] font-mono text-[#7C5335] font-semibold">
              The Daily Collection
            </span>
            <h2 className="font-serif text-3xl sm:text-6xl font-light mt-2 sm:mt-3 text-[#362923]">
              Every Loaf, Its Own Moment.
            </h2>
          </div>
          <p className="mt-3 md:mt-0 font-serif italic text-sm sm:text-lg text-[#5A3E2B]/80 max-w-sm">
            Five signature breads crafted to elevate the simplest slice of your morning.
          </p>
        </div>
      </div>

      {/* Editorial Bread Moments - Minimal Copy & Left-Aligned Chocolate Brown CTA */}
      <div className="space-y-8 sm:space-y-20 lg:space-y-32 max-w-7xl mx-auto px-3 sm:px-6 lg:px-12">
        {BREADS.map((bread) => {
          const isRight = bread.imagePosition === 'right';

          return (
            <motion.article
              key={bread.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`flex ${
                isRight ? 'flex-row-reverse' : 'flex-row'
              } rounded-2xl sm:rounded-3xl border shadow-sm overflow-hidden ${bread.cardBg}`}
            >
              {/* Picture Container (Exact 50% width on all screens) */}
              <div className="w-1/2 min-h-[160px] sm:min-h-[320px] lg:min-h-[460px] relative overflow-hidden group cursor-pointer">
                <img
                  src={bread.image}
                  alt={bread.name}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Minimal Copy & Left-Aligned Chocolate Brown CTA Button */}
              <div className="w-1/2 p-4 sm:p-10 lg:p-14 flex flex-col justify-between space-y-3 sm:space-y-6">
                <div className="space-y-2 sm:space-y-3">
                  <h3 className="font-serif text-lg sm:text-4xl lg:text-5xl font-normal text-[#2E211A] leading-tight">
                    {bread.name}
                  </h3>

                  <p className="text-xs sm:text-base text-[#2E211A]/80 font-sans leading-relaxed font-normal">
                    {bread.shortDesc}
                  </p>
                </div>

                {/* Left-Aligned Chocolate Brown Navbar Color CTA Button */}
                <div className="flex justify-start">
                  <button
                    onClick={() => handleOrderNow(bread)}
                    className="inline-flex items-center justify-center space-x-2 py-2.5 px-4 sm:py-3.5 sm:px-7 bg-[#2E211A] text-white text-[9px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] font-mono font-bold rounded-xl hover:bg-[#2E211A]/90 transition-all shadow-md cursor-pointer border border-[#2E211A]"
                  >
                    <span>Order Now</span>
                    <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
