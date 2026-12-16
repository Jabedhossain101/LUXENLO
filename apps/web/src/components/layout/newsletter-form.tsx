'use client';

import { newsletterSchema } from '@luxenlo/validation';
import { ArrowRight } from 'lucide-react';
import { type FormEvent, useState } from 'react';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setNoticeMessage(null);

    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      setErrorMessage(parsed.error.issues[0]?.message ?? 'Please enter a valid email address.');
      return;
    }

    setNoticeMessage(
      'Input validated locally. Automated editorial dispatch via Resend is scheduled for Phase 06—no email subscription was persisted yet.',
    );
    setEmail('');
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <label
        htmlFor="footer-newsletter-email"
        className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#86693B]"
      >
        Editorial Dispatch (Pre-Launch Preview)
      </label>
      <div className="flex items-stretch overflow-hidden rounded-full border border-[#D5C9B5] bg-[#FFFFFF] focus-within:border-[#C5A876]">
        <input
          id="footer-newsletter-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="your.name@privateoffice.com"
          className="w-full bg-transparent px-4 py-3 text-xs text-[#1C1A17] placeholder:text-[#7B7265] focus:outline-none"
          aria-invalid={errorMessage ? 'true' : 'false'}
        />
        <button
          type="submit"
          aria-label="Preview newsletter signup"
          className="flex items-center justify-center border-l border-[#E5DDD0] bg-[#FAF7F1] px-4 text-[#86693B] transition-colors hover:bg-[#C5A876] hover:text-[#1C1A17]"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {errorMessage ? (
        <p role="alert" className="text-xs text-rose-700">
          {errorMessage}
        </p>
      ) : null}
      {noticeMessage ? (
        <p role="status" className="text-xs leading-relaxed text-[#86693B]">
          {noticeMessage}
        </p>
      ) : null}
    </form>
  );
}
