'use client';

import { buttonVariants, cn, Container } from '@luxenlo/ui';
import { Bookmark, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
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

  const mobileOpen = openMenuPathname === pathname;
  const closeMobileMenu = () => setOpenMenuPathname(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenuPathname(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const transparentOverHero = isHome && !isScrolled;

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-colors duration-300',
          transparentOverHero
            ? 'border-b border-[#F7F5EF]/15 bg-gradient-to-b from-[#101512]/70 via-[#101512]/35 to-transparent text-[#F7F5EF]'
            : 'border-b border-[#14251E]/12 bg-[#F7F5EF]/95 text-[#14251E] backdrop-blur-md',
        )}
      >
        <Container size="wide" className="flex h-20 items-center justify-between gap-6">
          <Link
            href="/"
            className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4"
            aria-label="Luxenlo Home"
          >
            <span className="font-serif text-2xl font-semibold tracking-[0.24em]">LUXENLO</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative py-1 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors',
                    transparentOverHero
                      ? isActive
                        ? 'text-[#D6BF8B]'
                        : 'text-[#F7F5EF]/85 hover:text-[#D6BF8B]'
                      : isActive
                        ? 'text-[#14251E]'
                        : 'text-[#101512]/70 hover:text-[#14251E]',
                  )}
                >
                  {link.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-[#D6BF8B]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {favoritesCount > 0 ? (
              <Link
                href="/properties"
                className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors',
                  transparentOverHero
                    ? 'text-[#D6BF8B] hover:text-[#F7F5EF]'
                    : 'text-[#14251E] hover:text-[#14251E]/75',
                )}
                aria-label={`${favoritesCount} saved demonstration residences`}
                title="Saved in browser shortlist"
              >
                <Bookmark className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>{favoritesCount}</span>
              </Link>
            ) : null}

            <button
              type="button"
              onClick={() => setPortalOpen(true)}
              className={cn(
                'px-3 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors',
                transparentOverHero
                  ? 'text-[#F7F5EF]/85 hover:text-[#D6BF8B]'
                  : 'text-[#14251E]/80 hover:text-[#14251E]',
              )}
            >
              Sign In
            </button>

            <Link
              href="/contact?topic=listing"
              className={buttonVariants({
                variant: transparentOverHero ? 'gold' : 'primary',
                size: 'sm',
              })}
            >
              List Property
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpenMenuPathname(pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-[2px] border lg:hidden',
              transparentOverHero
                ? 'border-[#F7F5EF]/30 text-[#F7F5EF] hover:border-[#D6BF8B]'
                : 'border-[#14251E]/20 text-[#14251E] hover:border-[#14251E]',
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#101512]/70 backdrop-blur-[2px] lg:hidden"
            onClick={closeMobileMenu}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-[#14251E] p-8 text-[#F7F5EF] shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="space-y-8">
                <div className="flex items-center justify-between border-b border-[#D6BF8B]/20 pb-5">
                  <span className="font-serif text-2xl font-semibold tracking-[0.22em]">
                    LUXENLO
                  </span>
                  <button
                    type="button"
                    onClick={closeMobileMenu}
                    aria-label="Close navigation menu"
                    className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#D6BF8B]/30 text-[#F7F5EF] hover:border-[#D6BF8B]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
                  {NAV_LINKS.map((link) => {
                    const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={closeMobileMenu}
                        className={cn(
                          'border-b border-[#D6BF8B]/10 py-3.5 font-serif text-2xl tracking-wide transition-colors',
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
                    className="border-b border-[#D6BF8B]/10 py-3.5 font-serif text-2xl tracking-wide text-[#F7F5EF]/85 transition-colors hover:text-[#D6BF8B]"
                  >
                    Agency Plans
                  </Link>
                </nav>
              </div>

              <div className="space-y-3 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
                    setPortalOpen(true);
                  }}
                  className={buttonVariants({
                    variant: 'ghost',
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
                    variant: 'gold',
                    size: 'md',
                    className: 'w-full',
                  })}
                >
                  List a Property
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
