import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#2E211A] text-white pt-24 pb-12 border-t border-white/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-20 border-b border-white/20">
          {/* Column 1: Brand & Legacy */}
          <div className="md:col-span-5 space-y-6">
            <h3 className="font-serif text-3xl sm:text-4xl tracking-widest font-normal uppercase">
              Bakers House
            </h3>
            <p className="text-sm text-stone-200 font-sans leading-relaxed max-w-sm font-light">
              Crafting honest, zero-preservative everyday bread since 1974. Nurtured with pure unbleached grain and 50 years of master baking heritage.
            </p>
            <div className="text-xs font-mono tracking-widest text-white/80 uppercase">
              EST. 1974 · ARTISANAL BAKEHOUSE
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-white font-bold mb-4">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm font-serif italic text-stone-200">
              <li>
                <a href="#/collection" className="hover:text-white transition-colors">
                  Bread Collection
                </a>
              </li>
              <li>
                <a href="#/ingredients" className="hover:text-white transition-colors">
                  Pure Four Craft
                </a>
              </li>
              <li>
                <a href="#/partners" className="hover:text-white transition-colors">
                  Retail & Wholesale Partners
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Our 50-Year Heritage
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Commerce Availability */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-white font-bold mb-4">
              Order Online
            </h4>
            <p className="text-xs text-stone-200 font-sans leading-relaxed">
              Available for 10-minute delivery in major metropolitan zones via our quick-commerce partners.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href="https://blinkit.com/s/?q=bakers+house+bread"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-white text-[#2E211A] text-xs font-mono font-bold hover:bg-[#F7EFE5] transition-colors flex items-center space-x-1"
              >
                <span>Blinkit</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href="https://www.zeptonow.com/search?query=bakers+house"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-white text-[#2E211A] text-xs font-mono font-bold hover:bg-[#F7EFE5] transition-colors flex items-center space-x-1"
              >
                <span>Zepto</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href="https://www.swiggy.com/instamart"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-white text-[#2E211A] text-xs font-mono font-bold hover:bg-[#F7EFE5] transition-colors flex items-center space-x-1"
              >
                <span>Swiggy</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href="https://www.bigbasket.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-white text-[#2E211A] text-xs font-mono font-bold hover:bg-[#F7EFE5] transition-colors flex items-center space-x-1"
              >
                <span>BigBasket</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-stone-300 gap-4">
          <p>© {new Date().getFullYear()} BAKERS HOUSE. ALL RIGHTS RESERVED.</p>
          <p className="uppercase tracking-widest text-stone-400 font-bold">
            ARTISANAL BREAD · NOT AN E-COMMERCE SITE
          </p>
        </div>
      </div>
    </footer>
  );
}
