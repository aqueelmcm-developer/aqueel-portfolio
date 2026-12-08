import { NextResponse } from 'next/server';
import { siteConfig } from '@/config/site';
import { profileData } from '@/data/profile';

export const dynamic = 'force-static';

export function GET() {
  const baseUrl = siteConfig.url;

  return NextResponse.json(
    {
      openapi: '3.1.0',
      info: {
        title: `${profileData.name} Portfolio Public API`,
        version: '1.0.0',
        description:
          'Read-only machine-readable endpoints exposing verified portfolio profile, resume, project, and engineering insight data.',
        contact: {
          name: profileData.name,
          email: profileData.email,
          url: baseUrl,
        },
      },
      servers: [{ url: baseUrl, description: 'Portfolio origin' }],
      paths: {
        '/api/profile': {
          get: {
            operationId: 'getPortfolioProfile',
            summary: 'Retrieve full structured portfolio JSON',
            responses: {
              '200': {
                description: 'Portfolio profile, skills, resume, projects, and insights JSON payload',
                content: {
                  'application/json': {
                    schema: { type: 'object' },
                  },
                },
              },
            },
          },
        },
        '/api/markdown': {
          get: {
            operationId: 'getPageMarkdown',
            summary: 'Retrieve Markdown representation of a portfolio route',
            parameters: [
              {
                name: 'path',
                in: 'query',
                required: false,
                schema: {
                  type: 'string',
                  enum: ['/', '/resume', '/portfolio', '/insights', '/contact'],
                  default: '/',
                },
              },
            ],
            responses: {
              '200': {
                description: 'UTF-8 Markdown representation of the requested route',
                content: {
                  'text/markdown': {
                    schema: { type: 'string' },
                  },
                },
              },
            },
          },
        },
        '/.well-known/search': {
          get: {
            operationId: 'searchPortfolioForAgents',
            summary: 'Search across the entire portfolio and return ranked Markdown results',
            parameters: [
              {
                name: 'q',
                in: 'query',
                required: true,
                schema: { type: 'string' },
                description: 'Keyword or natural-language search query',
              },
            ],
            responses: {
              '200': {
                description: 'Ranked Markdown search results across portfolio sections',
                content: {
                  'text/markdown': {
                    schema: { type: 'string' },
                  },
                },
              },
            },
          },
        },
        '/api/health': {
          get: {
            operationId: 'getHealthStatus',
            summary: 'Service health check',
            responses: {
              '200': {
                description: 'Healthy service response',
                content: {
                  'application/json': {
                    schema: { type: 'object' },
                  },
                },
              },
            },
          },
        },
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
