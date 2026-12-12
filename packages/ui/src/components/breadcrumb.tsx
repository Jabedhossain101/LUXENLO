import { cn } from '../utils/cn';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  tone?: 'light' | 'dark';
  className?: string;
}

export function Breadcrumb({ items, tone = 'light', className }: BreadcrumbProps) {
  const isDark = tone === 'dark';

  return (
    <nav aria-label="Breadcrumb" className={cn('text-xs tracking-[0.14em] uppercase', className)}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  className={isDark ? 'text-[#D6BF8B]/50' : 'text-[#14251E]/35'}
                >
                  /
                </span>
              ) : null}
              {item.href && !isLast ? (
                <a
                  href={item.href}
                  className={cn(
                    'transition-colors',
                    isDark
                      ? 'text-[#F7F5EF]/70 hover:text-[#D6BF8B]'
                      : 'text-[#101512]/65 hover:text-[#14251E]',
                  )}
                >
                  {item.label}
                </a>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={cn('font-medium', isDark ? 'text-[#D6BF8B]' : 'text-[#14251E]')}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
