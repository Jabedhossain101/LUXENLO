import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export interface SurfaceCardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: 'light' | 'dark';
}

export function SurfaceCard({ tone = 'light', className, children, ...props }: SurfaceCardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border p-7 sm:p-8',
        tone === 'dark'
          ? 'border-[#C5A876]/24 bg-[#1C1A17] text-[#F6F2EA]'
          : 'border-[#E5DCCB] bg-gradient-to-b from-[#FFFFFF] to-[#FAF7F1] text-[#1A1D21] shadow-[0_18px_44px_-28px_rgba(44,35,22,0.18)]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
