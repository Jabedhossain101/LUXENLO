import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'default' | 'narrow' | 'wide';
}

const SIZE_CLASSES: Record<NonNullable<ContainerProps['size']>, string> = {
  narrow: 'max-w-4xl',
  default: 'max-w-6xl',
  wide: 'max-w-7xl',
};

export function Container({ size = 'default', className, children, ...props }: ContainerProps) {
  return (
    <div className={cn('mx-auto w-full px-6 sm:px-10', SIZE_CLASSES[size], className)} {...props}>
      {children}
    </div>
  );
}
