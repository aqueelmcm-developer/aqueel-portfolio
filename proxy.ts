import { NextRequest, NextResponse } from 'next/server';
import { estimateMarkdownTokens, renderPageMarkdown } from '@/lib/markdown';

const AGENT_LINK_HEADERS = [
  '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
  '</llms.txt>; rel="describedby"; type="text/plain"',
  '</.well-known/agent-skills/index.json>; rel="describedby"; type="application/json"',
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
  '</.well-known/ai-catalog.json>; rel="service-meta"; type="application/json"',
  '</sitemap.xml>; rel="sitemap"; type="application/xml"',
].join(', ');

function prefersMarkdown(acceptHeader: string): boolean {
  if (!acceptHeader) return false;
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes('text/markdown')) return false;

  // Respect explicit q-values if both text/markdown and text/html are present
  const parts = lower.split(',').map((p) => p.trim());
  let markdownQ = 0;
  let htmlQ = 0;

  for (const part of parts) {
    const [mediaType, ...params] = part.split(';').map((s) => s.trim());
    let q = 1;
    for (const param of params) {
      if (param.startsWith('q=')) {
        const parsed = Number.parseFloat(param.slice(2));
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    if (mediaType === 'text/markdown') markdownQ = q;
    if (mediaType === 'text/html') htmlQ = q;
  }

  return markdownQ > 0 && markdownQ >= htmlQ;
}

export function proxy(request: NextRequest) {
  const accept = request.headers.get('accept') ?? '';
  const { pathname } = request.nextUrl;

  if (prefersMarkdown(accept)) {
    const markdown = renderPageMarkdown(pathname);
    const tokenCount = estimateMarkdownTokens(markdown);
    return new NextResponse(markdown, {
      status: 200,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        Vary: 'Accept',
        'x-markdown-tokens': String(tokenCount),
        Link: AGENT_LINK_HEADERS,
        'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      },
    });
  }

  const response = NextResponse.next();
  response.headers.set('Link', AGENT_LINK_HEADERS);
  response.headers.set('Vary', 'Accept');
  return response;
}

export const config = {
  matcher: ['/', '/resume', '/portfolio', '/insights', '/contact'],
};
