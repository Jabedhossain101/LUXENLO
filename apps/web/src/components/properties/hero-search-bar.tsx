'use client';

import {
  LISTING_INTENTS,
  PROPERTY_CATEGORIES,
  type ListingIntent,
  type PropertyCategory,
} from '@luxenlo/types';
import { ArrowRightIcon, buttonVariants, cn } from '@luxenlo/ui';
import { ChevronDown, Search } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { buildPropertiesUrl, CATEGORY_LABELS } from '../../lib/catalog/format';

export interface HeroEnclaveLink {
  readonly name: string;
  readonly query: string;
}

interface HeroSearchBarProps {
  locations: string[];
  enclaves?: readonly HeroEnclaveLink[];
}

const PRICE_PRESETS = [
  { label: 'Any Valuation', value: '' },
  { label: 'Up to $12M', value: '0-12000000' },
  { label: '$10M – $20M', value: '10000000-20000000' },
  { label: '$20M+', value: '20000000-' },
] as const;

export function HeroSearchBar({ locations, enclaves }: HeroSearchBarProps) {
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
      className="rounded-2xl border border-[#D69B7E]/35 bg-[#0B1526]/88 px-4 py-3.5 text-[#F6F3EC] shadow-[0_28px_64px_-20px_rgba(2,8,20,0.82)] backdrop-blur-xl sm:rounded-3xl sm:px-6 sm:py-4"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5 border-b border-[#D69B7E]/16 pb-2.5">
        <div
          className="inline-flex items-center gap-5"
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
                  'relative pb-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors',
                  active ? 'text-[#D69B7E]' : 'text-[#F6F3EC]/62 hover:text-[#F6F3EC]',
                )}
              >
                {option === 'buy' ? 'Buy' : 'Rent'}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 bottom-0 h-[2px] bg-[#D69B7E] transition-transform duration-300 sm:-bottom-[11px]',
                    active ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </button>
            );
          })}
        </div>

        {enclaves && enclaves.length > 0 ? (
          <nav
            aria-label="Featured international enclaves"
            className="flex flex-wrap items-center gap-1.5"
          >
            {enclaves.map((enclave) => (
              <Link
                key={enclave.name}
                href={buildPropertiesUrl({ location: enclave.query })}
                className="rounded-full border border-[#D69B7E]/22 bg-[#071631]/70 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F6F3EC]/85 transition-colors hover:border-[#D69B7E] hover:text-[#D69B7E]"
              >
                {enclave.name}
              </Link>
            ))}
          </nav>
        ) : (
          <p className="type-eyebrow !text-[10px] text-[#D69B7E]">
            Curated International Portfolio
          </p>
        )}
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
        <div className="space-y-1 lg:col-span-3">
          <label
            htmlFor="hero-search-location"
            className="block text-[9px] font-semibold uppercase tracking-[0.22em] text-[#D69B7E]/90"
          >
            Location
          </label>
          <div className="relative">
            <select
              id="hero-search-location"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="min-h-10 w-full appearance-none rounded-full border border-[#D69B7E]/26 bg-[#071631]/80 py-2 pl-4 pr-9 text-xs text-[#F6F3EC] [color-scheme:dark] transition-colors hover:border-[#D69B7E]/55 focus:border-[#D69B7E] focus:outline-none sm:text-[13px]"
            >
              <option value="">All Destinations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D69B7E]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="space-y-1 lg:col-span-3">
          <label
            htmlFor="hero-search-category"
            className="block text-[9px] font-semibold uppercase tracking-[0.22em] text-[#D69B7E]/90"
          >
            Property Type
          </label>
          <div className="relative">
            <select
              id="hero-search-category"
              value={category}
              onChange={(event) => setCategory(event.target.value as PropertyCategory | '')}
              className="min-h-10 w-full appearance-none rounded-full border border-[#D69B7E]/26 bg-[#071631]/80 py-2 pl-4 pr-9 text-xs text-[#F6F3EC] [color-scheme:dark] transition-colors hover:border-[#D69B7E]/55 focus:border-[#D69B7E] focus:outline-none sm:text-[13px]"
            >
              <option value="">All Categories</option>
              {PROPERTY_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {CATEGORY_LABELS[item]}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D69B7E]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="space-y-1 lg:col-span-2">
          <label
            htmlFor="hero-search-price"
            className="block text-[9px] font-semibold uppercase tracking-[0.22em] text-[#D69B7E]/90"
          >
            Price Range
          </label>
          <div className="relative">
            <select
              id="hero-search-price"
              value={priceRange}
              onChange={(event) => setPriceRange(event.target.value)}
              className="min-h-10 w-full appearance-none rounded-full border border-[#D69B7E]/26 bg-[#071631]/80 py-2 pl-4 pr-9 text-xs text-[#F6F3EC] [color-scheme:dark] transition-colors hover:border-[#D69B7E]/55 focus:border-[#D69B7E] focus:outline-none sm:text-[13px]"
            >
              {PRICE_PRESETS.map((preset) => (
                <option key={preset.label} value={preset.value}>
                  {preset.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D69B7E]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="space-y-1 lg:col-span-2">
          <label
            htmlFor="hero-search-bedrooms"
            className="block text-[9px] font-semibold uppercase tracking-[0.22em] text-[#D69B7E]/90"
          >
            Bedrooms
          </label>
          <div className="relative">
            <select
              id="hero-search-bedrooms"
              value={bedrooms}
              onChange={(event) => setBedrooms(event.target.value)}
              className="min-h-10 w-full appearance-none rounded-full border border-[#D69B7E]/26 bg-[#071631]/80 py-2 pl-4 pr-9 text-xs text-[#F6F3EC] [color-scheme:dark] transition-colors hover:border-[#D69B7E]/55 focus:border-[#D69B7E] focus:outline-none sm:text-[13px]"
            >
              <option value="">Any Bedrooms</option>
              <option value="2">2+ Bedrooms</option>
              <option value="4">4+ Bedrooms</option>
              <option value="5">5+ Bedrooms</option>
              <option value="6">6+ Bedrooms</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D69B7E]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="sm:col-span-2 lg:col-span-2">
          <button
            type="submit"
            className={buttonVariants({
              variant: 'secondary',
              size: 'sm',
              className: '!min-h-10 w-full',
            })}
          >
            <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Search
            <ArrowRightIcon className="hidden xl:inline-block" />
          </button>
        </div>
      </div>
    </form>
  );
}
