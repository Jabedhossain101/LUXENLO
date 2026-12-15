import type { JournalArticle } from '@luxenlo/types';
import { buttonVariants, Container, DemoNotice } from '@luxenlo/ui';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '../../components/layout/page-hero';
import { catalogRepository } from '../../lib/catalog/repository';

export const metadata: Metadata = {
  title: 'Journal & Insights',
  description:
    'Architectural perspectives, international market insights, and material studies from the Luxenlo demonstration editorial desk.',
};

const JOURNAL_CATEGORIES: ReadonlyArray<JournalArticle['category']> = [
  'Architecture',
  'Market Insights',
  'Luxury Lifestyle',
];

interface JournalPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function JournalPage({ searchParams }: JournalPageProps) {
  const params = await searchParams;
  const rawCategory = Array.isArray(params.category) ? params.category[0] : params.category;
  const activeCategory = JOURNAL_CATEGORIES.includes(rawCategory as JournalArticle['category'])
    ? (rawCategory as JournalArticle['category'])
    : undefined;

  const articles = await catalogRepository.getJournalArticles(activeCategory);

  return (
    <div className="pb-24 pt-[86px]">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Journal' }]}
        eyebrow="Editorial Perspectives"
        title="The Luxenlo Journal"
        subtitle="Essays examining architectural permanence, material honesty, and cross-border real estate craft."
      />

      <Container size="wide" className="mt-10 space-y-10">
        <DemoNotice message="Journal articles below are original demonstration editorial pieces included to showcase the Luxenlo publishing aesthetic." />

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/journal"
            className={buttonVariants({
              variant: activeCategory === undefined ? 'primary' : 'subtle',
              size: 'sm',
            })}
          >
            All Essays
          </Link>
          {JOURNAL_CATEGORIES.map((category) => (
            <Link
              key={category}
              href={`/journal?category=${encodeURIComponent(category)}`}
              className={buttonVariants({
                variant: activeCategory === category ? 'primary' : 'subtle',
                size: 'sm',
              })}
            >
              {category}
            </Link>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/journal/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-[2px] border border-[#071631]/12 bg-white text-[#071631] transition-all hover:border-[#8F563D]/55 hover:shadow-[0_24px_54px_-28px_rgba(7,22,49,0.18)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#EFECE4]">
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between space-y-5 p-7 sm:p-8">
                <div className="space-y-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8F563D]">
                    {article.category} · {article.readTimeMinutes} Min Read
                  </p>
                  <h2 className="font-serif text-3xl font-medium leading-tight text-[#071631] transition-colors group-hover:text-[#8F563D]">
                    {article.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#1C2430]/75">{article.excerpt}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#071631] transition-colors group-hover:text-[#8F563D]">
                  Read Essay
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
