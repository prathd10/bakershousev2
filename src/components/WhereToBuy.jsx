import React from 'react';
import { ArrowUpRight } from 'lucide-react';

import whiteBreadImg from '../assets/white-bread.png';
import brownBreadImg from '../assets/brown-bread.png';
import multigrainBreadImg from '../assets/multigrain-bread.png';
import milkBreadImg from '../assets/milk-bread.png';

const PLATFORMS = [
  {
    id: 'blinkit',
    name: 'Blinkit',
    ctaText: 'Order on Blinkit →',
    image: whiteBreadImg,
    link: 'https://blinkit.com/s/?q=bakers+house+bread',
  },
  {
    id: 'zepto',
    name: 'Zepto',
    ctaText: 'Order on Zepto →',
    image: brownBreadImg,
    link: 'https://www.zeptonow.com/search?query=bakers+house',
  },
  {
    id: 'swiggy',
    name: 'Swiggy Instamart',
    ctaText: 'Order on Instamart →',
    image: multigrainBreadImg,
    link: 'https://www.swiggy.com/instamart',
  },
  {
    id: 'bigbasket',
    name: 'BigBasket',
    ctaText: 'Order on BigBasket →',
    image: milkBreadImg,
    link: 'https://www.bigbasket.com',
  },
];

export default function WhereToBuy() {
  return (
    <section id="where-to-buy" className="py-16 sm:py-24 lg:py-36 bg-[#F7EFE5] border-t border-[#2E211A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] font-mono text-[#2E211A] font-bold block mb-2 sm:mb-3">
            Quick Commerce Dispatch
          </span>
          <h2 className="font-serif text-3xl sm:text-6xl font-normal text-[#2E211A]">
            Fresh Loaves Delivered in Minutes.
          </h2>
          <p className="mt-2 sm:mt-4 text-xs sm:text-lg text-[#2E211A] font-serif italic max-w-xl mx-auto font-normal">
            Click any platform photo below to launch direct ordering in your neighborhood.
          </p>
        </div>

        {/* 4 Direct Photo CTA Cards Grid — Strict 2 per row on Mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {PLATFORMS.map((platform) => (
            <a
              key={platform.id}
              href={platform.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-64 sm:h-96 rounded-2xl sm:rounded-3xl overflow-hidden border border-[#2E211A]/20 hover:border-[#2E211A] shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col justify-between p-3.5 sm:p-6 cursor-pointer"
            >
              {/* Photo Background */}
              <img
                src={platform.image}
                alt={platform.name}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E211A]/95 via-[#2E211A]/40 to-[#2E211A]/10" />

              {/* Top Right Arrow Indicator */}
              <div className="relative z-10 flex justify-end items-center">
                <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/20 text-white flex items-center justify-center backdrop-blur-xs group-hover:bg-white group-hover:text-[#2E211A] transition-colors shadow-xs">
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                </div>
              </div>

              {/* Bottom Content & Direct Launch CTA */}
              <div className="relative z-10 space-y-2 sm:space-y-4 text-white">
                <div>
                  <h3 className="font-serif text-lg sm:text-3xl font-normal leading-tight">
                    {platform.name}
                  </h3>
                </div>

                <div className="w-full py-2.5 sm:py-3.5 px-2 sm:px-4 bg-[#2E211A] text-white text-[9px] sm:text-xs uppercase tracking-[0.1em] sm:tracking-[0.15em] font-mono font-bold rounded-lg sm:rounded-xl text-center border border-white/30 group-hover:bg-white group-hover:text-[#2E211A] transition-all shadow-md">
                  {platform.ctaText}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
