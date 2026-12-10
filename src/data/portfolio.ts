import coverPos3d from '../assets/images/cover_pos_3d_1796890728076.jpg';
import coverMoneyMgmt from '../assets/images/cover_money_mgmt_1796890729217.jpg';
import coverMangaReader from '../assets/images/cover_manga_reader_1796890754710.jpg';
import coverWorkTracker from '../assets/images/cover_work_tracker_1796890731448.jpg';
import coverEwalletSystem from '../assets/images/cover_ewallet_system_1796890735166.jpg';
import cover3dGameReact from '../assets/images/cover_3d_game_react_1796890729408.jpg';

export type ProjectCategory =
  | 'all'
  | 'full-stack'
  | 'frontend-3d'
  | 'mobile-backend'
  | 'ui-ux';

export interface ProjectGraphicSpec {
  motif: 'course' | 'mobile' | 'food' | 'figma' | 'restaurant';
  surface: 'ink' | 'cerulean' | 'teal-slate' | 'paper';
  accent: string;
  codeLabel: string;
}

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  updatedAt: string;
  sourceLabel: string;
  tagline: string;
  overview: string;
  role: string;
  highlights: string[];
  stack: string[];
  repoName?: string;
  repoUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  featured: boolean;
  coverImage?: string;
  graphic?: ProjectGraphicSpec;
}

export interface CapabilityPillar {
  index: string;
  title: string;
  summary: string;
  deliverables: string;
}

export interface StackItem {
  name: string;
  focus: string;
  icon:
    | 'laravel'
    | 'figma'
    | 'react'
    | 'typescript'
    | 'nextjs'
    | 'tailwind'
    | 'javascript'
    | 'html5'
    | 'threejs'
    | 'supabase'
    | 'nodejs'
    | 'mariadb'
    | 'flutter'
    | 'git'
    | 'php';
}

