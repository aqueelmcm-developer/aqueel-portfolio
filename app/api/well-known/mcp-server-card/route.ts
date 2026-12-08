import { NextResponse } from 'next/server';
import { siteConfig } from '@/config/site';
import { profileData } from '@/data/profile';

export const dynamic = 'force-static';

export function GET() {
  const baseUrl = siteConfig.url;

  return NextResponse.json(
    {
      serverInfo: {
        name: `${profileData.name} Portfolio MCP`,
        version: '1.0.0',
      },
      description:
        'Read-only Model Context Protocol server exposing Aqueel Ahmed’s portfolio search, profile, resume, commercial mobile applications, and engineering insights.',
      url: `${baseUrl}/mcp`,
      transport: {
        type: 'streamable-http',
        endpoint: `${baseUrl}/mcp`,
      },
      capabilities: {
        tools: true,
        resources: true,
        prompts: false,
      },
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
