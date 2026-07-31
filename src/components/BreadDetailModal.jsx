import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ShieldCheck } from 'lucide-react';

const PLATFORMS = [
  { name: 'Blinkit', eta: '10 Mins', link: 'https://blinkit.com/s/?q=bakers+house+bread' },
  { name: 'Zepto', eta: '10 Mins', link: 'https://www.zeptonow.com/search?query=bakers+house' },
  { name: 'Swiggy Instamart', eta: '15 Mins', link: 'https://www.swiggy.com/instamart' },
  { name: 'BigBasket', eta: 'Morning Slot', link: 'https://www.bigbasket.com' },
];

export default function BreadDetailModal({ bread, onClose }) {
  if (!bread) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#2E211A]/80 backdrop-blur-xs"
        />

        {/* Modal Drawer Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-[#F7EFE5] w-full max-w-2xl rounded-3xl border border-[#2E211A]/20 shadow-2xl overflow-hidden z-10 text-[#2E211A]"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white text-[#2E211A] hover:bg-[#2E211A] hover:text-white transition-colors cursor-pointer border border-[#2E211A]/20 shadow-xs"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col md:flex-row">
            {/* Left Image */}
            <div className="w-full md:w-1/2 h-64 md:h-auto relative overflow-hidden bg-white">
              <img
                src={bread.image}
                alt={bread.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Details & Direct Quick Commerce Buttons */}
            <div className="w-full md:w-1/2 p-8 space-y-6 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#2E211A] font-bold block">
                  Quick Commerce Direct Redirect
                </span>
                <h3 className="font-serif text-3xl text-[#2E211A] font-normal">{bread.name}</h3>
                <p className="text-xs text-[#2E211A] font-sans leading-relaxed font-medium">
                  {bread.description}
                </p>
              </div>

              {/* Specs Pills */}
              <div className="flex flex-wrap gap-1.5">
                {bread.specs.map((spec, i) => (
                  <span
                    key={i}
                    className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white text-[#2E211A] border border-[#2E211A]/20 font-semibold"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              {/* Direct Redirect Platform Links */}
              <div className="space-y-3 pt-3 border-t border-[#2E211A]/20">
                <span className="text-[10px] uppercase tracking-widest font-mono text-[#2E211A] font-bold block">
                  Choose Partner Platform:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {PLATFORMS.map((platform) => (
                    <a
                      key={platform.name}
                      href={platform.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-white border border-[#2E211A]/20 hover:border-[#2E211A] hover:bg-[#2E211A] hover:text-white transition-all text-center flex flex-col items-center justify-center space-y-1 group"
                    >
                      <span className="font-sans font-bold text-xs">{platform.name}</span>
                      <span className="text-[10px] font-mono opacity-80 group-hover:opacity-100">
                        {platform.eta}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
