import { NextRequest } from 'next/server';
import { estimateMarkdownTokens, renderPageMarkdown } from '@/lib/markdown';

const ALLOWED_PATHS = new Set(['/', '/resume', '/portfolio', '/insights', '/contact']);

export function GET(request: NextRequest) {
  const rawPath = request.nextUrl.searchParams.get('path') ?? '/';
  const normalizedPath = rawPath === '' ? '/' : rawPath.replace(/\/+$/, '') || '/';
  const targetPath = ALLOWED_PATHS.has(normalizedPath) ? normalizedPath : '/';

  const markdown = renderPageMarkdown(targetPath);
  const tokenCount = estimateMarkdownTokens(markdown);

  return new Response(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
      'x-markdown-tokens': String(tokenCount),
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
