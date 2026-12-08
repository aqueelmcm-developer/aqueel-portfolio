'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { projects } from '@/data/projects';
import { searchPortfolio } from '@/lib/search';
import type { ModelContextLike, WebMcpToolDefinition } from '@/types/webmcp';

function getModelContext(): ModelContextLike | undefined {
  const ctx =
    (typeof document !== 'undefined' ? document.modelContext : undefined) ??
    (typeof navigator !== 'undefined' ? navigator.modelContext : undefined);
  return typeof ctx?.registerTool === 'function' ? ctx : undefined;
}

const VALID_SECTIONS = new Set(['/', '/resume', '/portfolio', '/insights', '/contact']);

export function WebMcpProvider() {
  const router = useRouter();

  useEffect(() => {
    const modelContext = getModelContext();
    if (!modelContext) return;

    const controller = new AbortController();

    const tools: WebMcpToolDefinition[] = [
      {
        name: 'search_portfolio',
        description:
          'Search Aqueel Ahmed’s portfolio across bio, skills, certifications, resume, commercial mobile projects, engineering insights, and contact info.',
        inputSchema: {
          type: 'object',
          properties: {
            query: {
              type: 'string',
              description: 'Keywords or natural-language query (e.g., "Flutter", "PayChap", "Core ML").',
            },
          },
          required: ['query'],
        },
        annotations: { readOnlyHint: true },
        execute: async (args) => {
          const query = typeof args?.query === 'string' ? args.query : '';
          return {
            content: [{ type: 'text', text: searchPortfolio(query) }],
          };
        },
      },
      {
        name: 'navigate_section',
        description:
          'Navigate the portfolio UI to one of its sections: About (/), Resume (/resume), Portfolio (/portfolio), Insights (/insights), or Contact (/contact).',
        inputSchema: {
          type: 'object',
          properties: {
            path: {
              type: 'string',
              enum: ['/', '/resume', '/portfolio', '/insights', '/contact'],
              description: 'Target portfolio route path.',
            },
          },
          required: ['path'],
        },
        execute: async (args) => {
          const path = typeof args?.path === 'string' ? args.path : '/';
          const target = VALID_SECTIONS.has(path) ? path : '/';
          router.push(target);
          return { navigatedTo: target };
        },
      },
      {
        name: 'get_profile',
        description:
          'Fetch Aqueel Ahmed’s full structured portfolio JSON including bio, services, skills, certifications, resume, projects, and insights.',
        inputSchema: {
          type: 'object',
          properties: {},
        },
        annotations: { readOnlyHint: true },
        execute: async () => {
          const res = await fetch('/api/profile');
          return res.json();
        },
      },
      {
        name: 'get_projects',
        description:
          'List Aqueel Ahmed’s commercial and active mobile apps, optionally filtered by category.',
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
        annotations: { readOnlyHint: true },
        execute: async (args) => {
          const category = typeof args?.category === 'string' ? args.category : 'All';
          const items =
            category === 'All'
              ? projects
              : projects.filter((project) => project.category === category);
          return { total: items.length, projects: items };
        },
      },
    ];

    for (const tool of tools) {
      try {
        Promise.resolve(
          modelContext.registerTool(tool, { signal: controller.signal })
        ).catch((err) => {
          console.warn(`WebMCP tool registration failed for ${tool.name}:`, err);
        });
      } catch (err) {
        console.warn(`WebMCP tool registration failed for ${tool.name}:`, err);
      }
    }

    return () => {
      controller.abort();
    };
  }, [router]);

  return null;
}
