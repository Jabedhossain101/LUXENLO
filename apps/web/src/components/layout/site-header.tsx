'use client';

import { ArrowUpRightIcon, buttonVariants, cn, Container } from '@luxenlo/ui';
import { Heart, Menu, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useFavorites } from '../../hooks/use-favorites';
import { BrandLockup } from './brand-logo';
import { PortalAccessModal } from './portal-access-modal';

const NAV_LINKS = [
  { href: '/properties', label: 'Properties' },
  { href: '/agencies', label: 'Agencies' },
  { href: '/agents', label: 'Advisors' },
  { href: '/about', label: 'About' },
  { href: '/journal', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenuPathname, setOpenMenuPathname] = useState<string | null>(null);
  const [portalOpen, setPortalOpen] = useState(false);
  const { favoritesCount } = useFavorites();

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const menuOpen = openMenuPathname === pathname;
  const closeMenu = useCallback(() => {
    setOpenMenuPathname(null);
    window.requestAnimationFrame(() => {
      menuButtonRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, closeMenu]);

  const transparentOverHero = isHome && !isScrolled;

  return (
    <>
      <header
        data-scrolled={isScrolled ? 'true' : 'false'}
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          transparentOverHero
            ? 'border-b border-transparent bg-transparent text-[#F6F3EC]'
            : 'border-b border-[#D69B7E]/20 bg-[#071631] text-[#F6F3EC] shadow-[0_14px_34px_-22px_rgba(2,8,20,0.85)]',
        )}
      >
        <Container
          size="wide"
          className={cn(
            'grid grid-cols-3 items-center gap-3 transition-[height] duration-300',
            isScrolled ? 'h-[76px]' : 'h-[88px]',
          )}
        >
          {/* Left Pill Cluster: = MENU + Quick Outlined Pills */}
          <div className="flex items-center gap-2.5">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpenMenuPathname(pathname)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-9 items-center gap-2 rounded-full bg-[#D69B7E] px-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#071631] transition-colors hover:bg-[#E5B39A] sm:h-10 sm:gap-2.5 sm:px-5 sm:tracking-[0.2em]"
            >
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Menu</span>
            </button>

            <Link
              href="/properties"
              className={cn(
                'hidden h-10 items-center rounded-full border px-4 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors lg:inline-flex',
                pathname.startsWith('/properties')
                  ? 'border-[#D69B7E] bg-[#D69B7E]/15 text-[#D69B7E]'
                  : 'border-[#D69B7E]/45 text-[#F6F3EC]/90 hover:border-[#D69B7E] hover:text-[#D69B7E]',
              )}
            >
              Select Residence
            </Link>

            <Link
              href="/agencies"
              className={cn(
                'hidden h-10 items-center rounded-full border px-4 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors xl:inline-flex',
                pathname.startsWith('/agencies')
                  ? 'border-[#D69B7E] bg-[#D69B7E]/15 text-[#D69B7E]'
                  : 'border-[#D69B7E]/45 text-[#F6F3EC]/90 hover:border-[#D69B7E] hover:text-[#D69B7E]',
              )}
            >
              Agencies
            </Link>
          </div>

          {/* Center Architectural Wordmark Lockup */}
          <div className="flex justify-center">
            <Link
              href="/"
              className="group inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4"
              aria-label="Luxenlo Home"
            >
              <BrandLockup tone="light" size="sm" />
            </Link>
          </div>

          {/* Right Pill Cluster: Shortlist Circle + List Property Pill + Sign-In Circle */}
          <div className="flex items-center justify-end gap-2.5">
            <Link
              href="/properties"
              aria-label={
                favoritesCount > 0
                  ? `${favoritesCount} saved residences in shortlist`
                  : 'View residences shortlist'
              }
              title="Saved shortlist"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D69B7E]/45 text-[#F6F3EC] transition-colors hover:border-[#D69B7E] hover:text-[#D69B7E]"
            >
              <Heart
                className={cn('h-4 w-4', favoritesCount > 0 && 'fill-[#D69B7E] text-[#D69B7E]')}
                aria-hidden="true"
              />
              {favoritesCount > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D69B7E] px-1 text-[9px] font-bold text-[#071631]">
                  {favoritesCount}
                </span>
              ) : null}
            </Link>

            <Link
              href="/contact?topic=listing"
              className="hidden h-10 items-center gap-2 rounded-full bg-[#D69B7E] px-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#071631] transition-colors hover:bg-[#E5B39A] sm:inline-flex"
            >
              Request a Call
            </Link>

            <button
              type="button"
              onClick={() => setPortalOpen(true)}
              aria-label="Client & Agency Sign In"
              title="Client & Agency Sign In"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#D69B7E] text-[#071631] transition-colors hover:bg-[#E5B39A]"
            >
              <User className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {/* Luxury Navigation Drawer (Desktop & Mobile) */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#040E21]/80 backdrop-blur-[3px]"
            onClick={closeMenu}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-r border-[#D69B7E]/25 bg-[#071631] p-7 text-[#F6F3EC] shadow-2xl sm:p-10"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="space-y-8">
                <div className="flex items-center justify-between border-b border-[#D69B7E]/20 pb-5">
                  <Link
                    href="/"
                    onClick={closeMenu}
                    aria-label="Luxenlo Home"
                    className="group inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    <BrandLockup tone="light" size="sm" />
                  </Link>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeMenu}
                    aria-label="Close navigation menu"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D69B7E]/45 text-[#F6F3EC] transition-colors hover:bg-[#D69B7E] hover:text-[#071631]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Primary" className="flex flex-col">
                  {NAV_LINKS.map((link, idx) => {
                    const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={closeMenu}
                        className={cn(
                          'flex items-baseline justify-between border-b border-[#D69B7E]/15 py-4 font-display text-2xl tracking-wide transition-colors sm:text-3xl',
                          isActive ? 'text-[#D69B7E]' : 'text-[#F6F3EC] hover:text-[#D69B7E]',
                        )}
                      >
                        <span>{link.label}</span>
                        <span className="font-sans text-[10px] tracking-[0.22em] text-[#D69B7E]/65">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </Link>
                    );
                  })}
                  <Link
                    href="/pricing"
                    onClick={closeMenu}
                    className="flex items-baseline justify-between border-b border-[#D69B7E]/15 py-4 font-display text-2xl tracking-wide text-[#F6F3EC]/85 transition-colors hover:text-[#D69B7E] sm:text-3xl"
                  >
                    <span>Agency Plans</span>
                    <span className="font-sans text-[10px] tracking-[0.22em] text-[#D69B7E]/65">
                      07
                    </span>
                  </Link>
                </nav>
              </div>

              <div className="space-y-3 pt-8">
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    setPortalOpen(true);
                  }}
                  className={buttonVariants({
                    variant: 'outlineLight',
                    size: 'md',
                    className: 'w-full',
                  })}
                >
                  Client &amp; Agency Sign In
                </button>
                <Link
                  href="/contact?topic=listing"
                  onClick={closeMenu}
                  className={buttonVariants({
                    variant: 'secondary',
                    size: 'md',
                    className: 'w-full',
                  })}
                >
                  List a Property
                  <ArrowUpRightIcon />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <PortalAccessModal open={portalOpen} onClose={() => setPortalOpen(false)} />
    </>
  );
}
