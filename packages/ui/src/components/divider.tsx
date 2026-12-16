import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  tone?: 'light' | 'dark' | 'gold';
}

const TONE_CLASSES: Record<NonNullable<DividerProps['tone']>, string> = {
  light: 'border-[#1C1A17]/10',
  dark: 'border-[#C5A876]/22',
  gold: 'border-[#C5A876]/42',
};

export function Divider({ tone = 'light', className, ...props }: DividerProps) {
  return <hr className={cn('w-full border-t', TONE_CLASSES[tone], className)} {...props} />;
}
