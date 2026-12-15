'use client';

import Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { ensureGsap, prefersReducedMotion } from '../../lib/motion';

/**
 * Integrates Lenis smooth scrolling cleanly with GSAP ScrollTrigger.
 * Disabled automatically when the user prefers reduced motion.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const previousPathnameRef = useRef(pathname);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const { gsap, ScrollTrigger } = ensureGsap();
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (previousPathnameRef.current === pathname) {
      return;
    }
    previousPathnameRef.current = pathname;

    const lenis = lenisRef.current;
    if (!lenis) {
      return;
    }
    lenis.scrollTo(0, { immediate: true });
    const { ScrollTrigger } = ensureGsap();
    const raf = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(raf);
  }, [pathname]);

  return null;
}
