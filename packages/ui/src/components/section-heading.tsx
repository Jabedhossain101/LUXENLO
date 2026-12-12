import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  tone = 'light',
  className,
  ...props
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const isDark = tone === 'dark';

  return (
    <div
      className={cn('space-y-4', isCentered && 'mx-auto max-w-2xl text-center', className)}
      {...props}
    >
      <p
        className={cn(
          'text-[11px] font-semibold uppercase tracking-[0.24em]',
          isDark ? 'text-[#D6BF8B]' : 'text-[#14251E]/70',
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          'font-serif text-3xl font-medium leading-[1.15] tracking-[-0.01em] sm:text-4xl',
          isDark ? 'text-[#F7F5EF]' : 'text-[#14251E]',
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            'max-w-2xl text-sm leading-relaxed sm:text-base',
            isCentered && 'mx-auto',
            isDark ? 'text-[#F7F5EF]/75' : 'text-[#101512]/70',
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
