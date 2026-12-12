'use client';

import { viewingInquirySchema } from '@luxenlo/validation';
import { buttonVariants, cn } from '@luxenlo/ui';
import { CalendarClock, Info } from 'lucide-react';
import { type FormEvent, useState } from 'react';

interface ViewingRequestFormProps {
  propertyTitle: string;
  advisorName: string;
}

export function ViewingRequestForm({ propertyTitle, advisorName }: ViewingRequestFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [viewingType, setViewingType] = useState<'private-in-person' | 'live-virtual'>(
    'private-in-person',
  );
  const [notes, setNotes] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setDemoSubmitted(false);
    setFieldErrors({});

    const parsed = viewingInquirySchema.safeParse({
      fullName,
      email,
      phone,
      preferredDate,
      viewingType,
      notes: notes || undefined,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setDemoSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-[2px] border border-[#14251E]/15 bg-white p-6 sm:p-7"
    >
      <div className="space-y-2 border-b border-[#101512]/10 pb-4">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C2A66B]">
          <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Demonstration Viewing Interface</span>
        </div>
        <h3 className="font-serif text-2xl font-medium text-[#14251E]">
          Request a Private Viewing
        </h3>
        <p className="text-xs leading-relaxed text-[#101512]/65">
          Preview request workflow for {propertyTitle}. Live appointment scheduling with{' '}
          {advisorName} launches in Phase 06.
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2" role="group" aria-label="Viewing format">
          {(
            [
              { value: 'private-in-person', label: 'In-Person' },
              { value: 'live-virtual', label: 'Live Virtual' },
            ] as const
          ).map((option) => {
            const active = viewingType === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setViewingType(option.value)}
                aria-pressed={active}
                className={cn(
                  'rounded-[2px] border px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors',
                  active
                    ? 'border-[#14251E] bg-[#14251E] text-[#F7F5EF]'
                    : 'border-[#101512]/15 bg-[#F7F5EF]/60 text-[#14251E]',
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div>
          <label
            htmlFor="viewing-full-name"
            className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#14251E]/75"
          >
            Full Name
          </label>
          <input
            id="viewing-full-name"
            type="text"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder="Alexander Sterling"
            className="w-full rounded-[2px] border border-[#101512]/15 bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#101512] focus:border-[#14251E] focus:outline-none"
          />
          {fieldErrors.fullName ? (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.fullName}</p>
          ) : null}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="viewing-email"
              className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#14251E]/75"
            >
              Email
            </label>
            <input
              id="viewing-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="principal@office.com"
              className="w-full rounded-[2px] border border-[#101512]/15 bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#101512] focus:border-[#14251E] focus:outline-none"
            />
            {fieldErrors.email ? (
              <p className="mt-1 text-xs text-red-700">{fieldErrors.email}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="viewing-phone"
              className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#14251E]/75"
            >
              Phone
            </label>
            <input
              id="viewing-phone"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="+41 44 000 00 00"
              className="w-full rounded-[2px] border border-[#101512]/15 bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#101512] focus:border-[#14251E] focus:outline-none"
            />
            {fieldErrors.phone ? (
              <p className="mt-1 text-xs text-red-700">{fieldErrors.phone}</p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="viewing-date"
            className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#14251E]/75"
          >
            Preferred Date
          </label>
          <input
            id="viewing-date"
            type="date"
            value={preferredDate}
            onChange={(event) => setPreferredDate(event.target.value)}
            className="w-full rounded-[2px] border border-[#101512]/15 bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#101512] focus:border-[#14251E] focus:outline-none"
          />
          {fieldErrors.preferredDate ? (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.preferredDate}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="viewing-notes"
            className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#14251E]/75"
          >
            Notes (Optional)
          </label>
          <textarea
            id="viewing-notes"
            rows={3}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Preferred time window or architectural dossier questions..."
            className="w-full rounded-[2px] border border-[#101512]/15 bg-[#F7F5EF]/50 px-3.5 py-2.5 text-sm text-[#101512] focus:border-[#14251E] focus:outline-none"
          />
        </div>
      </div>

      <button
        type="submit"
        className={buttonVariants({
          variant: 'primary',
          size: 'md',
          className: 'w-full whitespace-normal px-5 text-center sm:whitespace-nowrap sm:px-8',
        })}
      >
        Validate Viewing Request (Demo)
      </button>

      {demoSubmitted ? (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-[2px] border border-[#14251E]/20 bg-[#EFECE3] p-3.5 text-xs leading-relaxed text-[#14251E]"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C2A66B]" aria-hidden="true" />
          <p>
            <strong>Demonstration Only:</strong> Your viewing request passed client-side Zod
            validation. Because the Phase 06 appointments backend is not yet connected, no
            appointment was scheduled or transmitted.
          </p>
        </div>
      ) : null}
    </form>
  );
}
