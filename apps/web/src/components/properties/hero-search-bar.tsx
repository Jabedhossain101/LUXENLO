'use client';

import {
  LISTING_INTENTS,
  PROPERTY_CATEGORIES,
  type ListingIntent,
  type PropertyCategory,
} from '@luxenlo/types';
import { ArrowRightIcon, buttonVariants, cn } from '@luxenlo/ui';
import { ChevronDown, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { buildPropertiesUrl, CATEGORY_LABELS } from '../../lib/catalog/format';

interface HeroSearchBarProps {
  locations: string[];
}

const PRICE_PRESETS = [
  { label: 'Any Valuation', value: '' },
  { label: 'Up to $12M', value: '0-12000000' },
  { label: '$10M – $20M', value: '10000000-20000000' },
  { label: '$20M+', value: '20000000-' },
] as const;

export function HeroSearchBar({ locations }: HeroSearchBarProps) {
  const router = useRouter();
  const [intent, setIntent] = useState<ListingIntent>('buy');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<PropertyCategory | ''>('');
  const [priceRange, setPriceRange] = useState('');
  const [bedrooms, setBedrooms] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    let minPrice: number | undefined;
    let maxPrice: number | undefined;

    if (priceRange) {
      const [minRaw, maxRaw] = priceRange.split('-');
      if (minRaw && Number(minRaw) > 0) {
        minPrice = Number(minRaw);
      }
      if (maxRaw && Number(maxRaw) > 0) {
        maxPrice = Number(maxRaw);
      }
    }

    const url = buildPropertiesUrl({
      intent,
      location: location || undefined,
      category: category || undefined,
      minPrice,
      maxPrice,
      bedrooms: bedrooms ? Number(bedrooms) : undefined,
    });

    router.push(url);
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Search curated residences"
      className="rounded-[2px] border border-[#14251E]/14 bg-[#FFFFFF] p-6 shadow-[var(--lux-shadow-subtle)] sm:p-8 lg:p-9"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#101512]/10 pb-5">
        <div
          className="inline-flex items-center gap-6"
          role="group"
          aria-label="Acquisition or private lease"
        >
          {LISTING_INTENTS.map((option) => {
            const active = intent === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setIntent(option)}
                aria-pressed={active}
                className={cn(
                  'relative pb-2 text-xs font-semibold uppercase tracking-[0.22em] transition-colors',
                  active ? 'text-[#14251E]' : 'text-[#101512]/50 hover:text-[#14251E]',
                )}
              >
                {option === 'buy' ? 'Buy' : 'Rent'}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 bottom-0 h-[2px] bg-[#14251E] transition-transform duration-300 sm:-bottom-[21px]',
                    active ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </button>
            );
          })}
        </div>

        <p className="type-eyebrow !text-[10px] text-[#7A6532]">Curated International Portfolio</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
        <div className="space-y-2 lg:col-span-3">
          <label
            htmlFor="hero-search-location"
            className="type-eyebrow block !text-[10px] text-[#14251E]/70"
          >
            Location
          </label>
          <div className="relative">
            <select
              id="hero-search-location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="min-h-12 w-full appearance-none rounded-[2px] border border-[#101512]/15 bg-[#F7F5EF]/60 py-3 pl-4 pr-10 text-sm text-[#101512] transition-colors focus:border-[#14251E] focus:outline-none"
            >
              <option value="">All Destinations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#14251E]/55"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="space-y-2 lg:col-span-3">
          <label
            htmlFor="hero-search-category"
            className="type-eyebrow block !text-[10px] text-[#14251E]/70"
          >
            Property Type
          </label>
          <div className="relative">
            <select
              id="hero-search-category"
              value={category}
              onChange={(event) => setCategory(event.target.value as PropertyCategory | '')}
              className="min-h-12 w-full appearance-none rounded-[2px] border border-[#101512]/15 bg-[#F7F5EF]/60 py-3 pl-4 pr-10 text-sm text-[#101512] transition-colors focus:border-[#14251E] focus:outline-none"
            >
              <option value="">All Categories</option>
              {PROPERTY_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {CATEGORY_LABELS[item]}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#14251E]/55"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="space-y-2 lg:col-span-2">
          <label
            htmlFor="hero-search-price"
            className="type-eyebrow block !text-[10px] text-[#14251E]/70"
          >
            Price Range
          </label>
          <div className="relative">
            <select
              id="hero-search-price"
              value={priceRange}
              onChange={(event) => setPriceRange(event.target.value)}
              className="min-h-12 w-full appearance-none rounded-[2px] border border-[#101512]/15 bg-[#F7F5EF]/60 py-3 pl-4 pr-10 text-sm text-[#101512] transition-colors focus:border-[#14251E] focus:outline-none"
            >
              {PRICE_PRESETS.map((preset) => (
                <option key={preset.label} value={preset.value}>
                  {preset.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#14251E]/55"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="space-y-2 lg:col-span-2">
          <label
            htmlFor="hero-search-bedrooms"
            className="type-eyebrow block !text-[10px] text-[#14251E]/70"
          >
            Bedrooms
          </label>
          <div className="relative">
            <select
              id="hero-search-bedrooms"
              value={bedrooms}
              onChange={(event) => setBedrooms(event.target.value)}
              className="min-h-12 w-full appearance-none rounded-[2px] border border-[#101512]/15 bg-[#F7F5EF]/60 py-3 pl-4 pr-10 text-sm text-[#101512] transition-colors focus:border-[#14251E] focus:outline-none"
            >
              <option value="">Any Bedrooms</option>
              <option value="2">2+ Bedrooms</option>
              <option value="4">4+ Bedrooms</option>
              <option value="5">5+ Bedrooms</option>
              <option value="6">6+ Bedrooms</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#14251E]/55"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="sm:col-span-2 lg:col-span-2">
          <button
            type="submit"
            className={buttonVariants({
              variant: 'primary',
              size: 'md',
              className: 'w-full',
            })}
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            Search
            <ArrowRightIcon className="hidden xl:inline-block" />
          </button>
        </div>
      </div>
    </form>
  );
}
