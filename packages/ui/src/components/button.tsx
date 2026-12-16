import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../utils/cn';

/**
 * Luxenlo light luxury button system.
 *
 * - primary      Warm Espresso-Charcoal fill (high-contrast primary action on cream / white surfaces)
 * - secondary    Champagne Gold fill (luminous luxury CTA on light or photographic surfaces)
 * - outline      Subtle warm beige/charcoal outline for cream & white surfaces
 * - outlineLight Hairline warm ivory outline for photographic overlays
 * - text         Inline text action with animated hairline underline
 * - icon         Circular icon-only control (44px+ accessible touch target)
 * - subtle       Soft warm sand chip-style control on light surfaces
 *
 * `gold` and `ghost` are retained as aliases of `secondary` and `outlineLight`.
 */
export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'outlineLight'
  | 'text'
  | 'icon'
  | 'subtle'
  | 'gold'
  | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'border border-[#221F1B] bg-[#221F1B] text-[#FAF7F1] hover:border-[#3A342C] hover:bg-[#3A342C] hover:shadow-[0_18px_36px_-18px_rgba(34,31,27,0.45)] focus-visible:outline-[#221F1B]',
  secondary:
    'border border-[#C5A876] bg-[#C5A876] text-[#1C1A17] hover:bg-[#D5BD91] hover:border-[#D5BD91] hover:shadow-[0_18px_38px_-14px_rgba(197,168,118,0.58)] focus-visible:outline-[#86693B]',
  outline:
    'border border-[#D5C9B5] bg-[#FFFFFF]/80 text-[#1C1A17] hover:border-[#C5A876] hover:bg-[#FAF7F1] hover:text-[#86693B] focus-visible:outline-[#86693B]',
  outlineLight:
    'border border-[#FAF7F1]/48 bg-[#221F1B]/30 text-[#FAF7F1] hover:border-[#C5A876] hover:bg-[#C5A876] hover:text-[#1C1A17] focus-visible:outline-[#C5A876]',
  text: 'border-0 bg-transparent !px-0 !py-1 !min-h-0 text-current lux-underline focus-visible:outline-current',
  icon: 'border border-[#D5C9B5] bg-transparent !p-0 !min-h-11 !min-w-11 text-current hover:border-[#C5A876] hover:bg-[#C5A876] hover:text-[#1C1A17] focus-visible:outline-[#86693B]',
  subtle:
    'border border-[#E5DDD0] bg-[#EFE9DD] text-[#1C1A17] hover:border-[#C5A876] hover:bg-[#FAF7F1] focus-visible:outline-[#86693B]',
  gold: 'border border-[#C5A876] bg-[#C5A876] text-[#1C1A17] hover:bg-[#D5BD91] hover:border-[#D5BD91] hover:shadow-[0_18px_38px_-14px_rgba(197,168,118,0.58)] focus-visible:outline-[#86693B]',
  ghost:
    'border border-[#FAF7F1]/48 bg-[#221F1B]/30 text-[#FAF7F1] hover:border-[#C5A876] hover:bg-[#C5A876] hover:text-[#1C1A17] focus-visible:outline-[#C5A876]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-11 px-6 py-2.5 text-[11px]',
  md: 'min-h-12 px-8 py-3.5 text-xs',
  lg: 'min-h-14 px-10 py-4 text-xs sm:text-[13px]',
};

export interface ButtonVariantsOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export function buttonVariants({
  variant = 'primary',
  size = 'md',
  className,
}: ButtonVariantsOptions = {}): string {
  return cn(
    'group/btn relative inline-flex select-none items-center justify-center gap-3 whitespace-nowrap rounded-full font-semibold uppercase tracking-[0.18em] [transition-property:background-color,color,border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 active:translate-y-px disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45 motion-reduce:transition-none',
    VARIANT_CLASSES[variant],
    variant === 'text' || variant === 'icon' ? undefined : SIZE_CLASSES[size],
    className,
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonVariants({ variant, size, className })} {...props}>
      {children}
    </button>
  );
}
