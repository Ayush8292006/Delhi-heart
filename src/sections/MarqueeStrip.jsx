import { Sparkles } from 'lucide-react';

const ITEMS = [
  'Steamed',
  'Fried',
  'Tandoori',
  'Afghani',
  'Pan-Fried',
  'Kurkure',
  'Peri Peri',
];

export default function MarqueeStrip() {
  return (
    <div
      aria-label="Momo styles served at Delhi Heart Cafe"
      className="relative bg-maroon text-cream border-y border-turmeric/25 py-3.5 sm:py-4 overflow-hidden select-none"
    >
      <div className="animate-marquee">
        {[0, 1].map((trackIdx) => (
          <div
            key={trackIdx}
            aria-hidden={trackIdx === 1}
            className="flex items-center shrink-0"
          >
            {ITEMS.map((item) => (
              <div
                key={`${trackIdx}-${item}`}
                className="flex items-center shrink-0"
              >
                <span className="font-display text-lg sm:text-xl md:text-2xl font-medium tracking-wide px-5 sm:px-7">
                  {item}
                </span>
                <Sparkles className="w-3.5 h-3.5 text-turmeric shrink-0" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
