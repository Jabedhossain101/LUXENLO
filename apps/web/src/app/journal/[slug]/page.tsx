import { Breadcrumb, buttonVariants, Container } from '@luxenlo/ui';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DEMO_JOURNAL_ARTICLES } from '../../../lib/catalog/demo-data';
import { catalogRepository } from '../../../lib/catalog/repository';

interface JournalArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DEMO_JOURNAL_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: JournalArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await catalogRepository.getJournalArticleBySlug(slug);
  if (!article) {
    return { title: 'Article Not Found' };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function JournalArticlePage({ params }: JournalArticlePageProps) {
  const { slug } = await params;
  const article = await catalogRepository.getJournalArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const allArticles = await catalogRepository.getJournalArticles();
  const related = allArticles.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <article className="pb-24 pt-[86px]">
      <header className="border-b border-[#D69B7E]/22 bg-[#071631] py-14 text-[#F6F3EC] sm:py-16">
        <Container size="narrow" className="space-y-6">
          <Breadcrumb
            tone="dark"
            linkComponent={Link}
            items={[
              { label: 'Home', href: '/' },
              { label: 'Journal', href: '/journal' },
              { label: article.title },
            ]}
          />
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D69B7E]">
            {article.category} · {article.readTimeMinutes} Min Read · {article.publishedAt}
          </p>
          <h1 className="font-serif text-4xl font-medium leading-[1.08] text-[#F6F3EC] sm:text-5xl lg:text-6xl">
            {article.title}
          </h1>
          <p className="text-base leading-relaxed text-[#F6F3EC]/80 sm:text-lg">
            {article.excerpt}
          </p>
          <p className="text-xs uppercase tracking-[0.18em] text-[#D69B7E]/85">
            By {article.authorName} · {article.authorRole}
          </p>
        </Container>
      </header>

      <Container size="narrow" className="mt-10 space-y-12">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] border border-[#071631]/12 bg-[#EFECE4]">
          <Image
            src={article.coverImage}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="space-y-6 text-base leading-[1.85] text-[#1C2430]/84 sm:text-lg">
          {article.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="border-t border-[#071631]/12 pt-8">
          <Link href="/journal" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Journal
          </Link>
        </div>

        {related.length > 0 ? (
          <section className="space-y-6 border-t border-[#071631]/12 pt-12">
            <h2 className="font-serif text-3xl font-medium text-[#071631]">Further Reading</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/journal/${item.slug}`}
                  className="group rounded-[2px] border border-[#071631]/12 bg-white p-6 text-[#071631] transition-colors hover:border-[#8F563D]/55"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F563D]">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#071631] transition-colors group-hover:text-[#8F563D]">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </article>
  );
}