export interface StackDomain {
  title: string;
  subtitle: string;
  items: StackItem[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  detail: string;
}

export const PROFILE = {
  fullName: 'Adnan Reno Kurniawan',
  shortName: 'ADNAN RENO',
  handle: 'nans30',
  alias: 'Vancorsten',
  role: 'Front-End & Full-Stack Developer',
  headline: 'Interfaces, full-stack systems, and spatial web craft.',
  email: 'adnanreno412@gmail.com',
  githubUrl: 'https://github.com/nans30',
  aboutLead:
    'Building crisp digital products across React, TypeScript, Next.js, Three.js, and Laravel—turning product ideas into responsive, reliable software.',
  aboutParagraphOne:
    'For over two years I have focused on front-end engineering and modern web architecture, moving steadily from foundational HTML, CSS, and PHP builds into typed full-stack applications backed by Supabase, Express, and real-time Laravel backends.',
  aboutParagraphTwo:
    'Every repository on GitHub represents a concrete problem solved in public—from offline-first personal finance ledgers and 3D WebGL experiments to virtualized e-wallet interfaces and collaborative Figma design sprints.',
};

export const CAPABILITIES: CapabilityPillar[] = [
  {
    index: '01',
    title: 'UI/UX Design',
    summary:
      'Turning digital product ideas into structured, high-clarity interfaces and interactive Figma prototypes ready for production engineering.',
    deliverables: 'Wireframing · Design Systems · Interactive Prototypes',
  },
  {
    index: '02',
    title: 'Application Development',
    summary:
      'Designing, engineering, and documenting end-to-end applications across web and cross-platform mobile with clean state management and typed APIs.',
    deliverables: 'React & Next.js · TypeScript · Flutter & Dart',
  },
  {
    index: '03',
    title: 'Web Engineering & 3D',
    summary:
      'Shipping fast, maintainable web applications with real-time backends, database persistence, and interactive Three.js / WebGL spatial graphics.',
    deliverables: 'Supabase & Laravel · Three.js · Vercel Deployment',
  },
];

export const CATEGORY_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'frontend-3d', label: 'Frontend & 3D' },
  { id: 'mobile-backend', label: 'Mobile & Backend' },
  { id: 'ui-ux', label: 'UI/UX & Archive' },
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'pos-3d',
    index: '01',
    title: 'POS Spatial Interface',
    subtitle: 'Interactive Point of Sale',
    category: 'frontend-3d',
    categoryLabel: 'Frontend & 3D',
    year: '2026',
    updatedAt: '2026-12-08',
    sourceLabel: 'GitHub · nans30/pos',
    tagline:
      'A modern point-of-sale web application combining fast React transaction workflows with real-time Three.js 3D visual elements.',
    overview:
      'Engineered in TypeScript and React with Three.js integration, POS Spatial Interface reimagines cashier and catalog interactions with tactile spatial feedback while maintaining immediate keyboard and pointer responsiveness.',
    role: 'Sole Developer & UI Engineer',
    highlights: [
      'Typed React and TypeScript checkout flow built for rapid item lookup and cart mutations.',
      'Integrated Three.js canvas scene for interactive 3D product presentation directly in the browser.',
      'Deployed live on Vercel with zero-config production builds and responsive layout framing.',
    ],
    stack: ['TypeScript', 'React', 'Three.js', 'CSS', 'Vercel'],
    repoName: 'pos',
    repoUrl: 'https://github.com/nans30/pos',
    liveUrl: 'https://pos-eta-kohl.vercel.app',
    liveLabel: 'Open Live Demo',
    featured: true,
    coverImage: coverPos3d,
  },
  {
    id: 'money-management',
    index: '02',
    title: 'Money Management Ledger',
    subtitle: 'Offline-First Finance Tracker',
    category: 'full-stack',
    categoryLabel: 'Full-Stack',
    year: '2026',
    updatedAt: '2026-11-25',
    sourceLabel: 'GitHub · nans30/managament_money',
    tagline:
      'Personal finance and cashflow ledger built with Next.js, Supabase, IndexedDB local persistence, and Zod schema validation.',
    overview:
      'Designed to keep daily expense and income tracking effortless even on flaky connections, this full-stack Next.js app pairs local IndexedDB storage with Supabase cloud persistence and strict Zod validation.',
    role: 'Full-Stack Engineer',
    highlights: [
      'Dual-layer persistence combining IndexedDB (idb) for instant local writes with Supabase cloud sync.',
      'End-to-end form and payload validation enforced through Zod schemas and TypeScript.',
      'Clean ledger hierarchy with tabular figures for scanning budgets, balances, and categories.',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'IndexedDB', 'Zod'],
    repoName: 'managament_money',
    repoUrl: 'https://github.com/nans30/managament_money',
    liveUrl: 'https://managament-money.vercel.app',
    liveLabel: 'Open Live Demo',
    featured: true,
    coverImage: coverMoneyMgmt,
  },
  {
    id: 'manga-api',
    index: '03',
    title: 'Ciaran Manga Reader',
    subtitle: 'Full-Stack Catalog & API Proxy',
    category: 'full-stack',
    categoryLabel: 'Full-Stack',
    year: '2026',
    updatedAt: '2026-10-30',
    sourceLabel: 'GitHub · nans30/manga-api',
    tagline:
      'Full-stack manga discovery and reading application backed by a typed Express proxy service and React Router client.',
    overview:
      'Built with a dedicated Express server layer and Zod-validated API contracts, Ciaran Manga Reader delivers fast chapter browsing, clean search routing, and distraction-free page reading in the browser.',
    role: 'Full-Stack Developer',
    highlights: [
      'Custom Express and CORS backend proxy isolating upstream API formats behind clean routes.',
      'Client-side navigation powered by React Router with strict Zod response validation.',
      'Live production deployment accessible directly via Vercel.',
    ],
    stack: ['React', 'TypeScript', 'Express', 'React Router', 'Zod'],
    repoName: 'manga-api',
    repoUrl: 'https://github.com/nans30/manga-api',
    liveUrl: 'https://ciarannn.vercel.app',
    liveLabel: 'Open Live Demo',
    featured: true,
    coverImage: coverMangaReader,
  },
  {
    id: 'work-tracker',
    index: '04',
    title: 'Work & Activity Tracker',
    subtitle: 'Analytics & AI Productivity Suite',
    category: 'full-stack',
    categoryLabel: 'Full-Stack',
    year: '2026',
    updatedAt: '2026-10-10',
    sourceLabel: 'GitHub · nans30/work',
    tagline:
      'Work tracking workspace combining Supabase persistence, Recharts productivity visualizations, and Gemini AI summaries.',
    overview:
      'A focused work-logging platform engineered to visualize daily execution trends with Recharts, persist activity history in Supabase, and synthesize actionable reflections using the Google GenAI SDK.',
    role: 'Full-Stack Developer',
    highlights: [
      'Interactive analytics dashboard built with Recharts and Tailwind CSS for clear trend inspection.',
      'Real-time cloud persistence via Supabase paired with AI-assisted productivity workflows.',
      'Live hosted web app ready for immediate evaluation on Vercel.',
    ],
    stack: ['React', 'TypeScript', 'Supabase', 'Recharts', 'Tailwind CSS', 'GenAI'],
    repoName: 'work',
    repoUrl: 'https://github.com/nans30/work',
    liveUrl: 'https://tracking-nine-sage.vercel.app',
    liveLabel: 'Open Live Demo',
    featured: true,
    coverImage: coverWorkTracker,
  },
  {
    id: 'e-wallet-platform',
    index: '05',
    title: 'Real-Time E-Wallet System',
    subtitle: 'React Client & Laravel Backend',
    category: 'full-stack',
    categoryLabel: 'Full-Stack',
    year: '2026',
    updatedAt: '2026-10-06',
    sourceLabel: 'GitHub · e-wallet-frontend + backend',
    tagline:
      'End-to-end digital wallet architecture pairing a virtualized TanStack React frontend with WebSocket broadcasts from Laravel.',
    overview:
      'Split cleanly across dedicated frontend and PHP/Laravel backend repositories, this e-wallet platform handles high-volume transaction histories with TanStack Virtual and pushes instant balance updates via Laravel Echo and Pusher.',
    role: 'Full-Stack Architect',
    highlights: [
      'TanStack Query and TanStack Virtual keep large transaction ledgers smooth at 60fps.',
      'Real-time transfer and balance notifications delivered over Laravel Echo and Pusher.',
      'Modular frontend/backend separation with Axios API client and Laravel REST endpoints.',
    ],
    stack: ['React', 'TypeScript', 'TanStack Query', 'Laravel', 'PHP', 'Pusher'],
    repoName: 'e-wallet-frontend',
    repoUrl: 'https://github.com/nans30/e-wallet-frontend',
    liveUrl: 'https://github.com/nans30/e-wallet-backend',
    liveLabel: 'View Backend Repo',
    featured: true,
    coverImage: coverEwalletSystem,
  },
  {
    id: '3d-game-react',
    index: '06',
    title: '3D Physics Sandbox',
    subtitle: 'Browser WebGL Game Prototype',
    category: 'frontend-3d',
    categoryLabel: 'Frontend & 3D',
    year: '2026',
    updatedAt: '2026-09-11',
    sourceLabel: 'GitHub · nans30/3d-game-react',
    tagline:
      'Interactive browser-based 3D game experiment powered by React Three Fiber, Drei helpers, and Rapier rigid-body physics.',
    overview:
      'An exploration into declarative 3D graphics and real-time collision simulation in the browser, combining Three.js rendering with Rapier physics bodies inside a modular React component tree.',
    role: 'Creative Front-End Developer',
    highlights: [
      'Declarative 3D scene graph managed through React Three Fiber and Drei abstractions.',
      'Real-time rigid-body dynamics and collision physics powered by @react-three/rapier.',
      'Structured as a reusable WebGL sandbox for testing interactive camera and lighting rigs.',
    ],
    stack: ['React', 'Three.js', 'React Three Fiber', 'Drei', 'Rapier Physics'],
    repoName: '3d-game-react',
    repoUrl: 'https://github.com/nans30/3d-game-react',
    featured: true,
    coverImage: cover3dGameReact,
  },
  {
    id: 'react-webcourse',
    index: '07',
    title: 'React Web Course Platform',
    subtitle: 'Online Course Storefront',
    category: 'frontend-3d',
    categoryLabel: 'Frontend & 3D',
    year: '2025',
    updatedAt: '2025-06-10',
    sourceLabel: 'GitHub · nans30/react-webcourse',
    tagline:
      'Multi-page course discovery storefront featuring structured curriculum sections, smooth scroll reveals, and React Router navigation.',
    overview:
      'Built to showcase online developer courses with clear syllabus hierarchy, responsive multi-route navigation, and polished motion accents via AOS and React Bootstrap.',
    role: 'Front-End Developer',
    highlights: [
      'Client-side multi-page routing for classes, testimonials, and FAQ views.',
      'Responsive grid architecture tailored for mobile and desktop learners.',
      'Deployed live on Vercel for instant browser preview.',
    ],
    stack: ['React', 'JavaScript', 'React Router', 'Bootstrap', 'AOS'],
    repoName: 'react-webcourse',
    repoUrl: 'https://github.com/nans30/react-webcourse',
    liveUrl: 'https://react-webcourse.vercel.app',
    liveLabel: 'Open Live Demo',
    featured: false,
    graphic: {
      motif: 'course',
      surface: 'paper',
      accent: '#39a0c7',
      codeLabel: 'EDU / SPA',
    },
  },
  {
    id: 'muslim-app',
    index: '08',
    title: 'Muslim Companion App',
    subtitle: 'Cross-Platform Flutter Utility',
    category: 'mobile-backend',
    categoryLabel: 'Mobile & Backend',
    year: '2025',
    updatedAt: '2025-06-04',
    sourceLabel: 'GitHub · nans30/muslim-app',
    tagline:
      'Cross-platform mobile application built in Dart and Flutter for daily Islamic utility workflows across Android and iOS.',
    overview:
      'Expanding beyond browser interfaces into native mobile engineering, Muslim Companion App leverages Flutter widget composition and Dart state patterns to deliver a clean, portable daily utility.',
    role: 'Mobile Developer',
    highlights: [
      'Single Dart and Flutter codebase targeting Android, iOS, and desktop runners.',
      'Focused on legible typography and fast, distraction-free daily access.',
      'Demonstrates multi-platform adaptability beyond the JavaScript ecosystem.',
    ],
    stack: ['Dart', 'Flutter', 'Mobile UI', 'Cross-Platform'],
    repoName: 'muslim-app',
    repoUrl: 'https://github.com/nans30/muslim-app',
    featured: false,
    graphic: {
      motif: 'mobile',
      surface: 'ink',
      accent: '#4f929a',
      codeLabel: 'DART / FLUTTER',
    },
  },
  {
    id: 'api-food',
    index: '09',
    title: 'Food Explorer REST App',
    subtitle: 'Featured Portopolio Milestone',
    category: 'frontend-3d',
    categoryLabel: 'Frontend & 3D',
    year: '2024',
    updatedAt: '2024-12-13',
    sourceLabel: 'Portopolio Archive · nans30/api-food',
    tagline:
      'My first asynchronous JavaScript and external REST API web application built around culinary discovery and recipes.',
    overview:
      'Featured in my original portopolio site, Food Explorer marked my breakthrough into asynchronous browser programming—fetching, filtering, and rendering live culinary records using vanilla JavaScript, HTML, and CSS.',
    role: 'Front-End Developer',
    highlights: [
      'Direct REST API consumption and dynamic DOM rendering with zero framework overhead.',
      'Responsive culinary gallery cards with clean filtering and recipe inspection.',
      'Hosted live on Vercel as an enduring milestone from my early JavaScript journey.',
    ],
    stack: ['JavaScript', 'REST API', 'HTML5', 'CSS3'],
    repoName: 'api-food',
    repoUrl: 'https://github.com/nans30/api-food',
    liveUrl: 'https://api-food-one.vercel.app',
    liveLabel: 'Open Live Demo',
    featured: false,
    graphic: {
      motif: 'food',
      surface: 'teal-slate',
      accent: '#926814',
      codeLabel: 'JS / REST API',
    },
  },
  {
    id: 'ui-ux-competition',
    index: '10',
    title: 'UI/UX Competition Concept',
    subtitle: '14-Day Collaborative Design Sprint',
    category: 'ui-ux',
    categoryLabel: 'UI/UX & Archive',
    year: '2024',
    updatedAt: '2024-09-01',
    sourceLabel: 'Portopolio Archive · Figma',
    tagline:
      'Collaborative 3-person UI/UX competition application designed from research to high-fidelity clickable prototype in 14 days.',
    overview:
      'Highlighted in my original portopolio, this team competition entry challenged three designers to map user journeys, establish a unified component library, and ship an end-to-end interactive Figma prototype within two weeks.',
    role: 'UI/UX Designer (3-Person Team)',
    highlights: [
      'Completed full discovery, wireframing, visual system, and clickable flows in 14 days.',
      'Co-authored reusable Figma components for rapid iteration across all team members.',
      'Direct public Figma file available for full design inspection.',
    ],
    stack: ['Figma', 'UI Design', 'UX Flows', 'Prototyping'],
    liveUrl:
      'https://www.figma.com/design/PTL9BevUSdQ0JAHbhqnJId/PROJECT-LOMBAAAA-(1)?node-id=40000340-5447&node-type=frame&t=j16rQWmhseVKCwZf-0',
    liveLabel: 'Inspect in Figma',
    featured: false,
    graphic: {
      motif: 'figma',
      surface: 'paper',
      accent: '#0A0A0A',
      codeLabel: 'FIGMA / 14D',
    },
  },
  {
    id: 'php-restaurant-dashboard',
    index: '11',
    title: 'Restaurant Admin Dashboard',
    subtitle: '4-Table Relational PHP System',
    category: 'mobile-backend',
    categoryLabel: 'Mobile & Backend',
    year: '2024',
    updatedAt: '2024-10-18',
    sourceLabel: 'Portopolio Archive · nans30/php-restoran',
    tagline:
      'Relational restaurant management dashboard built with PHP and MariaDB across four mutually structured database tables.',
    overview:
      'Featured in my original portopolio, this server-rendered PHP application models menu catalog, orders, tables, and administration records across four interconnected relational database tables with full CRUD controls.',
    role: 'Backend & Full-Stack Developer',
    highlights: [
      'Normalized 4-table MariaDB relational schema handling restaurant operations cleanly.',
      'Complete administrative CRUD workflows built with pure PHP, HTML, CSS, and JavaScript.',
      'Served as the relational database foundation leading into later Laravel and Supabase builds.',
    ],
    stack: ['PHP', 'MariaDB', 'HTML/CSS', 'JavaScript'],
    repoName: 'php-restoran',
    repoUrl: 'https://github.com/nans30/php-restoran',
    featured: false,
    graphic: {
      motif: 'restaurant',
      surface: 'ink',
      accent: '#7c7641',
      codeLabel: 'PHP / MARIADB',
    },
  },
];

