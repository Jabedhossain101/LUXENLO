'use client';

import type { PropertyRecord } from '@luxenlo/types';
import { ArrowUpRightIcon, cn } from '@luxenlo/ui';
import { Bath, BedDouble, Heart, MapPin, Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useFavorites } from '../../hooks/use-favorites';
import { DEMO_AGENCIES, DEMO_AGENTS } from '../../lib/catalog/demo-data';
import { CATEGORY_LABELS, formatIntentLabel, formatPropertyPrice } from '../../lib/catalog/format';
import { AdvisorMonogram } from '../advisors/advisor-monogram';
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
  priorityImage = false,
  revealMask = false,
}: PropertyCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(property.id);

  const isList = variant === 'list';
  const isFeatured = variant === 'featured';

  const advisor = DEMO_AGENTS.find((item) => item.slug === property.agentSlug);
  const agency = DEMO_AGENCIES.find((item) => item.slug === property.agencySlug);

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
          quality={88}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
    </Link>
  );

  return (
    <article
      className={cn(
        'group relative min-w-0 overflow-hidden rounded-2xl border border-[#E5DCCB] bg-gradient-to-b from-[#FFFFFF] via-[#FFFFFF] to-[#FAF7F1] text-[#1A1D21] shadow-[0_18px_44px_-28px_rgba(44,35,22,0.22)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#C5A876] hover:shadow-[0_28px_64px_-22px_rgba(132,104,56,0.28),0_0_30px_-8px_rgba(198,169,114,0.34)] motion-reduce:transition-none motion-reduce:hover:translate-y-0',
        isList ? 'grid grid-cols-1 md:grid-cols-12' : 'flex flex-col',
      )}
    >
      {/* Subtle golden hover sheen along top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-[#C5A876] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Bright, Natural Architectural Image Frame (Zero Dark Gradient Overlay) */}
      <div
        className={cn(
          'relative overflow-hidden bg-[#F6F2EA]',
          isList
            ? 'aspect-[4/3] md:col-span-7 md:aspect-auto md:min-h-[430px]'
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

        {/* Light Luxury Frosted Badges */}
        <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-wrap items-center gap-2 sm:left-5 sm:top-5">
          <span className="rounded-full border border-[#E5DCCB]/90 bg-[#FFFFFF]/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1A1D21] shadow-sm backdrop-blur-md">
            {formatIntentLabel(property.intent)}
          </span>
          <span className="rounded-full border border-[#C5A876]/60 bg-[#FAF7F1]/94 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7A5E35] shadow-sm backdrop-blur-md">
            {CATEGORY_LABELS[property.category]}
          </span>
        </div>

        {/* Shortlist Favorite Toggle */}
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
            'absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border shadow-sm backdrop-blur-md transition-colors sm:right-5 sm:top-5',
            saved
              ? 'border-[#C5A876] bg-[#FAF7F1] text-[#86693B]'
              : 'border-[#E5DCCB]/90 bg-[#FFFFFF]/90 text-[#1A1D21] hover:border-[#C5A876] hover:bg-[#FAF7F1] hover:text-[#86693B]',
          )}
        >
          <Heart className={cn('h-4 w-4', saved && 'fill-current')} aria-hidden="true" />
        </motion.button>
      </div>

      {/* Light Luxury Card Content */}
      <div
        className={cn(
          'flex min-w-0 flex-1 flex-col justify-between gap-5 p-5 sm:p-7',
          isList && 'md:col-span-5 md:p-8 lg:p-9',
        )}
      >
        <div className="min-w-0 space-y-3">
          {/* Strong Accessible Bronze/Gold Price + Completion Year */}
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-serif text-[26px] font-semibold leading-none tracking-[-0.01em] text-[#86693B] sm:text-[28px]">
              {formatPropertyPrice(property.price, property.currency, property.rentPeriod)}
            </p>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6B645A]">
              Est. {property.yearBuilt}
            </span>
          </div>

          {/* Warm Charcoal Serif Title */}
          <div>
            <Link href={`/properties/${property.slug}`} className="group/title inline-block">
              <h3
                className={cn(
                  'font-serif font-medium leading-[1.14] text-[#1A1D21] transition-colors group-hover/title:text-[#86693B]',
                  isList || isFeatured ? 'type-title-md' : 'type-title-sm',
                )}
              >
                {property.title}
              </h3>
            </Link>
          </div>

          {/* Location */}
          <p className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#5C564C]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#86693B]" aria-hidden="true" />
            <span>{property.regionLabel}</span>
          </p>

          {isList || isFeatured ? (
            <p className="line-clamp-2 pt-0.5 text-sm leading-relaxed text-[#5C564C]">
              {property.subtitle}
            </p>
          ) : null}
        </div>

        <div className="min-w-0 space-y-4">
          {/* Soft Cream Specs Row */}
          <div className="grid grid-cols-3 divide-x divide-[#E5DCCB] rounded-xl border border-[#EAE2D3] bg-[#FAF7F1] py-2.5 text-center text-[11px] font-medium text-[#2A2E33] sm:text-xs">
            <span className="inline-flex items-center justify-center gap-1 px-1.5 sm:gap-1.5 sm:px-2">
              <BedDouble className="h-3.5 w-3.5 shrink-0 text-[#86693B]" aria-hidden="true" />
              <span className="truncate">{property.bedrooms} Beds</span>
            </span>
            <span className="inline-flex items-center justify-center gap-1 px-1.5 sm:gap-1.5 sm:px-2">
              <Bath className="h-3.5 w-3.5 shrink-0 text-[#86693B]" aria-hidden="true" />
              <span className="truncate">{property.bathrooms} Baths</span>
            </span>
            <span className="inline-flex items-center justify-center gap-1 px-1.5 sm:gap-1.5 sm:px-2">
              <Maximize2 className="h-3.5 w-3.5 shrink-0 text-[#86693B]" aria-hidden="true" />
              <span className="truncate">{property.areaSqm.toLocaleString('en-US')} m²</span>
            </span>
          </div>

          {/* Advisor / Presenter Area */}
          {advisor ? (
            <div className="flex min-w-0 items-center justify-between gap-3 border-t border-[#EAE2D3] pt-3.5">
              <Link
                href={`/agents/${advisor.slug}`}
                className="group/advisor flex min-w-0 items-center gap-3"
              >
                <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#C5A876]/70">
                  <AdvisorMonogram
                    name={advisor.name}
                    location={advisor.location}
                    variant="avatar"
                    tone="light"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[#1A1D21] transition-colors group-hover/advisor:text-[#86693B]">
                    {advisor.name}
                  </p>
                  <p className="truncate text-[10px] uppercase tracking-[0.14em] text-[#6B645A]">
                    {agency?.name ?? advisor.location}
                  </p>
                </div>
              </Link>
              <span className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#86693B]">
                Advisor
              </span>
            </div>
          ) : null}

          {/* Bottom CTA Button */}
          <Link
            href={`/properties/${property.slug}`}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#DFD5C2] bg-[#FAF7F1] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1A1D21] transition-all duration-300 group-hover:border-[#C5A876] group-hover:bg-[#C5A876] group-hover:text-[#1C1A17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#86693B]"
          >
            <span>View Residence</span>
            <ArrowUpRightIcon />
          </Link>
        </div>
      </div>
    </article>
  );
}
