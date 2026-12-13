export type Project = {
  id: string;
  title: string;
  tagline: string;
  year: string;
  cover?: string;
  gradient: string;
  initial: string;
  summary: string;
  points: string[];
  stack: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    id: 'lumina',
    title: 'Lumina Tech',
    tagline: 'A calendar that plans with you',
    year: '2025',
    cover: '/luminia.png',
    gradient: 'linear-gradient(135deg, #4b6bfb 0%, #7a5cff 55%, #b06bff 100%)',
    initial: 'L',
    summary:
      'iOS app for a startup: a calendar with an AI assistant that turns a sentence into a real event. I built the screens, the assistant chat and the offline storage.',
    points: [
      'Built the interface in SwiftUI on VIPER, keeping the chat and the day / week views independent.',
      'Connected EventKit to read and create events, with SwiftData caching and Keychain for credentials.',
      'Talked to the AI backend over URLSession and kept the app usable when the network was not.',
    ],
    stack: ['SwiftUI', 'EventKit', 'VIPER', 'SwiftData', 'Keychain', 'URLSession'],
  },
  {
    id: 'fluently',
    title: 'Fluently',
    tagline: 'English on a plan built for you',
    year: '2025',
    cover: '/fluently.png',
    gradient: 'linear-gradient(135deg, #ff9f0a 0%, #ff6b35 55%, #ff375f 100%)',
    initial: 'F',
    summary:
      'A language app that builds the program around what you already know: dictionary, word of the day, statistics and short exercises.',
    points: [
      'Turned the learning flow into a SwiftUI app with SwiftData for progress and UserDefaults for preferences.',
      'Added Google Sign-In and kept the session and tokens in Keychain.',
      'Wired the network layer with URLSession and cached the responses that should not be re-fetched.',
    ],
    stack: ['SwiftUI', 'SwiftData', 'Keychain', 'Google Sign-In', 'URLSession'],
  },
  {
    id: 'friends',
    title: 'Friends',
    tagline: 'Meetups, debts and the people you owe',
    year: '2025',
    gradient: 'linear-gradient(135deg, #ff375f 0%, #ff6482 45%, #ff9f0a 100%)',
    initial: 'Fr',
    summary:
      'Built in a team during the Yandex and Sirius course: create meetups, split and track debts, add friends and settle up.',
    points: [
      'Built several screens in UIKit and a network layer on top of Firebase.',
      'Added sign-in and cached the user profile with Keychain and FileManager so the app opened instantly.',
      'Worked in a team with designers and other developers on a shared codebase.',
    ],
    stack: ['UIKit', 'Firebase', 'Keychain', 'FileManager'],
  },
  {
    id: 'babynames',
    title: 'Baby Names',
    tagline: 'Pick a name you will not regret',
    year: '2025',
    gradient: 'linear-gradient(135deg, #30d158 0%, #34c759 40%, #0a84ff 100%)',
    initial: 'B',
    summary:
      'An app for choosing a name for a child: themed collections, favourites, ads and in-app purchases.',
    points: [
      'Built the whole app in SwiftUI with SwiftData and a local SQLite3 name database.',
      'Added StoreKit purchases, AdMob ads and Firebase analytics.',
    ],
    stack: ['SwiftUI', 'SwiftData', 'SQLite3', 'StoreKit', 'AdMob', 'Firebase'],
  },
  {
    id: 'python',
    title: 'Python & LLM',
    tagline: 'Experiments around language models',
    year: '2023 — 2025',
    gradient: 'linear-gradient(135deg, #0a84ff 0%, #64d2ff 50%, #30d158 100%)',
    initial: 'Py',
    summary:
      'Two university projects: a roadmap planner that talks to GigaChat, and a document summariser built on RAG.',
    points: [
      'URoadmap — a desktop planner that builds a personal roadmap with drill-down, using GigaChat through requests.',
      'RAGNAR — a team course project that summarises documents with Gemma and answers questions without hallucinating.',
    ],
    stack: ['Python', 'GigaChat', 'RAG', 'Gemma', 'Tkinter'],
  },
];

export type Job = {
  company: string;
  role: string;
  context: string;
  dates: string;
  current?: boolean;
  points: string[];
  stack: string;
};

