import React from 'react';
import IngredientsBreakdown from '../components/IngredientsBreakdown';
import Heritage from '../components/Heritage';

export default function IngredientsPage() {
  return (
    <div className="pt-32 pb-24 bg-[#F0F6EE] text-[#1E2B20] min-h-screen">
      {/* Distinct Soft Warm Sage-Grain Page Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16 text-center max-w-3xl">
        <span className="text-xs uppercase tracking-[0.3em] font-mono text-[#2D5233] font-bold block mb-3">
          Pure Four Philosophy · Field Sourcing
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl font-normal text-[#1E2B20]">
          Unbleached Grain. Pristine Water. Time.
        </h1>
        <p className="mt-6 text-xl text-[#3D5C43] font-serif italic font-normal">
          We reject chemical softeners, artificial dough conditioners, and synthetic preservatives. Discover our 4 natural pillars and 36-hour fermentation cycle.
        </p>
      </div>

      <IngredientsBreakdown />
      <Heritage />
    </div>
  );
}
