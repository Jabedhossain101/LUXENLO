import type { SVGProps } from 'react';
import { cn } from '../utils/cn';

type IconProps = SVGProps<SVGSVGElement> & { animated?: boolean };

const BASE = {
  width: 16,
  height: 16,
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
} as const;

/** Directional arrow. When `animated`, it nudges forward on `group/btn` hover. */
export function ArrowRightIcon({ animated = true, className, ...props }: IconProps) {
  return (
    <svg
      {...BASE}
      className={cn(
        'shrink-0',
        animated &&
          'transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-1 motion-reduce:transition-none',
        className,
      )}
      {...props}
    >
      <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" />
    </svg>
  );
}

export function ArrowLeftIcon({ animated = true, className, ...props }: IconProps) {
  return (
    <svg
      {...BASE}
      className={cn(
        'shrink-0',
        animated &&
          'transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-x-1 motion-reduce:transition-none',
        className,
      )}
      {...props}
    >
      <path d="M14 8H3M7.5 3.5 3 8l4.5 4.5" />
    </svg>
  );
}

export function ArrowUpRightIcon({ animated = true, className, ...props }: IconProps) {
  return (
    <svg
      {...BASE}
      className={cn(
        'shrink-0',
        animated &&
          'transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 motion-reduce:transition-none',
        className,
      )}
      {...props}
    >
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}
