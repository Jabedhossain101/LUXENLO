'use client';

import { cn } from '@luxenlo/ui';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { FaqGroup } from '../../lib/catalog/demo-data';

interface FaqAccordionProps {
  groups: FaqGroup[];
}

export function FaqAccordion({ groups }: FaqAccordionProps) {
  const [openKey, setOpenKey] = useState<string | null>('0-0');

  return (
    <div className="space-y-12">
      {groups.map((group, groupIndex) => (
        <section key={group.category} className="space-y-5">
          <h2 className="border-b border-[#071631]/14 pb-3 font-serif text-3xl font-medium text-[#071631]">
            {group.category}
          </h2>

          <div className="divide-y divide-[#071631]/10 rounded-[2px] border border-[#071631]/12 bg-white">
            {group.items.map((item, itemIndex) => {
              const key = `${groupIndex}-${itemIndex}`;
              const isOpen = openKey === key;

              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenKey(isOpen ? null : key)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F6F3EC]/70"
                  >
                    <span className="font-serif text-xl font-medium text-[#071631] sm:text-2xl">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 shrink-0 text-[#8F563D] transition-transform duration-200',
                        isOpen && 'rotate-180',
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm leading-relaxed text-[#1C2430]/78 sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
