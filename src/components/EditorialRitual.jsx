import React from 'react';

export default function EditorialRitual() {
  return (
    <section className="py-28 lg:py-40 bg-[#F7EFE5] text-[#2E211A] border-t border-[#2E211A]/20 flex items-center justify-center">
      <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center space-y-8">
        <span className="text-xs uppercase tracking-[0.3em] font-mono text-[#2E211A] font-bold block">
          The Everyday Ritual
        </span>

        <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-[#2E211A] leading-[1.15]">
          "Baking is a daily conversation between grain, water, and heat. We deliver that ritual fresh every morning."
        </h2>

        <p className="text-base sm:text-xl text-[#2E211A]/80 font-serif italic max-w-2xl mx-auto font-normal leading-relaxed">
          Crafted for slow mornings, quiet toasts, and honest meals shared with the people you care about most.
        </p>
      </div>
    </section>
  );
}
