import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { galleryImages } from '../config/images';
import RevealHeading from '../components/RevealHeading';
import SmartImage from '../components/SmartImage';

export default function Gallery() {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const prefersReduced = useReducedMotion();

  const isOpen = selectedIdx !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) => (prev + 1) % galleryImages.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <section
      id="gallery"
      className="relative bg-cream text-charcoal jaali-pattern-light py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-maroon mb-3">
              <span className="w-6 h-[2px] bg-fire" />
              <span>Gallery</span>
            </div>
            <RevealHeading
              as="h2"
              lines={['Steam, Char &', 'Golden Crunch.']}
              className="font-display text-3xl sm:text-5xl font-bold leading-[1.1] text-charcoal"
            />
          </div>
          <p className="text-sm sm:text-base text-charcoal/75 max-w-sm">
            A glimpse into our kitchen and café vibe. Tap any frame to view full
            size.
          </p>
        </div>

        <div className="flex sm:hidden items-center justify-between text-[11px] uppercase tracking-[0.18em] text-maroon/75 font-semibold mb-3">
          <span>Swipe gallery</span>
          <span>&larr; &rarr;</span>
        </div>

        {/* Horizontal Snap Strip on Mobile, Masonry Grid on sm+ */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 -mx-4 px-4 pb-3 no-scrollbar sm:block sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:columns-2 lg:columns-4 sm:gap-4 sm:space-y-4">
          {galleryImages.map((item, idx) => {
            const aspectClass =
              item.aspect === 'tall'
                ? 'aspect-[4/5] sm:aspect-[3/4]'
                : item.aspect === 'wide'
                ? 'aspect-[4/5] sm:aspect-[4/3]'
                : 'aspect-[4/5] sm:aspect-square';

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5, delay: (idx % 4) * 0.07 }}
                className="group relative block w-[74vw] max-w-[280px] shrink-0 snap-center sm:w-full sm:max-w-none break-inside-avoid rounded-2xl overflow-hidden border border-charcoal/10 bg-peach text-left shadow-sm hover:shadow-xl transition-shadow"
              >
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  className={`${aspectClass} w-full`}
                  imgClassName="group-hover:scale-108 transition-transform duration-500 ease-out"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                  <div className="flex justify-end">
                    <span className="w-8 h-8 rounded-full bg-cream/20 backdrop-blur-sm text-cream flex items-center justify-center">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-turmeric font-semibold">
                      {item.tag}
                    </span>
                    <p className="font-display text-lg font-bold text-cream leading-tight">
                      {item.title}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image lightbox"
            className="fixed inset-0 z-[90] bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 z-20 p-2.5 rounded-full bg-cream/10 hover:bg-fire text-cream transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIdx(
                  (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
                );
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 z-20 p-3 rounded-full bg-cream/10 hover:bg-fire text-cream transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={galleryImages[selectedIdx].id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full flex flex-col items-center"
            >
              <div className="w-full max-h-[75vh] rounded-2xl overflow-hidden border border-cream/15 bg-charcoal-light">
                <img
                  src={galleryImages[selectedIdx].src}
                  alt={galleryImages[selectedIdx].alt}
                  className="w-full max-h-[75vh] object-contain mx-auto"
                />
              </div>
              <div className="mt-4 text-center">
                <span className="text-xs uppercase tracking-[0.2em] text-turmeric">
                  {galleryImages[selectedIdx].tag} • {selectedIdx + 1} /{' '}
                  {galleryImages.length}
                </span>
                <p className="font-display text-xl font-bold text-cream mt-1">
                  {galleryImages[selectedIdx].title}
                </p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIdx((prev) => (prev + 1) % galleryImages.length);
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 z-20 p-3 rounded-full bg-cream/10 hover:bg-fire text-cream transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
