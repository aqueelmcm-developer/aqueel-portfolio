export type ProjectCategory =
  | 'Healthcare'
  | 'E-Commerce & Travel'
  | 'FinTech'
  | 'Social & Mobility';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  status: 'Apple App Store' | 'In Progress';
  summary: string;
  details: string;
  highlights: string[];
  tags: string[];
  image: string;
  gallery?: string[];
  /** Populate with live App Store / Play Store / Website URL when provided */
  url: string | null;
}

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'Healthcare',
  'E-Commerce & Travel',
  'FinTech',
  'Social & Mobility',
];

export const projects: ProjectItem[] = [
  {
    id: 'allodocta-izikare',
    title: 'Allodocta / Izikare',
    category: 'Healthcare',
    status: 'Apple App Store',
    summary:
      'Healthcare & medical consultation mobile app enabling patient-doctor appointments and clinical workflows.',
    details:
      'Architected and delivered end-to-end patient consultation, appointment booking, real-time notifications, and medical record interactions published on the Apple App Store.',
    highlights: [
      'Production healthcare consultation workflows with real-time RESTful API sync',
      'Push notifications (APNs / FCM) for appointment reminders and updates',
      'Clean Architecture & responsive mobile UI tuned for clinical reliability',
    ],
    tags: ['Flutter', 'iOS', 'REST API', 'APNs/FCM'],
    image: '/images/projects/allodocta.svg',
    url: null,
  },
  {
    id: 'lpc-federate-hanadoc',
    title: 'LPC Federate / Hanadoc',
    category: 'Healthcare',
    status: 'Apple App Store',
    summary:
      'Healthcare practitioner & clinic management platform streamlining schedules, patient records, and coordination.',
    details:
      'Cross-platform practitioner companion built for clinic operations, structured patient management, and multi-role healthcare workflows on the Apple App Store.',
    highlights: [
      'Modular BLoC state management for multi-step practitioner workflows',
      'Secure session handling and structured clinic data synchronization',
      'App Store Connect release governance and root-cause QA validation',
    ],
    tags: ['Flutter', 'BLoC', 'Clean Architecture', 'iOS'],
    image: '/images/projects/hanadoc.svg',
    url: null,
  },
  {
    id: 'janamapp',
    title: 'JanamApp',
    category: 'Healthcare',
    status: 'Apple App Store',
    summary:
      'Maternal & healthcare companion app offering guided care milestones, tracking, and patient engagement.',
    details:
      'Dedicated maternal health application providing accessible care timelines, alerts, and healthcare resources on mobile.',
    highlights: [
      'Intuitive health tracking and scheduled notification flows',
      'High crash-free stability backed by ISTQB functional QA checks',
      'Live deployment on the Apple App Store',
    ],
    tags: ['iOS', 'Android', 'Healthcare', 'FCM'],
    image: '/images/projects/janamapp.svg',
    url: null,
  },
  {
    id: 'annachi',
    title: 'Annachi',
    category: 'E-Commerce & Travel',
    status: 'Apple App Store',
    summary:
      'Online grocery & retail e-commerce platform serving customers across France with seamless checkout.',
    details:
      'Full-featured retail and grocery mobile storefront engineered for European users with catalog browsing, cart state management, geolocation delivery, and secure payments.',
    highlights: [
      'Integrated Stripe SDK payment and checkout flows',
      'Real-time catalog, cart persistence, and order tracking via RESTful APIs',
      'Geolocation-aware delivery workflows for France retail operations',
    ],
    tags: ['Flutter', 'Stripe SDK', 'E-Commerce', 'Geolocation'],
    image: '/images/projects/annachi-1.jpg',
    gallery: [
      '/images/projects/annachi-1.jpg',
      '/images/projects/annachi-2.jpg',
      '/images/projects/annachi-3.jpg',
    ],
    url: null,
  },
  {
    id: 'zowar',
    title: 'Zowar',
    category: 'E-Commerce & Travel',
    status: 'Apple App Store',
    summary:
      'Umrah OTA & B2B travel booking platform for Saudi Arabia supporting itinerary and accommodation bookings.',
    details:
      'Travel & OTA booking mobile platform tailored for Umrah pilgrims and B2B travel partners in Saudi Arabia, featuring real-time availability, booking management, and geolocation.',
    highlights: [
      'B2B and OTA booking flows with multi-step itinerary confirmation',
      'Geolocation services and multilingual-ready mobile layouts',
      'Published and maintained on the Apple App Store',
    ],
    tags: ['Flutter', 'OTA / Travel', 'REST API', 'Geolocation'],
    image: '/images/projects/zowar.svg',
    url: null,
  },
  {
    id: 'nmdfc',
    title: 'NMDFC Portal',
    category: 'FinTech',
    status: 'Apple App Store',
    summary:
      'National Minorities Development & Finance Corporation mobile portal for program access and tracking.',
    details:
      'Official mobile portal delivering accessible financial program workflows, status tracking, and verified service access on iOS and Android.',
    highlights: [
      'Secure RESTful API integration with structured form validation',
      'Optimized mobile performance across diverse device tiers',
      'Published on the Apple App Store',
    ],
    tags: ['iOS', 'Android', 'FinTech', 'REST API'],
    image: '/images/projects/nmdfc.svg',
    url: null,
  },
  {
    id: 'paychap',
    title: 'PayChap',
    category: 'FinTech',
    status: 'In Progress',
    summary:
      'Digital payments & FinTech application delivering streamlined wallet transfers and transaction tracking.',
    details:
      'Next-generation digital wallet and payments application engineered with Clean Architecture, strict transaction validation, and modern mobile security practices.',
    highlights: [
      'Digital wallet and payment gateway architecture',
      'Clean Architecture + BLoC separation for auditable financial state',
      'Real-time transaction status notifications and security controls',
    ],
    tags: ['Flutter', 'FinTech', 'Wallet', 'Clean Architecture'],
    image: '/images/projects/paychap.svg',
    url: null,
  },
  {
    id: 'noumi',
    title: 'NOUMI',
    category: 'Social & Mobility',
    status: 'Apple App Store',
    summary:
      'Consumer lifestyle & social mobile application built for engaging discovery and community interaction.',
    details:
      'Consumer-facing lifestyle and social application combining responsive mobile UI, real-time feeds, and push engagement published on the Apple App Store.',
    highlights: [
      'Smooth feed rendering and responsive interaction design',
      'APNs / FCM push notification engagement loops',
      'Published and maintained on the Apple App Store',
    ],
    tags: ['Flutter', 'Social', 'Firebase', 'APNs/FCM'],
    image: '/images/projects/noumi.svg',
    url: null,
  },
  {
    id: 'petsinsta',
    title: 'PetsInsta',
    category: 'Social & Mobility',
    status: 'Apple App Store',
    summary:
      'Pet community & social networking platform connecting pet owners through feeds, profiles, and media sharing.',
    details:
      'Dedicated social networking app for pet communities featuring media uploads, social feeds, profile discovery, and real-time community notifications.',
    highlights: [
      'Media-rich social feed with optimized image caching',
      'Firebase and RESTful backend integrations for real-time updates',
      'Live on the Apple App Store',
    ],
    tags: ['iOS', 'Android', 'Firebase', 'Social'],
    image: '/images/projects/petsinsta.svg',
    url: null,
  },
  {
    id: 'thesmiles',
    title: 'TheSmiles',
    category: 'Social & Mobility',
    status: 'Apple App Store',
    summary:
      'Consumer engagement & loyalty rewards mobile app driving customer retention and reward redemptions.',
    details:
      'Consumer loyalty and engagement application enabling users to earn, track, and redeem rewards with seamless mobile UX.',
    highlights: [
      'Loyalty points ledger and redemption workflows',
      'Push notifications for targeted offers and milestones',
      'Published on the Apple App Store',
    ],
    tags: ['Flutter', 'Loyalty', 'REST API', 'iOS'],
    image: '/images/projects/thesmiles.svg',
    url: null,
  },
  {
    id: 'flexivols-carwo',
    title: 'Flexivols & CarWo',
    category: 'Social & Mobility',
    status: 'In Progress',
    summary:
      'Next-gen mobility & on-demand service applications powered by real-time geolocation and smart workflows.',
    details:
      'Suite of on-demand mobility and service applications featuring live geolocation tracking, smart dispatching, and AI-ready workflow automation.',
    highlights: [
      'Real-time geolocation tracking and on-demand booking flows',
      'Modular Flutter architecture shared across rider and service experiences',
      'Intelligent workflow & recommendation readiness',
    ],
    tags: ['Flutter', 'Geolocation', 'On-Demand', 'AI Ready'],
    image: '/images/projects/flexivols-carwo.svg',
    url: null,
  },
];
