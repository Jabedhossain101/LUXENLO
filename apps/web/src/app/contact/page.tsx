import type { ContactInquiryInput } from '@luxenlo/validation';
import { Container, DemoNotice } from '@luxenlo/ui';
import { Clock, Globe2, Mail } from 'lucide-react';
import type { Metadata } from 'next';
import { ContactForm } from '../../components/forms/contact-form';
import { PageHero } from '../../components/layout/page-hero';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Connect with Luxenlo regarding demonstration property inquiries, future residence listings, or multi-tenant agency onboarding.',
};

interface ContactPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const VALID_TOPICS = new Set<ContactInquiryInput['topic']>([
  'buying',
  'listing',
  'agency-partnership',
  'press',
  'general',
]);

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const rawTopic = Array.isArray(params.topic) ? params.topic[0] : params.topic;
  const defaultTopic: ContactInquiryInput['topic'] =
    rawTopic && VALID_TOPICS.has(rawTopic as ContactInquiryInput['topic'])
      ? (rawTopic as ContactInquiryInput['topic'])
      : 'general';

  return (
    <div className="pb-24 pt-[86px]">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        eyebrow="Private Correspondence"
        title="Contact Luxenlo"
        subtitle="Preview our structured inquiry experience for private acquisitions, agency onboarding, and editorial correspondence."
      />

      <Container size="wide" className="mt-10 space-y-10">
        <DemoNotice message="This contact experience validates submissions locally via @luxenlo/validation. Live email delivery (Resend) and CRM persistence arrive in Phase 06." />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <div className="space-y-6 rounded-[2px] border border-[#D69B7E]/28 bg-[#0E1217] p-8 text-[#F6F3EC]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D69B7E]">
                International Desk (Demo)
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#F6F3EC]">Quiet Discretion</h2>
              <p className="text-sm leading-relaxed text-[#F6F3EC]/78">
                Luxenlo is built to route every buyer, tenant, and brokerage inquiry directly to the
                responsible workspace with full auditability.
              </p>

              <div className="space-y-4 border-t border-[#D69B7E]/20 pt-5 text-sm">
                <p className="flex items-center gap-3 text-[#F6F3EC]/85">
                  <Mail className="h-4 w-4 text-[#D69B7E]" aria-hidden="true" />
                  concierge@demo.luxenlo.example
                </p>
                <p className="flex items-center gap-3 text-[#F6F3EC]/85">
                  <Globe2 className="h-4 w-4 text-[#D69B7E]" aria-hidden="true" />
                  Europe · UK · Switzerland · UAE
                </p>
                <p className="flex items-center gap-3 text-[#F6F3EC]/85">
                  <Clock className="h-4 w-4 text-[#D69B7E]" aria-hidden="true" />
                  Phase 02 Demonstration Mode
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactForm defaultTopic={defaultTopic} />
          </div>
        </div>
      </Container>
    </div>
  );
}
