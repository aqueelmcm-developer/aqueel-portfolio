import { NextRequest } from 'next/server';
import { estimateMarkdownTokens } from '@/lib/markdown';
import { searchPortfolio } from '@/lib/search';

export function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q') ?? '';
  const markdown = searchPortfolio(query);
  const tokenCount = estimateMarkdownTokens(markdown);

  return new Response(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Accept-Query': 'q',
      'x-markdown-tokens': String(tokenCount),
      'Cache-Control': 'public, max-age=300, s-maxage=3600',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
