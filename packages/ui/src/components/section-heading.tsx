import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export interface SectionHeadingProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  size?: 'md' | 'lg' | 'xl';
  as?: 'h1' | 'h2' | 'h3';
}

const SIZE_CLASSES = {
  md: 'type-title-md',
  lg: 'type-title-lg',
  xl: 'type-title-xl',
} as const;

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  tone = 'light',
  size = 'lg',
  as: Heading = 'h2',
  className,
  ...props
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const isDark = tone === 'dark';

  return (
    <div
      className={cn('space-y-4', isCentered && 'mx-auto max-w-3xl text-center', className)}
      {...props}
    >
      <p
        className={cn(
          'type-eyebrow inline-flex items-center gap-3',
          isDark ? 'text-[#C5A876]' : 'text-[#86693B]',
        )}
      >
        <span aria-hidden="true" className="h-px w-8 bg-current opacity-65" />
        {eyebrow}
      </p>
      <Heading
        className={cn(
          SIZE_CLASSES[size],
          'text-balance',
          isDark ? 'text-[#F6F2EA]' : 'text-[#1C1A17]',
        )}
      >
        {title}
      </Heading>
      {subtitle ? (
        <p
          className={cn(
            'type-lead max-w-2xl text-pretty',
            isCentered && 'mx-auto',
            isDark ? 'text-[#F6F2EA]/76' : 'text-[#1C1A17]/72',
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
