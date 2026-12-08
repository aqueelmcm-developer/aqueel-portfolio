import type { Metadata } from 'next';
import { JsonLd } from '@/components/layout/JsonLd';
import { AboutView } from '@/components/sections/AboutView';
import { siteConfig } from '@/config/site';
import { getBreadcrumbJsonLd, getProfilePageJsonLd } from '@/lib/structured-data';

const routeMeta = siteConfig.routes[0];

export const metadata: Metadata = {
  title: {
    absolute: routeMeta.title,
  },
  description: routeMeta.description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: routeMeta.title,
    description: routeMeta.description,
    url: '/',
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          getProfilePageJsonLd(),
          getBreadcrumbJsonLd([{ name: 'About', path: '/' }]),
        ]}
      />
      <AboutView />
    </>
  );
}
