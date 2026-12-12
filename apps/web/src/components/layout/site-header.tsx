'use client';

import { ArrowUpRightIcon, buttonVariants, cn, Container } from '@luxenlo/ui';
import { Bookmark, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useFavorites } from '../../hooks/use-favorites';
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

  const mobileOpen = openMenuPathname === pathname;
  const closeMobileMenu = useCallback(() => {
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
    if (!mobileOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMobileMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen, closeMobileMenu]);

  const transparentOverHero = isHome && !isScrolled;

  return (
    <>
      <header
        data-scrolled={isScrolled ? 'true' : 'false'}
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          transparentOverHero
            ? 'border-b border-[#F7F5EF]/15 bg-transparent text-[#F7F5EF]'
            : 'border-b border-[#14251E]/12 bg-[#F7F5EF]/95 text-[#14251E] shadow-[0_10px_30px_-24px_rgba(16,21,18,0.4)] backdrop-blur-md',
        )}
      >
        <Container
          size="wide"
          className={cn(
            'flex items-center justify-between gap-6 transition-[height] duration-300',
            isScrolled ? 'h-[74px]' : 'h-[86px]',
          )}
        >
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4"
            aria-label="Luxenlo Home"
          >
            <span
              aria-hidden="true"
              className={cn(
                'h-2 w-2 rotate-45 transition-colors duration-300',
                transparentOverHero ? 'bg-[#D6BF8B]' : 'bg-[#14251E] group-hover:bg-[#C2A66B]',
              )}
            />
            <span className="font-serif text-[26px] font-medium tracking-[0.26em]">LUXENLO</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'lux-underline py-1 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors',
                    transparentOverHero
                      ? isActive
                        ? 'text-[#D6BF8B]'
                        : 'text-[#F7F5EF]/90 hover:text-[#D6BF8B]'
                      : isActive
                        ? 'text-[#14251E]'
                        : 'text-[#101512]/70 hover:text-[#14251E]',
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            {favoritesCount > 0 ? (
              <Link
                href="/properties"
                className={cn(
                  'inline-flex items-center gap-1.5 px-2 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors',
                  transparentOverHero
                    ? 'text-[#D6BF8B] hover:text-[#F7F5EF]'
                    : 'text-[#14251E] hover:text-[#7A6532]',
                )}
                aria-label={`${favoritesCount} saved residences in shortlist`}
                title="Saved in shortlist"
              >
                <Bookmark className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>{favoritesCount}</span>
              </Link>
            ) : null}

            <button
              type="button"
              onClick={() => setPortalOpen(true)}
              className={cn(
                'lux-underline px-2 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors',
                transparentOverHero
                  ? 'text-[#F7F5EF]/90 hover:text-[#D6BF8B]'
                  : 'text-[#14251E]/80 hover:text-[#14251E]',
              )}
            >
              Sign In
            </button>

            <Link
              href="/contact?topic=listing"
              className={buttonVariants({
                variant: transparentOverHero ? 'secondary' : 'primary',
                size: 'sm',
              })}
            >
              List Property
              <ArrowUpRightIcon />
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpenMenuPathname(pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            className={cn(
              'inline-flex h-11 w-11 items-center justify-center rounded-[2px] border transition-colors lg:hidden',
              transparentOverHero
                ? 'border-[#F7F5EF]/40 text-[#F7F5EF] hover:border-[#D6BF8B]'
                : 'border-[#14251E]/25 text-[#14251E] hover:border-[#14251E]',
            )}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </Container>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#101512]/75 backdrop-blur-[2px] lg:hidden"
            onClick={closeMobileMenu}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto bg-[#14251E] p-7 text-[#F7F5EF] shadow-2xl sm:p-9"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="space-y-8">
                <div className="flex items-center justify-between border-b border-[#D6BF8B]/20 pb-5">
                  <span className="font-serif text-2xl font-medium tracking-[0.26em]">LUXENLO</span>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeMobileMenu}
                    aria-label="Close navigation menu"
                    className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#D6BF8B]/35 text-[#F7F5EF] hover:border-[#D6BF8B]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile Navigation" className="flex flex-col">
                  {NAV_LINKS.map((link) => {
                    const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={closeMobileMenu}
                        className={cn(
                          'border-b border-[#D6BF8B]/12 py-4 font-serif text-2xl tracking-wide transition-colors',
                          isActive ? 'text-[#D6BF8B]' : 'text-[#F7F5EF] hover:text-[#D6BF8B]',
                        )}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                  <Link
                    href="/pricing"
                    onClick={closeMobileMenu}
                    className="border-b border-[#D6BF8B]/12 py-4 font-serif text-2xl tracking-wide text-[#F7F5EF]/85 transition-colors hover:text-[#D6BF8B]"
                  >
                    Agency Plans
                  </Link>
                </nav>
              </div>

              <div className="space-y-3 pt-8">
                <button
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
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
                  onClick={closeMobileMenu}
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
