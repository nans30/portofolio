const coverRuralDataSys = '/images/cover-rural-data-sys.jpg';
const coverApparelPos = '/images/cover-apparel-pos.jpg';
const coverHospitalSimrs = '/images/cover-hospital-simrs.jpg';
const coverPos3d = '/images/cover-caire-pos-3d.jpg';
const coverMangaReader = '/images/cover-manga-reader.jpg';
const coverEwalletSystem = '/images/cover-ewallet-system.jpg';
const cover3dGameReact = '/images/cover-3d-game-react.jpg';
const coverNgodingCourse = '/images/cover-ngoding-course.jpg';
const coverTrackshUiux = '/images/cover-tracksh-uiux.jpg';
const coverNotesStudio = '/images/cover-notes-studio.jpg';
const coverTeacherAttendance = '/images/cover-teacher-attendance.jpg';
const coverFoodExplorer = '/images/cover-food-explorer.jpg';
const coverCaireCoffee = '/images/cover-caire-coffee.jpg';

export type ProjectCategory =
  | 'all'
  | 'production'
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
  confidential?: boolean;
  impactNote?: string;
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
  shortName: 'Ciarán',
  handle: 'nans30',
  alias: 'Ciarán',
  role: 'Front-End & Full-Stack Developer',
  headline: 'Interfaces, full-stack systems, and spatial web craft.',
  email: 'adnanreno412@gmail.com',
  githubUrl: 'https://github.com/nans30',
  portraitUrl: '/images/portrait-adnan.jpg',
  aboutLead:
    'Building crisp digital products across Laravel, React, TypeScript, Next.js, and Three.js, turning complex operational and product needs into reliable software.',
  aboutParagraphOne:
    'For over two years I have focused on front-end and full-stack web engineering, delivering both private production systems (GovTech, HealthTech SIMRS, retail POS, export platforms) and open-source typed web applications.',
  aboutParagraphTwo:
    'From Laravel 12 + PostgreSQL enterprise backends to spatial Three.js interfaces and collaborative Figma design sprints, every build prioritizes structural clarity, speed, and real-world reliability.',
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
    deliverables: 'Laravel & PHP · React & Next.js · TypeScript',
  },
  {
    index: '03',
    title: 'Web Engineering & 3D',
    summary:
      'Shipping fast, maintainable production systems backed by PostgreSQL, MySQL, Supabase, and interactive Three.js / WebGL spatial graphics.',
    deliverables: 'PostgreSQL & MySQL · Three.js · Production Delivery',
  },
];

