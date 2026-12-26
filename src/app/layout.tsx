import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { themeScript } from '@/lib/theme';
import './globals.css';

/** Kept in the project (SIL Open Font License), so a build never waits for Google. */
const grotesk = localFont({ src: './fonts/space-grotesk.woff2', weight: '300 700', variable: '--font-grotesk' });
const mono = localFont({ src: './fonts/jetbrains-mono.woff2', weight: '100 800', variable: '--font-mono' });

const title = 'Rayhan Pervej, software engineer in Dhaka';
const description = 'I find everyday problems people put up with, and build software that takes them away.';

export const metadata: Metadata = {
  title: { default: title, template: '%s, Rayhan Pervej' },
  description,
  twitter: { card: 'summary_large_image' },
  openGraph: { title, description, type: 'website' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#0A0A0A' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${grotesk.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
