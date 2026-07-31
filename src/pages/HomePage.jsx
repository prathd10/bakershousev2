import React from 'react';
import Hero from '../components/Hero';
import Collection from '../components/Collection';
import ParallaxSection from '../components/ParallaxSection';
import Heritage from '../components/Heritage';
import IngredientsBreakdown from '../components/IngredientsBreakdown';
import WhereToBuy from '../components/WhereToBuy';
import WholesaleCalculator from '../components/WholesaleCalculator';
import EditorialRitual from '../components/EditorialRitual';
import RetailPartners from '../components/RetailPartners';

export default function HomePage({ onSelectBread }) {
  return (
    <>
      {/* Hero Shutter Cover Panel */}
      <div className="relative z-30">
        <Hero />
      </div>

      {/* Collection Section Revealed Behind Shutter as it Lifts Up */}
      <div id="collection" className="relative z-20 bg-[#F7EFE5] -mt-[100vh]">
        <Collection onSelectBread={onSelectBread} />
      </div>

      {/* Parallax Interstitial ("Freshly Baked. Shared Every Day.") */}
      <div className="relative z-20">
        <ParallaxSection />
      </div>

      {/* Quick Commerce Dispatch Section (Placed Directly After Parallax) */}
      <div className="relative z-20 bg-[#F7EFE5]">
        <WhereToBuy />
      </div>

      {/* Pure Craft & 36-Hour Fermentation */}
      <div className="relative z-20 bg-[#F7EFE5]">
        <IngredientsBreakdown />
      </div>

      {/* Heritage & Five Decades Trust */}
      <div className="relative z-20">
        <Heritage />
      </div>

      {/* Wholesale Calculator & Configurator (#2E211A & Parallax Glass Card) */}
      <div className="relative z-20">
        <WholesaleCalculator />
      </div>

      {/* Normal Light Editorial Page (#F7EFE5) */}
      <div className="relative z-20">
        <EditorialRitual />
      </div>

      {/* Retail Partners & Wholesale Application (#2E211A & Parallax Glass Card) */}
      <div className="relative z-20">
        <RetailPartners />
      </div>
    </>
  );
}
