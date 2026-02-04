import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://blindspot.app'),
  title: 'BlindSpot - Hide What You Don\'t Want Seen',
  description: 'Privacy-first desktop app for instantly hiding sensitive information while streaming or sharing your screen. No cloud. No tracking. Just privacy.',
  keywords: ['screen sharing', 'privacy', 'streaming', 'security', 'desktop app', 'open source'],
  authors: [{ name: 'BlindSpot Team' }],
  openGraph: {
    title: 'BlindSpot - Share Your Screen, Not Your Secrets',
    description: 'Instantly hide sensitive information while streaming. Free, open source, and privacy-first.',
    url: 'https://blindspot.app',
    siteName: 'BlindSpot',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'BlindSpot - Privacy-first screen masking',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BlindSpot - Hide What You Don\'t Want Seen',
    description: 'Privacy-first screen masking for streamers and professionals.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  );
}