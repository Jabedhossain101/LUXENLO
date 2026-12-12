import { cn } from '../utils/cn';

export interface DemoNoticeProps {
  label?: string;
  message: string;
  tone?: 'light' | 'dark';
  className?: string;
}

export function DemoNotice({
  label = 'Demonstration Portfolio',
  message,
  tone = 'light',
  className,
}: DemoNoticeProps) {
  const isDark = tone === 'dark';

  return (
    <div
      role="note"
      className={cn(
        'flex flex-col gap-1.5 rounded-[2px] border px-4 py-3 text-xs leading-relaxed sm:flex-row sm:items-center sm:gap-3',
        isDark
          ? 'border-[#D6BF8B]/25 bg-[#101512]/55 text-[#F7F5EF]/80'
          : 'border-[#14251E]/15 bg-[#EFECE3]/70 text-[#101512]/75',
        className,
      )}
    >
      <span
        className={cn(
          'shrink-0 text-[10px] font-semibold uppercase tracking-[0.2em]',
          isDark ? 'text-[#D6BF8B]' : 'text-[#14251E]',
        )}
      >
        {label}
      </span>
      <span className="hidden h-3 w-px bg-current opacity-20 sm:inline-block" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
