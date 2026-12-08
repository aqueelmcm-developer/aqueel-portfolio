import { NextRequest, NextResponse } from 'next/server';
import { siteConfig } from '@/config/site';
import { profileData } from '@/data/profile';

function resolveDomain(request: NextRequest): string {
  const fallbackDomain = new URL(siteConfig.url).hostname.toLowerCase().replace(/^www\./, '');
  const rawHost = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  if (!rawHost) return fallbackDomain;

  const candidate = rawHost
    .split(',')[0]
    .trim()
    .replace(/:\d+$/, '')
    .toLowerCase()
    .replace(/^www\./, '');

  return /^[a-z0-9.-]+$/.test(candidate) && candidate.length > 0
    ? candidate
    : fallbackDomain;
}

export function GET(request: NextRequest) {
  const domain = resolveDomain(request);

  return NextResponse.json(
    {
      protocol_version: '0.1',
      organization: {
        name: profileData.name,
        domain,
      },
      web: {},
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
