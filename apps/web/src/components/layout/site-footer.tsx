import { PROPERTY_CATEGORIES } from '@luxenlo/types';
import { Container } from '@luxenlo/ui';
import Link from 'next/link';
import { buildPropertiesUrl, CATEGORY_LABELS } from '../../lib/catalog/format';
import { BrandLockup } from './brand-logo';
import { NewsletterForm } from './newsletter-form';

export function SiteFooter() {
  return (
    <footer className="border-t border-[#D6BF8B]/20 bg-[#101512] text-[#F7F5EF]">
      <Container size="wide" className="py-20 sm:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-7 lg:col-span-4">
            <div className="space-y-2.5">
              <Link
                href="/"
                aria-label="Luxenlo Home"
                className="group inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <BrandLockup tone="light" size="lg" />
              </Link>
              <p className="type-eyebrow !text-[10px] text-[#D6BF8B]">Beyond Ordinary Living</p>
            </div>
            <p className="type-body max-w-sm text-[#F7F5EF]/70">
              An international luxury real estate gallery and multi-tenant property platform
              dedicated to architectural permanence, private representation, and serene digital
              craft.
            </p>
            <NewsletterForm />
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-12">
            <div className="space-y-5">
              <h3 className="type-eyebrow !text-[10px] text-[#D6BF8B]">Portfolio</h3>
              <ul className="space-y-3 text-sm text-[#F7F5EF]/75">
                <li>
                  <Link
                    href="/properties"
                    className="lux-underline transition-colors hover:text-[#D6BF8B]"
                  >
                    All Residences
                  </Link>
                </li>
                <li>
                  <Link
                    href={buildPropertiesUrl({ intent: 'buy' })}
                    className="lux-underline transition-colors hover:text-[#D6BF8B]"
                  >
                    Private Acquisitions
                  </Link>
                </li>
                <li>
                  <Link
                    href={buildPropertiesUrl({ intent: 'rent' })}
                    className="lux-underline transition-colors hover:text-[#D6BF8B]"
                  >
                    Executive Leases
                  </Link>
                </li>
                <li>
                  <Link
                    href="/agencies"
                    className="lux-underline transition-colors hover:text-[#D6BF8B]"
                  >
                    Partner Agencies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/agents"
                    className="lux-underline transition-colors hover:text-[#D6BF8B]"
                  >
                    Private Advisors
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-5">
              <h3 className="type-eyebrow !text-[10px] text-[#D6BF8B]">Typologies</h3>
              <ul className="space-y-3 text-sm text-[#F7F5EF]/75">
                {PROPERTY_CATEGORIES.map((category) => (
                  <li key={category}>
                    <Link
                      href={buildPropertiesUrl({ category })}
                      className="lux-underline transition-colors hover:text-[#D6BF8B]"
                    >
                      {CATEGORY_LABELS[category]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <h3 className="type-eyebrow !text-[10px] text-[#D6BF8B]">House &amp; Editorial</h3>
              <ul className="space-y-3 text-sm text-[#F7F5EF]/75">
                <li>
                  <Link
                    href="/about"
                    className="lux-underline transition-colors hover:text-[#D6BF8B]"
                  >
                    About Luxenlo
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    className="lux-underline transition-colors hover:text-[#D6BF8B]"
                  >
                    Agency Plans
                  </Link>
                </li>
                <li>
                  <Link
                    href="/journal"
                    className="lux-underline transition-colors hover:text-[#D6BF8B]"
                  >
                    The Journal
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="lux-underline transition-colors hover:text-[#D6BF8B]"
                  >
                    Questions &amp; Answers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="lux-underline transition-colors hover:text-[#D6BF8B]"
                  >
                    Contact Desk
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#D6BF8B]/15 pt-8 text-xs text-[#F7F5EF]/55 md:flex-row md:items-center">
          <div className="space-y-1">
            <p>&copy; {new Date().getFullYear()} Luxenlo. All rights reserved.</p>
            <p className="text-[11px] text-[#F7F5EF]/45">
              Illustrative portfolio showcase — residences, valuations, advisors, and agencies
              displayed are demonstration records.
            </p>
          </div>
          <div className="flex items-center gap-7">
            <Link href="/privacy" className="transition-colors hover:text-[#D6BF8B]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#D6BF8B]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
