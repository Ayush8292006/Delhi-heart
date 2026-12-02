import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ShoppingBag, UtensilsCrossed, MapPin } from 'lucide-react';
import { images } from '../config/images';
import { siteConfig } from '../config/siteConfig';

export default function Hero({ introDone }) {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-center bg-charcoal text-cream overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Background Hero Image with slow 1.15 -> 1 zoom & scroll parallax */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <motion.img
          src={images.storefrontHero.src}
          alt={images.storefrontHero.alt}
          loading="eager"
          decoding="sync"
          initial={prefersReduced ? { scale: 1 } : { scale: 1.15 }}
          animate={introDone ? { scale: 1 } : { scale: 1.15 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full object-cover object-center opacity-55"
        />
        {/* Warm editorial dark vignette for crisp contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/55"
        />
      </motion.div>

      {/* Subtle Floating Steam SVG Wisps over the hero image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[18%] hidden md:block z-10 opacity-45"
      >
        <svg viewBox="0 0 180 240" className="w-40 h-56 overflow-visible">
          <path
            d="M45 220 C25 170, 68 130, 42 75 C25 40, 52 20, 46 4"
            fill="none"
            stroke="#FFF6E8"
            strokeWidth="2"
            strokeLinecap="round"
            className="steam-wisp"
          />
          <path
            d="M95 230 C72 175, 118 125, 92 65 C76 32, 102 18, 96 0"
            fill="none"
            stroke="#F6B21B"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="steam-wisp steam-wisp-delay-1"
          />
          <path
            d="M142 215 C124 165, 162 125, 138 72 C126 42, 148 22, 140 8"
            fill="none"
            stroke="#FFF6E8"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="steam-wisp steam-wisp-delay-2"
          />
        </svg>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            {/* Location & Hindi Eyebrow */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cream/10 border border-cream/15 backdrop-blur-sm mb-6"
            >
              <span className="font-hindi text-sm text-turmeric">
                {siteConfig.brand.hindiName}
              </span>
              <span className="w-1 h-1 rounded-full bg-fire" />
              <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs uppercase tracking-[0.18em] text-cream/85 font-medium">
                <MapPin className="w-3.5 h-3.5 text-fire" />
                Krishna Nagar, Delhi
              </span>
            </motion.div>

            {/* Headline masked line-by-line */}
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-bold leading-[1.05] tracking-tight text-cream">
              {["Delhi's Heart,", 'Steamed to', 'Perfection.'].map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className={`block ${i === 2 ? 'text-turmeric italic font-semibold' : ''}`}
                    initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                    animate={
                      introDone
                        ? { y: '0%', opacity: 1 }
                        : { y: '105%', opacity: 0 }
                    }
                    transition={{
                      duration: 0.78,
                      delay: 0.25 + i * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Subtext */}
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.7, delay: 0.58 }}
              className="mt-6 text-base sm:text-lg text-cream/80 max-w-xl leading-relaxed"
            >
              Piping hot handmade momos, fiery in-house red chutney, wok-tossed
              chowmein, and warm café favourites—crafted with Old-Delhi street-food
              soul in the heart of Chander Nagar, Krishna Nagar.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.65, delay: 0.7 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#order-options"
                onClick={scrollTo('order-options')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-fire hover:bg-fire-dark text-cream font-semibold text-sm sm:text-base shadow-[0_12px_30px_rgba(242,107,29,0.35)] transition-all hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order Online</span>
              </a>

              <a
                href="#menu"
                onClick={scrollTo('menu')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-cream/10 hover:bg-cream/18 text-cream border border-cream/25 backdrop-blur-sm font-semibold text-sm sm:text-base transition-all hover:-translate-y-0.5"
              >
                <UtensilsCrossed className="w-4 h-4 text-turmeric" />
                <span>View Menu</span>
              </a>
            </motion.div>

            {/* Service Badges */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={introDone ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.85 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm uppercase tracking-[0.18em] text-cream/75"
            >
              {siteConfig.services.map((service, idx) => (
                <span key={service} className="inline-flex items-center gap-2.5">
                  {idx > 0 && (
                    <span className="w-1.5 h-1.5 rounded-full bg-turmeric" />
                  )}
                  <span>{service}</span>
                </span>
              ))}
            </motion.div>
          </div>

          {/* Rotating Circular Text Badge ("FRESH • HOT • DELHI STYLE •") */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.85 }}
            animate={
              introDone ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }
            }
            transition={{ duration: 0.8, delay: 0.75 }}
            className="hidden lg:flex lg:col-span-4 justify-end items-end pb-2"
          >
            <a
              href="#menu"
              onClick={scrollTo('menu')}
              aria-label="Explore our fresh Delhi style menu"
              className="group relative w-36 h-36 flex items-center justify-center rounded-full bg-charcoal/65 border border-turmeric/35 backdrop-blur-md hover:border-fire transition-colors"
            >
              <svg
                viewBox="0 0 120 120"
                className="w-32 h-32 animate-spin-slow"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="circleBadgePath"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text
                  fill="#F6B21B"
                  fontSize="9.8"
                  fontWeight="600"
                  letterSpacing="2.8"
                >
                  <textPath href="#circleBadgePath" startOffset="0%">
                    FRESH • HOT • DELHI STYLE • FRESH • HOT •
                  </textPath>
                </text>
              </svg>
              <span className="absolute w-11 h-11 rounded-full bg-fire text-cream flex items-center justify-center group-hover:scale-110 transition-transform">
                <ArrowDown className="w-4 h-4" />
              </span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.a
        href="#story"
        onClick={scrollTo('story')}
        aria-label="Scroll to Our Story"
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={introDone ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-cream/60 hover:text-turmeric transition-colors"
      >
        <span>Scroll</span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-3.5 h-3.5 text-turmeric" />
        </motion.span>
      </motion.a>
    </section>
  );
}
