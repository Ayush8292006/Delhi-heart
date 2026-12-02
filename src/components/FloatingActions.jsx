import { MessageCircle, Phone, ShoppingBag, Navigation } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '../config/siteConfig';

/**
 * FloatingActions —
 * - Desktop/Tablet (md+): Floating WhatsApp + Call quick-action buttons on bottom-right.
 * - Mobile (<md): Sticky bottom action bar ("Order / Call / Directions") + floating WhatsApp pill.
 */
export default function FloatingActions() {
  const whatsappUrl = getWhatsAppUrl();

  const handleOrderScroll = (e) => {
    e.preventDefault();
    document.getElementById('order-options')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop / Tablet Floating WhatsApp & Call */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Delhi Heart Cafe"
          className="group flex items-center gap-2.5 pl-4 pr-3.5 py-3 rounded-full bg-charcoal text-cream border border-turmeric/35 shadow-[0_10px_30px_rgba(20,16,14,0.3)] hover:bg-maroon transition-all hover:-translate-y-0.5"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-cream/90">
            WhatsApp
          </span>
          <span className="w-8 h-8 rounded-full bg-fire flex items-center justify-center text-cream">
            <MessageCircle className="w-4 h-4" />
          </span>
        </a>

        <a
          href={siteConfig.contact.phoneHref}
          aria-label="Call Delhi Heart Cafe"
          className="group flex items-center justify-end gap-2.5 pl-4 pr-3.5 py-2.5 rounded-full bg-cream text-charcoal border border-charcoal/15 shadow-lg hover:bg-peach transition-all hover:-translate-y-0.5"
        >
          <span className="text-xs font-semibold uppercase tracking-wider">Call</span>
          <span className="w-8 h-8 rounded-full bg-charcoal flex items-center justify-center text-turmeric">
            <Phone className="w-4 h-4" />
          </span>
        </a>
      </div>

      {/* Mobile Floating WhatsApp Icon above the sticky bar */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Delhi Heart Cafe"
        className="md:hidden fixed bottom-[72px] right-4 z-40 w-12 h-12 rounded-full bg-fire text-cream shadow-[0_8px_24px_rgba(242,107,29,0.45)] flex items-center justify-center border border-cream/25 active:scale-95 transition-transform"
      >
        <MessageCircle className="w-5 h-5" />
      </a>

      {/* Mobile Sticky Bottom Bar: Order / Call / Directions */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-charcoal/95 backdrop-blur-md text-cream border-t border-cream/12 px-2 py-2">
        <div className="grid grid-cols-3 gap-1.5">
          <a
            href="#order-options"
            onClick={handleOrderScroll}
            className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-fire text-cream text-xs font-semibold"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order</span>
          </a>

          <a
            href={siteConfig.contact.phoneHref}
            className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-charcoal-light border border-cream/15 text-cream text-xs font-semibold"
          >
            <Phone className="w-4 h-4 text-turmeric" />
            <span>Call</span>
          </a>

          <a
            href={siteConfig.address.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-charcoal-light border border-cream/15 text-cream text-xs font-semibold"
          >
            <Navigation className="w-4 h-4 text-turmeric" />
            <span>Directions</span>
          </a>
        </div>
      </div>
    </>
  );
}
