import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Menu, X, ShoppingBag, Phone, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'menu', label: 'Menu' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'visit', label: 'Visit Us' },
];

export default function Navbar({ introDone }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={introDone ? { y: 0, opacity: 1 } : { y: -24, opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-cream/92 backdrop-blur-md text-charcoal border-b border-charcoal/10 shadow-[0_6px_28px_rgba(20,16,14,0.08)] py-3'
            : 'bg-transparent text-cream py-4 md:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-2.5 group shrink-0"
            aria-label="Delhi Heart Cafe — Home"
          >
            <span className="w-9 h-9 rounded-full bg-fire/15 border border-fire/40 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Heart className="w-4 h-4 text-fire fill-fire" />
            </span>
            <div className="leading-tight">
              <span className="block font-display text-lg sm:text-xl font-bold tracking-tight">
                {siteConfig.brand.name}
              </span>
              <span
                className={`block font-hindi text-[11px] tracking-wide ${
                  scrolled ? 'text-maroon' : 'text-turmeric'
                }`}
              >
                {siteConfig.brand.hindiName}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? scrolled
                        ? 'text-maroon'
                        : 'text-turmeric'
                      : scrolled
                      ? 'text-charcoal/80 hover:text-maroon'
                      : 'text-cream/85 hover:text-turmeric'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full ${
                        scrolled ? 'bg-fire' : 'bg-turmeric'
                      }`}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#order-options"
              onClick={(e) => handleLinkClick(e, 'order-options')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-fire hover:bg-fire-dark text-cream text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Order Online</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`lg:hidden p-2.5 rounded-full border transition-colors ${
                scrolled
                  ? 'border-charcoal/15 text-charcoal hover:bg-peach'
                  : 'border-cream/25 text-cream hover:bg-cream/10'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Full-Screen Animated Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: '0%' }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] bg-charcoal text-cream jaali-pattern-dark flex flex-col justify-between p-6 overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full bg-fire/20 border border-fire/40 flex items-center justify-center">
                  <Heart className="w-4 h-4 text-fire fill-fire" />
                </span>
                <div>
                  <span className="block font-display text-lg font-bold">
                    {siteConfig.brand.name}
                  </span>
                  <span className="block font-hindi text-xs text-turmeric">
                    {siteConfig.brand.hindiName}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2.5 rounded-full border border-cream/20 text-cream hover:bg-cream/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Links */}
            <nav aria-label="Mobile navigation" className="my-8 flex flex-col gap-3">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.045, duration: 0.35 }}
                  className={`font-display text-3xl font-semibold py-1.5 flex items-center justify-between border-b border-cream/10 ${
                    activeSection === link.id ? 'text-fire' : 'text-cream hover:text-turmeric'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-sans uppercase tracking-widest text-cream/40">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            {/* Footer actions inside mobile menu */}
            <div className="space-y-4">
              <a
                href="#order-options"
                onClick={(e) => handleLinkClick(e, 'order-options')}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-fire hover:bg-fire-dark text-cream font-semibold text-base"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order Online</span>
              </a>

              <div className="flex items-start gap-2 text-xs text-cream/70 pt-2">
                <MapPin className="w-4 h-4 text-turmeric shrink-0 mt-0.5" />
                <span>{siteConfig.address.full}</span>
              </div>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 text-xs text-turmeric"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
