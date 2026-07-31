import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BreadDetailModal from './components/BreadDetailModal';

import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import IngredientsPage from './pages/IngredientsPage';
import PartnersPage from './pages/PartnersPage';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedBread, setSelectedBread] = useState(null);

  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Sync hash routes if applicable
    const handleHash = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (['collection', 'ingredients', 'partners'].includes(hash)) {
        setActivePage(hash);
      } else {
        setActivePage('home');
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);

    return () => {
      lenis.destroy();
      window.removeEventListener('hashchange', handleHash);
    };
  }, []);

  const handleNavigate = (page, sectionId) => {
    setActivePage(page);
    window.location.hash = page === 'home' ? '' : `/${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (sectionId) {
      setTimeout(() => {
        const elem = document.getElementById(sectionId);
        if (elem) elem.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7EFE5] text-[#2E211A] font-sans overflow-x-hidden selection:bg-[#2E211A] selection:text-white">
      {/* Dynamic Multi-Page Header */}
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      {/* Main Active Page View */}
      <main>
        {activePage === 'home' && (
          <HomePage onSelectBread={(bread) => setSelectedBread(bread)} />
        )}
        {activePage === 'collection' && (
          <CollectionPage onSelectBread={(bread) => setSelectedBread(bread)} />
        )}
        {activePage === 'ingredients' && (
          <IngredientsPage />
        )}
        {activePage === 'partners' && (
          <PartnersPage />
        )}
      </main>

      {/* Shared Editorial Footer */}
      <Footer />

      {/* Bread Quick Commerce Direct Modal */}
      {selectedBread && (
        <BreadDetailModal
          bread={selectedBread}
          onClose={() => setSelectedBread(null)}
        />
      )}
    </div>
  );
}