export const CATEGORY_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'production', label: 'Production / NDA' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'frontend-3d', label: 'Frontend' },
  { id: 'mobile-backend', label: 'Mobile & Backend' },
  { id: 'ui-ux', label: 'UI/UX & Archive' },
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'warisan-wangsa',
    index: '01',
    title: 'Warisan Wangsa',
    subtitle: 'Export Platform & Nusantara Spice Commodity Catalog',
    category: 'production',
    categoryLabel: 'E-Commerce & Export',
    year: '2026',
    updatedAt: 'Production · 2026',
    sourceLabel: 'Production · Private / NDA',
    tagline:
      'Bilingual (ID/EN) Indonesian spice and agricultural export platform connecting 100+ farmers to global markets with direct WhatsApp B2B inquiry.',
    overview:
      'A bilingual (ID/EN) export platform empowering Indonesian spice and agricultural producers to reach global markets, featuring a curated commodity catalog (cloves, nutmeg, vanilla, cocoa, tea, mace, cardamom, ginger) and direct WhatsApp B2B export inquiry.',
    role: 'Front-End & Web Developer',
    highlights: [
      'Curated Nusantara Spice & Commodity Catalog tailored for export-grade buyers.',
      'Bilingual ID/EN Experience with direct WhatsApp B2B export consultation flows.',
      'Export Logistics & Container Volume Consultation structure for international orders.',
      'Quality Certification Traceability covering Halal, BPOM, and Organic standards.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Bilingual ID/EN', 'B2B Export'],
    confidential: true,
    impactNote: '100+ Farmers · Global Market',
    featured: true,
    coverImage: '/images/cover-warisan-wangsa.jpg',
  },
  {
    id: 'jlpt-design',
    index: '02',
    title: 'JLPT Design',
    subtitle: 'JLPTMaster · Offline-First Japanese N4 & N3 Study Studio',
    category: 'ui-ux',
    categoryLabel: 'UI/UX & Frontend',
    year: '2026',
    updatedAt: '2026',
    sourceLabel: 'Collaboration · Frontend & UI/UX',
    tagline:
      'Offline-first Japanese study studio (JLPT N4 & N3) combining React 19 UI craft, Go Clean Architecture, Faster-Whisper SSE transcription, and one-click sentence mining.',
    overview:
      'An offline-first Japanese language study platform (JLPT N4 & N3) powered by a Go Clean Architecture backend and React 19 frontend built in frontend collaboration by @nans30. Features real-time SSE Japanese video/audio-to-text transcription via Faster-Whisper, turning raw Japanese dialogue into timestamped transcripts, N5/N4/N3 vocabulary breakdowns, .srt subtitles, and one-click sentence mining with original .wav audio.',
    role: 'Frontend & UI/UX Collaborator',
    highlights: [
      'Real-Time Japanese Video/Audio-to-Text Transcription via Faster-Whisper & SSE Streaming.',
      'Instant Sentence Mining with Original .wav Audio Clips, .srt Export & N5/N4/N3 Tokenization.',
      'Go (Gin) Modular Clean Architecture & OpenJLPT SQLite Dataset.',
      'Windows VOICEVOX TTS Bridge, Local AI Tutor (Ollama) & Live2D Cubism Frontend (feat. @nans30).',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Golang',
      'Gin',
      'SQLite',
      'Faster-Whisper',
      'VOICEVOX',
      'Ollama',
    ],
    impactNote: 'React 19 + Go · Offline-First Studio',
    featured: true,
    coverImage: '/images/cover-jlpt-design.jpg',
  },
  {
    id: 'caire-coffee-uiux',
    index: '03',
    title: 'Cairé Coffee UI/UX',
    subtitle: 'Desktop & Mobile Specialty Cold Brew Storefront',
    category: 'ui-ux',
    categoryLabel: 'UI/UX Design',
    year: '2026',
    updatedAt: '2026',
    sourceLabel: 'Figma · Responsive UI/UX Design',
    tagline:
      'Responsive 1440px desktop and 390px mobile specialty cold-brew storefront designed in Figma with interactive flavor switching, drink specs, quick ordering, and a 3D customization entry point.',
    overview:
      'Cairé Coffee is a specialty cold-brew storefront concept designed across 1440px desktop and 390px mobile viewports in Figma. Built around a warm cream and deep burgundy visual system, it pairs bold display typography with an interactive flavor selector (Mocha Frapp, Caramel Latte, Vanilla Bean, Hazelnut Brew), a structured beverage specification card, Quick Order triggers, and a Customize in 3D Studio handoff flow.',
    role: 'UI/UX Designer',
    highlights: [
      'Dual-viewport responsive system crafted for 1440px desktop and 390px mobile storefronts.',
      'Interactive flavor selector covering Mocha Frapp, Caramel Latte, Vanilla Bean, and Hazelnut Brew.',
      'Floating beverage specification card detailing roast blend, milk, cream, finish, and energy (370 cal).',
      'Streamlined Quick Order CTA, keyboard search shortcut (/), and Customize in 3D Studio flow.',
    ],
    stack: ['Figma', 'Responsive UI', 'Design System', 'Desktop & Mobile', 'E-Commerce UX'],
    liveUrl:
      'https://www.figma.com/design/TrIfffxnKQGxMCFa2KoGQW/Cair%C3%A9-Coffee-%E2%80%94-front---Cover?node-id=0-1&t=gjEbesUmdrqH7z0V-1',
    liveLabel: 'Inspect in Figma',
    impactNote: '1440px Desktop · 390px Mobile',
    featured: true,
    coverImage: coverCaireCoffee,
  },
  {
    id: 'pos-3d',
    index: '04',
    title: 'POS Spatial Interface',
    subtitle: 'Interactive Point of Sale',
    category: 'frontend-3d',
    categoryLabel: 'Frontend',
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
    id: 'teacher-attendance',
    index: '05',
    title: 'Teacher Attendance System',
    subtitle: 'Live-Capture Check-In Kiosk & Laravel 12 Attendance Platform',
    category: 'full-stack',
    categoryLabel: 'Full-Stack · Laravel 12',
    year: '2026',
    updatedAt: '2026-04-19',
    sourceLabel: 'GitHub · nans30/ujikom-guru',
    tagline:
      'Real-time teacher attendance kiosk and management platform built with Laravel 12, featuring live webcam verification, instant shift status logging, RBAC permissions, and automated PDF/Excel reports.',
    overview:
      'Engineered with Laravel 12, Sanctum API authentication, and Dockerized deployment, Teacher Attendance System pairs a high-contrast live-capture check-in terminal with an administrative dashboard for shift schedules, role-based access control, and exportable attendance recaps.',
    role: 'Full-Stack Laravel Developer',
    highlights: [
      'Real-Time Check-In Terminal with live capture verification, confidence status, and manual fallback entry.',
      'Role-Based Access Control (Spatie Permission) and Sanctum API routes documented via Postman collection.',
      'Automated PDF & Excel Attendance Recaps powered by Laravel DomPDF, Snappy, and PhpSpreadsheet.',
      'Dockerized Laravel 12 + Vite stack with Yajra DataTables, Firebase hooks, and Media Library support.',
    ],
    stack: ['Laravel 12', 'PHP 8.2', 'Sanctum API', 'Spatie RBAC', 'DomPDF & Excel', 'Docker'],
    repoName: 'ujikom-guru',
    repoUrl: 'https://github.com/nans30/ujikom-guru',
    impactNote: 'Laravel 12 · Live Terminal Kiosk',
    featured: true,
    coverImage: coverTeacherAttendance,
  },
  {
    id: 'react-webcourse',
    index: '06',
    title: 'React Web Course Platform',
    subtitle: 'Online Course Storefront',
    category: 'frontend-3d',
    categoryLabel: 'Frontend',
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
    featured: true,
    coverImage: coverNgodingCourse,
    graphic: {
      motif: 'course',
      surface: 'paper',
      accent: '#39a0c7',
      codeLabel: 'EDU / SPA',
    },
  },
  {
    id: 'ui-ux-competition',
    index: '07',
    title: 'Tracksh UI/UX',
    subtitle: 'Smart Waste Locator & Recycling App Prototype',
    category: 'ui-ux',
    categoryLabel: 'UI/UX & Archive',
    year: '2024',
    updatedAt: '2024-09-01',
    sourceLabel: 'Archive · Figma Prototype',
    tagline:
      'Collaborative 3-person UI/UX competition mobile app (Tracksh) mapping nearby recycling drop-off points from research to clickable prototype in 14 days.',
    overview:
      'Tracksh is a team competition mobile UI/UX product designed by three collaborators in two weeks, combining live recycling drop-off mapping, capacity indicators, pickup officer access, and a unified Figma component system.',
    role: 'UI/UX Designer (3-Person Team)',
    highlights: [
      'Completed full discovery, wireframing, visual system, and clickable mobile flows in 14 days.',
      'Designed map-first waste drop-off discovery with distance, material type, and availability cards.',
      'Co-authored reusable Figma components for rapid iteration with direct public prototype inspection.',
    ],
    stack: ['Figma', 'UI Design', 'UX Flows', 'Prototyping'],
    liveUrl:
      'https://www.figma.com/design/PTL9BevUSdQ0JAHbhqnJId/PROJECT-LOMBAAAA-(1)?node-id=40000340-5447&node-type=frame&t=j16rQWmhseVKCwZf-0',
    liveLabel: 'Inspect in Figma',
    featured: true,
    coverImage: coverTrackshUiux,
    graphic: {
      motif: 'figma',
      surface: 'paper',
      accent: '#0A0A0A',
      codeLabel: 'FIGMA / 14D',
    },
  },
  {
    id: 'api-food',
    index: '08',
    title: 'Food Explorer REST App',
    subtitle: 'Ingredient-Based Meal & Recipe Discovery App',
    category: 'frontend-3d',
    categoryLabel: 'Frontend',
    year: '2024',
    updatedAt: '2024-12-13',
    sourceLabel: 'GitHub · nans30/api-food',
    tagline:
      'Asynchronous JavaScript and external REST API web application built around ingredient search, meal discovery, and recipe cards.',
    overview:
      'Food Explorer marked an early breakthrough into asynchronous browser programming: fetching, filtering, and rendering live culinary records by ingredient using vanilla JavaScript, HTML, and CSS.',
    role: 'Front-End Developer',
    highlights: [
      'Direct REST API consumption and dynamic DOM rendering with zero framework overhead.',
      'Responsive culinary gallery cards with ingredient-based search and instant recipe inspection.',
      'Hosted live on Vercel as an enduring milestone from my early JavaScript journey.',
    ],
    stack: ['JavaScript', 'REST API', 'HTML5', 'CSS3'],
    repoName: 'api-food',
    repoUrl: 'https://github.com/nans30/api-food',
    liveUrl: 'https://api-food-one.vercel.app',
    liveLabel: 'Open Live Demo',
    featured: true,
    coverImage: coverFoodExplorer,
    graphic: {
      motif: 'food',
      surface: 'teal-slate',
      accent: '#926814',
      codeLabel: 'JS / REST API',
    },
  },
  {
    id: 'rural-socioeconomic-data',
    index: '09',
    title: 'Rural & Community Socioeconomic Data System',
    subtitle: 'Village & Community Socioeconomic Data Collection Platform',
    category: 'production',
    categoryLabel: 'GovTech & HRIS',
    year: '2026',
    updatedAt: 'Sep 2026',
    sourceLabel: 'Production · Private / NDA',
    tagline:
      'An internal Laravel 12 web system for structured community and village-level census collection, household demographics, and regional audit reporting.',
    overview:
      'An internal Laravel 12 web system designed for structured community and village-level data collection, centralizing household demographics, socioeconomic indicators, and regional reporting for local administrators.',
    role: 'Full-Stack Laravel Engineer',
    highlights: [
      'Structured Village & Household Demographic Data Collection across regional zones.',
      'Socioeconomic Profiling & Community Needs Assessment with automated welfare tiers.',
      'Regional Aggregation Dashboards & Exportable Audit Reports for local administrators.',
      'Multi-Tier Access Control (RBAC) & Data Validation built with Laravel 12 and PostgreSQL.',
    ],
    stack: ['Laravel 12', 'PHP', 'PostgreSQL', 'REST API', 'Tailwind CSS'],
    confidential: true,
    impactNote: 'Laravel 12 · Internal NDA',
    featured: true,
    coverImage: coverRuralDataSys,
  },
  {
    id: 'apparel-store-pos',
    index: '10',
    title: 'Apparel Store & Order Management',
    subtitle: 'Clothing Store Operations, Ordering & Reporting System',
    category: 'production',
    categoryLabel: 'Web & Business',
    year: '2025',
    updatedAt: 'Aug – Sep 2025',
    sourceLabel: 'Production · Private / NDA',
    tagline:
      'End-to-end clothing retail management platform handling size/variant stock, customer order fulfillment, cashier POS checkout, and profit reporting.',
    overview:
      'An end-to-end clothing store management system handling apparel inventory, customer order processing, cashier checkout, and comprehensive reports for every transaction across the store.',
    role: 'Full-Stack Laravel Developer',
    highlights: [
      'Clothing Store Inventory & Size/Variant Stock Management across SKU lines.',
      'Customer Order Processing, Reservations & Fulfillment Tracking in real time.',
      'Comprehensive Store Transaction Ledger with daily and monthly sales reports.',
      'Profit Margin, Expense & Cashier Settlement Reporting built on Laravel and MySQL.',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'POS', 'Tailwind CSS'],
    confidential: true,
    impactNote: '100% Real-Time · Full Store Reports',
    featured: true,
    coverImage: coverApparelPos,
  },
  {
    id: 'hospital-simrs-core',
    index: '11',
    title: 'Hospital SIMRS Core',
    subtitle: 'Hospital Information System & Electronic Medical Records',
    category: 'production',
    categoryLabel: 'HealthTech',
    year: '2025',
    updatedAt: 'Jun – Jul 2025',
    sourceLabel: 'Production · Private / NDA',
    tagline:
      'Core hospital management platform delivering ICD-10 electronic medical records, outpatient clinic queues, e-prescriptions, and live bed occupancy.',
    overview:
      'Core hospital management system featuring ICD-10 standardized electronic medical records, outpatient clinic queuing, electronic pharmacy prescriptions, and real-time inpatient bed availability.',
    role: 'Full-Stack Systems Developer',
    highlights: [
      'ICD-10 Standardized Electronic Medical Records (EMR) for accurate clinical charting.',
      'Outpatient Clinic Queue & Specialist Scheduling reducing patient wait time by 60%.',
      'Electronic Pharmacy Integration (E-Prescription) synced directly with clinical orders.',
      'Real-Time Inpatient Bed Occupancy Management backed by Laravel and PostgreSQL.',
    ],
    stack: ['Laravel', 'PHP', 'PostgreSQL', 'SIMRS', 'HealthTech'],
    confidential: true,
    impactNote: '-60% Wait Time · 100% Accuracy',
    featured: true,
    coverImage: coverHospitalSimrs,
  },
  {
    id: 'manga-api',
    index: '12',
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
      'Distraction-free responsive chapter reader interface engineered for smooth page browsing.',
    ],
    stack: ['React', 'TypeScript', 'Express', 'React Router', 'Zod'],
    repoName: 'manga-api',
    repoUrl: 'https://github.com/nans30/manga-api',
    featured: true,
    coverImage: coverMangaReader,
  },
  {
    id: 'e-wallet-platform',
    index: '13',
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
    index: '14',
    title: '3D Physics Sandbox',
    subtitle: 'Browser WebGL Game Prototype',
    category: 'frontend-3d',
    categoryLabel: 'Frontend',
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
    id: 'notes-studio',
    index: '15',
    title: 'Notes Studio',
    subtitle: 'Rich-Text, Voice Memo & Biometric Flutter Notes App',
    category: 'mobile-backend',
    categoryLabel: 'Mobile & Backend',
    year: '2025',
    updatedAt: '2025-08-05',
    sourceLabel: 'GitHub · nans30/apk-notes',
    tagline:
      'Offline-first Flutter mobile notes application supporting rich-text & Markdown editing, voice memo waveforms, image attachments, and biometric local lock.',
    overview:
      'Engineered with Flutter, Dart, and local SQLite persistence (sqflite), Notes Studio turns everyday note-taking into a rich multimedia journal, combining Flutter Quill formatting, Markdown rendering, audio recording with waveform playback, photo attachments, and device biometric authentication.',
    role: 'Mobile Developer',
    highlights: [
      'Offline SQLite storage (sqflite) keeping notes, checklists, and media paths fast with zero network dependency.',
      'Rich-text & Markdown composition powered by Flutter Quill and flutter_markdown with image attachment support.',
      'Built-in voice memo recording and interactive waveform playback using record, just_audio, and audio_waveforms.',
      'Private note protection secured via native device biometrics through local_auth.',
    ],
    stack: ['Flutter', 'Dart', 'SQLite', 'Flutter Quill', 'Audio Waveforms', 'Local Auth'],
    repoName: 'apk-notes',
    repoUrl: 'https://github.com/nans30/apk-notes',
    featured: false,
    coverImage: coverNotesStudio,
    graphic: {
      motif: 'mobile',
      surface: 'ink',
      accent: '#39a0c7',
      codeLabel: 'FLUTTER / SQLITE',
    },
  },
  {
    id: 'muslim-app',
    index: '16',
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
    id: 'php-restaurant-dashboard',
    index: '17',
    title: 'Restaurant Admin Dashboard',
    subtitle: '4-Table Relational PHP System',
    category: 'mobile-backend',
    categoryLabel: 'Mobile & Backend',
    year: '2024',
    updatedAt: '2024-10-18',
    sourceLabel: 'GitHub · nans30/php-restoran',
    tagline:
      'Relational restaurant management dashboard built with PHP and MariaDB across four mutually structured database tables.',
    overview:
      'Server-rendered PHP application modeling menu catalog, orders, tables, and administration records across four interconnected relational database tables with full CRUD controls.',
    role: 'Backend & Full-Stack Developer',
    highlights: [
      'Normalized 4-table MariaDB relational schema handling restaurant operations cleanly.',
      'Complete administrative CRUD workflows built with pure PHP, HTML, CSS, and JavaScript.',
      'Served as the relational database foundation leading into later Laravel and PostgreSQL builds.',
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
        name: 'Laravel 12',
        focus: 'Enterprise RBAC, REST APIs, Echo/Pusher real-time events',
        icon: 'laravel',
      },
      {
        name: 'PHP',
        focus: 'Production HealthTech, GovTech, and retail backends',
        icon: 'php',
      },
      {
        name: 'PostgreSQL / MySQL',
        focus: 'Normalized schemas, census & clinical SIMRS databases',
        icon: 'mariadb',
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
    title: 'Production GovTech, Export Platforms & 3D Web',
    detail:
      'Delivered internal Laravel 12 + PostgreSQL regional census software, the bilingual Warisan Wangsa spice export platform, POS Spatial Interface (Three.js), Ciaran Manga Reader, and a real-time React + Laravel E-Wallet.',
  },
  {
    period: '2025',
    title: 'HealthTech SIMRS, Retail POS & Cross-Platform Mobile',
    detail:
      'Shipped Hospital SIMRS Core (ICD-10 EMR & clinic queuing) and Apparel Store & Order Management in Laravel alongside React Web Course and Flutter mobile development.',
  },
  {
    period: '2023 – 2024',
    title: 'Foundations, REST APIs, PHP & UI/UX Sprints',
    detail:
      'Launched my first portfolio (Ciarán), built REST API apps (Food Explorer), engineered 4-table PHP/MariaDB dashboards, and competed in collaborative 14-day Figma UI/UX sprints.',
  },
];
