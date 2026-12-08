export interface EducationEntry {
  id: string;
  title: string;
  institution: string;
  period: string;
  detail: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
}

export const educationEntries: EducationEntry[] = [
  {
    id: 'mcm',
    title: 'Master of Computer Management (MCM)',
    institution: 'Pune University',
    period: '2010',
    detail: '67.84%',
  },
  {
    id: 'bcom',
    title: 'Bachelor of Commerce (B.Com)',
    institution: 'Pune University',
    period: '2008',
    detail: '62.33%',
  },
  {
    id: 'istqb',
    title: 'ISTQB Certified Tester – Foundation Level',
    institution: 'Indian Testing Board, Pune',
    period: '2010',
    detail: 'Software Quality Assurance Certification',
  },
  {
    id: 'cdac',
    title: 'Diploma in Software Quality Assurance',
    institution: 'C-DAC ACT, Pune',
    period: '2010',
    detail: 'Functional QA, Memory Profiling & Defect Engineering',
  },
];

export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'lead-mobile-ai',
    role: 'Lead Mobile & AI Solutions Developer',
    company: 'Noorisys Technologies Pvt. Ltd.',
    period: '2025 – Present',
    location: 'Malegaon, Maharashtra, India',
    bullets: [
      'Architected and integrated Generative AI and LLM-powered features (conversational assistants, personalized recommendations, and intelligent workflow automation) into cross-platform Flutter and native mobile applications.',
      'Implemented lightweight on-device machine learning capabilities (Google ML Kit, Core ML) for real-time image and text processing while maintaining low latency and optimal battery performance.',
      'Led mobile architecture reviews, AI-assisted development workflows, and production release governance across next-generation products.',
    ],
  },
  {
    id: 'senior-mobile',
    role: 'Senior Mobile Application Developer (Flutter, iOS & Android)',
    company: 'Noorisys Technologies Pvt. Ltd.',
    period: '2018 – 2025 • 7 yrs',
    location: 'Malegaon, Maharashtra, India',
    bullets: [
      'Spearheaded full-lifecycle architecture, development, and deployment of 10+ commercial mobile applications using Flutter/Dart alongside native iOS (Swift/Objective-C) and Android (Java) modules with Clean Architecture, MVVM, and BLoC.',
      'Engineered secure digital payment and wallet flows integrating Stripe SDK and Google Play Services Wallet, real-time RESTful APIs, geolocation, and APNs/FCM push notifications.',
      'Collaborated directly with international clients, product managers, and backend teams to translate business requirements into technical specifications, managing App Store Connect and Google Play Console releases.',
    ],
  },
  {
    id: 'junior-mobile',
    role: 'Junior Mobile Application Developer (Native Android & iOS)',
    company: 'Noorisys Technologies Pvt. Ltd.',
    period: 'April 2016 – 2018 • 2 yrs',
    location: 'Malegaon, Maharashtra, India',
    bullets: [
      'Developed, debugged, and maintained native Android (Java, Android SDK) and native iOS (Objective-C, Swift, UIKit) applications with responsive UI layouts and RESTful JSON/XML API integrations.',
      'Applied ISTQB-certified QA methodologies to execute functional testing, memory profiling, and pre-release root-cause debugging for high crash-free stability.',
    ],
  },
];
