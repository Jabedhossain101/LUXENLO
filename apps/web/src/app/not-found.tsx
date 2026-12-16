import { ArrowLeftIcon, Badge, buttonVariants, Container } from '@luxenlo/ui';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[78vh] items-center bg-[#221F1B] py-32 text-[#F6F2EA]">
      <Container size="narrow" className="space-y-7 text-center">
        <Badge variant="gold">404 · Page Not Found</Badge>
        <h1 className="type-title-xl text-[#F6F2EA]">This Residence Could Not Be Located.</h1>
        <p className="type-lead mx-auto max-w-lg text-[#F6F2EA]/72">
          The address or dossier you requested may have moved or does not exist in our curated
          collection.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link href="/" className={buttonVariants({ variant: 'secondary', size: 'md' })}>
            <ArrowLeftIcon />
            Return Home
          </Link>
          <Link
            href="/properties"
            className={buttonVariants({ variant: 'outlineLight', size: 'md' })}
          >
            Browse Properties
          </Link>
        </div>
      </Container>
    </div>
  );
}
