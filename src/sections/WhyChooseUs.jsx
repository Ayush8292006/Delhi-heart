import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Flame, Bike, Armchair } from 'lucide-react';
import RevealHeading from '../components/RevealHeading';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Fresh Daily',
    description:
      'Dough kneaded and fillings prepped fresh in small batches throughout the day for clean, crisp flavour.',
  },
  {
    icon: Flame,
    title: 'Spicy Chutney Made In-House',
    description:
      'Slow-simmered roasted tomato, red chilli, and garlic chutney crafted in our own kitchen—bold and balanced.',
  },
  {
    icon: Bike,
    title: 'Quick Delivery',
    description:
      'Carefully sealed packaging designed to keep your momos steaming hot and fried bites crisp on arrival.',
  },
  {
    icon: Armchair,
    title: 'Cosy Dine-in',
    description:
      'Warm lighting, relaxed seating, and welcoming service—an easy neighbourhood spot for friends and family.',
  },
];

export default function WhyChooseUs() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="why-us"
      className="relative bg-cream text-charcoal jaali-pattern-light py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-maroon mb-3">
            <span className="w-6 h-[2px] bg-fire" />
            <span>Why Choose Us</span>
          </div>
          <RevealHeading
            as="h2"
            lines={['Street-Food Energy,', 'Café-Grade Care.']}
            className="font-display text-3xl sm:text-5xl font-bold leading-[1.1] text-charcoal"
          />
        </div>

        <div className="flex sm:hidden items-center justify-between text-[11px] uppercase tracking-[0.18em] text-maroon/75 font-semibold mb-3">
          <span>Swipe to explore</span>
          <span>&larr; &rarr;</span>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-3 no-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                whileHover={prefersReduced ? undefined : { y: -6 }}
                className="group w-[78vw] max-w-[290px] shrink-0 snap-center sm:w-auto sm:max-w-none p-6 sm:p-7 rounded-3xl bg-peach/70 hover:bg-peach border border-maroon/12 transition-colors shadow-[0_8px_24px_rgba(20,16,14,0.05)]"
              >
                <div className="w-12 h-12 rounded-2xl bg-charcoal text-turmeric flex items-center justify-center mb-5 group-hover:bg-fire group-hover:text-cream transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-charcoal">
                  {feat.title}
                </h3>
                <p className="mt-2.5 text-sm text-charcoal/75 leading-relaxed">
                  {feat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
