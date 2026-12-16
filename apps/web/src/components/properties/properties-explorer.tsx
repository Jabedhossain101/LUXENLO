'use client';

import {
  LISTING_INTENTS,
  PROPERTY_CATEGORIES,
  type PropertyCategory,
  type PropertySearchFilters,
  type PropertySortOption,
  type PropertyViewMode,
} from '@luxenlo/types';
import { buttonVariants, cn } from '@luxenlo/ui';
import { LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useRouter } from 'next/navigation';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { buildPropertiesUrl, CATEGORY_LABELS } from '../../lib/catalog/format';

interface PropertiesExplorerProps {
  filters: PropertySearchFilters;
  totalResults: number;
  locations: string[];
}

const SORT_LABELS: Record<PropertySortOption, string> = {
  featured: 'Curated Order',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  newest: 'Newest Added',
  'area-desc': 'Largest Area',
};

const PRICE_RANGE_OPTIONS = [
  { label: 'Any Price', value: '' },
  { label: 'Under $10M USD eq.', value: '0-10000000' },
  { label: '$10M – $20M USD eq.', value: '10000000-20000000' },
  { label: '$20M+ USD eq.', value: '20000000-' },
] as const;

function encodePricePreset(minPrice?: number, maxPrice?: number): string {
  if (minPrice === undefined && maxPrice === undefined) {
    return '';
  }
  return `${minPrice ?? 0}-${maxPrice ?? ''}`;
}

