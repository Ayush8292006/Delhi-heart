import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';
import { images } from '../config/images';
import RevealHeading from '../components/RevealHeading';
import SmartImage from '../components/SmartImage';

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    step: '01',
    title: 'Dough',
    hindi: 'ताज़ा आटा',
    description:
      'Kneaded smooth and rolled paper-thin so every bite stays delicate without tearing under the steam.',
    image: images.storyDough,
  },
  {
    step: '02',
    title: 'Filling',
    hindi: 'मसालेदार भरावन',
    description:
      'Crisp finely chopped veggies, fresh ginger, garlic, and savoury house spices mixed in small batches.',
    image: images.storyFilling,
  },
  {
    step: '03',
    title: 'Folding',
    hindi: 'हाथ से मोड़ना',
    description:
      'Each parcel is hand-pleated to lock in juicy warmth and give every momo its signature crescent crest.',
    image: images.storyFolding,
  },
  {
    step: '04',
    title: 'Steaming',
    hindi: 'भाप में पकना',
    description:
      'Stacked over rolling steam—or kissed by the tandoor flame—until fragrant, glossy, and tender.',
    image: images.storySteaming,
  },
  {
    step: '05',
    title: 'Served',
    hindi: 'गरमा-गरम परोसना',
    description:
      'Plated piping hot with fiery Delhi-style red chilli chutney and cool dip, ready for your first bite.',
    image: images.storyServed,
  },
];

/**
 * MomoStory — GSAP ScrollTrigger pinned scroll sequence on desktop (lg+).
 * On mobile/tablet or prefers-reduced-motion, renders a clean interactive step showcase.
 */
export default function MomoStory() {
  const containerRef = useRef(null);
  const progressBarRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const st = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: () => `+=${STAGES.length * 420}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(
            STAGES.length - 1,
            Math.floor(self.progress * STAGES.length)
          );
          setActiveIndex(idx);
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleY(${Math.max(
              0.08,
              self.progress
            )})`;
          }
        },
      });

      return () => {
        st.kill();
      };
    });

    return () => mm.revert();
  }, [prefersReduced]);

  return (
    <section
      id="momo-story"
      ref={containerRef}
      className="relative bg-charcoal text-cream jaali-pattern-dark py-20 lg:py-0 lg:min-h-screen flex items-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 lg:py-16">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-turmeric mb-3">
              <span className="w-6 h-[2px] bg-fire" />
              <span>The Momo Craft</span>
            </div>
            <RevealHeading
              as="h2"
              lines={['Five Steps to', 'Steaming Perfection.']}
              className="font-display text-3xl sm:text-5xl font-bold leading-[1.08] text-cream"
            />
          </div>
          <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-cream/55 hidden lg:block">
            Scroll to explore the craft
          </p>
        </div>

        {/* Desktop & Mobile Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Left: Step List (Horizontal snap-scroll on mobile, vertical timeline on lg+) */}
          <div className="lg:col-span-6 relative lg:pl-8">
            <div className="flex lg:hidden items-center justify-between text-[11px] uppercase tracking-[0.18em] text-turmeric/80 font-semibold mb-3">
              <span>Swipe &amp; tap steps</span>
              <span>&larr; &rarr;</span>
            </div>

            {/* Desktop Vertical Progress Track */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-1.5 top-2 bottom-2 w-[2px] bg-cream/15 rounded-full overflow-hidden"
            >
              <div
                ref={progressBarRef}
                className="w-full h-full bg-fire origin-top transition-transform duration-300"
                style={{
                  transform: `scaleY(${(activeIndex + 1) / STAGES.length})`,
                }}
              />
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 -mx-4 px-4 pb-2 no-scrollbar lg:mx-0 lg:px-0 lg:pb-0 lg:overflow-visible lg:block lg:space-y-4">
              {STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-[78vw] max-w-[290px] shrink-0 snap-center lg:w-full lg:max-w-none text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 ${
                      isActive
                        ? 'bg-charcoal-light border-fire/60 shadow-[0_12px_32px_rgba(242,107,29,0.16)]'
                        : 'bg-transparent border-cream/10 hover:border-cream/25 opacity-65 hover:opacity-90'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${
                            isActive
                              ? 'bg-fire text-cream'
                              : 'bg-cream/10 text-turmeric'
                          }`}
                        >
                          {stage.step}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-cream">
                          {stage.title}
                        </h3>
                      </div>
                      <span className="font-hindi text-sm text-turmeric/90">
                        {stage.hindi}
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-xs sm:text-sm leading-relaxed transition-colors ${
                        isActive ? 'text-cream/85' : 'text-cream/60'
                      }`}
                    >
                      {stage.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Crossfading Editorial Image Stage */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/4.2] w-full rounded-3xl overflow-hidden border border-cream/15 bg-charcoal-light shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              {STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={stage.step}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-all duration-700 ease-out will-change-transform ${
                      isActive
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-105 z-0 pointer-events-none'
                    }`}
                  >
                    <SmartImage
                      src={stage.image.src}
                      alt={stage.image.alt}
                      className="w-full h-full"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent"
                    />
                  </div>
                );
              })}

              {/* Floating Step Caption */}
              <div className="absolute bottom-5 left-5 right-5 z-20 flex items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-turmeric font-semibold">
                    Step {STAGES[activeIndex].step} of 0{STAGES.length}
                  </span>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-cream mt-0.5">
                    {STAGES[activeIndex].title}
                  </p>
                </div>
                <span className="font-hindi text-lg sm:text-xl text-turmeric">
                  {STAGES[activeIndex].hindi}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
