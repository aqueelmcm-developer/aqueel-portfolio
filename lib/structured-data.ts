import { siteConfig } from '@/config/site';
import { credentials, services, skills } from '@/data/about';
import { insights } from '@/data/insights';
import { profileData } from '@/data/profile';
import { projectCategories, projects } from '@/data/projects';
import { educationEntries, experienceEntries } from '@/data/resume';

export function getPersonJsonLd() {
  const baseUrl = siteConfig.url;
  const sameAs = profileData.socials
    .map((s) => s.url)
    .filter((u): u is string => Boolean(u && u.startsWith('http')));

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${baseUrl}/#person`,
    name: profileData.name,
    url: baseUrl,
    image: `${baseUrl}${profileData.avatar}`,
    jobTitle: profileData.role,
    description:
      'Senior Mobile Application Developer with 10+ years of experience (since April 2016) architecting, developing, and deploying high-availability iOS, Android, and Cross-Platform Flutter applications alongside AI-enabled mobile solutions.',
    email: `mailto:${profileData.email}`,
    telephone: profileData.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Malegaon',
      addressRegion: 'Maharashtra',
      postalCode: '423203',
      addressCountry: 'IN',
    },
    worksFor: {
      '@type': 'Organization',
      name: experienceEntries[0]?.company ?? 'Noorisys Technologies Pvt. Ltd.',
    },
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Pune University',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'C-DAC ACT, Pune',
      },
    ],
    hasCredential: credentials.map((cred) => ({
      '@type': 'EducationalOccupationalCredential',
      name: cred.title,
      credentialCategory: cred.scoreOrLevel ?? 'Certification',
      recognizedBy: {
        '@type': 'Organization',
        name: cred.issuer,
      },
    })),
    knowsAbout: skills.map((s) => s.name),
    sameAs,
  };
}

export function getWebsiteJsonLd() {
  const baseUrl = siteConfig.url;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: baseUrl,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: 'en-US',
    publisher: {
      '@id': `${baseUrl}/#person`,
    },
  };
}

export function getProfilePageJsonLd() {
  const baseUrl = siteConfig.url;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${baseUrl}/#profilepage`,
    url: baseUrl,
    name: `About — ${profileData.name}`,
    description: siteConfig.description,
    mainEntity: {
      '@id': `${baseUrl}/#person`,
    },
    about: services.map((service) => ({
      '@type': 'Service',
      name: service.title,
      description: service.description,
    })),
  };
}

export function getBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  const baseUrl = siteConfig.url;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function getResumePageJsonLd() {
  const baseUrl = siteConfig.url;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${baseUrl}/resume#webpage`,
    url: `${baseUrl}/resume`,
    name: `Resume — ${profileData.name}`,
    description:
      'Education, ISTQB & C-DAC certifications, and mobile application engineering experience.',
    about: {
      '@id': `${baseUrl}/#person`,
    },
    mainEntity: {
      '@type': 'ItemList',
      name: 'Career & Education Timeline',
      itemListElement: [
        ...experienceEntries.map((exp, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Role',
            roleName: exp.role,
            startDate: exp.period,
            description: exp.bullets.join(' '),
          },
        })),
        ...educationEntries.map((edu, idx) => ({
          '@type': 'ListItem',
          position: experienceEntries.length + idx + 1,
          item: {
            '@type': 'EducationalOccupationalCredential',
            name: edu.title,
            description: `${edu.institution} (${edu.period} • ${edu.detail})`,
          },
        })),
      ],
    },
  };
}

export function getPortfolioJsonLd() {
  const baseUrl = siteConfig.url;
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${baseUrl}/portfolio#webpage`,
    url: `${baseUrl}/portfolio`,
    name: `Portfolio — ${profileData.name}`,
    description: `Commercial mobile applications across ${projectCategories.filter((c) => c !== 'All').join(', ')}.`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: projects.length,
      itemListElement: projects.map((project, idx) => {
        const osList: string[] = [];
        if (project.tags.includes('iOS') || project.status === 'Apple App Store') {
          osList.push('iOS');
        }
        if (project.tags.includes('Android') || project.tags.includes('Flutter')) {
          osList.push('Android');
        }

        return {
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: project.title,
            applicationCategory: project.category,
            operatingSystem: osList.length > 0 ? osList.join(', ') : 'iOS, Android',
            description: project.details,
            image: `${baseUrl}${project.image}`,
            keywords: project.tags.join(', '),
            author: {
              '@id': `${baseUrl}/#person`,
            },
            ...(project.url ? { url: project.url } : {}),
          },
        };
      }),
    },
  };
}

export function getInsightsJsonLd() {
  const baseUrl = siteConfig.url;
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${baseUrl}/insights#webpage`,
    url: `${baseUrl}/insights`,
    name: `Insights — ${profileData.name}`,
    description:
      'Technical notes on Flutter Clean Architecture, On-Device ML, Generative AI UX, Stripe payments, native interop, and ISTQB QA.',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: insights.length,
      itemListElement: insights.map((note, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'TechArticle',
          headline: note.title,
          description: note.summary,
          articleSection: note.category,
          keywords: note.tags.join(', '),
          image: `${baseUrl}${note.image}`,
          articleBody: note.body.join('\n\n'),
          author: {
            '@id': `${baseUrl}/#person`,
          },
        },
      })),
    },
  };
}

export function getContactPageJsonLd() {
  const baseUrl = siteConfig.url;
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${baseUrl}/contact#webpage`,
    url: `${baseUrl}/contact`,
    name: `Contact — ${profileData.name}`,
    description: `Contact ${profileData.name} (${profileData.email}, ${profileData.phone}) in ${profileData.location}.`,
    mainEntity: {
      '@id': `${baseUrl}/#person`,
    },
  };
}
