import React from 'react';
import MorningPairings from '../components/MorningPairings';

import whiteBreadImg from '../assets/white-bread.png';
import brownBreadImg from '../assets/brown-bread.png';
import multigrainBreadImg from '../assets/multigrain-bread.png';
import milkBreadImg from '../assets/milk-bread.png';
import heroBreadImg from '../assets/hero.png';

const BREADS = [
  {
    id: 'white-bread',
    name: 'White Bread',
    tagline: 'Soft. Fresh. Made for every morning.',
    description: 'Baking simplicity perfected over 50 years. Golden crust with a cloud-like interior crumb, baked fresh daily for classic morning toast and artisanal sandwiches.',
    specs: ['100% Fine Wheat Flour', '24-Hour Cold Fermentation', 'Featherlight Crumb'],
    image: whiteBreadImg,
    cardBg: 'bg-[#FFF9EE] border-[#F2E4CD]',
    imagePosition: 'right',
  },
  {
    id: 'brown-bread',
    name: 'Brown Bread',
    tagline: 'Wholesome. Balanced. Everyday goodness.',
    description: 'Slow-milled whole wheat flour blended with a delicate touch of raw honey. Earthy, aromatic, and packed with natural dietary fiber.',
    specs: ['Stone-Ground Whole Wheat', 'Natural Raw Honey', 'High Dietary Fiber'],
    image: brownBreadImg,
    cardBg: 'bg-[#F9EFE3] border-[#E8D4C0]',
    imagePosition: 'left',
  },
  {
    id: 'multigrain-bread',
    name: 'Multigrain Bread',
    tagline: 'Rich texture. Natural ingredients.',
    description: 'An artisanal blend of seven heirloom grains, toasted sunflower seeds, flaxseeds, and organic oats. Deep nutty flavor and exceptional crunchy crust.',
    specs: ['7 Ancient Grains', 'Sun-dried Sunflower & Flax', 'Rich Nutty Notes'],
    image: multigrainBreadImg,
    cardBg: 'bg-[#F6ECE0] border-[#E5D0B8]',
    imagePosition: 'right',
  },
  {
    id: 'milk-bread',
    name: 'Milk Bread',
    tagline: 'Light. Soft. Comforting.',
    description: 'Inspired by Japanese Shokupan technique using pure whole milk and sweet butter. Delivers an irresistibly pillowy structure that melts effortlessly.',
    specs: ['Pure Whole Farm Milk', 'Sweet Cream Butter', 'Melt-in-Mouth Texture'],
    image: milkBreadImg,
    cardBg: 'bg-[#FAF3E5] border-[#EAD3B9]',
    imagePosition: 'left',
  },
  {
    id: 'sourdough-loaf',
    name: 'Country Sourdough',
    tagline: 'Crisp crust. Wild yeast. Patiently aged.',
    description: 'Nurtured with our signature 50-year mother starter. 36-hour slow fermentation yielding a complex open crumb, tender chew, and signature woodfired blistered crust.',
    specs: ['50-Year Mother Culture', '36-Hour Wild Fermentation', 'Blistered Woodfired Crust'],
    image: heroBreadImg,
    cardBg: 'bg-[#F4E8D9] border-[#DFC7AF]',
    imagePosition: 'right',
  },
];

export default function CollectionPage({ onSelectBread }) {
  return (
    <div className="pt-32 pb-36 bg-[#F7EFE5] text-[#2B1B15] min-h-screen">
      {/* Distinct Warm Apricot-Caramel Page Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-20">
        <span className="text-xs uppercase tracking-[0.3em] font-mono text-[#8A4F2A] font-bold block mb-3">
          Dedicated Catalogue · 2026 Edition
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl font-normal text-[#2B1B15]">
          The Complete Bread Collection.
        </h1>
        <p className="mt-6 text-xl text-[#5C3D2E] font-serif italic max-w-2xl font-normal">
          Explore each of our signature loaves, complete with craft highlights, fermentation specs, and curated chef morning pairings.
        </p>
      </div>

      <div className="space-y-28 max-w-7xl mx-auto px-6 lg:px-12">
        {BREADS.map((bread) => {
          const isRight = bread.imagePosition === 'right';

          return (
            <article
              key={bread.id}
              className={`flex flex-col ${
                isRight ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } rounded-3xl border shadow-sm overflow-hidden ${bread.cardBg}`}
            >
              {/* Full Half-Screen Picture Container */}
              <div className="w-full lg:w-1/2 min-h-[420px] sm:min-h-[520px] relative overflow-hidden group">
                <img
                  src={bread.image}
                  alt={bread.name}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Copy & Specifications & Integrated Morning Pairings */}
              <div className="w-full lg:w-1/2 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-6">
                <div>
                  <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#2B1B15]">
                    {bread.name}
                  </h2>
                  <p className="font-serif italic text-2xl text-[#8A4F2A] mt-2 font-normal">
                    "{bread.tagline}"
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#2B1B15] font-sans leading-relaxed font-normal">
                  {bread.description}
                </p>

                {/* Specs */}
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#5C3D2E] block mb-2 font-bold">
                    Craft Highlights
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {bread.specs.map((spec, i) => (
                      <span key={i} className="text-xs font-mono px-3 py-1 rounded-full bg-[#FAF4E8] text-[#8A4F2A] border border-[#E5D7C5] font-semibold">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Integrated Morning Pairings */}
                <MorningPairings breadId={bread.id} />

                {/* CTA Redirect */}
                <div className="pt-2">
                  <button
                    onClick={() => onSelectBread(bread)}
                    className="w-full py-4 bg-[#8A4F2A] text-white text-xs uppercase tracking-[0.2em] font-mono font-bold rounded-xl hover:bg-[#6A3A1E] transition-colors flex items-center justify-center space-x-2 cursor-pointer shadow-sm"
                  >
                    <span>Order Loaf via Quick Commerce →</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
