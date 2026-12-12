import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  tone?: 'light' | 'dark' | 'gold';
}

const TONE_CLASSES: Record<NonNullable<DividerProps['tone']>, string> = {
  light: 'border-[#101512]/10',
  dark: 'border-[#F7F5EF]/15',
  gold: 'border-[#D6BF8B]/30',
};

export function Divider({ tone = 'light', className, ...props }: DividerProps) {
  return <hr className={cn('w-full border-t', TONE_CLASSES[tone], className)} {...props} />;
}
