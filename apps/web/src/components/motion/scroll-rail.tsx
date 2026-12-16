'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../lib/motion';

/**
 * Subtle left-edge vertical scroll progress rail inspired by editorial luxury monographs.
 * Visible only on wide desktop screens (xl+) so mobile and tablet viewports stay uncluttered.
 */
export function ScrollRail() {
  const pathname = usePathname();
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const update = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      setPercent(next);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  if (pathname !== '/') {
    return null;
  }

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-4 mix-blend-difference xl:flex"
    >
      <span className="font-sans text-[10px] font-semibold tabular-nums tracking-[0.22em] text-[#F7F4EE]">
        {String(percent).padStart(2, '0')}
      </span>
      <div className="relative h-28 w-px overflow-hidden bg-[#F7F4EE]/25">
        <div
          className="absolute inset-x-0 top-0 origin-top bg-[#C8AE82] transition-transform duration-150"
          style={{ height: '100%', transform: `scaleY(${Math.max(0.06, percent / 100)})` }}
        />
      </div>
      <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#F7F4EE]/80 [writing-mode:vertical-rl]">
        Scroll
      </span>
    </aside>
  );
}
