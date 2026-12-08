import { NextResponse } from 'next/server';
import { getPortfolioOverviewSkillDigest } from '@/lib/agent-skills';

export const dynamic = 'force-static';

export function GET() {
  return NextResponse.json(
    {
      $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
      skills: [
        {
          name: 'portfolio-overview',
          type: 'skill-md',
          description:
            'Retrieve structured biographical, resume, project, and engineering insight data for Aqueel Ahmed (Senior Mobile Developer).',
          url: '/.well-known/agent-skills/portfolio-overview/SKILL.md',
          digest: getPortfolioOverviewSkillDigest(),
        },
      ],
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'public, max-age=3600, s-maxage=86400',
        'Access-Control-Allow-Origin': '*',
      },
    }
  );
}
