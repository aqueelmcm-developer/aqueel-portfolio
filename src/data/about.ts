export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'smartphone' | 'layers' | 'sparkles' | 'shield';
}

export interface SkillItem {
  name: string;
  category: string;
  docUrl: string;
  color: string;
  shortCode: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  scoreOrLevel?: string;
  image: string;
  tags: string[];
  description: string;
  credentialNote: string;
}

export const aboutParagraphs = [
  'Senior Mobile Application Developer with 10+ years of experience (since April 2016) architecting, developing, and deploying high-availability iOS, Android, and Cross-Platform Flutter applications alongside AI-enabled mobile solutions. Proven track record of shipping 9+ live commercial products on the Apple App Store and Google Play Store across Healthcare, FinTech, E-Commerce, Travel/OTA, and Social domains.',
  'Specialized in Clean Architecture, MVVM, and BLoC state management, secure payment workflows (Stripe SDK, Google Play Services Wallet), real-time RESTful APIs, on-device machine learning (Core ML, Google ML Kit, TensorFlow Lite), and ISTQB-certified quality assurance for reliable, high-crash-free production releases.',
];

export const services: ServiceItem[] = [
  {
    id: 'flutter-cross-platform',
    title: 'Cross-Platform Mobile Apps',
    description:
      'Production Flutter & Dart applications engineered with Clean Architecture, BLoC, Provider, and modular multi-platform design.',
    icon: 'smartphone',
  },
  {
    id: 'native-ios-android',
    title: 'Native iOS & Android',
    description:
      'High-availability native apps built with Swift, SwiftUI, UIKit, Objective-C, Java, and Android SDK with full App Store & Play release governance.',
    icon: 'layers',
  },
  {
    id: 'ai-mobile-solutions',
    title: 'AI & On-Device ML',
    description:
      'Generative AI / LLM integrations (OpenAI, Gemini) and low-latency on-device inference via Core ML, Google ML Kit, and TensorFlow Lite.',
    icon: 'sparkles',
  },
  {
    id: 'payments-cloud-qa',
    title: 'Payments, APIs & QA',
    description:
      'Stripe SDK & Google Play Wallet flows, RESTful APIs, Firebase, APNs/FCM push notifications, geolocation, and ISTQB root-cause QA.',
    icon: 'shield',
  },
];

export const skills: SkillItem[] = [
  { name: 'Flutter', category: 'Framework', docUrl: 'https://flutter.dev', color: '#54C5F8', shortCode: 'FL' },
  { name: 'Dart', category: 'Language', docUrl: 'https://dart.dev', color: '#0175C2', shortCode: 'DT' },
  { name: 'Swift', category: 'Language', docUrl: 'https://swift.org', color: '#F05138', shortCode: 'SW' },
  { name: 'SwiftUI', category: 'iOS UI', docUrl: 'https://developer.apple.com/xcode/swiftui/', color: '#2F80ED', shortCode: 'SU' },
  { name: 'UIKit', category: 'iOS UI', docUrl: 'https://developer.apple.com/documentation/uikit', color: '#5AC8FA', shortCode: 'UI' },
  { name: 'Objective-C', category: 'Language', docUrl: 'https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ProgrammingWithObjectiveC/', color: '#438EFF', shortCode: 'OC' },
  { name: 'Java', category: 'Language', docUrl: 'https://dev.java', color: '#EA8C2E', shortCode: 'JV' },
  { name: 'Android SDK', category: 'Platform', docUrl: 'https://developer.android.com', color: '#3DDC84', shortCode: 'AD' },
  { name: 'OpenAI & Gemini', category: 'AI / LLM', docUrl: 'https://ai.google.dev', color: '#A78BFA', shortCode: 'AI' },
  { name: 'Core ML & ML Kit', category: 'On-Device ML', docUrl: 'https://developers.google.com/ml-kit', color: '#FFDB70', shortCode: 'ML' },
  { name: 'TensorFlow Lite', category: 'On-Device ML', docUrl: 'https://www.tensorflow.org/lite', color: '#FF6F00', shortCode: 'TF' },
  { name: 'Firebase', category: 'Cloud', docUrl: 'https://firebase.google.com', color: '#FFA000', shortCode: 'FB' },
  { name: 'Stripe SDK', category: 'Payments', docUrl: 'https://stripe.com/docs/mobile', color: '#635BFF', shortCode: 'ST' },
  { name: 'BLoC & MVVM', category: 'Architecture', docUrl: 'https://bloclibrary.dev', color: '#38BDF8', shortCode: 'AR' },
  { name: 'Xcode', category: 'IDE', docUrl: 'https://developer.apple.com/xcode/', color: '#147EFB', shortCode: 'XC' },
  { name: 'Android Studio', category: 'IDE', docUrl: 'https://developer.android.com/studio', color: '#4285F4', shortCode: 'AS' },
];

