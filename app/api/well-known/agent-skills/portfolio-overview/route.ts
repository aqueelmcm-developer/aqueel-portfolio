import { PORTFOLIO_OVERVIEW_SKILL_MD } from '@/lib/agent-skills';

export const dynamic = 'force-static';

export function GET() {
  return new Response(PORTFOLIO_OVERVIEW_SKILL_MD, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
