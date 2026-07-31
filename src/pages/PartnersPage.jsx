import React from 'react';
import WholesaleCalculator from '../components/WholesaleCalculator';
import RetailPartners from '../components/RetailPartners';

export default function PartnersPage() {
  return (
    <div className="pt-32 pb-24 bg-[#F3E8DB] text-[#231712] min-h-screen">
      {/* Distinct Soft Warm Almond Linen Page Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12 text-center max-w-3xl">
        <span className="text-xs uppercase tracking-[0.3em] font-mono text-[#6E472B] font-bold block mb-3">
          Wholesale & Retail Supply
        </span>
        <h1 className="font-serif text-5xl sm:text-7xl font-normal text-[#231712]">
          Bring Fresh Bread To Your Shelves.
        </h1>
        <p className="mt-6 text-xl text-[#5A3920] font-serif italic font-normal">
          Partner with Bakers House. Daily 05:30 AM fresh deliveries for boutique grocers, luxury hotels, specialty cafes, and quality distributors.
        </p>
      </div>

      <WholesaleCalculator />
      <RetailPartners />
    </div>
  );
}
