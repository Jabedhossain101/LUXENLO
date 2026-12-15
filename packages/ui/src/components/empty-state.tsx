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
        'mx-auto max-w-xl rounded-[2px] border border-[#071631]/12 bg-white px-8 py-14 text-center text-[#071631]',
        className,
      )}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F563D]">
        {eyebrow}
      </p>
      <h3 className="mt-4 font-serif text-3xl font-medium text-[#071631]">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-[#1C2430]/75">{description}</p>
      {action ? <div className="mt-7 flex justify-center">{action}</div> : null}
    </div>
  );
}
