import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * CursorFollower — Desktop-only soft orange cursor follower at 60fps.
 * Uses transform: translate3d only, hidden on touch devices & reduced motion.
 */
export default function CursorFollower() {
  const prefersReduced = useReducedMotion();
  const followerRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    if (!finePointer.matches) return;

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let currX = -100;
    let currY = -100;
    let scale = 1;
    let targetScale = 1;
    let rafId = 0;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onOver = (e) => {
      const interactive = e.target.closest('a, button, [role="button"], input, textarea, select');
      targetScale = interactive ? 1.85 : 1;
    };

    const onLeave = () => {
      mouseX = -100;
      mouseY = -100;
    };

    const loop = () => {
      currX += (mouseX - currX) * 0.16;
      currY += (mouseY - currY) * 0.16;
      scale += (targetScale - scale) * 0.15;

      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${currX - 18}px, ${currY - 18}px, 0) scale(${scale})`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced]);

  if (!enabled) return null;

  return (
    <div
      ref={followerRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-9 h-9 rounded-full pointer-events-none z-[70] border border-fire/55 bg-fire/12 backdrop-blur-[1px] will-change-transform hidden lg:block"
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
    />
  );
}
