import type { Metadata } from 'next';
import { JsonLd } from '@/components/layout/JsonLd';
import { PortfolioView } from '@/components/sections/PortfolioView';
import { siteConfig } from '@/config/site';
import { getBreadcrumbJsonLd, getPortfolioJsonLd } from '@/lib/structured-data';

const routeMeta = siteConfig.routes[2];

export const metadata: Metadata = {
  title: routeMeta.label,
  description: routeMeta.description,
  alternates: {
    canonical: '/portfolio',
  },
  openGraph: {
    title: routeMeta.title,
    description: routeMeta.description,
    url: '/portfolio',
  },
};

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={[
          getPortfolioJsonLd(),
          getBreadcrumbJsonLd([
            { name: 'About', path: '/' },
            { name: 'Portfolio', path: '/portfolio' },
          ]),
        ]}
      />
      <PortfolioView />
    </>
  );
}
