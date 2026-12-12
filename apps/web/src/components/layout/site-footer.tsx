import { PROPERTY_CATEGORIES } from '@luxenlo/types';
import { Container } from '@luxenlo/ui';
import Link from 'next/link';
import { buildPropertiesUrl, CATEGORY_LABELS } from '../../lib/catalog/format';
import { NewsletterForm } from './newsletter-form';

export function SiteFooter() {
  return (
    <footer className="border-t border-[#D6BF8B]/20 bg-[#101512] text-[#F7F5EF]">
      <Container size="wide" className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <div className="space-y-2">
              <Link
                href="/"
                className="font-serif text-3xl font-semibold tracking-[0.22em] text-[#F7F5EF]"
              >
                LUXENLO
              </Link>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#D6BF8B]">
                Beyond Ordinary Living
              </p>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#F7F5EF]/70">
              An international luxury real estate gallery and multi-tenant property management SaaS
              platform. All listings, advisors, and agencies currently shown are demonstration
              records.
            </p>
            <NewsletterForm />
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8 lg:pl-10">
            <div className="space-y-4">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D6BF8B]">
                Residences
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F7F5EF]/75">
                <li>
                  <Link href="/properties" className="transition-colors hover:text-[#D6BF8B]">
                    All Properties
                  </Link>
                </li>
                <li>
                  <Link
                    href={buildPropertiesUrl({ intent: 'buy' })}
                    className="transition-colors hover:text-[#D6BF8B]"
                  >
                    Private Acquisitions
                  </Link>
                </li>
                <li>
                  <Link
                    href={buildPropertiesUrl({ intent: 'rent' })}
                    className="transition-colors hover:text-[#D6BF8B]"
                  >
                    Executive Leases
                  </Link>
                </li>
                <li>
                  <Link href="/agencies" className="transition-colors hover:text-[#D6BF8B]">
                    Partner Agencies (Demo)
                  </Link>
                </li>
                <li>
                  <Link href="/agents" className="transition-colors hover:text-[#D6BF8B]">
                    Advisors Directory (Demo)
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D6BF8B]">
                Categories
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F7F5EF]/75">
                {PROPERTY_CATEGORIES.map((category) => (
                  <li key={category}>
                    <Link
                      href={buildPropertiesUrl({ category })}
                      className="transition-colors hover:text-[#D6BF8B]"
                    >
                      {CATEGORY_LABELS[category]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D6BF8B]">
                Platform &amp; Company
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F7F5EF]/75">
                <li>
                  <Link href="/about" className="transition-colors hover:text-[#D6BF8B]">
                    About Luxenlo
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="transition-colors hover:text-[#D6BF8B]">
                    Agency SaaS Plans
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="transition-colors hover:text-[#D6BF8B]">
                    Editorial Journal
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="transition-colors hover:text-[#D6BF8B]">
                    Frequently Asked Questions
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="transition-colors hover:text-[#D6BF8B]">
                    Contact Desk
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#D6BF8B]/15 pt-8 text-xs text-[#F7F5EF]/55 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Luxenlo. Phase 02 Public Web Showcase.</p>
          <div className="flex items-center gap-6">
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
