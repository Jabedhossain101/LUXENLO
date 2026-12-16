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
  { href: '/properties', label: 'Residences' },
  { href: '/agencies', label: 'Agencies' },
  { href: '/agents', label: 'Advisors' },
  { href: '/journal', label: 'Journal' },
  { href: '/about', label: 'About' },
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
          'fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,box-shadow,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          transparentOverHero
            ? 'border-b border-transparent bg-transparent text-[#FAF7F1]'
            : 'border-b border-[#E5DDD0] bg-[#FAF7F1] text-[#1C1A17] shadow-[0_12px_32px_-22px_rgba(44,35,22,0.18)]',
        )}
      >
        <Container
          size="wide"
          className={cn(
            'flex items-center justify-between gap-4 transition-[height] duration-300',
            isScrolled ? 'h-[74px]' : 'h-[88px]',
          )}
        >
          {/* Left: Luxenlo Architectural Emblem + Wordmark */}
          <Link
            href="/"
            className="group inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4"
            aria-label="Luxenlo Home"
          >
            <BrandLockup tone={transparentOverHero ? 'light' : 'dark'} size="sm" />
          </Link>

          {/* Center: Floating Translucent Pill over Hero → Clean Editorial Nav on Warm Ivory */}
          <nav
            aria-label="Primary navigation"
            className={cn(
              'hidden items-center gap-6 rounded-full px-6 py-2.5 transition-all duration-500 lg:flex xl:gap-8',
              transparentOverHero
                ? 'border border-[#FAF7F1]/22 bg-[#221F1B]/34 backdrop-blur-md'
                : 'border border-transparent bg-transparent',
            )}
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'lux-underline text-[11px] font-medium uppercase tracking-[0.2em] transition-colors',
                    transparentOverHero
                      ? isActive
                        ? 'text-[#D9C297]'
                        : 'text-[#FAF7F1]/92 hover:text-[#D9C297]'
                      : isActive
                        ? 'text-[#86693B]'
                        : 'text-[#1C1A17]/82 hover:text-[#86693B]',
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Shortlist, Consultation CTA, Account & Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <Link
              href="/properties"
              aria-label={
                favoritesCount > 0
                  ? `${favoritesCount} saved residences in shortlist`
                  : 'View residences shortlist'
              }
              title="Saved shortlist"
              className={cn(
                'relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors',
                transparentOverHero
                  ? 'border-[#FAF7F1]/28 bg-[#221F1B]/30 text-[#FAF7F1] backdrop-blur-md hover:border-[#C5A876] hover:text-[#D9C297]'
                  : 'border-[#E5DDD0] bg-[#FFFFFF] text-[#1C1A17] hover:border-[#C5A876] hover:text-[#86693B]',
              )}
            >
              <Heart
                className={cn('h-4 w-4', favoritesCount > 0 && 'fill-[#C5A876] text-[#C5A876]')}
                aria-hidden="true"
              />
              {favoritesCount > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C5A876] px-1 text-[9px] font-bold text-[#1C1A17]">
                  {favoritesCount}
                </span>
              ) : null}
            </Link>

            <Link
              href="/contact?topic=listing"
              className={cn(
                'hidden h-10 items-center gap-2 rounded-full border px-5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors md:inline-flex',
                transparentOverHero
                  ? 'border-[#C5A876]/70 bg-[#C5A876]/18 text-[#FAF7F1] backdrop-blur-md hover:border-[#C5A876] hover:bg-[#C5A876] hover:text-[#1C1A17]'
                  : 'border-[#C5A876] bg-[#C5A876] text-[#1C1A17] hover:border-[#D5BD91] hover:bg-[#D5BD91]',
              )}
            >
              <span>Consultation</span>
              <ArrowUpRightIcon />
            </Link>

            <button
              type="button"
              onClick={() => setPortalOpen(true)}
              aria-label="Client & Agency Sign In"
              title="Client & Agency Sign In"
              className={cn(
                'hidden h-10 w-10 items-center justify-center rounded-full border transition-colors sm:inline-flex',
                transparentOverHero
                  ? 'border-[#FAF7F1]/28 bg-[#221F1B]/30 text-[#FAF7F1] backdrop-blur-md hover:border-[#C5A876] hover:bg-[#C5A876] hover:text-[#1C1A17]'
                  : 'border-[#E5DDD0] bg-[#FFFFFF] text-[#1C1A17] hover:border-[#C5A876] hover:bg-[#FAF7F1] hover:text-[#86693B]',
              )}
            >
              <User className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpenMenuPathname(pathname)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className={cn(
                'inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors lg:hidden',
                transparentOverHero
                  ? 'border-[#C5A876]/60 bg-[#221F1B]/45 text-[#FAF7F1] backdrop-blur-md hover:border-[#C5A876] hover:bg-[#C5A876] hover:text-[#1C1A17]'
                  : 'border-[#D5C9B5] bg-[#FFFFFF] text-[#1C1A17] hover:border-[#C5A876] hover:bg-[#EFE9DD]',
              )}
            >
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </Container>
      </header>

      {/* Light Luxury Cream Navigation Drawer */}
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
            className="fixed inset-0 z-50 bg-[#221F1B]/45 backdrop-blur-[3px]"
            onClick={closeMenu}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="ml-auto flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-[#E5DDD0] bg-[#FAF7F1] p-7 text-[#1C1A17] shadow-2xl sm:p-10"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="space-y-8">
                <div className="flex items-center justify-between border-b border-[#E5DDD0] pb-5">
                  <Link
                    href="/"
                    onClick={closeMenu}
                    aria-label="Luxenlo Home"
                    className="group inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    <BrandLockup tone="dark" size="sm" />
                  </Link>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeMenu}
                    aria-label="Close navigation menu"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D5C9B5] bg-[#FFFFFF] text-[#1C1A17] transition-colors hover:border-[#C5A876] hover:bg-[#C5A876] hover:text-[#1C1A17]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile primary" className="flex flex-col">
                  {NAV_LINKS.map((link, idx) => {
                    const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={closeMenu}
                        className={cn(
                          'flex items-baseline justify-between border-b border-[#E5DDD0] py-4 font-serif text-2xl tracking-wide transition-colors sm:text-3xl',
                          isActive ? 'text-[#86693B]' : 'text-[#1C1A17] hover:text-[#86693B]',
                        )}
                      >
                        <span>{link.label}</span>
                        <span className="font-sans text-[10px] tracking-[0.22em] text-[#86693B]/75">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </Link>
                    );
                  })}
                  <Link
                    href="/pricing"
                    onClick={closeMenu}
                    className="flex items-baseline justify-between border-b border-[#E5DDD0] py-4 font-serif text-2xl tracking-wide text-[#5E564B] transition-colors hover:text-[#86693B] sm:text-3xl"
                  >
                    <span>Agency Plans</span>
                    <span className="font-sans text-[10px] tracking-[0.22em] text-[#86693B]/75">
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
                    variant: 'outline',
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
                  Book a Consultation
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
