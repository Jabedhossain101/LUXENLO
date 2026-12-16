'use client';

import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ensureGsap, prefersReducedMotion } from '../../lib/motion';
import { BrandMark } from '../layout/brand-logo';

const INTRO_SESSION_KEY = 'luxenlo_intro_v22_seen';

/**
 * Short, interruptible, session-once cinematic brand curtain for the homepage.
 * Disabled for `prefers-reduced-motion` users and never replays on internal navigation.
 */
export function BrandIntro() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    if (pathname !== '/' || prefersReducedMotion()) {
      return;
    }

    try {
      if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1') {
        return;
      }
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      return;
    }

    const raf = window.requestAnimationFrame(() => {
      setVisible(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [pathname]);

  useEffect(() => {
    if (!visible) {
      return;
    }

    const overlay = overlayRef.current;
    const content = contentRef.current;
    if (!overlay || !content) {
      return;
    }

    const handleInterrupt = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        dismiss();
      }
    };
    window.addEventListener('keydown', handleInterrupt);

    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      tl.fromTo(
        content.querySelectorAll('[data-intro-item]'),
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power3.out',
        },
      )
        .to(
          content,
          {
            opacity: 0,
            y: -14,
            duration: 0.3,
            ease: 'power2.in',
          },
          '+=0.25',
        )
        .to(
          overlay,
          {
            yPercent: -100,
            duration: 0.55,
            ease: 'power4.inOut',
          },
          '-=0.12',
        );
    }, overlay);

    return () => {
      window.removeEventListener('keydown', handleInterrupt);
      ctx.revert();
    };
  }, [visible, dismiss]);

  if (!visible) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      role="presentation"
      onClick={dismiss}
      className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center bg-[#F6F2EA] text-[#1C1A17]"
    >
      {/* Subtle architectural champagne hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#C5A876]/45 sm:inset-7"
      />

      <div ref={contentRef} className="flex flex-col items-center gap-5 px-6 text-center">
        <div data-intro-item="">
          <BrandMark tone="dark" className="h-11 w-11" />
        </div>
        <p
          data-intro-item=""
          className="font-display text-4xl font-normal tracking-[0.34em] text-[#1C1A17] sm:text-6xl"
        >
          LUXENLO
        </p>
        <p data-intro-item="" className="type-script text-[#86693B]">
          Beyond Ordinary Living
        </p>
      </div>
    </div>
  );
}
