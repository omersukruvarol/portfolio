import { useRef, useEffect, useState } from 'react';
import { useInView, animate } from 'framer-motion';

export default function AnimatedCounter({ target, suffix = '', prefix = '', duration = 1.5, decimals = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!isInView) return;

    if (prefersReducedMotion) {
      setDisplay(target);
      return;
    }

    const controls = animate(0, target, {
      duration,
      ease: [0.25, 0.46, 0.45, 0.94],
      onUpdate: (v) => setDisplay(decimals > 0 ? parseFloat(v.toFixed(decimals)) : Math.round(v)),
    });

    return () => controls.stop();
  }, [isInView, target, duration, prefersReducedMotion]);

  return (
    <span ref={ref} className="animated-counter">
      {prefix}{display}{suffix}
    </span>
  );
}
