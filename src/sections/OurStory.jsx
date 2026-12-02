import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Flame, Heart, Clock } from 'lucide-react';
import { images } from '../config/images';
import { siteConfig } from '../config/siteConfig';
import RevealHeading from '../components/RevealHeading';
import SmartImage from '../components/SmartImage';

const HIGHLIGHTS = [
  {
    icon: Flame,
    title: 'Old-Delhi Heat',
    text: 'Bold red chilli-garlic chutney slow-simmered in-house.',
  },
  {
    icon: Heart,
    title: 'Crafted Dil Se',
    text: 'Thin wrappers, generous fillings, pleated fresh every batch.',
  },
  {
    icon: Clock,
    title: 'Evening Hangout',
    text: 'Cosy Krishna Nagar café energy—minus the roadside rush.',
  },
];

export default function OurStory() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const parallaxSlow = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const parallaxFast = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative bg-cream text-charcoal jaali-pattern-light py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Story Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-maroon mb-4">
              <span className="w-6 h-[2px] bg-fire" />
              <span>Our Story</span>
            </div>

            <RevealHeading
              as="h2"
              lines={['Old-Delhi Street Soul,', 'Modern Café Warmth.']}
              className="font-display text-3xl sm:text-5xl font-bold leading-[1.1] tracking-tight text-charcoal"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="mt-6 text-base sm:text-lg text-charcoal/80 leading-relaxed"
            >
              Every true Delhi evening begins with a plate of{' '}
              <span className="italic font-display text-maroon font-semibold">
                garma-garam
              </span>{' '}
              momos and chutney that makes you reach for one more bite. At{' '}
              <strong className="font-semibold text-charcoal">
                {siteConfig.brand.name}
              </strong>{' '}
              on Bhagat Singh Road, we bring that unmistakable street-side punch
              into a warm, welcoming neighbourhood café—where bamboo steamers
              hiss, tandoori skewers char, and friends linger over chai and cold
              coffee.
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="mt-4 text-sm sm:text-base text-charcoal/70 leading-relaxed"
            >
              Whether you drop in for dine-in, swing by for kerbside pickup in
              Chander Nagar, or order home across Krishna Nagar, every plate
              leaves our kitchen fresh, hot, and full of heart.
            </motion.p>

            {/* 3 Story Highlights (Horizontal snap-scroll on mobile) */}
            <div className="mt-9 flex overflow-x-auto snap-x snap-mandatory gap-3.5 -mx-4 px-4 pb-2 no-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-3 sm:gap-4">
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.55, delay: 0.15 + idx * 0.08 }}
                    className="w-[74vw] max-w-[260px] shrink-0 snap-start sm:w-auto sm:max-w-none p-4 rounded-2xl bg-peach/70 border border-maroon/10"
                  >
                    <span className="w-9 h-9 rounded-xl bg-charcoal text-turmeric flex items-center justify-center mb-3">
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3 className="font-display text-base font-bold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-charcoal/75 leading-relaxed">
                      {item.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Parallax Editorial Image Collage with Clip-Path Reveal */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-center">
              {/* Main Storefront / Café Warmth Slot */}
              <motion.div
                style={prefersReduced ? undefined : { y: parallaxSlow }}
                initial={
                  prefersReduced
                    ? false
                    : { clipPath: 'inset(12% 0% 12% 0% round 24px)', opacity: 0 }
                }
                whileInView={{
                  clipPath: 'inset(0% 0% 0% 0% round 24px)',
                  opacity: 1,
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="col-span-7 relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(20,16,14,0.14)] border border-charcoal/10"
              >
                <SmartImage
                  src={images.storefrontAbout.src}
                  alt={images.storefrontAbout.alt}
                  className="aspect-[3/4] w-full"
                />
                <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-xl bg-charcoal/80 backdrop-blur-sm text-cream text-[11px] flex items-center justify-between">
                  <span className="font-hindi text-turmeric">
                    {siteConfig.brand.hindiName}
                  </span>
                  <span className="uppercase tracking-wider text-cream/75">
                    Bhagat Singh Rd
                  </span>
                </div>
              </motion.div>

              {/* Stacked Secondary Food Frames */}
              <motion.div
                style={prefersReduced ? undefined : { y: parallaxFast }}
                className="col-span-5 flex flex-col gap-4"
              >
                <motion.div
                  initial={
                    prefersReduced
                      ? false
                      : { clipPath: 'inset(0% 0% 18% 0% round 20px)', opacity: 0 }
                  }
                  whileInView={{
                    clipPath: 'inset(0% 0% 0% 0% round 20px)',
                    opacity: 1,
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl overflow-hidden shadow-lg border border-charcoal/10"
                >
                  <SmartImage
                    src={images.steamedBamboo.src}
                    alt={images.steamedBamboo.alt}
                    className="aspect-square w-full"
                  />
                </motion.div>

                <motion.div
                  initial={
                    prefersReduced
                      ? false
                      : { clipPath: 'inset(18% 0% 0% 0% round 20px)', opacity: 0 }
                  }
                  whileInView={{
                    clipPath: 'inset(0% 0% 0% 0% round 20px)',
                    opacity: 1,
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl overflow-hidden shadow-lg border border-charcoal/10"
                >
                  <SmartImage
                    src={images.handsHoldingMomos.src}
                    alt={images.handsHoldingMomos.alt}
                    className="aspect-[4/3] w-full"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
