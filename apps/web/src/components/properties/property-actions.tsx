'use client';

import { buttonVariants, cn } from '@luxenlo/ui';
import { Check, Heart, Share2 } from 'lucide-react';
import { useState } from 'react';
import { useFavorites } from '../../hooks/use-favorites';

interface PropertyActionsProps {
  propertyId: string;
  title: string;
}

export function PropertyActions({ propertyId, title }: PropertyActionsProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [copied, setCopied] = useState(false);
  const saved = isFavorite(propertyId);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${title} | Luxenlo`,
          url: window.location.href,
        });
        return;
      }
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore user-cancelled share dialog
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => toggleFavorite(propertyId)}
        aria-pressed={saved}
        className={buttonVariants({
          variant: saved ? 'secondary' : 'outlineLight',
          size: 'sm',
        })}
      >
        <Heart className={cn('h-3.5 w-3.5', saved && 'fill-current')} aria-hidden="true" />
        {saved ? 'Saved in Shortlist' : 'Save Residence'}
      </button>

      <button
        type="button"
        onClick={() => {
          void handleShare();
        }}
        className={buttonVariants({ variant: 'outlineLight', size: 'sm' })}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#D69B7E]" aria-hidden="true" />
            Link Copied
          </>
        ) : (
          <>
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            Share
          </>
        )}
      </button>
    </div>
  );
}
