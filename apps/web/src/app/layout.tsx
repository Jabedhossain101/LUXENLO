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
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteFooter } from '../components/layout/site-footer';
import { SiteHeader } from '../components/layout/site-header';
import { MotionProvider } from '../components/motion/motion-provider';
import { PageTransition } from '../components/motion/page-transition';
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
  themeColor: '#14251E',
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
      <body className="flex min-h-screen flex-col bg-[#F7F5EF] font-sans text-[#101512] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-[2px] focus:bg-[#14251E] focus:px-5 focus:py-3 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.16em] focus:text-[#F7F5EF]"
        >
          Skip to content
        </a>
        <MotionProvider>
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
