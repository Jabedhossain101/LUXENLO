import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'gold' | 'ghost' | 'subtle';
export type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#14251E] text-[#F7F5EF] border border-[#14251E] hover:bg-[#1D352B] focus-visible:outline-[#D6BF8B]',
  secondary:
    'bg-transparent text-[#14251E] border border-[#14251E]/35 hover:border-[#14251E] hover:bg-[#14251E]/[0.05] focus-visible:outline-[#14251E]',
  gold: 'bg-[#D6BF8B] text-[#101512] border border-[#D6BF8B] hover:bg-[#C7AE75] focus-visible:outline-[#F7F5EF]',
  ghost:
    'bg-transparent text-[#F7F5EF] border border-[#D6BF8B]/45 hover:border-[#D6BF8B] hover:bg-[#D6BF8B]/12 focus-visible:outline-[#D6BF8B]',
  subtle:
    'bg-[#14251E]/[0.05] text-[#14251E] border border-[#14251E]/15 hover:bg-[#14251E]/[0.1] focus-visible:outline-[#14251E]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-[11px]',
  md: 'px-6 py-3 text-xs',
  lg: 'px-8 py-4 text-xs',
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
    'inline-flex items-center justify-center gap-2 rounded-[2px] font-medium uppercase tracking-[0.18em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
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
