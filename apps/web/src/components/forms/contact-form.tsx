'use client';

import { contactInquirySchema, type ContactInquiryInput } from '@luxenlo/validation';
import { buttonVariants } from '@luxenlo/ui';
import { Info } from 'lucide-react';
import { type FormEvent, useState } from 'react';

interface ContactFormProps {
  defaultTopic?: ContactInquiryInput['topic'];
  recipientLabel?: string;
}

const TOPICS: Array<{ value: ContactInquiryInput['topic']; label: string }> = [
  { value: 'buying', label: 'Property Acquisition / Lease Inquiry' },
  { value: 'listing', label: 'Submit a Residence (Future Phase)' },
  { value: 'agency-partnership', label: 'Multi-Tenant Agency SaaS Partnership' },
  { value: 'press', label: 'Editorial & Press' },
  { value: 'general', label: 'General Inquiry' },
];

export function ContactForm({
  defaultTopic = 'general',
  recipientLabel = 'Luxenlo Desk',
}: ContactFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<ContactInquiryInput['topic']>(defaultTopic);
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [validatedDemo, setValidatedDemo] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setValidatedDemo(false);

    const parsed = contactInquirySchema.safeParse({
      fullName,
      email,
      topic,
      organization: organization || undefined,
      message,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setValidatedDemo(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-[2px] border border-[#071631]/12 bg-white p-7 text-[#071631] sm:p-9"
    >
      <div className="space-y-2 border-b border-[#071631]/10 pb-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8F563D]">
          Demonstration Correspondence Form
        </p>
        <h2 className="font-serif text-3xl font-medium text-[#071631]">
          Connect with {recipientLabel}
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#071631]/75"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder="Camille Laurent"
            className="w-full rounded-[2px] border border-[#071631]/16 bg-[#F6F3EC]/60 px-4 py-3 text-sm text-[#071631] placeholder:text-[#1C2430]/45 focus:border-[#071631] focus:outline-none"
          />
          {errors.fullName ? <p className="mt-1 text-xs text-red-700">{errors.fullName}</p> : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#071631]/75"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="camille@privateoffice.com"
            className="w-full rounded-[2px] border border-[#071631]/16 bg-[#F6F3EC]/60 px-4 py-3 text-sm text-[#071631] placeholder:text-[#1C2430]/45 focus:border-[#071631] focus:outline-none"
          />
          {errors.email ? <p className="mt-1 text-xs text-red-700">{errors.email}</p> : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-topic"
            className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#071631]/75"
          >
            Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value as ContactInquiryInput['topic'])}
            className="w-full rounded-[2px] border border-[#071631]/16 bg-[#F6F3EC]/60 px-4 py-3 text-sm text-[#071631] focus:border-[#071631] focus:outline-none"
          >
            {TOPICS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-org"
            className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#071631]/75"
          >
            Agency / Office (Optional)
          </label>
          <input
            id="contact-org"
            type="text"
            value={organization}
            onChange={(event) => setOrganization(event.target.value)}
            placeholder="Optional firm name"
            className="w-full rounded-[2px] border border-[#071631]/16 bg-[#F6F3EC]/60 px-4 py-3 text-sm text-[#071631] placeholder:text-[#1C2430]/45 focus:border-[#071631] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#071631]/75"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Share details about your residence criteria or agency workspace goals..."
          className="w-full rounded-[2px] border border-[#071631]/16 bg-[#F6F3EC]/60 px-4 py-3 text-sm text-[#071631] placeholder:text-[#1C2430]/45 focus:border-[#071631] focus:outline-none"
        />
        {errors.message ? <p className="mt-1 text-xs text-red-700">{errors.message}</p> : null}
      </div>

      <button type="submit" className={buttonVariants({ variant: 'primary', size: 'md' })}>
        Validate Inquiry (Demo)
      </button>

      {validatedDemo ? (
        <div
          role="status"
          className="flex items-start gap-3 rounded-[2px] border border-[#071631]/18 bg-[#EFECE4] p-4 text-xs leading-relaxed text-[#071631]"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8F563D]" aria-hidden="true" />
          <p>
            <strong>Demonstration Notice:</strong> Your message passed Zod schema validation
            locally. Automated CRM lead capture and Resend email delivery are scheduled for Phase
            06—no inquiry was stored or dispatched.
          </p>
        </div>
      ) : null}
    </form>
  );
}
