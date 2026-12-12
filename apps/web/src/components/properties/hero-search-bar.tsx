'use client';

import {
  LISTING_INTENTS,
  PROPERTY_CATEGORIES,
  type ListingIntent,
  type PropertyCategory,
} from '@luxenlo/types';
import { buttonVariants, cn } from '@luxenlo/ui';
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { buildPropertiesUrl, CATEGORY_LABELS } from '../../lib/catalog/format';

interface HeroSearchBarProps {
  locations: string[];
}

const PRICE_PRESETS = [
  { label: 'Any Value', value: '' },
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
      aria-label="Search curated properties"
      className="rounded-[2px] border border-[#14251E]/15 bg-[#FFFFFF] p-5 shadow-[var(--lux-shadow-elevated)] sm:p-7"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#101512]/10 pb-4">
        <div
          className="inline-flex rounded-[2px] border border-[#14251E]/15 bg-[#F7F5EF] p-1"
          role="group"
          aria-label="Listing intent"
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
                  'rounded-[2px] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors',
                  active ? 'bg-[#14251E] text-[#F7F5EF]' : 'text-[#14251E]/75 hover:text-[#14251E]',
                )}
              >
                {option === 'buy' ? 'Buy' : 'Rent'}
              </button>
            );
          })}
        </div>

        <p className="text-[11px] uppercase tracking-[0.18em] text-[#101512]/55">
          Curated Demonstration Portfolio · Multi-Currency Discovery
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
        <div className="space-y-1.5 lg:col-span-3">
          <label
            htmlFor="hero-search-location"
            className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#14251E]/75"
          >
            Location
          </label>
          <select
            id="hero-search-location"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            className="w-full rounded-[2px] border border-[#101512]/15 bg-[#F7F5EF]/60 px-3.5 py-3 text-sm text-[#101512] focus:border-[#14251E] focus:outline-none"
          >
            <option value="">All Destinations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5 lg:col-span-3">
          <label
            htmlFor="hero-search-category"
            className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#14251E]/75"
          >
            Property Type
          </label>
          <select
            id="hero-search-category"
            value={category}
            onChange={(event) => setCategory(event.target.value as PropertyCategory | '')}
            className="w-full rounded-[2px] border border-[#101512]/15 bg-[#F7F5EF]/60 px-3.5 py-3 text-sm text-[#101512] focus:border-[#14251E] focus:outline-none"
          >
            <option value="">All Categories</option>
            {PROPERTY_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {CATEGORY_LABELS[item]}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5 lg:col-span-2">
          <label
            htmlFor="hero-search-price"
            className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#14251E]/75"
          >
            Price Range
          </label>
          <select
            id="hero-search-price"
            value={priceRange}
            onChange={(event) => setPriceRange(event.target.value)}
            className="w-full rounded-[2px] border border-[#101512]/15 bg-[#F7F5EF]/60 px-3.5 py-3 text-sm text-[#101512] focus:border-[#14251E] focus:outline-none"
          >
            {PRICE_PRESETS.map((preset) => (
              <option key={preset.label} value={preset.value}>
                {preset.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5 lg:col-span-2">
          <label
            htmlFor="hero-search-bedrooms"
            className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#14251E]/75"
          >
            Bedrooms
          </label>
          <select
            id="hero-search-bedrooms"
            value={bedrooms}
            onChange={(event) => setBedrooms(event.target.value)}
            className="w-full rounded-[2px] border border-[#101512]/15 bg-[#F7F5EF]/60 px-3.5 py-3 text-sm text-[#101512] focus:border-[#14251E] focus:outline-none"
          >
            <option value="">Any Bedrooms</option>
            <option value="2">2+ Bedrooms</option>
            <option value="4">4+ Bedrooms</option>
            <option value="5">5+ Bedrooms</option>
            <option value="6">6+ Bedrooms</option>
          </select>
        </div>

        <div className="lg:col-span-2">
          <button
            type="submit"
            className={buttonVariants({
              variant: 'primary',
              size: 'md',
              className: 'w-full py-3.5',
            })}
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            Search
          </button>
        </div>
      </div>
    </form>
  );
}
