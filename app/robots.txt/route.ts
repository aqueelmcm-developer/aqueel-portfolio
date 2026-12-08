import { siteConfig } from '@/config/site';

export const dynamic = 'force-static';

export function GET() {
  const baseUrl = siteConfig.url;

  const content = `# Robots policy & AI Content Signals for ${siteConfig.shortName} Portfolio
# Standard: RFC 9309 + Content Signals (https://contentsignals.org/)

User-agent: *
Allow: /
Content-Signal: ai-train=yes, search=yes, ai-input=yes

# AI Search Crawlers
User-agent: OAI-SearchBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

# User-Triggered AI Fetchers
User-agent: ChatGPT-User
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Perplexity-User
Allow: /

# AI Training Crawlers
User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: CCBot
Allow: /

User-agent: Bytespider
Allow: /

User-agent: Amazonbot
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;

  return new Response(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
