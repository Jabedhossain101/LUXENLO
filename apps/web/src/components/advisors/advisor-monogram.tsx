import { cn } from '@luxenlo/ui';
import { useId } from 'react';

export interface AdvisorMonogramProps {
  name: string;
  location: string;
  /** 'card' fills editorial portrait frames; 'avatar' renders a compact circular medallion. */
  variant?: 'card' | 'avatar';
  /** Defaults to 'light' warm cream parchment & champagne gold to match the unified light luxury theme. */
  tone?: 'dark' | 'light';
  className?: string;
}

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0);
  if (parts.length === 0) {
    return 'LX';
  }
  if (parts.length === 1) {
    return (parts[0] ?? 'LX').slice(0, 2).toUpperCase();
  }
  const first = parts[0]?.[0] ?? '';
  const last = parts[parts.length - 1]?.[0] ?? '';
  return `${first}${last}`.toUpperCase();
}

function formatMonogramLocation(location: string): string {
  return location.replace(/\s*&\s*/g, ' · ').toUpperCase();
}

/**
 * Luxury architectural monogram profile card for demonstration advisors.
 * Renders dynamically from each advisor's name and location on a soft warm
 * cream parchment surface with brushed champagne-gold architectural framing.
 */
export function AdvisorMonogram({
  name,
  location,
  variant = 'card',
  tone = 'light',
  className,
}: AdvisorMonogramProps) {
  const gradientId = useId();
  const initials = getInitials(name);
  const formattedLocation = formatMonogramLocation(location);
  const isLight = tone === 'light';

  if (variant === 'avatar') {
    return (
      <div
        role="img"
        aria-label={`${name} monogram`}
        className={cn(
          'flex h-full w-full items-center justify-center',
          isLight
            ? 'bg-gradient-to-br from-[#FFFFFF] to-[#F2EBDC]'
            : 'bg-gradient-to-br from-[#2B2620] to-[#1C1A17]',
          className,
        )}
      >
        <svg viewBox="0 0 120 120" fill="none" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient
              id={gradientId}
              x1="0"
              y1="0"
              x2="120"
              y2="120"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor={isLight ? '#FFFFFF' : '#2B2620'} />
              <stop offset="100%" stopColor={isLight ? '#EFE8D9' : '#1C1A17'} />
            </linearGradient>
          </defs>
          <rect width="120" height="120" fill={`url(#${gradientId})`} />
          <circle
            cx="60"
            cy="60"
            r="46"
            stroke="#C5A876"
            strokeOpacity={isLight ? '0.72' : '0.52'}
            strokeWidth="1.4"
          />
          <text
            x="60"
            y="69"
            textAnchor="middle"
            fill={isLight ? '#1C1A17' : '#FAF7F1'}
            fontFamily="var(--font-serif), Georgia, 'Times New Roman', serif"
            fontSize="30"
            letterSpacing="3"
          >
            {initials}
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${name}, ${location}`}
      className={cn('h-full w-full', isLight ? 'bg-[#F6F2EA]' : 'bg-[#221F1B]', className)}
    >
      <svg
        viewBox="0 0 600 450"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="0"
            y1="0"
            x2="600"
            y2="450"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={isLight ? '#FAF7F1' : '#2B2620'} />
            <stop offset="100%" stopColor={isLight ? '#EFE8DA' : '#1C1A17'} />
          </linearGradient>
        </defs>
        <rect width="600" height="450" fill={`url(#${gradientId})`} />
        <rect
          x="26"
          y="26"
          width="548"
          height="398"
          rx="12"
          stroke="#C5A876"
          strokeOpacity={isLight ? '0.45' : '0.35'}
          strokeWidth="1.2"
        />
        <path
          d="M190 365 V185 C190 120 238 82 300 82 C362 82 410 120 410 185 V365"
          stroke="#C5A876"
          strokeOpacity={isLight ? '0.32' : '0.24'}
          strokeWidth="1.2"
        />
        <circle
          cx="300"
          cy="196"
          r="76"
          fill={isLight ? '#FFFFFF' : 'none'}
          fillOpacity={isLight ? '0.7' : '0'}
          stroke="#C5A876"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <text
          x="300"
          y="214"
          textAnchor="middle"
          fill={isLight ? '#1C1A17' : '#FAF7F1'}
          fontFamily="var(--font-serif), Georgia, 'Times New Roman', serif"
          fontSize="54"
          letterSpacing="6"
        >
          {initials}
        </text>
        <line
          x1="242"
          y1="298"
          x2="358"
          y2="298"
          stroke="#C5A876"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <text
          x="300"
          y="330"
          textAnchor="middle"
          fill={isLight ? '#86693B' : '#C5A876'}
          fontFamily="var(--font-sans), sans-serif"
          fontSize="11"
          fontWeight="600"
          letterSpacing="4"
        >
          {formattedLocation}
        </text>
        <text
          x="300"
          y="388"
          textAnchor="middle"
          fill={isLight ? '#7B7265' : '#FAF7F1'}
          fillOpacity={isLight ? '0.8' : '0.55'}
          fontFamily="var(--font-sans), sans-serif"
          fontSize="9"
          letterSpacing="3"
        >
          PRIVATE ADVISOR MONOGRAM
        </text>
      </svg>
    </div>
  );
}
