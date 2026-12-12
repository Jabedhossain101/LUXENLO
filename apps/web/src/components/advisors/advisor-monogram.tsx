import { cn } from '@luxenlo/ui';
import { useId } from 'react';

export interface AdvisorMonogramProps {
  name: string;
  location: string;
  /** 'card' fills 3:4 editorial portrait frames; 'avatar' renders a compact circular/square medallion. */
  variant?: 'card' | 'avatar';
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
 * Renders dynamically from each advisor's existing name and location on a
 * deep emerald surface with subtle champagne-gold decorative framing.
 */
export function AdvisorMonogram({
  name,
  location,
  variant = 'card',
  className,
}: AdvisorMonogramProps) {
  const gradientId = useId();
  const initials = getInitials(name);
  const formattedLocation = formatMonogramLocation(location);

  if (variant === 'avatar') {
    return (
      <div
        role="img"
        aria-label={`${name} monogram`}
        className={cn(
          'flex h-full w-full items-center justify-center bg-gradient-to-br from-[#192C24] to-[#101512]',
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
              <stop offset="0%" stopColor="#192C24" />
              <stop offset="100%" stopColor="#101512" />
            </linearGradient>
          </defs>
          <rect width="120" height="120" fill={`url(#${gradientId})`} />
          <circle cx="60" cy="60" r="46" stroke="#D6BF8B" strokeOpacity="0.45" strokeWidth="1.2" />
          <text
            x="60"
            y="69"
            textAnchor="middle"
            fill="#F7F5EF"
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
      className={cn('h-full w-full bg-[#14251E]', className)}
    >
      <svg
        viewBox="0 0 600 800"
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
            y2="800"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#192C24" />
            <stop offset="100%" stopColor="#101512" />
          </linearGradient>
        </defs>
        <rect width="600" height="800" fill={`url(#${gradientId})`} />
        <rect
          x="36"
          y="36"
          width="528"
          height="728"
          stroke="#D6BF8B"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <path
          d="M160 620 V290 C160 190 222 140 300 140 C378 140 440 190 440 290 V620"
          stroke="#D6BF8B"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />
        <circle cx="300" cy="360" r="118" stroke="#D6BF8B" strokeOpacity="0.45" strokeWidth="1" />
        <text
          x="300"
          y="384"
          textAnchor="middle"
          fill="#F7F5EF"
          fontFamily="var(--font-serif), Georgia, 'Times New Roman', serif"
          fontSize="72"
          letterSpacing="8"
        >
          {initials}
        </text>
        <line
          x1="230"
          y1="428"
          x2="370"
          y2="428"
          stroke="#D6BF8B"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <text
          x="300"
          y="468"
          textAnchor="middle"
          fill="#D6BF8B"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="11"
          letterSpacing="4"
        >
          {formattedLocation}
        </text>
        <text
          x="300"
          y="690"
          textAnchor="middle"
          fill="#F7F5EF"
          fillOpacity="0.5"
          fontFamily="var(--font-sans), sans-serif"
          fontSize="10"
          letterSpacing="3"
        >
          ILLUSTRATIVE ADVISOR DOSSIER
        </text>
      </svg>
    </div>
  );
}
