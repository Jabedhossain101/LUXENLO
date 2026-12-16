import { PROPERTY_CATEGORIES } from '@luxenlo/types';
import { Container } from '@luxenlo/ui';
import Link from 'next/link';
import { buildPropertiesUrl, CATEGORY_LABELS } from '../../lib/catalog/format';
import { BrandLockup } from './brand-logo';
import { NewsletterForm } from './newsletter-form';

export function SiteFooter() {
  return (
    <footer className="border-t border-[#DFD5C2] bg-[#EFE9DD] text-[#1C1A17]">
      {/* Monumental Light Luxury Brand Crest Band */}
      <div className="border-b border-[#DFD5C2]">
        <Container
          size="wide"
          className="flex flex-col items-start justify-between gap-4 py-12 sm:flex-row sm:items-end sm:py-16"
        >
          <div>
            <p className="type-eyebrow !text-[10px] text-[#86693B]">
              International Architectural Residences
            </p>
            <p
              aria-hidden="true"
              className="mt-2 font-display text-4xl font-normal tracking-[0.16em] text-[#1C1A17] sm:text-7xl sm:tracking-[0.22em] lg:text-8xl"
            >
              LUXENLO
            </p>
          </div>
          <p className="type-script text-[#86693B]">Beyond Ordinary Living</p>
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
                <BrandLockup tone="dark" size="md" />
              </Link>
              <p className="type-body max-w-sm text-[#5E564B]">
                An international luxury real estate gallery and multi-tenant property platform
                dedicated to architectural permanence, private representation, and serene digital
                craft.
              </p>
            </div>
            <NewsletterForm />
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-12">
            <div className="space-y-5">
              <h3 className="type-eyebrow !text-[10px] text-[#86693B]">Portfolio</h3>
              <ul className="space-y-3 text-sm text-[#5E564B]">
                <li>
                  <Link
                    href="/properties"
                    className="lux-underline transition-colors hover:text-[#1C1A17]"
                  >
                    All Residences
                  </Link>
                </li>
                <li>
                  <Link
                    href={buildPropertiesUrl({ intent: 'buy' })}
                    className="lux-underline transition-colors hover:text-[#1C1A17]"
                  >
                    Private Acquisitions
                  </Link>
                </li>
                <li>
                  <Link
                    href={buildPropertiesUrl({ intent: 'rent' })}
                    className="lux-underline transition-colors hover:text-[#1C1A17]"
                  >
                    Executive Leases
                  </Link>
                </li>
                <li>
                  <Link
                    href="/agencies"
                    className="lux-underline transition-colors hover:text-[#1C1A17]"
                  >
                    Partner Agencies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/agents"
                    className="lux-underline transition-colors hover:text-[#1C1A17]"
                  >
                    Private Advisors
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-5">
              <h3 className="type-eyebrow !text-[10px] text-[#86693B]">Typologies</h3>
              <ul className="space-y-3 text-sm text-[#5E564B]">
                {PROPERTY_CATEGORIES.map((category) => (
                  <li key={category}>
                    <Link
                      href={buildPropertiesUrl({ category })}
                      className="lux-underline transition-colors hover:text-[#1C1A17]"
                    >
                      {CATEGORY_LABELS[category]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <h3 className="type-eyebrow !text-[10px] text-[#86693B]">House &amp; Editorial</h3>
              <ul className="space-y-3 text-sm text-[#5E564B]">
                <li>
                  <Link
                    href="/about"
                    className="lux-underline transition-colors hover:text-[#1C1A17]"
                  >
                    About Luxenlo
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    className="lux-underline transition-colors hover:text-[#1C1A17]"
                  >
                    Agency Plans
                  </Link>
                </li>
                <li>
                  <Link
                    href="/journal"
                    className="lux-underline transition-colors hover:text-[#1C1A17]"
                  >
                    The Journal
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="lux-underline transition-colors hover:text-[#1C1A17]"
                  >
                    Questions &amp; Answers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="lux-underline transition-colors hover:text-[#1C1A17]"
                  >
                    Contact Desk
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#DFD5C2] pt-8 text-xs text-[#5E564B] md:flex-row md:items-center">
          <div className="space-y-1">
            <p>&copy; {new Date().getFullYear()} Luxenlo. All rights reserved.</p>
            <p className="text-[11px] text-[#7B7265]">
              Illustrative portfolio showcase — residences, valuations, advisors, and agencies
              displayed are demonstration records.
            </p>
          </div>
          <div className="flex items-center gap-7">
            <Link href="/privacy" className="transition-colors hover:text-[#1C1A17]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#1C1A17]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
