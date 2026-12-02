import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

const SESSION_KEY = 'dhc_intro_seen_v1';
const BRAND_LETTERS = siteConfig.brand.name.split('');

/**
 * OpeningPreloader — Plays once per session via sessionStorage.
 * 1. Charcoal screen; glowing Fire Orange heart draws SVG stroke, then fills softly.
 * 2. Steam wisps rise from the heart; "Delhi Heart Cafe" reveals letter by letter
 *    with "दिल्ली हार्ट कैफे" fading in below.
 * 3. Heart scales up to fill screen with a warm cream wipe to reveal the hero.
 * Total duration ~3.2s, with tap-to-skip.
 */
export default function OpeningPreloader({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState('init'); // init | play | wipe | done

  useEffect(() => {
    const alreadySeen =
      typeof window !== 'undefined' && sessionStorage.getItem(SESSION_KEY) === '1';

    if (alreadySeen || prefersReduced) {
      setPhase('done');
      onComplete?.();
      return;
    }

    setPhase('play');
    document.body.style.overflow = 'hidden';

    const wipeTimer = setTimeout(() => {
      setPhase('wipe');
    }, 2350);

    const endTimer = setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, '1');
      document.body.style.overflow = '';
      setPhase('done');
      onComplete?.();
    }, 3250);

    return () => {
      clearTimeout(wipeTimer);
      clearTimeout(endTimer);
      document.body.style.overflow = '';
    };
  }, [prefersReduced, onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem(SESSION_KEY, '1');
    document.body.style.overflow = '';
    setPhase('done');
    onComplete?.();
  };

  if (phase === 'done' || phase === 'init') return null;

  return (
    <AnimatePresence>
      <motion.div
        key="preloader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        onClick={handleSkip}
        role="dialog"
        aria-label="Delhi Heart Cafe intro animation"
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-charcoal text-cream overflow-hidden cursor-pointer select-none"
      >
        {/* Subtle warm radial glow behind the heart */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 0.35, scale: 1.1 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="absolute w-72 h-72 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(242,107,29,0.55) 0%, rgba(163,32,27,0.18) 50%, rgba(20,16,14,0) 75%)',
          }}
        />

        {/* Heart + Steam SVG */}
        <div className="relative flex flex-col items-center">
          {/* Rising steam wisps above heart */}
          <svg
            viewBox="0 0 120 44"
            className="w-24 h-10 -mb-2 overflow-visible"
            aria-hidden="true"
          >
            {[
              { d: 'M36 40 C30 28, 42 18, 35 6', delay: 0.85 },
              { d: 'M60 42 C54 26, 66 16, 60 2', delay: 0.98 },
              { d: 'M84 40 C78 28, 90 18, 83 6', delay: 1.1 },
            ].map((wisp, idx) => (
              <motion.path
                key={idx}
                d={wisp.d}
                fill="none"
                stroke="#FFF6E8"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0, y: 8 }}
                animate={{ pathLength: 1, opacity: [0, 0.7, 0.45], y: -6 }}
                transition={{
                  duration: 1.25,
                  delay: wisp.delay,
                  ease: 'easeOut',
                }}
              />
            ))}
          </svg>

          {/* Glowing Orange Heart Drawing + Fill */}
          <svg
            viewBox="0 0 100 92"
            className="w-24 h-24 sm:w-28 sm:h-28 overflow-visible drop-shadow-[0_0_24px_rgba(242,107,29,0.45)]"
            aria-hidden="true"
          >
            {/* Soft Fill */}
            <motion.path
              d="M50 84 C50 84 10 58 10 31 C10 17.5 20.5 8 33 8 C41.2 8 46.8 12.6 50 18.4 C53.2 12.6 58.8 8 67 8 C79.5 8 90 17.5 90 31 C90 58 50 84 50 84 Z"
              fill="#F26B1D"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              transition={{ duration: 0.65, delay: 0.72, ease: 'easeOut' }}
            />
            {/* Glowing Stroke */}
            <motion.path
              d="M50 84 C50 84 10 58 10 31 C10 17.5 20.5 8 33 8 C41.2 8 46.8 12.6 50 18.4 C53.2 12.6 58.8 8 67 8 C79.5 8 90 17.5 90 31 C90 58 50 84 50 84 Z"
              fill="none"
              stroke="#F6B21B"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          {/* Letter-by-letter Brand Title */}
          <div className="mt-5 flex flex-wrap justify-center px-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-cream">
            {BRAND_LETTERS.map((char, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: 0.95 + idx * 0.038,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={char === ' ' ? 'w-2.5 sm:w-3.5' : 'inline-block'}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </div>

          {/* Hindi Name Fade-in */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.55, ease: 'easeOut' }}
            className="mt-2 font-hindi text-xl sm:text-2xl text-turmeric tracking-wide"
          >
            {siteConfig.brand.hindiName}
          </motion.p>
        </div>

        {/* Expanding Warm Cream Heart Wipe */}
        {phase === 'wipe' && (
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.1, opacity: 1 }}
            animate={{ scale: 36, opacity: 1 }}
            transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 m-auto w-24 h-24 flex items-center justify-center pointer-events-none z-20"
          >
            <svg viewBox="0 0 100 92" className="w-full h-full">
              <path
                d="M50 84 C50 84 10 58 10 31 C10 17.5 20.5 8 33 8 C41.2 8 46.8 12.6 50 18.4 C53.2 12.6 58.8 8 67 8 C79.5 8 90 17.5 90 31 C90 58 50 84 50 84 Z"
                fill="#FFF6E8"
              />
            </svg>
          </motion.div>
        )}

        {/* Tap to skip */}
        <button
          type="button"
          onClick={handleSkip}
          className="fixed bottom-7 right-7 z-30 text-xs uppercase tracking-[0.2em] text-cream/65 hover:text-turmeric transition-colors px-3 py-1.5 rounded-full border border-cream/20"
        >
          Tap anywhere to skip
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
