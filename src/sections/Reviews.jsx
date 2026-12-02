import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import RevealHeading from '../components/RevealHeading';

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();
  const reviews = siteConfig.reviews;

  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [paused, prefersReduced, reviews.length]);

  const current = reviews[index];

  return (
    <section
      id="reviews"
      className="relative bg-peach/75 text-charcoal py-20 sm:py-28 border-t border-maroon/10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-maroon mb-3">
            <span className="w-6 h-[2px] bg-fire" />
            <span>Guest Love</span>
            <span className="w-6 h-[2px] bg-fire" />
          </div>
          <RevealHeading
            as="h2"
            lines={['What Krishna Nagar', 'Is Saying.']}
            className="font-display text-3xl sm:text-5xl font-bold leading-[1.1] text-charcoal"
          />
        </div>

        {/* Carousel Card */}
        <div className="relative bg-cream rounded-3xl p-7 sm:p-12 border border-charcoal/10 shadow-[0_18px_45px_rgba(20,16,14,0.08)]">
          <Quote
            aria-hidden="true"
            className="w-10 h-10 text-fire/25 mb-4 mx-auto"
          />

          <div className="min-h-[190px] sm:min-h-[170px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReduced ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, x: -24 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="text-center max-w-2xl mx-auto"
              >
                {/* Stars */}
                <div
                  className="flex items-center justify-center gap-1 mb-5"
                  aria-label={`${current.rating} out of 5 stars`}
                >
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-turmeric fill-turmeric"
                    />
                  ))}
                </div>

                <blockquote className="font-display text-xl sm:text-2xl font-medium text-charcoal leading-relaxed">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="mt-6">
                  <p className="font-semibold text-charcoal text-sm sm:text-base">
                    {current.name}{' '}
                    <span className="text-charcoal/50 font-normal">
                      — {current.area}
                    </span>
                  </p>
                  <p className="text-xs text-maroon mt-0.5">
                    {current.orderNote}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 pt-6 border-t border-charcoal/10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() =>
                setIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
              }
              aria-label="Previous review"
              className="p-2.5 rounded-full bg-peach hover:bg-fire text-charcoal hover:text-cream transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {reviews.map((rev, i) => (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View review ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? 'w-7 bg-fire' : 'w-2 bg-charcoal/20 hover:bg-charcoal/40'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIndex((prev) => (prev + 1) % reviews.length)}
              aria-label="Next review"
              className="p-2.5 rounded-full bg-peach hover:bg-fire text-charcoal hover:text-cream transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-charcoal/55">
          * Sample guest reviews are editable placeholders in{' '}
          <code className="px-1.5 py-0.5 rounded bg-cream text-maroon font-mono text-[11px]">
            src/config/siteConfig.js
          </code>
          .
        </p>
      </div>
    </section>
  );
}
