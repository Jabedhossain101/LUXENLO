import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'narrow' | 'default' | 'wide' | 'full';
}

const SIZE_CLASSES: Record<NonNullable<ContainerProps['size']>, string> = {
  narrow: 'max-w-[56rem]',
  default: 'max-w-[76rem]',
  wide: 'max-w-[90rem]',
  full: 'max-w-none',
};

/** Fluid gutters (20px → 64px) keep content away from the viewport edge at every width. */
export function Container({ size = 'default', className, children, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-[clamp(1.25rem,0.5rem+3vw,4rem)]',
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
