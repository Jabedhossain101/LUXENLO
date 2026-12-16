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
        'mx-auto max-w-xl rounded-2xl border border-[#E5DCCB] bg-gradient-to-b from-[#FFFFFF] to-[#FAF7F1] px-8 py-14 text-center text-[#1A1D21] shadow-[0_20px_50px_-30px_rgba(44,35,22,0.2)]',
        className,
      )}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#86693B]">
        {eyebrow}
      </p>
      <h3 className="mt-4 font-serif text-3xl font-medium text-[#1A1D21]">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[#5C564C]">{description}</p>
      {action ? <div className="mt-7 flex justify-center">{action}</div> : null}
    </div>
  );
}