export const credentials: CredentialItem[] = [
  {
    id: 'istqb-foundation',
    title: 'ISTQB Certified Tester – Foundation Level',
    issuer: 'Indian Testing Board, Pune',
    date: '2010',
    scoreOrLevel: 'Certified Foundation Level',
    image: '/images/credentials/istqb.svg',
    tags: ['ISTQB', 'Functional QA', 'Root-Cause Debugging', 'Release Governance'],
    description:
      'International Software Testing Qualifications Board Foundation certification validating structured functional testing, test design techniques, defect lifecycle management, and pre-release quality assurance.',
    credentialNote: 'Applied across 10+ commercial mobile releases for high crash-free stability.',
  },
  {
    id: 'cdac-sqa',
    title: 'Diploma in Software Quality Assurance',
    issuer: 'C-DAC ACT, Pune',
    date: '2010',
    scoreOrLevel: 'Post-Graduate Technical Diploma',
    image: '/images/credentials/cdac-sqa.svg',
    tags: ['Software QA', 'Memory Profiling', 'Verification', 'C-DAC'],
    description:
      'Intensive quality engineering program at C-DAC Advanced Computing Training School covering software verification, automated & manual QA workflows, and root-cause defect analysis.',
    credentialNote: 'Completed at C-DAC ACT, Pune, India.',
  },
  {
    id: 'pune-mcm',
    title: 'Master of Computer Management (MCM)',
    issuer: 'Pune University',
    date: '2010',
    scoreOrLevel: '67.84%',
    image: '/images/credentials/pune-mcm.svg',
    tags: ['Computer Management', 'Software Architecture', 'Databases', 'Systems'],
    description:
      'Postgraduate degree in Computer Management covering software engineering, database systems, object-oriented programming, and enterprise information technology.',
    credentialNote: 'Graduated with 67.84% from Pune University.',
  },
  {
    id: 'pune-bcom',
    title: 'Bachelor of Commerce (B.Com)',
    issuer: 'Pune University',
    date: '2008',
    scoreOrLevel: '62.33%',
    image: '/images/credentials/pune-bcom.svg',
    tags: ['Commerce', 'FinTech Foundations', 'Business Systems'],
    description:
      'Undergraduate degree building strong foundations in financial accounting, commercial operations, and enterprise workflows—supporting FinTech, E-Commerce, and OTA app architecture.',
    credentialNote: 'Graduated with 62.33% from Pune University.',
  },
];

const aiPrompt = encodeURIComponent(
  "Summarize Aqueel Ahmed's 10+ years of experience as a Senior Mobile Application Developer (Flutter, Native iOS/SwiftUI, Native Android, Generative AI & On-Device ML) and highlight his commercial apps across Healthcare, FinTech, E-Commerce, Travel/OTA, and Social domains."
);

export const aiAssistants = [
  {
    id: 'chatgpt',
    name: 'Ask ChatGPT',
    url: `https://chatgpt.com/?q=${aiPrompt}`,
  },
  {
    id: 'claude',
    name: 'Ask Claude',
    url: `https://claude.ai/new?q=${aiPrompt}`,
  },
  {
    id: 'grok',
    name: 'Ask Grok',
    url: `https://grok.com/?q=${aiPrompt}`,
  },
];
