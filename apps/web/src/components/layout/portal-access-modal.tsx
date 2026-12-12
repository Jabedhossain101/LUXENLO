'use client';

import { Badge, buttonVariants } from '@luxenlo/ui';
import { LockKeyhole, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useEffect } from 'react';

interface PortalAccessModalProps {
  open: boolean;
  onClose: () => void;
}

export function PortalAccessModal({ open, onClose }: PortalAccessModalProps) {
  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#101512]/75 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portal-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg rounded-[2px] border border-[#D6BF8B]/35 bg-[#F7F5EF] p-8 text-[#101512] shadow-2xl sm:p-10"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close portal notice"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#14251E]/15 text-[#14251E] transition-colors hover:bg-[#14251E]/5"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-[2px] bg-[#14251E] text-[#D6BF8B]">
                  <LockKeyhole className="h-4 w-4" aria-hidden="true" />
                </span>
                <Badge variant="status">Phases 03–05 · Upcoming</Badge>
              </div>

              <div className="space-y-2">
                <h2
                  id="portal-modal-title"
                  className="font-serif text-3xl font-medium text-[#14251E]"
                >
                  Private Client &amp; Agency Workspaces
                </h2>
                <p className="text-sm leading-relaxed text-[#101512]/75">
                  Authenticated Customer, Advisor, and Multi-Tenant Agency Admin portals—powered by
                  Better Auth and backend-enforced tenant isolation—are scheduled for Phase 03
                  onward.
                </p>
              </div>

              <div className="rounded-[2px] border border-[#14251E]/15 bg-[#EFECE3]/70 p-4 text-xs leading-relaxed text-[#101512]/75">
                In Phase 02, you can explore the full public portfolio, save residences locally to
                your browser shortlist, and review illustrative agency plans.
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/pricing"
                  onClick={onClose}
                  className={buttonVariants({ variant: 'primary', size: 'sm' })}
                >
                  Agency Plans
                </Link>
                <Link
                  href="/contact?topic=agency-partnership"
                  onClick={onClose}
                  className={buttonVariants({ variant: 'secondary', size: 'sm' })}
                >
                  Partner Inquiry
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
