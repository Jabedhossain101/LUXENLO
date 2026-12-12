import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export type BadgeVariant = 'gold' | 'forest' | 'subtle' | 'status';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  gold: 'border-[#D6BF8B]/45 bg-[#D6BF8B]/12 text-[#D6BF8B]',
  forest: 'border-[#14251E]/20 bg-[#14251E] text-[#F7F5EF]',
  subtle: 'border-[#101512]/15 bg-[#101512]/[0.04] text-[#101512]/80',
  status: 'border-[#14251E]/25 bg-[#F7F5EF] text-[#14251E]',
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
