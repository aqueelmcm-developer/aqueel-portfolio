import { NextResponse } from 'next/server';
import { siteConfig } from '@/config/site';
import { aboutParagraphs, credentials, services, skills } from '@/data/about';
import { insights } from '@/data/insights';
import { profileData } from '@/data/profile';
import { projectCategories, projects } from '@/data/projects';
import { educationEntries, experienceEntries } from '@/data/resume';

export const dynamic = 'force-static';

export function GET() {
  const baseUrl = siteConfig.url;

  return NextResponse.json(
    {
      schemaVersion: '1.0',
      canonicalUrl: baseUrl,
      profile: {
        name: profileData.name,
        role: profileData.role,
        headline: profileData.headline,
        email: profileData.email,
        phone: profileData.phone,
        location: profileData.fullLocation,
        avatarUrl: `${baseUrl}${profileData.avatar}`,
        resumePdfUrl: `${baseUrl}${profileData.resumeUrl}`,
        socials: profileData.socials.filter((s) => Boolean(s.url)),
      },
      about: {
        summary: aboutParagraphs,
        services,
        skills,
        credentials,
      },
      resume: {
        education: educationEntries,
        experience: experienceEntries,
      },
      portfolio: {
        categories: projectCategories,
        totalProjects: projects.length,
        projects,
      },
      insights,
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
