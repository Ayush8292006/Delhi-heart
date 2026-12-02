import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Flame, ShoppingBag } from 'lucide-react';
import { menuCategories, menuItems } from '../data/menuData';
import { images } from '../config/images';
import RevealHeading from '../components/RevealHeading';
import SmartImage from '../components/SmartImage';

function VegNonVegMark({ veg }) {
  return (
    <span
      title={veg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={veg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex items-center justify-center w-4 h-4 rounded-[3px] border-[1.5px] shrink-0 ${
        veg ? 'border-emerald-700' : 'border-maroon'
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          veg ? 'bg-emerald-700' : 'bg-maroon'
        }`}
      />
    </span>
  );
}

function SpiceIndicator({ level }) {
  const prefersReduced = useReducedMotion();
  if (!level || level <= 0) return null;

  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`Spice level ${level} out of 3`}
      title={`Spice level: ${level}/3`}
    >
      {[1, 2, 3].map((idx) => {
        const active = idx <= level;
        return (
          <motion.span
            key={idx}
            initial={prefersReduced ? false : { scale: 0.4, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: idx * 0.08, duration: 0.35 }}
          >
            <Flame
              className={`w-3.5 h-3.5 ${
                active
                  ? 'text-fire fill-fire'
                  : 'text-charcoal/20'
              }`}
            />
          </motion.span>
        );
      })}
    </div>
  );
}

export default function SignatureMenu() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);
  const prefersReduced = useReducedMotion();

  const filteredItems = menuItems.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section
      id="menu"
      className="relative bg-peach/65 text-charcoal py-20 sm:py-28 lg:py-32 border-t border-maroon/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-maroon mb-3">
              <span className="w-6 h-[2px] bg-fire" />
              <span>Signature Menu</span>
            </div>
            <RevealHeading
              as="h2"
              lines={['Fresh From the Steamer', '& Wok.']}
              className="font-display text-3xl sm:text-5xl font-bold leading-[1.1] text-charcoal"
            />
          </div>

          <p className="text-sm sm:text-base text-charcoal/75 max-w-md leading-relaxed">
            From delicate steamed plates to smoky tandoori and creamy Afghani
            batches—paired with rolls, street chowmein, and chilled café drinks.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8 sm:mb-10"
        >
          {menuCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-cream'
                    : 'text-charcoal/75 bg-cream/80 hover:bg-cream border border-charcoal/10'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="menu-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-charcoal shadow-md -z-0"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile Swipe Hint */}
        <div className="flex sm:hidden items-center justify-between text-[11px] uppercase tracking-[0.18em] text-maroon/75 font-semibold mb-3">
          <span>Swipe cards</span>
          <span>&larr; &rarr;</span>
        </div>

        {/* Animated Menu Grid (Horizontal snap-scroll on mobile, grid on sm+) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: 'easeOut' }}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-4 no-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6"
          >
            {filteredItems.map((item, idx) => {
              const imgObj = images[item.imageKey] || images.steamedVeg;
              return (
                <motion.article
                  key={item.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  whileHover={
                    prefersReduced
                      ? undefined
                      : { y: -6, rotateZ: idx % 2 === 0 ? -0.6 : 0.6 }
                  }
                  className="group w-[80vw] max-w-[300px] shrink-0 snap-center sm:w-auto sm:max-w-none flex flex-col bg-cream rounded-3xl overflow-hidden border border-charcoal/10 shadow-[0_10px_30px_rgba(20,16,14,0.06)] hover:shadow-[0_18px_40px_rgba(163,32,27,0.14)] transition-shadow"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <SmartImage
                      src={imgObj.src}
                      alt={item.name}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-108 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-cream/92 backdrop-blur-sm border border-charcoal/10 flex items-center gap-1.5 text-[11px] font-semibold text-charcoal">
                        <VegNonVegMark veg={item.veg} />
                        <span>{item.veg ? 'Veg' : 'Non-Veg'}</span>
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-lg font-bold text-charcoal leading-snug group-hover:text-maroon transition-colors">
                          {item.name}
                        </h3>
                      </div>
                      <p className="mt-2 text-xs sm:text-sm text-charcoal/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-charcoal/10 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-display text-lg font-bold text-maroon">
                          {item.price}
                        </span>
                        <SpiceIndicator level={item.spiceLevel} />
                      </div>

                      <a
                        href="#order-options"
                        onClick={(e) => {
                          e.preventDefault();
                          document
                            .getElementById('order-options')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        aria-label={`Order ${item.name}`}
                        className="w-9 h-9 rounded-full bg-peach hover:bg-fire text-charcoal hover:text-cream flex items-center justify-center transition-colors"
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Editable Placeholder Note */}
        <p className="mt-8 text-center text-xs text-charcoal/55">
          * Sample menu items &amp; prices (₹XXX) are editable placeholders in{' '}
          <code className="px-1.5 py-0.5 rounded bg-cream text-maroon font-mono text-[11px]">
            src/data/menuData.js
          </code>
          .
        </p>
      </div>
    </section>
  );
}
