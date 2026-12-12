import { ArrowLeftIcon, Badge, buttonVariants, Container } from '@luxenlo/ui';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[78vh] items-center bg-[#F7F5EF] py-32">
      <Container size="narrow" className="space-y-7 text-center">
        <Badge variant="status">404 · Page Not Found</Badge>
        <h1 className="type-title-xl text-[#14251E]">This Residence Could Not Be Located.</h1>
        <p className="type-lead mx-auto max-w-lg text-[#101512]/72">
          The address or dossier you requested may have moved or does not exist in our curated
          collection.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link href="/" className={buttonVariants({ variant: 'primary', size: 'md' })}>
            <ArrowLeftIcon />
            Return Home
          </Link>
          <Link href="/properties" className={buttonVariants({ variant: 'outline', size: 'md' })}>
            Browse Properties
          </Link>
        </div>
      </Container>
    </div>
  );
}
