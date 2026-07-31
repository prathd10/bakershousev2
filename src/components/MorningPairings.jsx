import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils } from 'lucide-react';

const PAIRINGS_DATA = {
  'white-bread': [
    {
      title: 'Cultured Butter & Maldon Salt',
      style: 'The Morning Classic',
      description: 'Thickly sliced toast slathered with cold-churned French butter and flaky Maldon sea salt.',
      flavors: ['Creamy', 'Flaky Salt', 'Warm Toast'],
    },
    {
      title: 'Garlic Confit & Fresh Ricotta',
      style: 'Savory Toast',
      description: 'Lightly grilled white slice topped with slow-roasted garlic cloves, fresh sheep milk ricotta, and black pepper.',
      flavors: ['Rich Garlic', 'Mild Milk', 'Cracked Pepper'],
    },
  ],
  'brown-bread': [
    {
      title: 'Avocado, Olive Oil & Chili Flakes',
      style: 'Wholesome Brunch',
      description: 'Toasted whole wheat slice with smashed Hass avocado, extra virgin olive oil, and crushed Aleppo pepper.',
      flavors: ['Nutty Grains', 'Silky Avocado', 'Gentle Heat'],
    },
    {
      title: 'Aged Cheddar & Wild Thyme Honey',
      style: 'Sweet & Sharp',
      description: 'Warm toasted brown bread with melted 18-month sharp cheddar drizzle with raw thyme honey.',
      flavors: ['Sharp Cheese', 'Aromatic Honey', 'Earthy Crust'],
    },
  ],
  'multigrain-bread': [
    {
      title: 'Almond Butter & Caramelized Figs',
      style: 'Nutritious Energy',
      description: 'Dense seed-crusted slice topped with stone-ground almond butter, fresh fig slices, and chia seeds.',
      flavors: ['Toasted Seeds', 'Sweet Fig', 'Creamy Almond'],
    },
    {
      title: 'Smoked Salmon & Dill Cream Cheese',
      style: 'Artisanal Lunch',
      description: 'Lightly toasted multigrain slice layered with wild Atlantic salmon, fresh dill, and caperberries.',
      flavors: ['Smoked Seafood', 'Fresh Herbs', 'Crusted Crunch'],
    },
  ],
  'milk-bread': [
    {
      title: 'French Toast & Grade-A Maple Syrup',
      style: 'Decadent Breakfast',
      description: 'Thick milk bread slice dipped in vanilla egg custard, pan-seared in sweet butter, drizzled with Vermont maple syrup.',
      flavors: ['Pillowy Soft', 'Vanilla Custard', 'Rich Maple'],
    },
    {
      title: 'Condensed Milk & Melted Butter',
      style: 'Shokupan Style',
      description: 'Warm pulled milk bread slice lightly toasted and finished with sweet condensed milk drizzle.',
      flavors: ['Sweet Milk', 'Silky Crumb', 'Golden Crust'],
    },
  ],
  'sourdough-loaf': [
    {
      title: 'Roasted Tomato & Basil Pesto',
      style: 'Hearth Pairings',
      description: 'Blistered sourdough slice rubbed with garlic, topped with slow-roasted vine tomatoes and pesto.',
      flavors: ['Tangy Starter', 'Juicy Tomato', 'Herbaceous Pesto'],
    },
    {
      title: 'Bone Marrow & Parsley Butter',
      style: 'Bistro Classic',
      description: 'Charred hearth sourdough paired with roasted bone marrow butter and sea salt.',
      flavors: ['Woodfired Blister', 'Rich Marrow', 'Bright Parsley'],
    },
  ],
};

export default function MorningPairings({ breadId }) {
  const pairings = PAIRINGS_DATA[breadId] || PAIRINGS_DATA['white-bread'];
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="bg-[#FAF4E8] p-6 sm:p-8 rounded-2xl border border-[#2E211A]/20 mt-6 text-[#2E211A]">
      <div className="flex items-center justify-between border-b border-[#2E211A]/20 pb-4 mb-6">
        <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#2E211A] font-bold">
          <Utensils className="w-4 h-4 text-[#2E211A]" />
          <span>Curated Morning Pairings</span>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#2E211A]/70 font-semibold">
          Chef Notes
        </span>
      </div>

      {/* Tabs */}
      <div className="flex space-x-3 mb-6">
        {pairings.map((pairing, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider font-semibold transition-all cursor-pointer ${
              activeTab === index
                ? 'bg-[#2E211A] text-white shadow-xs'
                : 'bg-white text-[#2E211A] border border-[#2E211A]/20 hover:bg-[#F7EFE5]'
            }`}
          >
            {pairing.style}
          </button>
        ))}
      </div>

      {/* Pairing Active Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="space-y-3"
        >
          <h4 className="font-serif text-2xl text-[#2E211A] font-medium">
            {pairings[activeTab].title}
          </h4>
          <p className="text-xs sm:text-sm text-[#2E211A] font-sans leading-relaxed font-normal">
            {pairings[activeTab].description}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {pairings[activeTab].flavors.map((flavor, i) => (
              <span
                key={i}
                className="text-[10px] font-mono uppercase px-3 py-1 rounded-full bg-white text-[#2E211A] border border-[#2E211A]/30 font-semibold"
              >
                {flavor}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
