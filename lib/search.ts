import { siteConfig } from '@/config/site';
import { aboutParagraphs, credentials, services, skills } from '@/data/about';
import { insights } from '@/data/insights';
import { profileData } from '@/data/profile';
import { projects } from '@/data/projects';
import { educationEntries, experienceEntries } from '@/data/resume';

interface SearchDoc {
  id: string;
  title: string;
  section: string;
  url: string;
  keywords: string[];
  body: string;
}

function buildSearchIndex(): SearchDoc[] {
  const baseUrl = siteConfig.url;
  const docs: SearchDoc[] = [];

  docs.push({
    id: 'about-overview',
    title: `${profileData.name} — ${profileData.role}`,
    section: 'About',
    url: `${baseUrl}/`,
    keywords: ['about', 'bio', 'overview', 'mobile', 'flutter', 'ios', 'android', 'ai'],
    body: `${profileData.headline}\n\n${aboutParagraphs.join('\n\n')}`,
  });

  for (const service of services) {
    docs.push({
      id: `service-${service.id}`,
      title: service.title,
      section: 'Services',
      url: `${baseUrl}/`,
      keywords: ['service', 'services', service.title.toLowerCase()],
      body: service.description,
    });
  }

  docs.push({
    id: 'skills-list',
    title: 'Technical Skills & Stack',
    section: 'Skills',
    url: `${baseUrl}/`,
    keywords: ['skills', 'stack', 'technologies', ...skills.map((s) => s.name.toLowerCase())],
    body: skills.map((s) => `- **${s.name}** (${s.category}) — ${s.docUrl}`).join('\n'),
  });

  for (const cred of credentials) {
    docs.push({
      id: `credential-${cred.id}`,
      title: cred.title,
      section: 'Certifications & Credentials',
      url: `${baseUrl}/`,
      keywords: [
        'certification',
        'credential',
        cred.issuer.toLowerCase(),
        ...cred.tags.map((t) => t.toLowerCase()),
      ],
      body: `${cred.issuer} (${cred.date}${cred.scoreOrLevel ? ` • ${cred.scoreOrLevel}` : ''})\n\n${cred.description}\n\n${cred.credentialNote}`,
    });
  }

  for (const edu of educationEntries) {
    docs.push({
      id: `edu-${edu.id}`,
      title: edu.title,
      section: 'Resume — Education',
      url: `${baseUrl}/resume`,
      keywords: ['education', 'degree', edu.institution.toLowerCase(), edu.period],
      body: `${edu.institution} (${edu.period} • ${edu.detail})`,
    });
  }

  for (const exp of experienceEntries) {
    docs.push({
      id: `exp-${exp.id}`,
      title: `${exp.role} at ${exp.company}`,
      section: 'Resume — Experience',
      url: `${baseUrl}/resume`,
      keywords: ['experience', 'career', 'work', exp.company.toLowerCase(), exp.period.toLowerCase()],
      body: `${exp.period} | ${exp.location}\n\n${exp.bullets.map((b) => `- ${b}`).join('\n')}`,
    });
  }

  for (const proj of projects) {
    docs.push({
      id: `project-${proj.id}`,
      title: `${proj.title} (${proj.category})`,
      section: 'Portfolio',
      url: `${baseUrl}/portfolio`,
      keywords: [
        'project',
        'app',
        'portfolio',
        proj.category.toLowerCase(),
        proj.status.toLowerCase(),
        ...proj.tags.map((t) => t.toLowerCase()),
      ],
      body: `${proj.status} | Tags: ${proj.tags.join(', ')}\n\n${proj.details}\n\n${proj.highlights.map((h) => `- ${h}`).join('\n')}`,
    });
  }

  for (const note of insights) {
    docs.push({
      id: `insight-${note.id}`,
      title: note.title,
      section: `Insights — ${note.category}`,
      url: `${baseUrl}/insights`,
      keywords: [
        'insight',
        'article',
        'blog',
        note.category.toLowerCase(),
        ...note.tags.map((t) => t.toLowerCase()),
      ],
      body: `${note.category} • ${note.readTime} | Tags: ${note.tags.join(', ')}\n\n${note.summary}\n\n${note.body.join('\n\n')}`,
    });
  }

  docs.push({
    id: 'contact-info',
    title: `Contact ${profileData.name}`,
    section: 'Contact',
    url: `${baseUrl}/contact`,
    keywords: ['contact', 'email', 'phone', 'location', 'hire', 'malegaon', 'nashik', 'india', 'resume', 'cv'],
    body: `Email: ${profileData.email}\nPhone: ${profileData.phone}\nLocation: ${profileData.fullLocation}\nResume PDF: ${baseUrl}${profileData.resumeUrl}`,
  });

  return docs;
}

const STOP_WORDS = new Set([
  'a',
  'an',
  'and',
  'are',
  'as',
  'at',
  'be',
  'by',
  'for',
  'from',
  'how',
  'in',
  'is',
  'it',
  'of',
  'on',
  'or',
  'the',
  'to',
  'what',
  'who',
  'with',
]);

export function searchPortfolio(rawQuery: string, limit = 8): string {
  const query = rawQuery.trim();
  const safeHeadingQuery = query.replace(/[\r\n"]/g, ' ').trim();
  const docs = buildSearchIndex();

  if (!query) {
    const top = docs.slice(0, 5);
    return renderSearchMarkdown(safeHeadingQuery, top, docs.length);
  }

  const lowerQuery = query.toLowerCase();
  const rawTokens = lowerQuery
    .split(/[^a-z0-9.+/-]+/)
    .map((t) => t.trim())
    .filter(Boolean);
  const meaningfulTokens = rawTokens.filter((t) => !STOP_WORDS.has(t));
  const tokens = meaningfulTokens.length > 0 ? meaningfulTokens : rawTokens;

  const scored = docs
    .map((doc) => {
      const titleLower = doc.title.toLowerCase();
      const sectionLower = doc.section.toLowerCase();
      const bodyLower = doc.body.toLowerCase();
      const kwJoined = doc.keywords.join(' ');
      let score = 0;

      if (titleLower.includes(lowerQuery)) score += 15;
      if (bodyLower.includes(lowerQuery)) score += 8;

      for (const token of tokens) {
        if (titleLower.includes(token)) score += 6;
        if (doc.keywords.some((k) => k === token || k.includes(token))) score += 5;
        if (sectionLower.includes(token)) score += 3;
        if (bodyLower.includes(token)) score += 2;
        if (kwJoined.includes(token)) score += 2;
      }

      return { doc, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.doc);

  const results = scored.length > 0 ? scored : [docs[0], docs[docs.length - 1]];
  return renderSearchMarkdown(safeHeadingQuery, results, scored.length);
}

function renderSearchMarkdown(
  query: string,
  results: SearchDoc[],
  matchCount: number
): string {
  const header = `# Search results for: "${query}"`;
  const summary =
    matchCount > 0
      ? `Found ${matchCount} matching section${matchCount === 1 ? '' : 's'} across ${siteConfig.shortName}'s portfolio (showing top ${results.length}).`
      : `No exact keyword matches for "${query}". Showing primary overview and contact details from ${siteConfig.shortName}'s portfolio.`;

  const sections = results
    .map(
      (doc, idx) =>
        `## ${idx + 1}. ${doc.title}\n- **Section:** ${doc.section}\n- **URL:** ${doc.url}\n\n${doc.body}`
    )
    .join('\n\n---\n\n');

  return `${header}\n\n${summary}\n\n${sections}\n`;
}
