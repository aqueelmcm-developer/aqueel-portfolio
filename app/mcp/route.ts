import { NextRequest, NextResponse } from 'next/server';
import { siteConfig } from '@/config/site';
import { aboutParagraphs, credentials, services, skills } from '@/data/about';
import { insights } from '@/data/insights';
import { profileData } from '@/data/profile';
import { projects } from '@/data/projects';
import { educationEntries, experienceEntries } from '@/data/resume';
import { renderLlmsFullTxt, renderLlmsTxt, renderPageMarkdown } from '@/lib/markdown';
import { searchPortfolio } from '@/lib/search';

const PROTOCOL_VERSION = '2025-03-26';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id',
};

const TOOLS = [
  {
    name: 'search_portfolio',
    description:
      'Search across Aqueel Ahmed’s portfolio (bio, skills, certifications, resume, projects, insights, and contact) with keywords or natural-language queries.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search keywords or question (e.g., "Flutter", "PayChap", "Core ML").',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_profile',
    description:
      'Retrieve Aqueel Ahmed’s profile, summary, core engineering services, technical skills, certifications, and contact information.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'get_projects',
    description:
      'List commercial and active mobile applications built by Aqueel Ahmed, optionally filtered by category.',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          enum: ['All', 'Healthcare', 'E-Commerce & Travel', 'FinTech', 'Social & Mobility'],
          description: 'Optional project category filter.',
        },
      },
    },
  },
  {
    name: 'get_resume',
    description:
      'Retrieve Aqueel Ahmed’s education, ISTQB/C-DAC certifications, work experience timeline, and resume PDF URL.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'get_insights',
    description:
      'Retrieve all 6 mobile engineering insight articles written by Aqueel Ahmed.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
];

const RESOURCES = [
  {
    uri: 'portfolio://llms.txt',
    name: 'Portfolio LLMs Summary',
    description: 'Concise llmstxt.org directory of Aqueel Ahmed’s portfolio.',
    mimeType: 'text/plain',
  },
  {
    uri: 'portfolio://llms-full.txt',
    name: 'Full Portfolio Dossier',
    description: 'Complete Markdown summary of bio, resume, projects, and insights.',
    mimeType: 'text/plain',
  },
  {
    uri: 'portfolio://resume',
    name: 'Resume Markdown',
    description: 'Education, certifications, and experience timeline.',
    mimeType: 'text/markdown',
  },
  {
    uri: 'portfolio://projects',
    name: 'Projects Markdown',
    description: 'All 11 commercial and active mobile applications.',
    mimeType: 'text/markdown',
  },
];

function jsonRpcError(id: string | number | null, code: number, message: string, status = 200) {
  return NextResponse.json(
    {
      jsonrpc: '2.0',
      id,
      error: { code, message },
    },
    { status, headers: CORS_HEADERS }
  );
}

