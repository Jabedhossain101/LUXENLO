import { Badge, Container, SectionHeading, SurfaceCard } from '@luxenlo/ui';
import { ApiHealthIndicator } from '../components/api-health-indicator';
import { getWebEnv } from '../lib/env';

const FOUNDATION_PILLARS = [
  {
    code: '01',
    title: 'Editorial Web Application',
    status: 'Phase 01 Active',
    description:
      'Next.js App Router with strict TypeScript, Tailwind CSS v4 design tokens, self-hosted Cormorant Garamond & Manrope typography, and accessible primitives.',
  },
  {
    code: '02',
    title: 'NestJS + Fastify v5 Core API',
    status: 'Phase 01 Active',
    description:
      'Modular monolith HTTP layer featuring URI versioning (/api/v1), Pino structured logging, Helmet security headers, strict CORS allowlists, and Zod validation.',
  },
  {
    code: '03',
    title: 'Neon & Drizzle Data Layer',
    status: 'Foundation Ready',
    description:
      'PostgreSQL schema foundation with platform and tenant role enums, UTC audit timestamp helpers, and bounded SELECT 1 health diagnostics.',
  },
  {
    code: '04',
    title: 'Worker & Monorepo Pipeline',
    status: 'Foundation Ready',
    description:
      'Independently deployable background worker scaffold alongside Turborepo, pnpm workspaces, Docker Compose services, and GitHub Actions CI.',
  },
] as const;

const ROADMAP_MILESTONES = [
  {
    phase: 'Phase 01',
    label: 'Project Foundation & Architecture',
    state: 'Completed Foundation',
    active: true,
  },
  {
    phase: 'Phase 02',
    label: 'Identity, Better Auth & Multi-Tenant Agency Workspaces',
    state: 'Planned',
    active: false,
  },
  {
    phase: 'Phase 03',
    label: 'Luxury Property Catalog, Search & Mapbox Discovery',
    state: 'Planned',
    active: false,
  },
  {
    phase: 'Phase 04+',
    label: 'Dashboards, Viewings, CRM, Real-Time Messaging, Stripe Billing & AI Concierge',
    state: 'Planned',
    active: false,
  },
] as const;

