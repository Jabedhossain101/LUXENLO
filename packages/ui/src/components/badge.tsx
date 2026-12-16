import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export type BadgeVariant = 'gold' | 'forest' | 'subtle' | 'status';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  gold: 'border-[#C5A876]/60 bg-[#FAF7F1] text-[#7A5E35]',
  forest: 'border-[#D5C9B5] bg-[#221F1B] text-[#F6F2EA]',
  subtle: 'border-[#E5DCCB] bg-[#FAF7F1] text-[#5C564C]',
  status: 'border-[#C5A876]/60 bg-[#C5A876] text-[#1C1A17]',
};

export function Badge({ variant = 'subtle', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em]',
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
