import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const lastModified = new Date('2026-12-08T00:00:00Z');

  return siteConfig.routes.map((route) => ({
    url: `${baseUrl}${route.path === '/' ? '' : route.path}`,
    lastModified,
    changeFrequency: route.path === '/' || route.path === '/portfolio' ? 'monthly' : 'yearly',
    priority: route.path === '/' ? 1.0 : route.path === '/portfolio' || route.path === '/resume' ? 0.9 : 0.8,
  }));
}