export default function HomePage() {
  const env = getWebEnv();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-[#D6BF8B]/20 bg-[#14251E] text-[#F7F5EF]">
        <Container size="wide" className="flex h-20 items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="font-serif text-2xl font-semibold tracking-[0.22em] text-[#F7F5EF]">
              LUXENLO
            </span>
            <span className="hidden h-4 w-px bg-[#D6BF8B]/30 sm:inline-block" aria-hidden="true" />
            <span className="hidden text-[11px] uppercase tracking-[0.22em] text-[#D6BF8B] sm:inline-block">
              International Real Estate SaaS
            </span>
          </div>

          <nav
            aria-label="Primary"
            className="flex items-center gap-6 text-xs uppercase tracking-[0.18em] text-[#F7F5EF]/80"
          >
            <a href="#architecture" className="transition-colors hover:text-[#D6BF8B]">
              Architecture
            </a>
            <a href="#roadmap" className="transition-colors hover:text-[#D6BF8B]">
              Roadmap
            </a>
          </nav>
        </Container>
      </header>

      <main id="main-content" className="flex-1">
        <section className="relative overflow-hidden border-b border-[#D6BF8B]/25 bg-[#14251E] py-24 text-[#F7F5EF] sm:py-32">
          <Container size="wide">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
              <div className="space-y-8 lg:col-span-8">
                <Badge variant="gold">Phase 01 · Architecture Foundation</Badge>

                <div className="space-y-5">
                  <h1 className="font-serif text-5xl font-medium leading-[1.04] tracking-[-0.015em] text-[#F7F5EF] sm:text-6xl lg:text-7xl">
                    Beyond Ordinary Living
                  </h1>
                  <p className="max-w-2xl text-base leading-relaxed text-[#F7F5EF]/80 sm:text-lg">
                    {env.NEXT_PUBLIC_APP_NAME} is an international luxury real estate marketplace
                    and multi-tenant property management platform engineered with editorial
                    restraint, strict tenant isolation, and production-grade full-stack foundations.
                  </p>
                </div>

                <div className="pt-2">
                  <ApiHealthIndicator />
                </div>
              </div>

              <div className="border-t border-[#D6BF8B]/25 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <dl className="space-y-5 text-sm">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#D6BF8B]/15 pb-3">
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#D6BF8B]">
                      Architecture
                    </dt>
                    <dd className="text-right font-medium text-[#F7F5EF]">
                      Modular Monolith + Worker
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#D6BF8B]/15 pb-3">
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#D6BF8B]">
                      API Endpoint
                    </dt>
                    <dd className="text-right font-mono text-xs text-[#F7F5EF]/90">
                      {env.NEXT_PUBLIC_API_URL}/api/v1/health
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#D6BF8B]">
                      Design System
                    </dt>
                    <dd className="text-right font-medium text-[#F7F5EF]">
                      Cormorant Garamond · Manrope
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Container>
        </section>

        <section id="architecture" className="py-20 sm:py-28">
          <Container size="wide" className="space-y-14">
            <SectionHeading
              eyebrow="Verified Foundation"
              title="Built for international luxury portfolios and multi-tenant scale."
              subtitle="Phase 01 establishes the core workspace, type-safe contracts, HTTP security pipeline, database tooling, and editorial design tokens required for rapid feature delivery."
            />

            <div className="grid gap-6 md:grid-cols-2">
              {FOUNDATION_PILLARS.map((pillar) => (
                <SurfaceCard key={pillar.code} className="flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-serif text-2xl font-medium text-[#14251E]">
                        {pillar.code}
                      </span>
                      <Badge variant="status">{pillar.status}</Badge>
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-[#14251E]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#101512]/75">
                      {pillar.description}
                    </p>
                  </div>
                </SurfaceCard>
              ))}
            </div>
          </Container>
        </section>

        <section
          id="roadmap"
          className="border-t border-[#101512]/10 bg-[#101512] py-20 text-[#F7F5EF] sm:py-24"
        >
          <Container size="wide" className="space-y-12">
            <SectionHeading
              eyebrow="Delivery Horizon"
              title="Disciplined phased execution."
              subtitle="Only Phase 01 foundation infrastructure is active in this release. All business domains below are explicitly scoped for subsequent phases."
              tone="dark"
            />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {ROADMAP_MILESTONES.map((item) => (
                <SurfaceCard key={item.phase} tone="dark" className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6BF8B]">
                      {item.phase}
                    </span>
                    <Badge
                      variant={item.active ? 'gold' : 'subtle'}
                      className={
                        !item.active
                          ? 'border-[#F7F5EF]/20 bg-transparent text-[#F7F5EF]/60'
                          : undefined
                      }
                    >
                      {item.state}
                    </Badge>
                  </div>
                  <p className="font-serif text-xl font-medium leading-snug text-[#F7F5EF]">
                    {item.label}
                  </p>
                </SurfaceCard>
              ))}
            </div>
          </Container>
        </section>
      </main>

      <footer className="border-t border-[#D6BF8B]/15 bg-[#101512] py-10 text-[#F7F5EF]/70">
        <Container
          size="wide"
          className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg font-semibold tracking-[0.2em] text-[#F7F5EF]">
              LUXENLO
            </span>
            <span className="text-xs uppercase tracking-[0.18em] text-[#D6BF8B]">
              Beyond Ordinary Living
            </span>
          </div>
          <p className="text-xs tracking-wide text-[#F7F5EF]/55">
            Phase 01 Foundation · English · International Multi-Tenant Architecture
          </p>
        </Container>
      </footer>
    </div>
  );
}
