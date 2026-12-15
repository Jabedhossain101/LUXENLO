import type { HTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  tone?: 'light' | 'dark' | 'gold';
}

const TONE_CLASSES: Record<NonNullable<DividerProps['tone']>, string> = {
  light: 'border-[#071631]/12',
  dark: 'border-[#D69B7E]/22',
  gold: 'border-[#D69B7E]/40',
};

export function Divider({ tone = 'light', className, ...props }: DividerProps) {
  return <hr className={cn('w-full border-t', TONE_CLASSES[tone], className)} {...props} />;
}
