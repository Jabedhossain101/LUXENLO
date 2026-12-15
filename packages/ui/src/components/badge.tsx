import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export type BadgeVariant = 'gold' | 'forest' | 'subtle' | 'status';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  gold: 'border-[#D69B7E]/50 bg-[#D69B7E]/15 text-[#D69B7E]',
  forest: 'border-[#071631] bg-[#071631] text-[#F6F3EC]',
  subtle: 'border-[#071631]/14 bg-[#071631]/[0.05] text-[#071631]/82',
  status: 'border-[#D69B7E]/50 bg-[#D69B7E] text-[#071631]',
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
