import { Badge, buttonVariants, Container } from '@luxenlo/ui';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] items-center bg-[#F7F5EF] py-28">
      <Container size="narrow" className="space-y-7 text-center">
        <Badge variant="status">404 · Page Not Found</Badge>
        <h1 className="font-serif text-5xl font-medium text-[#14251E] sm:text-6xl">
          This Residence Could Not Be Located.
        </h1>
        <p className="mx-auto max-w-lg text-sm leading-relaxed text-[#101512]/72 sm:text-base">
          The address or dossier you requested may have moved or does not exist in our curated
          demonstration collection.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link href="/" className={buttonVariants({ variant: 'primary', size: 'md' })}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link href="/properties" className={buttonVariants({ variant: 'secondary', size: 'md' })}>
            Browse Properties
          </Link>
        </div>
      </Container>
    </div>
  );
}
