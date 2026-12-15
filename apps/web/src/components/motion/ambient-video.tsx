'use client';

import { cn } from '@luxenlo/ui';
import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/motion';

export interface AmbientVideoProps {
  src: string;
  poster: string;
  className?: string;
}

/**
 * Viewport-aware looping background video that pauses automatically when offscreen
 * or when `prefers-reduced-motion: reduce` is enabled (falling back cleanly to the poster).
 */
export function AmbientVideo({ src, poster, className }: AmbientVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    if (prefersReducedMotion()) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) {
          return;
        }
        if (entry.isIntersecting) {
          void video.play().catch(() => {
            // Autoplay may be restricted in some headless or power-saving modes.
          });
        } else {
          video.pause();
        }
      },
      { rootMargin: '150px 0px' },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      className={cn('h-full w-full object-cover', className)}
    />
  );
}
