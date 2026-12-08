import { profileData } from '@/data/profile';

const fallbackUrl = 'https://aqueelahmed.vercel.app';

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return fallbackUrl;
  return raw.replace(/\/+$/, '');
}

export const siteConfig = {
  get url(): string {
    return getSiteUrl();
  },
  name: `${profileData.name} — ${profileData.role}`,
  shortName: profileData.name,
  titleTemplate: `%s — ${profileData.name}`,
  description:
    'Aqueel Ahmed — Senior Mobile Application Developer specializing in Flutter, iOS, Android, and AI-enabled mobile solutions with 10+ years of experience.',
  locale: 'en_US',
  themeColor: '#121212',
  ogImage: '/images/aqueel-avatar.jpg',
  routes: [
    {
      path: '/',
      label: 'About',
      title: `About — ${profileData.name}`,
      description:
        'Aqueel Ahmed — Senior Mobile Application Developer with 10+ years of experience in Flutter, Native iOS (Swift/SwiftUI), Android, Generative AI, and On-Device ML.',
    },
    {
      path: '/resume',
      label: 'Resume',
      title: `Resume — ${profileData.name}`,
      description:
        'Education, ISTQB & C-DAC certifications, and 10+ years of mobile engineering experience at Noorisys Technologies Pvt. Ltd.',
    },
    {
      path: '/portfolio',
      label: 'Portfolio',
      title: `Portfolio — ${profileData.name}`,
      description:
        '11 commercial mobile applications across Healthcare, E-Commerce & Travel, FinTech, and Social & Mobility domains.',
    },
    {
      path: '/insights',
      label: 'Insights',
      title: `Insights — ${profileData.name}`,
      description:
        'Engineering notes on Flutter Clean Architecture & BLoC, Core ML & ML Kit, Generative AI mobile UX, Stripe payments, and ISTQB release governance.',
    },
    {
      path: '/contact',
      label: 'Contact',
      title: `Contact — ${profileData.name}`,
      description:
        'Contact Aqueel Ahmed (aqueelmcm@gmail.com, +91 8149399138) in Malegaon, Nashik, Maharashtra, India for mobile & AI engineering inquiries.',
    },
  ],
} as const;
