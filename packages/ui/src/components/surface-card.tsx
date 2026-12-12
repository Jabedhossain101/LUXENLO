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
          ? 'border-[#D6BF8B]/20 bg-[#101512]/60 text-[#F7F5EF]'
          : 'border-[#101512]/10 bg-white/75 text-[#101512]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
