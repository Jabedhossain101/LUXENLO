import { PROPERTY_CATEGORIES } from '@luxenlo/types';
import { Container } from '@luxenlo/ui';
import Link from 'next/link';
import { buildPropertiesUrl, CATEGORY_LABELS } from '../../lib/catalog/format';
import { BrandLockup } from './brand-logo';
import { NewsletterForm } from './newsletter-form';

export function SiteFooter() {
  return (
    <footer className="border-t border-[#C5A87C]/20 bg-[#101820] text-[#F4F1E8]">
      {/* Monumental Editorial Brand Crest Band */}
      <div className="border-b border-[#C5A87C]/15">
        <Container
          size="wide"
          className="flex flex-col items-start justify-between gap-4 py-12 sm:flex-row sm:items-end sm:py-16"
        >
          <div>
            <p className="type-eyebrow !text-[10px] text-[#C5A87C]">
              International Architectural Residences
            </p>
            <p
              aria-hidden="true"
              className="mt-2 font-display text-4xl font-normal tracking-[0.16em] text-[#F4F1E8] sm:text-7xl sm:tracking-[0.22em] lg:text-8xl"
            >
              LUXENLO
            </p>
          </div>
          <p className="type-script text-[#C5A87C]">Beyond Ordinary Living</p>
        </Container>
      </div>

      <Container size="wide" className="py-16 sm:py-20">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-7 lg:col-span-4">
            <div className="space-y-3">
              <Link
                href="/"
                aria-label="Luxenlo Home"
                className="group inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <BrandLockup tone="light" size="md" />
              </Link>
              <p className="type-body max-w-sm text-[#F4F1E8]/70">
                An international luxury real estate gallery and multi-tenant property platform
                dedicated to architectural permanence, private representation, and serene digital
                craft.
              </p>
            </div>
            <NewsletterForm />
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-12">
            <div className="space-y-5">
              <h3 className="type-eyebrow !text-[10px] text-[#C5A87C]">Portfolio</h3>
              <ul className="space-y-3 text-sm text-[#F4F1E8]/78">
                <li>
                  <Link
                    href="/properties"
                    className="lux-underline transition-colors hover:text-[#C5A87C]"
                  >
                    All Residences
                  </Link>
                </li>
                <li>
                  <Link
                    href={buildPropertiesUrl({ intent: 'buy' })}
                    className="lux-underline transition-colors hover:text-[#C5A87C]"
                  >
                    Private Acquisitions
                  </Link>
                </li>
                <li>
                  <Link
                    href={buildPropertiesUrl({ intent: 'rent' })}
                    className="lux-underline transition-colors hover:text-[#C5A87C]"
                  >
                    Executive Leases
                  </Link>
                </li>
                <li>
                  <Link
                    href="/agencies"
                    className="lux-underline transition-colors hover:text-[#C5A87C]"
                  >
                    Partner Agencies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/agents"
                    className="lux-underline transition-colors hover:text-[#C5A87C]"
                  >
                    Private Advisors
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-5">
              <h3 className="type-eyebrow !text-[10px] text-[#C5A87C]">Typologies</h3>
              <ul className="space-y-3 text-sm text-[#F4F1E8]/78">
                {PROPERTY_CATEGORIES.map((category) => (
                  <li key={category}>
                    <Link
                      href={buildPropertiesUrl({ category })}
                      className="lux-underline transition-colors hover:text-[#C5A87C]"
                    >
                      {CATEGORY_LABELS[category]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <h3 className="type-eyebrow !text-[10px] text-[#C5A87C]">House &amp; Editorial</h3>
              <ul className="space-y-3 text-sm text-[#F4F1E8]/78">
                <li>
                  <Link
                    href="/about"
                    className="lux-underline transition-colors hover:text-[#C5A87C]"
                  >
                    About Luxenlo
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    className="lux-underline transition-colors hover:text-[#C5A87C]"
                  >
                    Agency Plans
                  </Link>
                </li>
                <li>
                  <Link
                    href="/journal"
                    className="lux-underline transition-colors hover:text-[#C5A87C]"
                  >
                    The Journal
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="lux-underline transition-colors hover:text-[#C5A87C]"
                  >
                    Questions &amp; Answers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="lux-underline transition-colors hover:text-[#C5A87C]"
                  >
                    Contact Desk
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#C5A87C]/15 pt-8 text-xs text-[#F4F1E8]/55 md:flex-row md:items-center">
          <div className="space-y-1">
            <p>&copy; {new Date().getFullYear()} Luxenlo. All rights reserved.</p>
            <p className="text-[11px] text-[#F4F1E8]/45">
              Illustrative portfolio showcase — residences, valuations, advisors, and agencies
              displayed are demonstration records.
            </p>
          </div>
          <div className="flex items-center gap-7">
            <Link href="/privacy" className="transition-colors hover:text-[#C5A87C]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#C5A87C]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
