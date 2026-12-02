import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!isInView || prefersReduced) {
      if (prefersReduced) setCount(value);
      return;
    }

    let start = 0;
    const duration = 1400;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (value - start) * eased);
      setCount(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function StatsBand() {
  return (
    <section
      aria-label="Delhi Heart Cafe highlights"
      className="relative bg-charcoal text-cream jaali-pattern-dark py-16 sm:py-20 border-y border-turmeric/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {siteConfig.stats.map((stat) => (
            <div
              key={stat.id}
              className="text-center lg:text-left border-l-0 lg:border-l border-cream/12 lg:pl-6 first:lg:border-l-0 first:lg:pl-0"
            >
              <p className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-turmeric leading-none">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2.5 text-sm sm:text-base font-medium text-cream/90">
                {stat.label}
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-cream/40">
                {stat.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
