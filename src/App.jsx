import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import OpeningPreloader from './components/OpeningPreloader';
import CursorFollower from './components/CursorFollower';
import Navbar from './components/Navbar';
import FloatingActions from './components/FloatingActions';

import Hero from './sections/Hero';
import MarqueeStrip from './sections/MarqueeStrip';
import OurStory from './sections/OurStory';
import SignatureMenu from './sections/SignatureMenu';
import MomoStory from './sections/MomoStory';
import WhyChooseUs from './sections/WhyChooseUs';
import OrderOptions from './sections/OrderOptions';
import StatsBand from './sections/StatsBand';
import Gallery from './sections/Gallery';
import Reviews from './sections/Reviews';
import VisitUs from './sections/VisitUs';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
    // Refresh ScrollTrigger measurements after intro completes
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  // Lenis Smooth Scroll synced with GSAP ScrollTrigger (respects prefers-reduced-motion)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Subtle 3% paper-grain texture overlay */}
      <div className="paper-grain" aria-hidden="true" />

      {/* Desktop-only soft orange cursor follower */}
      <CursorFollower />

      {/* First-load opening heart animation (sessionStorage) */}
      <OpeningPreloader onComplete={handleIntroComplete} />

      {/* 1. Navbar */}
      <Navbar introDone={introDone} />

      {/* Main Content */}
      <main id="main-content">
        {/* 2. Hero */}
        <Hero introDone={introDone} />

        {/* 3. Marquee Strip */}
        <MarqueeStrip />

        {/* 4. Our Story */}
        <OurStory />

        {/* 5. Signature Menu */}
        <SignatureMenu />

        {/* 6. Momo Story (GSAP ScrollTrigger pinned sequence) */}
        <MomoStory />

        {/* 7. Why Choose Us */}
        <WhyChooseUs />

        {/* 8. Order Options */}
        <OrderOptions />

        {/* 9. Stats Band (Charcoal) */}
        <StatsBand />

        {/* 10. Gallery with Lightbox */}
        <Gallery />

        {/* 11. Reviews Carousel */}
        <Reviews />

        {/* 12. Visit Us / Contact + Google Map */}
        <VisitUs />
      </main>

      {/* 13. Footer */}
      <Footer />

      {/* Floating WhatsApp/Call & Mobile Sticky Action Bar */}
      <FloatingActions />
    </MotionConfig>
  );
}
