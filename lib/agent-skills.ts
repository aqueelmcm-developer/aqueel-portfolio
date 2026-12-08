import { createHash } from 'node:crypto';
import { siteConfig } from '@/config/site';
import { profileData } from '@/data/profile';

export const PORTFOLIO_OVERVIEW_SKILL_MD = `---
name: portfolio-overview
description: Retrieve structured biographical, resume, project, and engineering insight data for ${profileData.name} (${profileData.role}).
---

# ${profileData.name} Portfolio Overview

Use this skill to read verified, structured information about ${profileData.name} without scraping HTML.

## Machine-Readable Endpoints

- **Summary Index:** \`GET /llms.txt\` (UTF-8 Markdown directory)
- **Full Dossier:** \`GET /llms-full.txt\` (Complete Markdown portfolio dossier)
- **Search for Agents:** \`GET /.well-known/search?q={query}\` (Site-wide Markdown search)
- **MCP Server (Streamable HTTP):** \`POST /mcp\` (Server Card at \`/.well-known/mcp/server-card.json\`)
- **Structured JSON:** \`GET /api/profile\` (JSON profile, skills, experience, education, projects, insights)
- **Page Markdown Negotiation:** Send \`Accept: text/markdown\` to \`/\`, \`/resume\`, \`/portfolio\`, \`/insights\`, or \`/contact\`
- **OpenAPI Spec:** \`GET /api/openapi.json\`
- **Health Check:** \`GET /api/health\`

## Canonical Site

- URL: ${siteConfig.url}
- Contact: ${profileData.email}
`;

export function getPortfolioOverviewSkillDigest(): string {
  const hash = createHash('sha256').update(PORTFOLIO_OVERVIEW_SKILL_MD, 'utf8').digest('hex');
  return `sha256:${hash}`;
}
