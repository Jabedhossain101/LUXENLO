'use client';

import type { PropertyRecord } from '@luxenlo/types';
import { ArrowUpRightIcon, cn } from '@luxenlo/ui';
import { Bath, BedDouble, Heart, MapPin, Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useFavorites } from '../../hooks/use-favorites';
import { CATEGORY_LABELS, formatIntentLabel, formatPropertyPrice } from '../../lib/catalog/format';
import { ImageReveal } from '../motion/image-reveal';

interface PropertyCardProps {
  property: PropertyRecord;
  variant?: 'grid' | 'list' | 'featured';
  tone?: 'light' | 'dark';
  priorityImage?: boolean;
  revealMask?: boolean;
}

export function PropertyCard({
  property,
  variant = 'grid',
  tone = 'light',
  priorityImage = false,
  revealMask = false,
}: PropertyCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(property.id);

  const isList = variant === 'list';
  const isFeatured = variant === 'featured';
  const isDark = tone === 'dark';

  const mediaFrame = (
    <Link href={`/properties/${property.slug}`} className="block h-full w-full">
      <div data-reveal-img="" className="relative h-full w-full">
        <Image
          src={property.heroImage.src}
          alt={property.heroImage.alt}
          fill
          sizes={
            isList
              ? '(max-width: 768px) 100vw, 55vw'
              : isFeatured
                ? '(max-width: 1024px) 100vw, 60vw'
                : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
          }
          priority={priorityImage}
          quality={82}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071631]/55 via-transparent to-[#071631]/15"
      />
    </Link>
  );

  return (
    <article
      className={cn(
        'group relative overflow-hidden rounded-[2px] border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0',
        isDark
          ? 'border-[#D69B7E]/25 bg-[#0E1217] text-[#F6F3EC] hover:border-[#D69B7E]/75 hover:shadow-[var(--lux-shadow-subtle)]'
          : 'border-[#071631]/12 bg-white text-[#071631] hover:border-[#8F563D]/55 hover:shadow-[0_24px_54px_-28px_rgba(7,22,49,0.22)]',
        isList ? 'grid md:grid-cols-12' : 'flex flex-col',
      )}
    >
      <div
        className={cn(
          'relative overflow-hidden bg-[#0E1217]',
          isList
            ? 'aspect-[4/3] md:col-span-7 md:aspect-auto md:min-h-[380px]'
            : isFeatured
              ? 'aspect-[16/10]'
              : 'aspect-[4/3]',
        )}
      >
        {revealMask ? (
          <ImageReveal className="h-full w-full">{mediaFrame}</ImageReveal>
        ) : (
          mediaFrame
        )}

        <div className="pointer-events-none absolute left-5 top-5 z-10 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#071631]/92 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D69B7E]">
            {formatIntentLabel(property.intent)}
          </span>
          <span className="rounded-full bg-[#D69B7E] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#071631]">
            {CATEGORY_LABELS[property.category]}
          </span>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.88 }}
          onClick={() => toggleFavorite(property.id)}
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${property.title} from shortlist`
              : `Save ${property.title} to shortlist`
          }
          className={cn(
            'absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-sm transition-colors',
            saved
              ? 'border-[#D69B7E] bg-[#071631] text-[#D69B7E]'
              : 'border-[#F6F3EC]/50 bg-[#071631]/55 text-[#F6F3EC] hover:border-[#D69B7E] hover:bg-[#D69B7E] hover:text-[#071631]',
          )}
        >
          <Heart className={cn('h-4 w-4', saved && 'fill-current')} aria-hidden="true" />
        </motion.button>
      </div>

      <div
        className={cn(
          'flex flex-1 flex-col justify-between p-6 sm:p-8',
          isList && 'md:col-span-5 md:p-10',
        )}
      >
        <div className="space-y-3.5">
          <p
            className={cn(
              'inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em]',
              isDark ? 'text-[#D69B7E]' : 'text-[#8F563D]',
            )}
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {property.regionLabel}
          </p>

          <div>
            <Link href={`/properties/${property.slug}`} className="group/title inline-block">
              <h3
                className={cn(
                  'font-serif font-medium leading-[1.12] transition-colors',
                  isDark
                    ? 'text-[#F6F3EC] group-hover/title:text-[#D69B7E]'
                    : 'text-[#071631] group-hover/title:text-[#8F563D]',
                  isList || isFeatured ? 'type-title-md' : 'type-title-sm',
                )}
              >
                {property.title}
              </h3>
            </Link>
            <p
              className={cn(
                'mt-2.5 line-clamp-2 text-sm leading-relaxed',
                isDark ? 'text-[#F6F3EC]/72' : 'text-[#1C2430]/75',
              )}
            >
              {property.subtitle}
            </p>
          </div>
        </div>

        <div className="mt-7 space-y-5">
          <div
            className={cn(
              'flex flex-wrap items-center gap-x-5 gap-y-2 border-y py-3.5 text-xs font-medium',
              isDark
                ? 'border-[#D69B7E]/18 text-[#F6F3EC]/78'
                : 'border-[#071631]/10 text-[#1C2430]/78',
            )}
          >
            <span className="inline-flex items-center gap-1.5">
              <BedDouble
                className={cn('h-4 w-4', isDark ? 'text-[#D69B7E]/85' : 'text-[#8F563D]')}
                aria-hidden="true"
              />
              {property.bedrooms} Beds
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Bath
                className={cn('h-4 w-4', isDark ? 'text-[#D69B7E]/85' : 'text-[#8F563D]')}
                aria-hidden="true"
              />
              {property.bathrooms} Baths
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Maximize2
                className={cn('h-4 w-4', isDark ? 'text-[#D69B7E]/85' : 'text-[#8F563D]')}
                aria-hidden="true"
              />
              {property.areaSqm.toLocaleString('en-US')} m²
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <p
              className={cn(
                'font-serif text-2xl font-medium',
                isDark ? 'text-[#F6F3EC]' : 'text-[#071631]',
              )}
            >
              {formatPropertyPrice(property.price, property.currency, property.rentPeriod)}
            </p>
            <Link
              href={`/properties/${property.slug}`}
              className={cn(
                'group/btn inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors',
                isDark
                  ? 'text-[#D69B7E] hover:text-[#E5B39A]'
                  : 'text-[#071631] hover:text-[#8F563D]',
              )}
            >
              View Residence
              <ArrowUpRightIcon />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
