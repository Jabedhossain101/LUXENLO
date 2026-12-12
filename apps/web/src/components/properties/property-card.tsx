'use client';

import type { PropertyRecord } from '@luxenlo/types';
import { cn } from '@luxenlo/ui';
import { ArrowUpRight, Bath, BedDouble, Heart, MapPin, Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useFavorites } from '../../hooks/use-favorites';
import { CATEGORY_LABELS, formatIntentLabel, formatPropertyPrice } from '../../lib/catalog/format';

interface PropertyCardProps {
  property: PropertyRecord;
  variant?: 'grid' | 'list' | 'featured';
  priorityImage?: boolean;
}

export function PropertyCard({
  property,
  variant = 'grid',
  priorityImage = false,
}: PropertyCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(property.id);

  const isList = variant === 'list';
  const isFeatured = variant === 'featured';

  return (
    <article
      className={cn(
        'group relative overflow-hidden rounded-[2px] border border-[#101512]/10 bg-white transition-shadow duration-300 hover:shadow-[var(--lux-shadow-subtle)]',
        isList ? 'grid md:grid-cols-12' : 'flex flex-col',
      )}
    >
      <div
        className={cn(
          'relative overflow-hidden bg-[#14251E]',
          isList
            ? 'aspect-[4/3] md:col-span-5 md:aspect-auto md:min-h-[280px]'
            : isFeatured
              ? 'aspect-[16/10]'
              : 'aspect-[4/3]',
        )}
      >
        <Link href={`/properties/${property.slug}`} className="block h-full w-full">
          <Image
            src={property.heroImage.src}
            alt={property.heroImage.alt}
            fill
            sizes={
              isList
                ? '(max-width: 768px) 100vw, 42vw'
                : isFeatured
                  ? '(max-width: 1024px) 100vw, 58vw'
                  : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
            }
            priority={priorityImage}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101512]/65 via-transparent to-[#101512]/25"
          />
        </Link>

        <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap items-center gap-2">
          <span className="rounded-[2px] bg-[#14251E]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D6BF8B]">
            {formatIntentLabel(property.intent)}
          </span>
          <span className="rounded-[2px] bg-[#F7F5EF]/92 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#14251E]">
            {CATEGORY_LABELS[property.category]}
          </span>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => toggleFavorite(property.id)}
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${property.title} from shortlist`
              : `Save ${property.title} to shortlist`
          }
          className={cn(
            'absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-colors',
            saved
              ? 'border-[#D6BF8B] bg-[#14251E] text-[#D6BF8B]'
              : 'border-[#F7F5EF]/45 bg-[#101512]/45 text-[#F7F5EF] hover:border-[#D6BF8B] hover:text-[#D6BF8B]',
          )}
        >
          <Heart className={cn('h-4 w-4', saved && 'fill-current')} aria-hidden="true" />
        </motion.button>
      </div>

      <div
        className={cn(
          'flex flex-1 flex-col justify-between p-6 sm:p-7',
          isList && 'md:col-span-7 md:p-8',
        )}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-[#14251E]/70">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#C2A66B]" aria-hidden="true" />
              {property.regionLabel}
            </span>
            <span className="text-[10px] tracking-[0.2em] text-[#101512]/45">Demo Listing</span>
          </div>

          <div>
            <Link href={`/properties/${property.slug}`} className="group/title inline-block">
              <h3
                className={cn(
                  'font-serif font-medium leading-[1.15] text-[#14251E] transition-colors group-hover/title:text-[#1D352B]',
                  isFeatured ? 'text-2xl sm:text-3xl' : 'text-2xl',
                )}
              >
                {property.title}
              </h3>
            </Link>
            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#101512]/70">
              {property.subtitle}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#101512]/10 py-3 text-xs text-[#101512]/75">
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="h-3.5 w-3.5 text-[#14251E]/65" aria-hidden="true" />
              {property.bedrooms} Beds
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Bath className="h-3.5 w-3.5 text-[#14251E]/65" aria-hidden="true" />
              {property.bathrooms} Baths
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Maximize2 className="h-3.5 w-3.5 text-[#14251E]/65" aria-hidden="true" />
              {property.areaSqm.toLocaleString('en-US')} m²
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-serif text-2xl font-medium text-[#14251E]">
                {formatPropertyPrice(property.price, property.currency, property.rentPeriod)}
              </p>
            </div>
            <Link
              href={`/properties/${property.slug}`}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#14251E] transition-colors hover:text-[#C2A66B]"
            >
              View Dossier
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
