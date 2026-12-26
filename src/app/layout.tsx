import type { Metadata, Viewport } from 'next';
import { Barlow, Barlow_Condensed } from 'next/font/google';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { PreviewProvider } from '@/components/preview';
import { Restored, SaveState } from '@/components/save-state';
import { STORAGE_KEY } from '@/lib/progress';
import { CHECKED, LEAGUE, PATCH, SITE_NAME, SITE_URL } from '@/lib/site';
import logo from './icon.svg';
import './globals.css';

const body = Barlow({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body' });
const display = Barlow_Condensed({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-display' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: step-by-step Path of Exile 2 guides`, template: `%s | ${SITE_NAME}` },
  description: 'Step-by-step Path of Exile 2 build guides: what to do at your level, passive tree order, gems, gear and a campaign checklist.',
  openGraph: { siteName: SITE_NAME, type: 'website' },
};
export const viewport: Viewport = { themeColor: '#0c0e12', colorScheme: 'dark' };

// Pages are pre-built at level 1. When this browser has progress, hide the parts that depend on it
// until the saved level is in place, so a level 41 player never sees level 1 advice flash by.
const hideUntilRestored = `try{localStorage.getItem('${STORAGE_KEY}')&&document.documentElement.classList.add('restoring')}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`} suppressHydrationWarning>
      {/* Browser extensions such as ColorZilla add attributes to body before React starts. That is harmless, so don't report it. */}
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: hideUntilRestored }} />
        <nav className="site wrap" aria-label="Site">
          <Link className="site-name" href="/"><Image src={logo as StaticImageData} alt="" width={30} height={30} unoptimized loading="eager" />{SITE_NAME}</Link>
          <Link href="/#classes">Classes</Link>
          <Link href="/campaign">Campaign</Link>
          <Link href="/areas">Areas</Link>
          <Link href="/farming">Farming</Link>
          <Link href="/progress">Progress</Link>
        </nav>
        <PreviewProvider>{children}</PreviewProvider>
        <footer className="wrap muted">
          Patch {PATCH} · {LEAGUE} · checked {CHECKED} · <SaveState /> · This product isn’t affiliated with or endorsed by Grinding Gear Games in any way.
        </footer>
        <Restored />
      </body>
    </html>
  );
}
