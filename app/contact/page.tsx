import type { Metadata } from 'next';
import { JsonLd } from '@/components/layout/JsonLd';
import { ContactView } from '@/components/sections/ContactView';
import { siteConfig } from '@/config/site';
import { getBreadcrumbJsonLd, getContactPageJsonLd } from '@/lib/structured-data';

const routeMeta = siteConfig.routes[4];

export const metadata: Metadata = {
  title: routeMeta.label,
  description: routeMeta.description,
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: routeMeta.title,
    description: routeMeta.description,
    url: '/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          getContactPageJsonLd(),
          getBreadcrumbJsonLd([
            { name: 'About', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />
      <ContactView />
    </>
  );
}
