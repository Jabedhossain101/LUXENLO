'use client';

import type { PropertyImage } from '@luxenlo/types';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';

interface PropertyLightboxProps {
  images: PropertyImage[];
  title: string;
}

export function PropertyGallery({ images, title }: PropertyLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length));
  }, [images.length]);
  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, close, showNext, showPrev]);

  const heroImage = images[0];
  const activeImage = activeIndex !== null ? images[activeIndex] : undefined;

  if (!heroImage) {
    return null;
  }

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-12">
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          className="group relative aspect-[16/10] overflow-hidden rounded-[2px] border border-[#D69B7E]/25 bg-[#0D2042] text-left lg:col-span-8"
          aria-label={`Open full-screen gallery for ${title}`}
        >
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-[2px] border border-[#D69B7E]/35 bg-[#071631]/85 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F6F3EC] backdrop-blur-sm">
            <Expand className="h-3.5 w-3.5 text-[#D69B7E]" aria-hidden="true" />
            View Gallery ({images.length})
          </span>
        </button>

        <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
          {images.slice(1, 3).map((image, idx) => (
            <button
              key={`${image.src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx + 1)}
              className="group relative aspect-[4/3] overflow-hidden rounded-[2px] border border-[#D69B7E]/25 bg-[#0D2042] text-left lg:aspect-auto lg:h-full"
              aria-label={`Inspect image ${idx + 2}: ${image.caption}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeImage && activeIndex !== null ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#071631]/95 p-4 text-[#F6F3EC] sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} image gallery`}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.2em] text-[#D69B7E]">
                {activeIndex + 1} / {images.length} — {title}
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Close image gallery"
                className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#D69B7E]/40 text-[#F6F3EC] hover:border-[#D69B7E] hover:bg-[#122B57]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative mx-auto my-4 h-[65vh] w-full max-w-6xl">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-sm text-[#F6F3EC]/85">{activeImage.caption}</p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#D69B7E]/40 text-[#F6F3EC] hover:border-[#D69B7E] hover:bg-[#122B57]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#D69B7E]/40 text-[#F6F3EC] hover:border-[#D69B7E] hover:bg-[#122B57]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
