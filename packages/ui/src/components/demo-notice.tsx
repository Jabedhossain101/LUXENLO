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
        'flex flex-col gap-1.5 rounded-xl border px-4 py-3 text-xs leading-relaxed sm:flex-row sm:items-center sm:gap-3',
        isDark
          ? 'border-[#C5A876]/28 bg-[#0C1C38] text-[#F6F2EA]/80'
          : 'border-[#E5DCCB] bg-[#FAF7F1] text-[#5C564C]',
        className,
      )}
    >
      <span
        className={cn(
          'shrink-0 text-[10px] font-semibold uppercase tracking-[0.2em]',
          isDark ? 'text-[#C5A876]' : 'text-[#86693B]',
        )}
      >
        {label}
      </span>
      <span className="hidden h-3 w-px bg-current opacity-20 sm:inline-block" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
