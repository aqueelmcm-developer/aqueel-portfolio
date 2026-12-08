import type { Metadata } from 'next';
import { JsonLd } from '@/components/layout/JsonLd';
import { ResumeView } from '@/components/sections/ResumeView';
import { siteConfig } from '@/config/site';
import { getBreadcrumbJsonLd, getResumePageJsonLd } from '@/lib/structured-data';

const routeMeta = siteConfig.routes[1];

export const metadata: Metadata = {
  title: routeMeta.label,
  description: routeMeta.description,
  alternates: {
    canonical: '/resume',
  },
  openGraph: {
    title: routeMeta.title,
    description: routeMeta.description,
    url: '/resume',
  },
};

export default function ResumePage() {
  return (
    <>
      <JsonLd
        data={[
          getResumePageJsonLd(),
          getBreadcrumbJsonLd([
            { name: 'About', path: '/' },
            { name: 'Resume', path: '/resume' },
          ]),
        ]}
      />
      <ResumeView />
    </>
  );
}
