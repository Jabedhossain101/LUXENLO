import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../utils/cn';

/**
 * Luxenlo button system.
 *
 * - primary     Deep Emerald fill (default action on light surfaces)
 * - secondary   Champagne Gold fill (default action on dark / photographic surfaces)
 * - outline     Hairline emerald outline for light surfaces
 * - outlineLight Hairline ivory/gold outline for dark / photographic surfaces
 * - text        Inline text action with animated underline
 * - icon        Square icon-only control (48px touch target)
 * - subtle      Tinted neutral chip-style control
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
    'border border-[#14251E] bg-[#14251E] text-[#F7F5EF] hover:bg-[#1D352B] hover:border-[#1D352B] hover:shadow-[0_18px_36px_-18px_rgba(20,37,30,0.7)] focus-visible:outline-[#C2A66B]',
  secondary:
    'border border-[#D6BF8B] bg-[#D6BF8B] text-[#101512] hover:bg-[#E4D3A8] hover:border-[#E4D3A8] hover:shadow-[0_18px_36px_-18px_rgba(214,191,139,0.7)] focus-visible:outline-[#F7F5EF]',
  outline:
    'border border-[#14251E]/40 bg-transparent text-[#14251E] hover:border-[#14251E] hover:bg-[#14251E] hover:text-[#F7F5EF] focus-visible:outline-[#14251E]',
  outlineLight:
    'border border-[#F7F5EF]/50 bg-transparent text-[#F7F5EF] hover:border-[#D6BF8B] hover:bg-[#D6BF8B] hover:text-[#101512] focus-visible:outline-[#D6BF8B]',
  text: 'border-0 bg-transparent !px-0 !py-1 !min-h-0 text-current lux-underline focus-visible:outline-current',
  icon: 'border border-current/35 bg-transparent !p-0 !min-h-12 !min-w-12 text-current hover:border-[#D6BF8B] hover:bg-[#D6BF8B] hover:text-[#101512] focus-visible:outline-[#D6BF8B]',
  subtle:
    'border border-[#14251E]/15 bg-[#14251E]/[0.05] text-[#14251E] hover:bg-[#14251E]/[0.1] focus-visible:outline-[#14251E]',
  gold: 'border border-[#D6BF8B] bg-[#D6BF8B] text-[#101512] hover:bg-[#E4D3A8] hover:border-[#E4D3A8] hover:shadow-[0_18px_36px_-18px_rgba(214,191,139,0.7)] focus-visible:outline-[#F7F5EF]',
  ghost:
    'border border-[#F7F5EF]/50 bg-transparent text-[#F7F5EF] hover:border-[#D6BF8B] hover:bg-[#D6BF8B] hover:text-[#101512] focus-visible:outline-[#D6BF8B]',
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
    'group/btn relative inline-flex select-none items-center justify-center gap-3 whitespace-nowrap rounded-[2px] font-semibold uppercase tracking-[0.18em] [transition-property:background-color,color,border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 active:translate-y-px disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45 motion-reduce:transition-none',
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
