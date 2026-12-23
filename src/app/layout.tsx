import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ClientThemeProvider } from './context/ClientThemeProvider';
import { themeInitScript } from './context/ThemeContext';
import ClarityLoader from './components/ClarityLoader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SignatureGradientLine from './components/SignatureGradientLine';
import { DEFAULT_SOCIAL_IMAGE, SITE_URL } from '@/utils/metadata';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});

const descriptionText =
  'Samsul Islam - Senior Frontend Developer with 4+ years of experience specializing in React, Next.js, TypeScript, and Shopify development. Building high-performance, scalable web applications with modern UI/UX practices.';
const titleText = 'Samsul Islam | Senior Frontend Developer | React & Next.js Specialist';

// Defaults for pages without their own metadata. Other pages use `pageMetadata()`.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: titleText,
  description: descriptionText,
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    url: '/',
    title: titleText,
    description: descriptionText,
    images: [DEFAULT_SOCIAL_IMAGE],
    siteName: 'sirratul.github.io',
  },
  twitter: {
    card: 'summary_large_image',
    title: titleText,
    description: descriptionText,
    images: [DEFAULT_SOCIAL_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className='scroll-smooth' suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`bg-white scroll-smooth transition-colors dark:bg-gray-900 dark:text-white ${inter.className}`}
      >
        <ClientThemeProvider>
          <SignatureGradientLine />
          <Navbar />
          <main className='min-h-screen w-full'>{children}</main>
          <Footer />
        </ClientThemeProvider>
        {process.env.NODE_ENV === 'production' && <ClarityLoader />}
      </body>
    </html>
  );
}
