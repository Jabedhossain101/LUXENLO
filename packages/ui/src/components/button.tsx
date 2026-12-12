import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#14251E] text-[#F7F5EF] border border-[#14251E] hover:bg-[#1B3128] focus-visible:outline-[#D6BF8B]',
  secondary:
    'bg-transparent text-[#14251E] border border-[#14251E]/30 hover:border-[#14251E] hover:bg-[#14251E]/[0.04] focus-visible:outline-[#14251E]',
  ghost:
    'bg-transparent text-[#F7F5EF] border border-[#D6BF8B]/40 hover:border-[#D6BF8B] hover:bg-[#D6BF8B]/10 focus-visible:outline-[#D6BF8B]',
};

export function Button({
  variant = 'primary',
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none',
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