export const STACK_DOMAINS: StackDomain[] = [
  {
    title: 'Frontend & Spatial Web',
    subtitle: 'Typed interfaces, modern frameworks, and interactive 3D rendering',
    items: [
      {
        name: 'React',
        focus: 'Component architecture, SPA routing, TanStack Query',
        icon: 'react',
      },
      {
        name: 'Next.js',
        focus: 'Full-stack App Router, SSR, and Vercel deployment',
        icon: 'nextjs',
      },
      {
        name: 'TypeScript',
        focus: 'Strict schemas, Zod validation, typed APIs',
        icon: 'typescript',
      },
      {
        name: 'JavaScript',
        focus: 'Modern ES2022+ async browser engineering',
        icon: 'javascript',
      },
      {
        name: 'Tailwind CSS',
        focus: 'Responsive grid systems and editorial UI',
        icon: 'tailwind',
      },
      {
        name: 'Three.js & R3F',
        focus: 'Interactive WebGL scenes and Rapier physics',
        icon: 'threejs',
      },
    ],
  },
  {
    title: 'Backend & Persistence',
    subtitle: 'Laravel APIs, relational databases, and real-time data sync',
    items: [
      {
        name: 'Laravel',
        focus: 'REST APIs, Echo/Pusher real-time broadcasts',
        icon: 'laravel',
      },
      {
        name: 'PHP',
        focus: 'Server-rendered apps and structured CRUD backends',
        icon: 'php',
      },
      {
        name: 'Supabase & IndexedDB',
        focus: 'Cloud sync paired with offline-first caching',
        icon: 'supabase',
      },
      {
        name: 'Node.js & Express',
        focus: 'Custom API proxy services and server logic',
        icon: 'nodejs',
      },
      {
        name: 'MariaDB / SQL',
        focus: 'Normalized multi-table relational schemas',
        icon: 'mariadb',
      },
    ],
  },
  {
    title: 'UI/UX, Mobile & Delivery',
    subtitle: 'Design systems, cross-platform builds, and semantic web craft',
    items: [
      {
        name: 'Figma UI / UX',
        focus: 'Design sprints, component libraries, user flows',
        icon: 'figma',
      },
      {
        name: 'HTML5 & CSS3',
        focus: 'Accessible semantic markup and layout systems',
        icon: 'html5',
      },
      {
        name: 'Flutter & Dart',
        focus: 'Cross-platform mobile application builds',
        icon: 'flutter',
      },
      {
        name: 'Git & GitHub',
        focus: 'Version control and continuous deployment',
        icon: 'git',
      },
    ],
  },
];

export const LEARNING_TIMELINE: TimelineEntry[] = [
  {
    period: '2026',
    title: 'Typed Full-Stack, Real-Time & 3D Web',
    detail:
      'Shipped production TypeScript apps on Vercel including POS Spatial Interface (Three.js), Money Management (Next.js + Supabase + IndexedDB), Ciaran Manga API, Work Tracker, and a real-time React + Laravel E-Wallet platform.',
  },
  {
    period: '2025',
    title: 'React Ecosystem & Cross-Platform Mobile',
    detail:
      'Expanded into multi-page React applications (React Web Course, Landing Page Route) and cross-platform Flutter/Dart development with Muslim Companion App.',
  },
  {
    period: '2023 – 2024',
    title: 'Foundations, REST APIs, PHP & UI/UX Sprints',
    detail:
      'Launched my first portfolio (Vancorsten / portopolio), built REST API apps (Food Explorer), engineered 4-table PHP/MariaDB dashboards, and competed in collaborative 14-day Figma UI/UX sprints.',
  },
];
