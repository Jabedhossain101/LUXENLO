'use client';

import type { PropertyFloorPlan } from '@luxenlo/types';
import { cn } from '@luxenlo/ui';
import Image from 'next/image';
import { useState } from 'react';

interface FloorPlanTabsProps {
  floorPlans: PropertyFloorPlan[];
}

export function FloorPlanTabs({ floorPlans }: FloorPlanTabsProps) {
  const [selectedId, setSelectedId] = useState(floorPlans[0]?.id ?? '');

  if (floorPlans.length === 0) {
    return null;
  }

  const activePlan = floorPlans.find((plan) => plan.id === selectedId) ?? floorPlans[0];
  if (!activePlan) {
    return null;
  }

  return (
    <div className="space-y-6 rounded-[2px] border border-[#071631]/12 bg-white p-6 text-[#071631] sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#071631]/10 pb-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8F563D]">
            Architectural Drafting (Illustrative)
          </p>
          <h2 className="mt-1 font-serif text-3xl font-medium text-[#071631]">Floor Plans</h2>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Property floor plans">
          {floorPlans.map((plan) => {
            const active = plan.id === activePlan.id;
            return (
              <button
                key={plan.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(plan.id)}
                className={cn(
                  'rounded-[2px] border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors',
                  active
                    ? 'border-[#071631] bg-[#071631] text-[#F6F3EC]'
                    : 'border-[#071631]/16 bg-[#F6F3EC] text-[#071631] hover:border-[#071631]/40',
                )}
              >
                {plan.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[#071631]/12 bg-[#F6F3EC] p-3">
        <Image
          src={activePlan.imageSrc}
          alt={`${activePlan.label} architectural floor plan`}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-contain p-3"
        />
      </div>

      <div className="flex flex-col justify-between gap-2 text-xs text-[#1C2430]/75 sm:flex-row sm:items-center">
        <p>{activePlan.notes}</p>
        <p className="shrink-0 font-semibold text-[#071631]">
          Approx. {activePlan.areaSqm.toLocaleString('en-US')} m²
        </p>
      </div>
    </div>
  );
}
