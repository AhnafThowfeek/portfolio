export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
};

export type Project = {
  slug: string;
  name: string;
  year: string;
  tagline: string;
  description: string;
  tags: string[];
  url: string;
  domain: string;
  category: "Live Client Work" | "Personal & Academic";
  role?: string;
  showcaseCategory?: string;
  showcaseTitle?: string;
  image?: ProjectImage;
  secondaryImage?: ProjectImage & { label: string };
  primaryImageLabel?: string;
  placeholderKind?: "movie" | "event" | "employee";
};

export type AutomationProject = {
  slug: string;
  name: string;
  year: string;
  status: "In progress";
  tagline: string;
  problem: string;
  workflow: string[];
  tools: string[];
  note: string;
  flowSteps: string[];
};

export const liveProjects: Project[] = [
  {
    slug: "buyora-lk",
    name: "Buyora.lk",
    year: "2026",
    tagline: "E-commerce · storefront & admin",
    role: "Backend & team contribution · Innenta Solutions",
    showcaseCategory: "E-Commerce",
    showcaseTitle: "Storefront & Admin System",
    description:
      "Multilingual storefront (English, Sinhala, Tamil) with typo-tolerant search, OAuth, receipt uploads, WhatsApp confirmations, role-based admin dashboard, multilingual SEO, and Hostinger deploy.",
    tags: ["Next.js", "TypeScript", "MySQL", "Drizzle ORM", "Tailwind CSS"],
    url: "https://www.buyora.lk",
    domain: "www.buyora.lk",
    category: "Live Client Work",
    primaryImageLabel: "Storefront",
    image: {
      src: "/projects/buyora-home.png",
      alt: "Buyora.lk multilingual e-commerce storefront homepage",
      width: 1024,
      height: 640,
      objectPosition: "50% 0%",
    },
    secondaryImage: {
      label: "Admin",
      src: "/projects/buyora-admin.png",
      alt: "Buyora.lk role-based admin dashboard overview",
      width: 1600,
      height: 732,
      objectPosition: "50% 0%",
    },
  },
  {
    slug: "ramayana-heritage",
    name: "Ramayana Heritage",
    year: "2026",
    tagline: "Travel · heritage trail",
    role: "Backend & team contribution · Innenta Solutions",
    showcaseCategory: "Heritage Travel",
    showcaseTitle: "Ramayana Trail Website",
    description:
      "Responsive tour pages for Sri Lanka's Ramayana Trail with destination navigation and on-page SEO.",
    tags: ["Next.js", "React.js", "SEO"],
    url: "https://ramayanaheritage.com",
    domain: "ramayanaheritage.com",
    category: "Live Client Work",
    image: {
      src: "/projects/ramayana-home.png",
      alt: "Jay Ramayana Heritage Lanka homepage",
      width: 1280,
      height: 800,
      objectPosition: "50% 0%",
    },
  },
  {
    slug: "the-minimall",
    name: "The MiniMall",
    year: "2026",
    tagline: "E-commerce · multi-category retail",
    role: "Full-stack developer · Innenta Solutions",
    showcaseCategory: "E-Commerce",
    showcaseTitle: "Multi-Category Store",
    description:
      "A multi-category online store with mobile-friendly product listings, shopping cart, and checkout, with navigation and page speed optimized for mobile shoppers.",
    tags: ["WordPress", "WooCommerce", "PHP"],
    url: "https://theminimall.lk/",
    domain: "theminimall.lk",
    category: "Live Client Work",
    image: {
      src: "/projects/minimall-home.png",
      alt: "The MiniMall online store preview",
      width: 620,
      height: 400,
      objectPosition: "50% 50%",
    },
  },
  {
    slug: "dynamic-ace-lanka",
    name: "Dynamic Ace Lanka",
    year: "2025",
    tagline: "E-commerce · wellness retail",
    role: "Backend & team contribution · Innenta Solutions",
    showcaseCategory: "Health & Wellness",
    showcaseTitle: "Wellness E-Commerce",
    description:
      "Customized WordPress and WooCommerce themes and plugins for a wellness retailer, implementing the product catalog, cart, checkout, and order management workflows.",
    tags: ["WooCommerce", "PHP", "MySQL"],
    url: "https://dynamicacelanka.com",
    domain: "dynamicacelanka.com",
    category: "Live Client Work",
    image: {
      src: "/projects/dynamic-ace-home.png",
      alt: "Dynamic Ace Lanka wellness store homepage",
      width: 1280,
      height: 800,
      objectPosition: "50% 0%",
    },
  },
  {
    slug: "nilaveli-islands",
    name: "Nilaveli Islands",
    year: "2026",
    tagline: "Tourism · destination showcase",
    role: "Full-stack developer · Innenta Solutions",
    showcaseCategory: "Tourism & Travel",
    showcaseTitle: "Destination & Booking Site",
    description:
      "Destination guides, responsive accommodation pages, and visitor inquiry forms built with WordPress and SEO best practices.",
    tags: ["WordPress", "SEO"],
    url: "https://nilaveliislands.com",
    domain: "nilaveliislands.com",
    category: "Live Client Work",
    image: {
      src: "/projects/nilaveli-home.png",
      alt: "Nilaveli Islands tourism website preview",
      width: 615,
      height: 415,
      objectPosition: "50% 50%",
    },
  },
];

