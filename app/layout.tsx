import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/lib/theme-context';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'NerlumaHub - Your Hub for Sound, Lighting & Event Tech Updates',
  description: 'Discover the latest professional audio equipment, lighting systems, and event technology. Stay ahead with industry news, product reviews, and expert guides.',
  keywords: 'sound systems, lighting equipment, event technology, professional audio, stage lighting, PA systems, mixing consoles, LED lights, DMX, live sound',
  authors: [{ name: 'NerlumaHub Editorial Team' }],
  creator: 'NerlumaHub',
  publisher: 'NerlumaHub',
  metadataBase: new URL('https://nerluma-hub.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nerluma-hub.com',
    siteName: 'NerlumaHub',
    title: 'NerlumaHub - Your Hub for Sound, Lighting & Event Tech Updates',
    description: 'Discover the latest professional audio equipment, lighting systems, and event technology.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'NerlumaHub - Sound, Lighting & Event Tech',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NerlumaHub - Your Hub for Sound, Lighting & Event Tech Updates',
    description: 'Discover the latest professional audio equipment, lighting systems, and event technology.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_VERIFICATION_ID,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-white dark:bg-neutral-950 font-sans antialiased">
        <ThemeProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}