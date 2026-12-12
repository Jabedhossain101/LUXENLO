import type { ReactNode } from 'react';
import { cn } from '../utils/cn';

export interface EmptyStateProps {
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  eyebrow = 'Curated Selection',
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'mx-auto max-w-xl rounded-[2px] border border-[#101512]/12 bg-white/80 px-8 py-14 text-center',
        className,
      )}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#14251E]/70">
        {eyebrow}
      </p>
      <h3 className="mt-4 font-serif text-3xl font-medium text-[#14251E]">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[#101512]/70">{description}</p>
      {action ? <div className="mt-7 flex justify-center">{action}</div> : null}
    </div>
  );
}
