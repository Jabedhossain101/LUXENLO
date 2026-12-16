import '@fontsource/bodoni-moda/400.css';
import '@fontsource/bodoni-moda/400-italic.css';
import '@fontsource/bodoni-moda/500.css';
import '@fontsource/cormorant-garamond/300.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/pinyon-script/400.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteFooter } from '../components/layout/site-footer';
import { SiteHeader } from '../components/layout/site-header';
import { BrandIntro } from '../components/motion/brand-intro';
import { MotionProvider } from '../components/motion/motion-provider';
import { PageTransition } from '../components/motion/page-transition';
import { ScrollProgress } from '../components/motion/scroll-progress';
import { ScrollRail } from '../components/motion/scroll-rail';
import { SmoothScroll } from '../components/motion/smooth-scroll';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Luxenlo — Beyond Ordinary Living',
    template: '%s | Luxenlo',
  },
  description:
    'Discover a curated collection of remarkable residences in the world’s most desirable locations.',
  openGraph: {
    title: 'Luxenlo — Beyond Ordinary Living',
    description:
      'Discover a curated collection of remarkable residences in the world’s most desirable locations.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#F6F2EA',
  width: 'device-width',
  initialScale: 1,
};

/**
 * Runs before first paint. Adds `.js` to <html> only when scripting is available and the
 * visitor has not asked for reduced motion; the CSS motion gate keys off that class, so
 * content can never be hidden for no-JS or reduced-motion visitors.
 */
const MOTION_GATE_SCRIPT = `try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js')}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_GATE_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-[#F6F2EA] font-sans text-[#1C1A17] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-[#C5A876] focus:px-5 focus:py-3 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.16em] focus:text-[#1C1A17]"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SmoothScroll />
          <ScrollProgress />
          <ScrollRail />
          <BrandIntro />
          <SiteHeader />
          <main id="main-content" className="flex flex-1 flex-col">
            <PageTransition>{children}</PageTransition>
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
