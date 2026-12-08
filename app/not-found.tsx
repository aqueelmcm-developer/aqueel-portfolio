import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The requested portfolio page could not be found.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <article className="panel-article" aria-label="Page not found">
      <header>
        <h2 className="h2 article-title">Page not found</h2>
      </header>

      <section className="about-text">
        <p>
          The page you requested does not exist or has moved. You can navigate back to the
          main portfolio overview or choose a section from the navigation bar.
        </p>
      </section>

      <div style={{ marginTop: 24 }}>
        <Link href="/" className="btn-primary">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to About</span>
        </Link>
      </div>
    </article>
  );
}