function jsonRpcResult(id: string | number | null, result: unknown) {
  return NextResponse.json(
    {
      jsonrpc: '2.0',
      id,
      result,
    },
    { status: 200, headers: CORS_HEADERS }
  );
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export function GET() {
  return NextResponse.json(
    {
      name: `${profileData.name} Portfolio MCP`,
      version: '1.0.0',
      protocolVersion: PROTOCOL_VERSION,
      transport: 'streamable-http',
      endpoint: `${siteConfig.url}/mcp`,
      serverCard: `${siteConfig.url}/.well-known/mcp/server-card.json`,
      capabilities: {
        tools: TOOLS.map((t) => t.name),
        resources: RESOURCES.map((r) => r.uri),
      },
    },
    { status: 200, headers: CORS_HEADERS }
  );
}

export async function POST(request: NextRequest) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonRpcError(null, -32700, 'Parse error: invalid JSON payload', 400);
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return jsonRpcError(null, -32600, 'Invalid Request: expected JSON-RPC 2.0 object', 400);
  }

  const msg = payload as {
    jsonrpc?: string;
    id?: string | number | null;
    method?: string;
    params?: Record<string, unknown>;
  };

  const id = msg.id ?? null;

  if (msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    return jsonRpcError(id, -32600, 'Invalid Request', 400);
  }

  switch (msg.method) {
    case 'initialize':
      return jsonRpcResult(id, {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
        },
        serverInfo: {
          name: `${profileData.name} Portfolio MCP`,
          version: '1.0.0',
        },
      });

    case 'notifications/initialized':
      return new Response(null, { status: 202, headers: CORS_HEADERS });

    case 'ping':
      return jsonRpcResult(id, {});

    case 'tools/list':
      return jsonRpcResult(id, { tools: TOOLS });

    case 'tools/call': {
      const toolName = typeof msg.params?.name === 'string' ? msg.params.name : '';
      const args =
        msg.params?.arguments && typeof msg.params.arguments === 'object'
          ? (msg.params.arguments as Record<string, unknown>)
          : {};

      if (toolName === 'search_portfolio') {
        const query = typeof args.query === 'string' ? args.query : '';
        return jsonRpcResult(id, {
          content: [{ type: 'text', text: searchPortfolio(query) }],
        });
      }

      if (toolName === 'get_profile') {
        return jsonRpcResult(id, {
          content: [
            {
              type: 'text',
              text: JSON.stringify(
                {
                  name: profileData.name,
                  role: profileData.role,
                  headline: profileData.headline,
                  email: profileData.email,
                  phone: profileData.phone,
                  location: profileData.fullLocation,
                  resumePdf: `${siteConfig.url}${profileData.resumeUrl}`,
                  summary: aboutParagraphs,
                  services,
                  skills,
                  credentials,
                  socials: profileData.socials.filter((s) => Boolean(s.url)),
                },
                null,
                2
              ),
            },
          ],
        });
      }

      if (toolName === 'get_projects') {
        const category = typeof args.category === 'string' ? args.category : 'All';
        const filtered =
          category === 'All'
            ? projects
            : projects.filter((p) => p.category === category);
        return jsonRpcResult(id, {
          content: [{ type: 'text', text: JSON.stringify(filtered, null, 2) }],
        });
      }

      if (toolName === 'get_resume') {
        return jsonRpcResult(id, {
          content: [
            {
              type: 'text',
              text: JSON.stringify(
                {
                  resumePdf: `${siteConfig.url}${profileData.resumeUrl}`,
                  education: educationEntries,
                  experience: experienceEntries,
                },
                null,
                2
              ),
            },
          ],
        });
      }

      if (toolName === 'get_insights') {
        return jsonRpcResult(id, {
          content: [{ type: 'text', text: JSON.stringify(insights, null, 2) }],
        });
      }

      return jsonRpcError(id, -32602, `Unknown tool: ${toolName}`);
    }

    case 'resources/list':
      return jsonRpcResult(id, { resources: RESOURCES });

    case 'resources/read': {
      const uri = typeof msg.params?.uri === 'string' ? msg.params.uri : '';
      if (uri === 'portfolio://llms.txt') {
        return jsonRpcResult(id, {
          contents: [{ uri, mimeType: 'text/plain', text: renderLlmsTxt() }],
        });
      }
      if (uri === 'portfolio://llms-full.txt') {
        return jsonRpcResult(id, {
          contents: [{ uri, mimeType: 'text/plain', text: renderLlmsFullTxt() }],
        });
      }
      if (uri === 'portfolio://resume') {
        return jsonRpcResult(id, {
          contents: [{ uri, mimeType: 'text/markdown', text: renderPageMarkdown('/resume', false) }],
        });
      }
      if (uri === 'portfolio://projects') {
        return jsonRpcResult(id, {
          contents: [
            { uri, mimeType: 'text/markdown', text: renderPageMarkdown('/portfolio', false) },
          ],
        });
      }
      return jsonRpcError(id, -32602, `Unknown resource URI: ${uri}`);
    }

    default:
      return jsonRpcError(id, -32601, `Method not found: ${msg.method}`);
  }
}
