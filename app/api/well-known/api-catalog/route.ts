import { siteConfig } from '@/config/site';

export const dynamic = 'force-static';

export function GET() {
  const baseUrl = siteConfig.url;

  const catalog = {
    linkset: [
      {
        anchor: `${baseUrl}/api/profile`,
        'service-desc': [
          {
            href: `${baseUrl}/api/openapi.json`,
            type: 'application/json',
          },
        ],
        'service-doc': [
          {
            href: `${baseUrl}/llms-full.txt`,
            type: 'text/plain',
          },
        ],
        status: [
          {
            href: `${baseUrl}/api/health`,
          },
        ],
      },
      {
        anchor: `${baseUrl}/api/markdown`,
        'service-desc': [
          {
            href: `${baseUrl}/api/openapi.json`,
            type: 'application/json',
          },
        ],
        'service-doc': [
          {
            href: `${baseUrl}/llms.txt`,
            type: 'text/plain',
          },
        ],
      },
      {
        anchor: `${baseUrl}/.well-known/search`,
        'service-desc': [
          {
            href: `${baseUrl}/api/openapi.json`,
            type: 'application/json',
          },
        ],
        'service-doc': [
          {
            href: 'https://developers.cloudflare.com/ai-search/how-to/search-for-agents/',
            type: 'text/html',
          },
        ],
      },
      {
        anchor: `${baseUrl}/mcp`,
        'service-desc': [
          {
            href: `${baseUrl}/.well-known/mcp/server-card.json`,
            type: 'application/json',
          },
        ],
        'service-doc': [
          {
            href: `${baseUrl}/llms.txt`,
            type: 'text/plain',
          },
        ],
      },
    ],
  };

  return new Response(JSON.stringify(catalog, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/linkset+json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
