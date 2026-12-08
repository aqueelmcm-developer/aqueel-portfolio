import { NextResponse } from 'next/server';
import { siteConfig } from '@/config/site';
import { profileData } from '@/data/profile';

export const dynamic = 'force-static';

export function GET() {
  const baseUrl = siteConfig.url;
  const host = new URL(baseUrl).host;

  return NextResponse.json(
    {
      specVersion: '1.0',
      host: {
        displayName: `${profileData.name} Portfolio`,
        identifier: `did:web:${host}`,
      },
      entries: [
        {
          identifier: `urn:air:${host}:mcp:portfolio`,
          displayName: `${profileData.name} Portfolio MCP Server`,
          type: 'application/mcp-server-card+json',
          url: `${baseUrl}/.well-known/mcp/server-card.json`,
          representativeQueries: [
            'Search Aqueel Ahmed portfolio for Flutter or PayChap',
            'List Aqueel Ahmed mobile applications and resume experience',
          ],
        },
        {
          identifier: `urn:air:${host}:api:portfolio-profile`,
          displayName: 'Aqueel Ahmed Portfolio Profile API',
          type: 'application/openapi+json',
          url: `${baseUrl}/api/openapi.json`,
          representativeQueries: [
            'Who is Aqueel Ahmed and what is his mobile engineering background?',
            'List Aqueel Ahmed Flutter, iOS, Android, and AI skills',
            'Show Aqueel Ahmed commercial mobile apps and work experience',
          ],
        },
        {
          identifier: `urn:air:${host}:doc:llms-dossier`,
          displayName: 'Aqueel Ahmed LLMs Dossier',
          type: 'text/plain',
          url: `${baseUrl}/llms.txt`,
          representativeQueries: [
            'Summarize Aqueel Ahmed resume and certifications',
            'How to contact Aqueel Ahmed for mobile app development',
          ],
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
