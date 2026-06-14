import React, { useEffect, useRef, useState } from 'react';

/**
 * useCountUp – animates a number from 0 to `target` over `duration` ms
 * when the element enters the viewport.
 */
export function useCountUp(target, duration = 2000, suffix = '') {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const numeric = parseFloat(target.toString().replace(/[^0-9.]/g, ''));
    const step = numeric / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, numeric);
      setCount(Math.floor(current));
      if (current >= numeric) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  const displayTarget = target.toString().replace(/[0-9.]+/, '');
  return { ref, display: count + displayTarget };
}

/**
 * useFadeIn – returns a ref + CSS style that fades in on scroll into view.
 */
export function useFadeIn(delay = 0) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return {
    ref,
    style: {
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(24px)',
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
    },
  };
}
