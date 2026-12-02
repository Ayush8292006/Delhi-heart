import { Heart, Instagram, Facebook, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'The Momo Craft', href: '#momo-story' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit Us', href: '#visit' },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream border-t border-cream/10 pt-16 pb-36 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-cream/10">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-full bg-fire/20 border border-fire/40 flex items-center justify-center">
                <Heart className="w-5 h-5 text-fire fill-fire" />
              </span>
              <div>
                <span className="block font-display text-2xl font-bold tracking-tight">
                  {siteConfig.brand.name}
                </span>
                <span className="block font-hindi text-sm text-turmeric">
                  {siteConfig.brand.hindiName}
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm text-cream/70 max-w-sm leading-relaxed">
              {siteConfig.brand.tagline} Old-Delhi street-food soul, served hot
              for dine-in, kerbside pickup, and delivery in Krishna Nagar.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteConfig.links.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-charcoal-light border border-cream/15 hover:border-fire hover:text-fire flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.links.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-charcoal-light border border-cream/15 hover:border-fire hover:text-fire flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.22em] text-turmeric font-semibold mb-4">
              Explore
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5 text-sm text-cream/75">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-turmeric transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div className="md:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.22em] text-turmeric font-semibold mb-4">
              Visit the Café
            </h3>
            <div className="space-y-3 text-sm text-cream/75">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-fire shrink-0 mt-1" />
                <span>{siteConfig.address.full}</span>
              </p>
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-turmeric transition-colors"
              >
                <Phone className="w-4 h-4 text-fire shrink-0" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <p className="text-xs text-cream/50 pt-1">
                Dine-in • Kerbside Pickup • Delivery
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 md:pr-44 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/55">
          <p>
            &copy; {siteConfig.brand.copyrightYear} {siteConfig.brand.name}. All
            rights reserved.
          </p>
          <p className="font-hindi text-turmeric/80 text-sm">
            {siteConfig.brand.hindiName} — कृष्ण नगर, दिल्ली
          </p>
        </div>
      </div>
    </footer>
  );
}