export const buildProjects: Project[] = [
  {
    slug: "movie-explorer",
    name: "Movie Explorer",
    year: "2025",
    tagline: "React.js · TMDb API",
    description:
      "Movie and TV discovery app integrating the TMDb API with advanced search and infinite scrolling, plus REST endpoints for user authentication and saved favorites.",
    tags: [
      "React.js",
      "Redux",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    url: "https://github.com/AhnafThowfeek/movie-app",
    domain: "github.com/AhnafThowfeek/movie-app",
    category: "Personal & Academic",
    placeholderKind: "movie",
  },
  {
    slug: "eventpro",
    name: "EventPro",
    year: "2024",
    tagline: "PHP · Event Management",
    description:
      "An event management system built for registration, bookings, and participant tracking.",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    url: "https://github.com/AhnafThowfeek/event-manage",
    domain: "github.com/AhnafThowfeek/event-manage",
    category: "Personal & Academic",
    placeholderKind: "event",
  },
  {
    slug: "employee-management",
    name: "Employee Details Management System",
    year: "2024",
    tagline: "Java · MySQL",
    description:
      "A desktop application with role-based access, centralized employee records, and reporting.",
    tags: ["Java", "MySQL", "RBAC"],
    url: "https://github.com/AhnafThowfeek",
    domain: "github.com/AhnafThowfeek",
    category: "Personal & Academic",
    placeholderKind: "employee",
  },
];

export const automationProjects: AutomationProject[] = [
  {
    slug: "ai-lead-capture",
    name: "AI Lead Capture & Auto-Response System",
    year: "2026",
    status: "In progress",
    tagline: "n8n · Lead qualification workflow",
    problem:
      "Capturing, filtering, qualifying, and replying to incoming enquiries while alerting staff to high-priority leads without manual triage.",
    workflow: [
      "A Next.js enquiry form with server-side validation and a honeypot spam trap is designed to send submissions into n8n via a secured webhook.",
      "The planned Gemini API step summarizes enquiries, classifies intent, scores leads (hot, warm, or cold), filters spam, and falls back safely for malformed AI responses.",
      "Intended outputs log leads to Google Sheets with duplicate detection, send personalized Gmail confirmations, and trigger Telegram alerts for hot leads and workflow failures.",
    ],
    tools: [
      "Next.js",
      "n8n",
      "Gemini API",
      "Google Sheets",
      "Gmail",
      "Telegram Bot API",
      "Vercel",
    ],
    note: "Originally prototyped during an n8n free trial (now ended). Currently being rebuilt locally — not yet finished.",
    flowSteps: ["Form", "Webhook", "Gemini AI", "Sheets", "Gmail / TG"],
  },
  {
    slug: "clinic-ai-assistant",
    name: "Clinic AI Assistant – Lanka Clinic",
    year: "2026",
    status: "In progress",
    tagline: "n8n · Telegram AI agent",
    problem:
      "Helping patients find doctors by specialty, check availability, and manage appointments using natural language instead of manual scheduling.",
    workflow: [
      "A Telegram AI agent design accepts natural-language patient requests with conversation memory for multi-turn context.",
      "Planned Gemini API tool calls connect to Google Calendar and Google Sheets to look up doctors, check availability, and book, view, or cancel appointments.",
      "Intended follow-ups include next-day appointment reminders and staff alerts for requests that require human assistance.",
    ],
    tools: [
      "n8n",
      "Gemini API",
      "Telegram Bot API",
      "Google Calendar",
      "Google Sheets",
    ],
    note: "Originally prototyped during an n8n free trial (now ended). Currently being rebuilt locally — not yet finished.",
    flowSteps: ["Telegram", "AI Agent", "Calendar", "Sheets", "Alerts"],
  },
];

export const skills: Record<string, string[]> = {
  "AI & Automation": [
    "n8n workflow automation",
    "AI agents",
    "tool calling",
    "conversation memory",
    "prompt engineering",
    "OpenAI API",
    "Claude API",
    "Gemini API",
    "webhooks",
    "Telegram Bot API",
    "Google Calendar",
    "Google Sheets",
  ],
  Frontend: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Bootstrap",
    "Angular",
    "Redux",
  ],
  "Backend & Databases": [
    "Node.js",
    "Express.js",
    "PHP",
    "RESTful APIs",
    "Authentication",
    "MySQL",
    "MongoDB",
    "SQL",
  ],
  "CMS & E-Commerce": ["WordPress", "WooCommerce", "SEO"],
  "Developer Tools": [
    "Git",
    "GitHub",
    "Vercel",
    "Hostinger",
    "Postman",
    "Figma",
    "VS Code",
    "Canva",
  ],
  Practices: [
    "Agile development",
    "MVC architecture",
    "OOP",
    "Responsive web design",
  ],
  Languages: ["Python", "JavaScript", "TypeScript", "Java", "C", "C++"],
  "AI Tools": [
    "Claude",
    "ChatGPT",
    "GitHub Copilot",
    "DeepSeek",
    "Cursor",
    "OpenClaw",
    "Antigravity",
  ],
};