export function PropertiesExplorer({ filters, totalResults, locations }: PropertiesExplorerProps) {
  const router = useRouter();
  const keywordInputRef = useRef<HTMLInputElement | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) {
      return;
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [drawerOpen]);

  const navigateWith = (patch: Partial<PropertySearchFilters>) => {
    router.push(
      buildPropertiesUrl({
        ...filters,
        ...patch,
        page: 1,
      }),
    );
  };

  const handleKeywordSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = keywordInputRef.current?.value ?? '';
    navigateWith({ q: raw.trim() || undefined });
  };

  const handlePricePresetChange = (raw: string) => {
    if (!raw) {
      navigateWith({ minPrice: undefined, maxPrice: undefined });
      return;
    }
    const [minRaw, maxRaw] = raw.split('-');
    const minPrice = minRaw && Number(minRaw) > 0 ? Number(minRaw) : undefined;
    const maxPrice = maxRaw && Number(maxRaw) > 0 ? Number(maxRaw) : undefined;
    navigateWith({ minPrice, maxPrice });
  };

  const activeChips: Array<{ label: string; onClear: () => void }> = [];
  if (filters.intent) {
    activeChips.push({
      label: `Intent: ${filters.intent === 'buy' ? 'Buy' : 'Rent'}`,
      onClear: () => navigateWith({ intent: undefined }),
    });
  }
  if (filters.location) {
    activeChips.push({
      label: `Location: ${filters.location}`,
      onClear: () => navigateWith({ location: undefined }),
    });
  }
  if (filters.category) {
    activeChips.push({
      label: `Type: ${CATEGORY_LABELS[filters.category]}`,
      onClear: () => navigateWith({ category: undefined }),
    });
  }
  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    const minLabel = filters.minPrice ? `$${(filters.minPrice / 1_000_000).toFixed(0)}M` : '$0';
    const maxLabel = filters.maxPrice ? `$${(filters.maxPrice / 1_000_000).toFixed(0)}M` : '+';
    activeChips.push({
      label: `Value: ${minLabel} – ${maxLabel}`,
      onClear: () => navigateWith({ minPrice: undefined, maxPrice: undefined }),
    });
  }
  if (filters.bedrooms !== undefined) {
    activeChips.push({
      label: `${filters.bedrooms}+ Bedrooms`,
      onClear: () => navigateWith({ bedrooms: undefined }),
    });
  }
  if (filters.q) {
    activeChips.push({
      label: `Keyword: "${filters.q}"`,
      onClear: () => navigateWith({ q: undefined }),
    });
  }

  const currentPricePreset = encodePricePreset(filters.minPrice, filters.maxPrice);

  const filterSelectControls = (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <div>
        <label
          htmlFor="filter-intent"
          className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#86693B]"
        >
          Intent
        </label>
        <select
          id="filter-intent"
          value={filters.intent ?? ''}
          onChange={(event) =>
            navigateWith({
              intent: (event.target.value || undefined) as PropertySearchFilters['intent'],
            })
          }
          className="w-full rounded-xl border border-[#E5DCCB] bg-[#FFFFFF] px-3 py-2.5 text-sm text-[#1A1D21] focus:border-[#C5A876] focus:outline-none"
        >
          <option value="">Buy &amp; Rent</option>
          {LISTING_INTENTS.map((item) => (
            <option key={item} value={item}>
              {item === 'buy' ? 'For Acquisition' : 'Private Lease'}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="filter-location"
          className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#86693B]"
        >
          Location
        </label>
        <select
          id="filter-location"
          value={filters.location ?? ''}
          onChange={(event) => navigateWith({ location: event.target.value || undefined })}
          className="w-full rounded-xl border border-[#E5DCCB] bg-[#FFFFFF] px-3 py-2.5 text-sm text-[#1A1D21] focus:border-[#C5A876] focus:outline-none"
        >
          <option value="">All Destinations</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="filter-category"
          className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#86693B]"
        >
          Property Type
        </label>
        <select
          id="filter-category"
          value={filters.category ?? ''}
          onChange={(event) =>
            navigateWith({
              category: (event.target.value || undefined) as PropertyCategory | undefined,
            })
          }
          className="w-full rounded-xl border border-[#E5DCCB] bg-[#FFFFFF] px-3 py-2.5 text-sm text-[#1A1D21] focus:border-[#C5A876] focus:outline-none"
        >
          <option value="">All Categories</option>
          {PROPERTY_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {CATEGORY_LABELS[category]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="filter-price"
          className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#86693B]"
        >
          Price Range
        </label>
        <select
          id="filter-price"
          value={currentPricePreset}
          onChange={(event) => handlePricePresetChange(event.target.value)}
          className="w-full rounded-xl border border-[#E5DCCB] bg-[#FFFFFF] px-3 py-2.5 text-sm text-[#1A1D21] focus:border-[#C5A876] focus:outline-none"
        >
          {PRICE_RANGE_OPTIONS.map((option) => (
            <option key={option.label} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="filter-bedrooms"
          className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#86693B]"
        >
          Bedrooms
        </label>
        <select
          id="filter-bedrooms"
          value={filters.bedrooms !== undefined ? String(filters.bedrooms) : ''}
          onChange={(event) =>
            navigateWith({
              bedrooms: event.target.value ? Number(event.target.value) : undefined,
            })
          }
          className="w-full rounded-xl border border-[#E5DCCB] bg-[#FFFFFF] px-3 py-2.5 text-sm text-[#1A1D21] focus:border-[#C5A876] focus:outline-none"
        >
          <option value="">Any Bedrooms</option>
          <option value="2">2+ Bedrooms</option>
          <option value="3">3+ Bedrooms</option>
          <option value="4">4+ Bedrooms</option>
          <option value="5">5+ Bedrooms</option>
          <option value="6">6+ Bedrooms</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#E5DCCB] bg-gradient-to-b from-[#FFFFFF] to-[#FAF7F1] p-5 text-[#1A1D21] shadow-[0_18px_44px_-30px_rgba(44,35,22,0.18)] sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <form onSubmit={handleKeywordSubmit} className="flex flex-1 gap-2">
            <label htmlFor="properties-keyword-input" className="sr-only">
              Search residences by keyword, city, or amenity
            </label>
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1C1A17]/45"
                aria-hidden="true"
              />
              <input
                key={filters.q ?? '__empty__'}
                ref={keywordInputRef}
                id="properties-keyword-input"
                type="search"
                defaultValue={filters.q ?? ''}
                placeholder="Search by residence name, city, or amenity (e.g., limestone, pool, Mayfair)..."
                className="w-full rounded-xl border border-[#E5DCCB] bg-[#FFFFFF] py-2.5 pl-10 pr-4 text-sm text-[#1A1D21] placeholder:text-[#5C564C]/65 focus:border-[#C5A876] focus:outline-none"
              />
            </div>
            <button type="submit" className={buttonVariants({ variant: 'primary', size: 'sm' })}>
              Search
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className={buttonVariants({
                variant: 'outline',
                size: 'sm',
                className: 'lg:hidden',
              })}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Filters
            </button>

            <div className="flex items-center gap-2">
              <label
                htmlFor="sort-select"
                className="text-[11px] uppercase tracking-[0.16em] text-[#5E564B]/65"
              >
                Sort
              </label>
              <select
                id="sort-select"
                value={filters.sort}
                onChange={(event) =>
                  navigateWith({ sort: event.target.value as PropertySortOption })
                }
                className="rounded-2xl border border-[#D5C9B5]/16 bg-[#F6F2EA]/70 px-3 py-2 text-xs font-medium text-[#1C1A17] focus:border-[#D5C9B5] focus:outline-none"
              >
                {Object.entries(SORT_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div
              className="inline-flex rounded-2xl border border-[#D5C9B5]/16 bg-[#F6F2EA]/75 p-0.5"
              role="group"
              aria-label="Layout view mode"
            >
              {(['grid', 'list'] as const satisfies readonly PropertyViewMode[]).map((mode) => {
                const active = filters.view === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => router.push(buildPropertiesUrl({ ...filters, view: mode }))}
                    aria-pressed={active}
                    aria-label={mode === 'grid' ? 'Grid view' : 'List view'}
                    className={cn(
                      'flex h-8 w-8 items-center justify-center rounded-2xl transition-colors',
                      active
                        ? 'bg-[#221F1B] text-[#F6F2EA]'
                        : 'text-[#1C1A17]/65 hover:text-[#1C1A17]',
                    )}
                  >
                    {mode === 'grid' ? (
                      <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <List className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-5 hidden border-t border-[#D5C9B5]/10 pt-5 lg:block">
          {filterSelectControls}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[#5E564B]/75">
          Showing <span className="font-semibold text-[#1C1A17]">{totalResults}</span>{' '}
          {totalResults === 1 ? 'demonstration residence' : 'demonstration residences'}
        </p>

        {activeChips.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={chip.onClear}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D5C9B5]/20 bg-white px-3 py-1 text-[11px] font-medium text-[#1C1A17] transition-colors hover:border-[#D5C9B5]"
              >
                <span>{chip.label}</span>
                <X className="h-3 w-3 text-[#86693B]" aria-hidden="true" />
              </button>
            ))}
            <button
              type="button"
              onClick={() => router.push('/properties')}
              className="px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C1A17]/75 underline underline-offset-4 hover:text-[#1C1A17]"
            >
              Clear All
            </button>
          </div>
        ) : null}
      </div>

      <AnimatePresence>
        {drawerOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1C1A17]/75 backdrop-blur-[2px] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Filter properties"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-[4px] bg-[#F6F2EA] p-6 text-[#1C1A17] shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-5 flex items-center justify-between border-b border-[#D5C9B5]/12 pb-4">
                <h2 className="font-serif text-2xl font-medium text-[#1C1A17]">Refine Portfolio</h2>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close filters"
                  className="flex h-9 w-9 items-center justify-center rounded-2xl border border-[#D5C9B5]/20 text-[#1C1A17] hover:bg-[#EFE9DD]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {filterSelectControls}
              <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    router.push('/properties');
                  }}
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className={buttonVariants({ variant: 'primary', size: 'sm' })}
                >
                  Show {totalResults} Results
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
