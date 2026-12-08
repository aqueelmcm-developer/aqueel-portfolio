import { siteConfig } from '@/config/site';
import { aboutParagraphs, credentials, services, skills } from '@/data/about';
import { insights } from '@/data/insights';
import { profileData } from '@/data/profile';
import { projects } from '@/data/projects';
import { educationEntries, experienceEntries } from '@/data/resume';

export function estimateMarkdownTokens(markdown: string): number {
  return Math.max(1, Math.ceil(markdown.length / 4));
}

export function renderLlmsTxt(): string {
  const baseUrl = siteConfig.url;
  const socialLines = profileData.socials
    .filter((s) => Boolean(s.url))
    .map((s) => `- ${s.label}: ${s.url}`)
    .join('\n');

  return `# ${profileData.name}

> ${profileData.headline}. 10+ years of experience (since April 2016) architecting, developing, and deploying high-availability iOS, Android, Cross-Platform Flutter, and AI-enabled mobile applications.

## Portfolio Sections

- [About](${baseUrl}/): Professional bio, core engineering services, technical skills, and verified certifications.
- [Resume](${baseUrl}/resume): Education, ISTQB & C-DAC certifications, and 10+ years of mobile engineering experience.
- [Portfolio](${baseUrl}/portfolio): ${projects.length} commercial mobile applications across Healthcare, E-Commerce & Travel, FinTech, and Social & Mobility.
- [Insights](${baseUrl}/insights): ${insights.length} engineering notes covering Flutter Clean Architecture, Core ML/ML Kit, LLM mobile UX, Stripe payments, and ISTQB QA.
- [Contact](${baseUrl}/contact): Location details and direct inquiry form for ${profileData.email}.

## Documents & Machine-Readable Endpoints

- [Full Portfolio Dossier (llms-full.txt)](${baseUrl}/llms-full.txt): Complete factual text summary of experience, skills, projects, and insights.
- [Resume PDF](${baseUrl}${profileData.resumeUrl}): Downloadable curriculum vitae.
- [Portfolio JSON API](${baseUrl}/api/profile): Structured JSON representation of profile, experience, skills, projects, and insights.
- [OpenAPI Specification](${baseUrl}/api/openapi.json): OpenAPI 3.1 definition for public read-only endpoints.
- [API Catalog](${baseUrl}/.well-known/api-catalog): RFC 9727 linkset catalog.
- [Agent Skills Index](${baseUrl}/.well-known/agent-skills/index.json): Agent Skills Discovery RFC v0.2.0 manifest.

## Contact & Profiles

- Email: ${profileData.email}
- Phone: ${profileData.phone}
- Location: ${profileData.location}
${socialLines}
`;
}

export function renderLlmsFullTxt(): string {
  const baseUrl = siteConfig.url;

  return [
    renderPageMarkdown('/'),
    '---',
    renderPageMarkdown('/resume'),
    '---',
    renderPageMarkdown('/portfolio'),
    '---',
    renderPageMarkdown('/insights'),
    '---',
    renderPageMarkdown('/contact'),
    `Canonical Site: ${baseUrl}`,
  ].join('\n\n');
}

export function renderPageMarkdown(pathname: string): string {
  const baseUrl = siteConfig.url;

  switch (pathname) {
    case '/resume': {
      const eduBlock = educationEntries
        .map((e) => `- **${e.title}** — ${e.institution} (${e.period} • ${e.detail})`)
        .join('\n');

      const expBlock = experienceEntries
        .map(
          (exp) =>
            `### ${exp.role}\n${exp.company} | ${exp.period} | ${exp.location}\n\n${exp.bullets
              .map((b) => `- ${b}`)
              .join('\n')}`
        )
        .join('\n\n');

      return `# Resume — ${profileData.name}

Canonical URL: ${baseUrl}/resume
Download CV: ${baseUrl}${profileData.resumeUrl}

## Education & Certifications

${eduBlock}

## Experience

${expBlock}
`;
    }

    case '/portfolio': {
      const projBlock = projects
        .map(
          (p) =>
            `### ${p.title} (${p.category} • ${p.status})\n${p.details}\n\n- **Stack:** ${p.tags.join(', ')}\n${p.highlights
              .map((h) => `- ${h}`)
              .join('\n')}`
        )
        .join('\n\n');

      return `# Portfolio — ${profileData.name}

Canonical URL: ${baseUrl}/portfolio

## Commercial & Active Mobile Applications (${projects.length})

${projBlock}
`;
    }

    case '/insights': {
      const notesBlock = insights
        .map(
          (n) =>
            `### ${n.title}\n*${n.category} • ${n.readTime}* | Tags: ${n.tags.join(', ')}\n\n${n.summary}\n\n${n.body.join('\n\n')}`
        )
        .join('\n\n');

      return `# Engineering Insights — ${profileData.name}

Canonical URL: ${baseUrl}/insights

${notesBlock}
`;
    }

    case '/contact': {
      const socials = profileData.socials
        .filter((s) => Boolean(s.url))
        .map((s) => `- ${s.label}: ${s.url}`)
        .join('\n');

      return `# Contact — ${profileData.name}

Canonical URL: ${baseUrl}/contact

- **Name:** ${profileData.name}
- **Role:** ${profileData.role}
- **Email:** ${profileData.email}
- **Phone:** ${profileData.phone}
- **Location:** ${profileData.fullLocation}
- **Google Maps:** ${profileData.googleMapsUrl}

## Verified Profiles

${socials}
`;
    }

    case '/':
    default: {
      const servicesBlock = services
        .map((s) => `- **${s.title}:** ${s.description}`)
        .join('\n');
      const skillsBlock = skills
        .map((s) => `- ${s.name} (${s.category}) — ${s.docUrl}`)
        .join('\n');
      const credsBlock = credentials
        .map(
          (c) =>
            `- **${c.title}** — ${c.issuer} (${c.date}${c.scoreOrLevel ? ` • ${c.scoreOrLevel}` : ''}): ${c.description}`
        )
        .join('\n');

      return `# ${profileData.name} — ${profileData.role}

Canonical URL: ${baseUrl}/

${aboutParagraphs.join('\n\n')}

## What I'm doing

${servicesBlock}

## Technical Skills

${skillsBlock}

## Certifications & Credentials

${credsBlock}
`;
    }
  }
}