export const experience = [
  {
    role: "Full-Stack Developer",
    org: "Innenta Solutions",
    location: "Colombo, Sri Lanka",
    period: "March 2024 – Present",
    points: [
      "Work directly with clients to define requirements and deliver SaaS applications, online stores, and travel websites in Agile development cycles.",
      "Build reusable React.js and Next.js components with Tailwind CSS and test responsive layouts across browsers and devices.",
      "Develop RESTful APIs and authentication with Node.js and Express.js. Design MySQL and MongoDB data models and optimize queries.",
      "Integrate payment gateways and email services, automate booking reminders with n8n, and manage releases using GitHub and Vercel.",
    ],
  },
];

export const education = [
  {
    school: "ICBT Campus, Colombo",
    credential: "B.Sc. in Computer Software Engineering (In Progress)",
    period: "May 2026 – Present",
  },
  {
    school: "ICBT Campus, Colombo",
    credential: "Higher Diploma in Computing and Software Engineering",
    period: "May 2023 – Dec 2024",
  },
  {
    school: "T/Kin/Kinniya Central College, Trincomalee",
    credential: "G.C.E. Advanced Level",
    period: "Jul 2016 – Dec 2018",
  },
];

export const certifications = [
  {
    name: "Certificate in Front-End for Beginners",
    issuer: "Sololearn",
    date: "Mar 2025",
  },
  {
    name: "Certificate in Web Development",
    issuer: "Sololearn",
    date: "Feb 2025",
  },
  { name: "Certificate in Web Design", issuer: "Binzton College", date: "May 2023" },
];
