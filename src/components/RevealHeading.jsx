import { motion, useReducedMotion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: (delay = 0) => ({
    transition: {
      staggerChildren: 0.11,
      delayChildren: delay,
    },
  }),
};

const lineVariants = {
  hidden: { y: '105%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/**
 * RevealHeading — Editorial masked line-by-line reveal.
 * Observes the untranslated parent container so IntersectionObserver always fires reliably.
 * Uses only transform & opacity for 60fps performance and respects prefers-reduced-motion.
 */
export default function RevealHeading({
  as: Tag = 'h2',
  lines = [],
  className = '',
  delay = 0,
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      custom={delay}
      viewport={{ once: true, amount: 0.05 }}
    >
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.08em]">
            <motion.span className="block" variants={lineVariants}>
              {line}
            </motion.span>
          </span>
        ))}
      </Tag>
    </motion.div>
  );
}
