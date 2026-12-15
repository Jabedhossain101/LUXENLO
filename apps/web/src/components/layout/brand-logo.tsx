import { cn } from '@luxenlo/ui';

export interface BrandMarkProps {
  /** Visual surface context: 'light' sits on dark/hero surfaces; 'dark' sits on warm ivory surfaces. */
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Refined architectural monogram emblem for Luxenlo.
 * Combines a double-framed portal geometry, an architectural 'L' plinth,
 * and a champagne-gold keystone diamond on a crisp 36x36 integer grid.
 */
export function BrandMark({ tone = 'light', className }: BrandMarkProps) {
  const frameStroke = tone === 'light' ? '#D69B7E' : '#071631';
  const innerStroke = tone === 'light' ? '#F6F3EC' : '#071631';
  const accentFill = tone === 'light' ? '#D69B7E' : '#8F563D';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('h-8 w-8 shrink-0 transition-transform duration-300', className)}
    >
      {/* Outer architectural hairline frame */}
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        stroke={frameStroke}
        strokeWidth="1.2"
        strokeOpacity={tone === 'light' ? '0.88' : '0.9'}
      />

      {/* Inner recessed architectural frame */}
      <rect
        x="5.5"
        y="5.5"
        width="25"
        height="25"
        stroke={frameStroke}
        strokeWidth="0.75"
        strokeOpacity={tone === 'light' ? '0.35' : '0.28'}
      />

      {/* Architectural 'L' column and horizontal plinth */}
      <path
        d="M13 10.5V24.5H23.5"
        stroke={innerStroke}
        strokeWidth="1.9"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />

      {/* Subtle architectural roof cantilever line */}
      <path
        d="M17.5 14.5H23.5V19"
        stroke={frameStroke}
        strokeWidth="1.15"
        strokeLinecap="square"
        strokeLinejoin="miter"
        strokeOpacity="0.85"
      />

      {/* Champagne gold keystone diamond */}
      <path d="M23.5 10.5L25.25 12.25L23.5 14L21.75 12.25L23.5 10.5Z" fill={accentFill} />
    </svg>
  );
}

export interface BrandLockupProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_STYLES = {
  sm: {
    mark: 'hidden h-7 w-7 sm:block',
    wordmark: 'text-[18px] tracking-[0.2em] sm:text-[21px] sm:tracking-[0.24em]',
    gap: 'gap-2 sm:gap-2.5',
  },
  md: {
    mark: 'h-8 w-8 sm:h-[34px] sm:w-[34px]',
    wordmark: 'text-[22px] tracking-[0.24em] sm:text-[25px] sm:tracking-[0.26em]',
    gap: 'gap-3',
  },
  lg: {
    mark: 'h-9 w-9',
    wordmark: 'text-[28px] tracking-[0.26em]',
    gap: 'gap-3.5',
  },
} as const;

/**
 * Unified Luxenlo logo mark + serif wordmark lockup for consistent brand identity
 * across desktop header, mobile header, mobile navigation drawer, and footer.
 */
export function BrandLockup({ tone = 'light', size = 'md', className }: BrandLockupProps) {
  const styles = SIZE_STYLES[size];

  return (
    <span className={cn('inline-flex items-center', styles.gap, className)}>
      <BrandMark tone={tone} className={cn(styles.mark, 'group-hover:scale-[1.03]')} />
      <span
        className={cn(
          'font-serif font-medium leading-none',
          styles.wordmark,
          tone === 'light' ? 'text-[#F6F3EC]' : 'text-[#071631]',
        )}
      >
        LUXENLO
      </span>
    </span>
  );
}
