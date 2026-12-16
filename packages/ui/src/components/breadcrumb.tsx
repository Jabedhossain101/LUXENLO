import type { ComponentType, ReactNode } from 'react';
import { cn } from '../utils/cn';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  tone?: 'light' | 'dark';
  className?: string;
  /** Pass `next/link` to get client-side transitions; defaults to a plain anchor. */
  linkComponent?: ComponentType<BreadcrumbLinkProps>;
}

function DefaultLink({ href, className, children }: BreadcrumbLinkProps) {
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

export function Breadcrumb({
  items,
  tone = 'light',
  className,
  linkComponent: LinkComponent = DefaultLink,
}: BreadcrumbProps) {
  const isDark = tone === 'dark';

  return (
    <nav aria-label="Breadcrumb" className={cn('type-eyebrow !tracking-[0.2em]', className)}>
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-3">
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  className={isDark ? 'text-[#C5A876]/65' : 'text-[#1C1A17]/38'}
                >
                  /
                </span>
              ) : null}
              {item.href && !isLast ? (
                <LinkComponent
                  href={item.href}
                  className={cn(
                    'transition-colors',
                    isDark
                      ? 'text-[#F6F2EA]/75 hover:text-[#C5A876]'
                      : 'text-[#1C1A17]/65 hover:text-[#86693B]',
                  )}
                >
                  {item.label}
                </LinkComponent>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={isDark ? 'text-[#C5A876]' : 'text-[#86693B]'}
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
