import type { Metadata } from 'next';
import { Libertinus_Serif } from 'next/font/google';
import Link from 'next/link';
import NavLink from '@/components/NavLink';
import './globals.css';

// Wikipedia's titles use Linux Libertine, and this font descends from it
const libertinus = Libertinus_Serif({
  variable: '--font-libertinus',
  subsets: ['latin'],
  weight: ['400', '700'],
  // Next.js doesn't know this font's metrics, so it can't adjust a fallback for it
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: { default: 'WikiFame', template: '%s | WikiFame' },
  description: 'Guess which celebrity gets more views on Wikipedia',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${libertinus.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <header className="border-b border-line bg-surface">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-x-6 px-4 sm:px-6 pt-4">
            <Link href="/" className="pb-3 font-serif text-3xl leading-none">
              WikiFame
            </Link>
            <nav className="flex gap-1">
              <NavLink href="/">Play</NavLink>
              <NavLink href="/celebrities">Celebrities</NavLink>
            </nav>
          </div>
        </header>

        <div className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 py-6">{children}</div>

        <footer className="border-t border-line bg-surface text-xs text-muted">
          <p className="mx-auto w-full max-w-7xl px-4 sm:px-6 py-4">
            Views, photos and texts come from{' '}
            <a href="https://en.wikipedia.org" className="text-link hover:underline">
              Wikipedia
            </a>
            . Texts are available under{' '}
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              className="text-link hover:underline"
            >
              CC BY-SA 4.0
            </a>
            . WikiFame is a student project, not affiliated with Wikipedia.
          </p>
        </footer>
      </body>
    </html>
  );
}
