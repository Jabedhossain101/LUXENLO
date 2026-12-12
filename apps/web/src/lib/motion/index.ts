'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useLayoutEffect } from 'react';

let registered = false;

/**
 * Registers GSAP plugins exactly once per page lifetime and wires a single global
 * ScrollTrigger refresh for late layout changes (fonts, images). Safe to call from
 * any component effect; it is a no-op on the server.
 */
export function ensureGsap() {
  if (!registered && typeof window !== 'undefined') {
    registered = true;
    gsap.registerPlugin(ScrollTrigger);
    const refresh = () => ScrollTrigger.refresh();
    if (document.readyState === 'complete') {
      window.requestAnimationFrame(refresh);
    } else {
      window.addEventListener('load', refresh, { once: true });
    }
    void document.fonts?.ready.then(refresh);
  }
  return { gsap, ScrollTrigger };
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Layout effect on the client (so initial hidden states apply before paint), plain effect on the server. */
export const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/** Releases the CSS motion gate so GSAP inline styles become the single source of truth. */
export function markReady(elements: ArrayLike<Element> | Element | null | undefined): void {
  if (!elements) {
    return;
  }
  const list = 'length' in elements ? Array.from(elements) : [elements];
  for (const element of list) {
    element.setAttribute('data-ready', '');
  }
}

/** Spread onto children of a staggered <Reveal stagger> group. */
export const revealItemProps = { 'data-reveal-item': '', 'data-motion': '' } as const;

export const EASE_OUT = 'power3.out';
export const EASE_EDITORIAL = 'power4.out';
