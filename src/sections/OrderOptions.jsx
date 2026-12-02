import { motion, useReducedMotion } from 'framer-motion';
import {
  UtensilsCrossed,
  Car,
  Bike,
  ExternalLink,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../config/siteConfig';
import RevealHeading from '../components/RevealHeading';

const OPTIONS = [
  {
    id: 'dine-in',
    icon: UtensilsCrossed,
    badge: 'At Bhagat Singh Rd',
    title: 'Dine-In',
    description:
      'Pull up a chair in our warm Krishna Nagar café. Enjoy momos straight from the bamboo steamer and tandoor alongside hot chai or cold coffee.',
    ctaLabel: 'Get Directions',
    ctaHref: siteConfig.address.directionsUrl,
    external: true,
    ctaIcon: MapPin,
  },
  {
    id: 'pickup',
    icon: Car,
    badge: 'Zero Wait',
    title: 'Kerbside Pickup',
    description:
      'Passing through Chander Nagar? Send your order ahead on WhatsApp or call us, and collect your piping hot bags right at the café entrance.',
    ctaLabel: 'WhatsApp for Pickup',
    ctaHref: getWhatsAppUrl(
      'Hi Delhi Heart Cafe! I would like to place a Kerbside Pickup order.'
    ),
    external: true,
    ctaIcon: MessageCircle,
  },
  {
    id: 'delivery',
    icon: Bike,
    badge: 'Hot to Your Door',
    title: 'Home Delivery',
    description:
      'Craving spicy momos and wok-tossed chowmein at home? Order online for quick, spill-safe delivery across Krishna Nagar and nearby areas.',
    ctaLabel: 'Order Online',
    ctaHref: '#visit',
    external: false,
    ctaIcon: ExternalLink,
    showAggregators: true,
  },
];

export default function OrderOptions() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="order-options"
      className="relative bg-peach/75 text-charcoal py-20 sm:py-28 border-t border-maroon/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-maroon mb-3">
              <span className="w-6 h-[2px] bg-fire" />
              <span>How to Enjoy</span>
            </div>
            <RevealHeading
              as="h2"
              lines={['Dine-In, Kerbside Pickup', 'or Delivery.']}
              className="font-display text-3xl sm:text-5xl font-bold leading-[1.1] text-charcoal"
            />
          </div>
          <p className="text-sm sm:text-base text-charcoal/75 max-w-md">
            Three effortless ways to get your Delhi Heart Cafe fix—fresh, hot,
            and always packed with our signature chutneys.
          </p>
        </div>

        <div className="flex lg:hidden items-center justify-between text-[11px] uppercase tracking-[0.18em] text-maroon/75 font-semibold mb-3">
          <span>Swipe options</span>
          <span>&larr; &rarr;</span>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-3 no-scrollbar lg:mx-0 lg:px-0 lg:pb-0 lg:overflow-visible lg:grid lg:grid-cols-3 lg:gap-6">
          {OPTIONS.map((opt, idx) => {
            const Icon = opt.icon;
            const CtaIcon = opt.ctaIcon;
            return (
              <motion.div
                key={opt.id}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                whileHover={prefersReduced ? undefined : { y: -6 }}
                className="w-[84vw] max-w-[340px] shrink-0 snap-center lg:w-auto lg:max-w-none flex flex-col justify-between p-7 sm:p-8 rounded-3xl bg-cream border border-charcoal/10 shadow-[0_12px_32px_rgba(20,16,14,0.06)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span className="w-13 h-13 rounded-2xl bg-charcoal text-turmeric flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </span>
                    <span className="px-3 py-1 rounded-full bg-peach text-maroon text-[11px] font-semibold uppercase tracking-wider">
                      {opt.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-charcoal">
                    {opt.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-charcoal/75 leading-relaxed">
                    {opt.description}
                  </p>
                </div>

                <div className="mt-8 space-y-3">
                  <a
                    href={opt.ctaHref}
                    target={opt.external ? '_blank' : undefined}
                    rel={opt.external ? 'noopener noreferrer' : undefined}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full text-sm font-semibold transition-all ${
                      opt.id === 'delivery'
                        ? 'bg-fire hover:bg-fire-dark text-cream shadow-md'
                        : 'bg-charcoal hover:bg-maroon text-cream'
                    }`}
                  >
                    <CtaIcon className="w-4 h-4" />
                    <span>{opt.ctaLabel}</span>
                  </a>

                  {opt.showAggregators && (
                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <a
                        href={siteConfig.links.zomatoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-peach hover:bg-peach-deep text-maroon text-xs font-semibold border border-maroon/15 transition-colors"
                      >
                        <span>Zomato</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <a
                        href={siteConfig.links.swiggyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-peach hover:bg-peach-deep text-charcoal text-xs font-semibold border border-charcoal/15 transition-colors"
                      >
                        <span>Swiggy</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-charcoal/55">
          * Zomato, Swiggy, and WhatsApp links are editable placeholders in{' '}
          <code className="px-1.5 py-0.5 rounded bg-cream text-maroon font-mono text-[11px]">
            src/config/siteConfig.js
          </code>
          .
        </p>
      </div>
    </section>
  );
}
