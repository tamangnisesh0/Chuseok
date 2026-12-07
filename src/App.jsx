import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DocumentarySection from './components/DocumentarySection';
import HistorySection from './components/HistorySection';
import GwiseongSection from './components/GwiseongSection';
import TraditionsSection from './components/TraditionsSection';
import SongpyeonSection from './components/SongpyeonSection';
import FoodsSection from './components/FoodsSection';
import HanbokSection from './components/HanbokSection';
import CultureSection from './components/CultureSection';
import ModernSection from './components/ModernSection';
import ConclusionSection from './components/ConclusionSection';
import ReferencesSection from './components/ReferencesSection';
import Footer from './components/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';

const OBSERVED_SECTION_MAP = {
  home: 'home',
  documentary: 'home',
  history: 'history',
  gwiseong: 'history',
  traditions: 'traditions',
  songpyeon: 'food',
  food: 'food',
  hanbok: 'culture',
  culture: 'culture',
  modern: 'modern',
  conclusion: 'modern',
  references: 'references',
};

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const videoRef = useRef(null);

  useScrollReveal();

  useEffect(() => {
    const ids = Object.keys(OBSERVED_SECTION_MAP);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const mapped = OBSERVED_SECTION_MAP[visible[0].target.id];
          if (mapped) setActiveSection(mapped);
        }
      },
      {
        rootMargin: '-32% 0px -52% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleWatchDocumentary = () => {
    const video = videoRef.current;
    if (video) {
      setTimeout(() => {
        video.focus({ preventScroll: true });
      }, 650);
    }
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        {/* LAYER 01 — EXPERIENCE */}
        <Hero onWatchDocumentary={handleWatchDocumentary} />
        <DocumentarySection ref={videoRef} />

        {/* LAYER 02 — EXPLORE */}
        <div className="layer-strip" aria-hidden="true">
          <div className="container layer-strip__inner">
            <span className="layer-strip__title">LAYER 02 — EXPLORE</span>
            <span>HISTORY · GWISEONG · TRADITIONS · CUISINE · HANBOK · FOLK CULTURE</span>
          </div>
        </div>

        <HistorySection />
        <GwiseongSection />
        <TraditionsSection />
        <SongpyeonSection />
        <FoodsSection />
        <HanbokSection />
        <CultureSection />

        {/* LAYER 03 — UNDERSTAND */}
        <div className="layer-strip layer-strip--beige" aria-hidden="true">
          <div className="container layer-strip__inner">
            <span className="layer-strip__title">LAYER 03 — UNDERSTAND</span>
            <span>MODERN CHUSEOK · ENDURING SPIRIT · ACADEMIC REFERENCES</span>
          </div>
        </div>

        <ModernSection />
        <ConclusionSection />
        <ReferencesSection />
      </main>

      <Footer />
    </div>
  );
}
