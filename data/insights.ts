export interface InsightItem {
  id: string;
  title: string;
  summary: string;
  category: string;
  readTime: string;
  image: string;
  tags: string[];
  body: string[];
}

export const insights: InsightItem[] = [
  {
    id: 'clean-arch-bloc-flutter',
    title: 'Clean Architecture & BLoC at Scale in Commercial Flutter Apps',
    summary:
      'Structuring multi-module Flutter codebases for Healthcare, FinTech, and OTA apps with predictable state and testability.',
    category: 'Architecture',
    readTime: '5 min read',
    image: '/images/insights/clean-arch.svg',
    tags: ['Flutter', 'Dart', 'Clean Architecture', 'BLoC'],
    body: [
      'Across 9+ commercial App Store and Play Store releases, separating presentation (BLoC/Cubit), domain use cases, and data repositories keeps complex apps maintainable as team size and feature scope grow.',
      'Strict dependency boundaries allow shared business logic to be unit-tested independently from platform channels, payment SDKs, and network clients—cutting regression risk before every store submission.',
    ],
  },
  {
    id: 'on-device-ml-mobile',
    title: 'Low-Latency On-Device ML with Core ML & Google ML Kit',
    summary:
      'Balancing real-time image and text inference speed with thermal and battery efficiency across iOS and Android.',
    category: 'AI & ML',
    readTime: '4 min read',
    image: '/images/insights/on-device-ml.svg',
    tags: ['Core ML', 'Google ML Kit', 'TensorFlow Lite', 'Mobile AI'],
    body: [
      'Moving lightweight vision and text pipelines onto the device eliminates round-trip network latency and protects user privacy, even under poor mobile connectivity.',
      'By throttling frame sampling, disposing camera buffers promptly, and choosing quantized TensorFlow Lite / Core ML models, apps maintain smooth 60fps UI responsiveness without draining battery.',
    ],
  },
  {
    id: 'llm-workflows-mobile',
    title: 'Integrating Generative AI & LLM Assistants into Mobile UX',
    summary:
      'Designing conversational assistants, smart recommendations, and resilient streaming UX backed by OpenAI & Gemini APIs.',
    category: 'AI Solutions',
    readTime: '5 min read',
    image: '/images/insights/llm-ux.svg',
    tags: ['OpenAI', 'Gemini', 'Flutter', 'Workflow Automation'],
    body: [
      'LLM features succeed on mobile when they shorten user journeys—turning multi-screen forms and search filters into guided conversational actions and tailored recommendations.',
      'Resilient mobile integration requires strict timeout budgets, graceful fallback UI, structured JSON outputs, and clear user feedback states during streaming or tool execution.',
    ],
  },
  {
    id: 'stripe-wallet-flows',
    title: 'Engineering Resilient Stripe & Google Play Wallet Payment Flows',
    summary:
      'Handling 3DS verification, idempotent checkout states, and webhook reconciliation in E-Commerce and FinTech apps.',
    category: 'FinTech',
    readTime: '6 min read',
    image: '/images/insights/payments.svg',
    tags: ['Stripe SDK', 'Google Play Wallet', 'FinTech', 'REST API'],
    body: [
      'Payment UX is unforgiving: dropped connections mid-checkout or duplicate taps must never leave an order in an ambiguous state.',
      'Pairing Stripe SDK and Google Play Services Wallet with server-verified payment intents, idempotency keys, and deterministic state recovery keeps conversion high and reconciliation clean.',
    ],
  },
  {
    id: 'native-ios-android-interop',
    title: 'Bridging Flutter with Native SwiftUI, UIKit & Android SDK Modules',
    summary:
      'When and how to drop down to Swift, Objective-C, or Java platform channels for hardware, maps, and OS-level capabilities.',
    category: 'Mobile Engineering',
    readTime: '5 min read',
    image: '/images/insights/native-interop.svg',
    tags: ['Swift', 'SwiftUI', 'Java', 'Android SDK'],
    body: [
      'Years of native iOS (UIKit, SwiftUI, Objective-C) and Android (Java, Android SDK) engineering make platform-channel integration straightforward whenever an app needs deep OS APIs.',
      'Keeping platform-specific code isolated behind typed interfaces preserves cross-platform velocity while unlocking native performance where it matters most.',
    ],
  },
  {
    id: 'istqb-release-governance',
    title: 'ISTQB Root-Cause QA & Release Governance for 99.9% Crash-Free Apps',
    summary:
      'Combining memory profiling, functional QA checklists, and App Store / Play Console staged rollouts.',
    category: 'Quality Assurance',
    readTime: '4 min read',
    image: '/images/insights/qa-governance.svg',
    tags: ['ISTQB', 'App Store Connect', 'Google Play Console', 'QA'],
    body: [
      'High crash-free stability starts long before submission—through boundary-value functional testing, memory leak profiling in Xcode Instruments and Android Profiler, and strict pre-release smoke gates.',
      'Pair that discipline with phased rollouts in App Store Connect and Google Play Console to catch device-specific edge cases before 100% of users receive an update.',
    ],
  },
];
