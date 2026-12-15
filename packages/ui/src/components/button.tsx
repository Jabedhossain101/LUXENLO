import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../utils/cn';

/**
 * Luxenlo button system.
 *
 * - primary     Deep Royal Navy fill (default action on warm ivory / light surfaces)
 * - secondary   Warm Terracotta Rose-Gold fill (high-emphasis CTA on dark / photographic surfaces)
 * - outline     Hairline navy outline for warm ivory / light surfaces
 * - outlineLight Hairline Alabaster/Rose-Gold outline for dark / photographic surfaces
 * - text        Inline text action with animated underline
 * - icon        Square icon-only control (44px+ touch target)
 * - subtle      Tinted neutral chip-style control on light surfaces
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
    'border border-[#071631] bg-[#071631] text-[#F6F3EC] hover:border-[#122B57] hover:bg-[#122B57] hover:shadow-[0_18px_36px_-18px_rgba(7,22,49,0.55)] focus-visible:outline-[#071631]',
  secondary:
    'border border-[#D69B7E] bg-[#D69B7E] text-[#071631] hover:bg-[#E5B39A] hover:border-[#E5B39A] hover:shadow-[0_18px_36px_-18px_rgba(214,155,126,0.65)] focus-visible:outline-[#F6F3EC]',
  outline:
    'border border-[#071631]/35 bg-transparent text-[#071631] hover:border-[#071631] hover:bg-[#071631] hover:text-[#F6F3EC] focus-visible:outline-[#071631]',
  outlineLight:
    'border border-[#D69B7E]/55 bg-transparent text-[#F6F3EC] hover:border-[#D69B7E] hover:bg-[#D69B7E] hover:text-[#071631] focus-visible:outline-[#D69B7E]',
  text: 'border-0 bg-transparent !px-0 !py-1 !min-h-0 text-current lux-underline focus-visible:outline-current',
  icon: 'border border-[#D69B7E]/45 bg-transparent !p-0 !min-h-11 !min-w-11 text-current hover:border-[#D69B7E] hover:bg-[#D69B7E] hover:text-[#071631] focus-visible:outline-[#D69B7E]',
  subtle:
    'border border-[#071631]/16 bg-[#071631]/[0.05] text-[#071631] hover:border-[#071631]/32 hover:bg-[#071631]/[0.1] focus-visible:outline-[#071631]',
  gold: 'border border-[#D69B7E] bg-[#D69B7E] text-[#071631] hover:bg-[#E5B39A] hover:border-[#E5B39A] hover:shadow-[0_18px_36px_-18px_rgba(214,155,126,0.65)] focus-visible:outline-[#F6F3EC]',
  ghost:
    'border border-[#D69B7E]/55 bg-transparent text-[#F6F3EC] hover:border-[#D69B7E] hover:bg-[#D69B7E] hover:text-[#071631] focus-visible:outline-[#D69B7E]',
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
