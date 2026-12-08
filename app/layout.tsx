import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import { JsonLd } from '@/components/layout/JsonLd';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { WebMcpProvider } from '@/components/layout/WebMcpProvider';
import { siteConfig } from '@/config/site';
import { profileData } from '@/data/profile';
import { getPersonJsonLd, getWebsiteJsonLd } from '@/lib/structured-data';
import '../styles/tokens.css';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: siteConfig.themeColor,
  colorScheme: 'dark',
};

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `About — ${profileData.name}`,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.description,
  keywords: [
    'Aqueel Ahmed',
    'Senior Mobile Application Developer',
    'Flutter Developer',
    'iOS Developer',
    'SwiftUI',
    'Android Developer',
    'AI Mobile Solutions',
    'Core ML',
    'Google ML Kit',
    'Clean Architecture',
    'BLoC',
  ],
  authors: [{ name: profileData.name, url: siteConfig.url }],
  creator: profileData.name,
  publisher: profileData.name,
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: ['/favicon.svg'],
  },
  openGraph: {
    type: 'profile',
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `About — ${profileData.name}`,
    description: siteConfig.description,
    firstName: 'Aqueel',
    lastName: 'Ahmed',
    images: [
      {
        url: siteConfig.ogImage,
        width: 1080,
        height: 1440,
        alt: profileData.avatarAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `About — ${profileData.name}`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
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
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  other: {
    ...(bingVerification ? { 'msvalidate.01': bingVerification } : {}),
    'agent:instructions':
      'Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.',
    'agent:endpoint': `${siteConfig.url}/.well-known/search?q={query}`,
    'agent:method': 'GET',
    'agent:documentation':
      'https://developers.cloudflare.com/ai-search/how-to/search-for-agents/',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable} suppressHydrationWarning>
      <body>
        <JsonLd data={[getWebsiteJsonLd(), getPersonJsonLd()]} />
        <WebMcpProvider />
        <main className="app-main">
          <Sidebar />
          <div className="main-content">
            <Navbar />
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
