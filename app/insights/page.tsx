import type { Metadata } from 'next';
import { JsonLd } from '@/components/layout/JsonLd';
import { InsightsView } from '@/components/sections/InsightsView';
import { siteConfig } from '@/config/site';
import { getBreadcrumbJsonLd, getInsightsJsonLd } from '@/lib/structured-data';

const routeMeta = siteConfig.routes[3];

export const metadata: Metadata = {
  title: routeMeta.label,
  description: routeMeta.description,
  alternates: {
    canonical: '/insights',
  },
  openGraph: {
    title: routeMeta.title,
    description: routeMeta.description,
    url: '/insights',
  },
};

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={[
          getInsightsJsonLd(),
          getBreadcrumbJsonLd([
            { name: 'About', path: '/' },
            { name: 'Insights', path: '/insights' },
          ]),
        ]}
      />
      <InsightsView />
    </>
  );
}
