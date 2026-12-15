import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export interface SurfaceCardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: 'light' | 'dark';
}

export function SurfaceCard({ tone = 'light', className, children, ...props }: SurfaceCardProps) {
  return (
    <div
      className={cn(
        'rounded-sm border p-7 sm:p-8',
        tone === 'dark'
          ? 'border-[#D69B7E]/22 bg-[#0E1217] text-[#F6F3EC]'
          : 'border-[#071631]/12 bg-white text-[#071631]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
