import { useState, useEffect } from 'react';

export default function TypeWriter({ text, speed = 50, delay = 800, className = '' }) {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayed(text);
      return;
    }

    const delayTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(delayTimer);
  }, [text, delay, prefersReducedMotion]);

  useEffect(() => {
    if (!started || prefersReducedMotion) return;

    let i = 0;
    setDisplayed('');
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [started, text, speed, prefersReducedMotion]);

  return (
    <span className={`typewriter ${className}`}>
      {displayed}
      {!prefersReducedMotion && displayed.length < text.length && started && (
        <span className="typewriter__cursor">|</span>
      )}
    </span>
  );
}