export const jobs: Job[] = [
  {
    company: 'Sberbank',
    role: 'iOS Developer (Middle)',
    context: 'SberBusiness — Notifications & My Tasks',
    dates: 'Dec 2026 — now',
    current: true,
    points: [
      'The only mobile developer on the team: own iOS for Notifications and My Tasks (taxes, accounting) end to end.',
      'Shipped a redesigned Notifications section behind a feature flag — no risky migration, both versions live side by side.',
      'Set up mobile development where there was none: backlog grooming with the analyst, design and analytics syncs across Android and iOS, and a release process the team can follow.',
      'Ran technical research on the section roadmap, turning options and risks into estimates.',
    ],
    stack: 'Swift, SwiftUI, AppMetrica, Git',
  },
  {
    company: 'Bell Integrator',
    role: 'iOS Developer (Junior)',
    context: 'Contractor on SberBusiness — seller analytics',
    dates: 'May 2026 — Nov 2026',
    points: [
      'The only iOS developer on a seller-analytics module: 17 screens with audience portrait, sales stats, ABC analysis, loss-making products and reviews.',
      'Owned charts and infographics: shaped backend data, sorting and layout, and fixed gradient charts that dragged the screen down when there were many.',
      'Added caching so the app stopped hitting REST endpoints on every open.',
      'Migrated 4 modules to the new design system and built 8 screens from scratch.',
      'Covered product logic with unit tests, including the home-screen widget rules.',
      'Instrumented AppMetrica events and helped the platform team with component fixes and a dark-theme shadow bug.',
    ],
    stack: 'Swift, SwiftUI, REST, Swift Testing, SwiftMocky, AppMetrica, Git',
  },
  {
    company: 'Sberbank',
    role: 'iOS Developer Intern',
    context: 'Design System core team',
    dates: 'Nov 2025 — May 2026',
    points: [
      'Worked on the SberBusiness design system — a framework imported by every module. Two of us on iOS: me and the team lead.',
      'Built shimmer and loading states, added accessibility and fixed components against the designers’ snapshot tests.',
      'Migrated screens from UIKit to SwiftUI behind feature flags, keeping legacy behaviour intact.',
      'Fixed custom navbars that broke app-wide when UIKit and SwiftUI screens were mixed, and icons that broke after the iOS 26 update.',
    ],
    stack: 'Swift, SwiftUI, UIKit, Snapshot Testing, AppMetrica, Accessibility',
  },
];

export const skillGroups: { title: string; items: string[] }[] = [
  { title: 'Languages', items: ['Swift', 'Python'] },
  { title: 'iOS', items: ['SwiftUI', 'UIKit', 'Auto Layout', 'Accessibility'] },
  { title: 'Architecture', items: ['VIPER', 'MVVM', 'Modular frameworks', 'Feature flags', 'Caching'] },
  { title: 'Data & network', items: ['REST', 'Keychain', 'SwiftData'] },
  { title: 'Testing', items: ['Swift Testing', 'Snapshot Testing'] },
  { title: 'Analytics', items: ['AppMetrica'] },
  { title: 'Tooling', items: ['Git', 'Xcode', 'SwiftGen', 'Figma', 'Pixso'] },
];

export const education = [
  {
    title: 'Innopolis University',
    meta: 'BSc, Information Systems Engineering · 2023 — 2027 (expected)',
    note: 'GPA B (4.3) · University ambassador',
  },
  {
    title: 'Lyceum of Information Technologies #1537',
    meta: 'IT class · graduated 2023',
    note: '',
  },
];

export const courses = [
  { year: '2025', title: 'iOS development course, Yandex × Sirius' },
  { year: '2025', title: 'ML training, Yandex' },
  { year: '2024', title: 'Flutter elective, Innopolis University' },
];

export const hackathons: { year: string; title: string; result?: string }[] = [
  { year: '2025', title: 'Hack & Change — MWS Tables', result: '3rd place' },
  { year: '2026', title: 'AI-Impulse 2.0 — Sber', result: 'finalist, 5th place' },
  { year: '2026', title: 'MTS True Tech Hack' },
  { year: '2026', title: 'Cloud.ru AI DevTools Hack' },
  { year: '2026', title: 'Changellenge Cup IT' },
  { year: '2025', title: 'Huawei TechArena Kazan Challenge' },
];

export const stats = [
  { value: '1+', label: 'year in production' },
  { value: '3', label: 'roles, one product' },
  { value: '17', label: 'screens owned' },
  { value: '4', label: 'modules migrated' },
];

export const contacts = {
  email: 'savipon@yandex.ru',
  telegram: 'https://t.me/BrainPumpkin',
  github: 'https://github.com/Sawolfer',
};
