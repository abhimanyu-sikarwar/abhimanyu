// Single source of truth for the frontend resume. `npm run build` turns it into the site page data, DOCX, PDF and JSON Resume.

module.exports = {
  name: "Abhimanyu Sikarwar",
  headline: "Senior Frontend / UI Engineer",
  contact: [
    { text: "Bengaluru, India" },
    { text: "+91-9711048756" },
    { text: "abhimanyusikarwar@outlook.com", link: "mailto:abhimanyusikarwar@outlook.com" },
    { text: "linkedin.com/in/abhimanyu-sikarwar", link: "https://www.linkedin.com/in/abhimanyu-sikarwar/" },
    { text: "github.com/abhimanyu-sikarwar", link: "https://github.com/abhimanyu-sikarwar" },
    { text: "abhimanyusikarwar.com", link: "https://abhimanyusikarwar.com" },
  ],

  summary:
    "Senior frontend engineer with 8+ years building large-scale web applications in React, Next.js, Angular and TypeScript for fintech and insurance. Builds design systems and component libraries, brings page loads under 1.5 seconds, and ships AI interfaces such as streaming chat agents. Leads small teams, partners with design and product, and uses Claude Code and Codex daily, including a custom agent that turns Azure DevOps tasks into tested pull requests.",

  skills: [
    ["Languages", "TypeScript, JavaScript (ES6+), HTML5, CSS3, SASS, Python"],
    ["Frameworks", "React, Next.js, Angular, Node.js, NestJS, Express"],
    ["UI & Design Systems", "Component libraries, atomic design, design tokens and theming, shadcn/ui, Radix UI, Angular Material, Tailwind CSS, responsive design, Figma"],
    ["State & Data", "Redux, RxJS, React Context API, REST APIs, GraphQL, Server-Sent Events (SSE), WebSockets, Form.io, PostgreSQL, MongoDB"],
    ["Performance", "Core Web Vitals (LCP, CLS, INP), code splitting, lazy loading, dynamic imports, caching, bundle optimization, PWA"],
    ["Accessibility", "WCAG, WAI-ARIA, semantic HTML, keyboard navigation, cross-browser compatibility"],
    ["Testing & Tooling", "Vitest, Jest, React Testing Library, Playwright (E2E and visual snapshots), Vite, Webpack, Git, Azure DevOps, CI/CD, Docker, Agile/Scrum"],
    ["AI", "Generative AI tools (Claude Code, Codex), LLM API integration, AI agents, LangChain, RAG, MCP"],
  ],

  experience: [
    {
      title: "Senior Software Engineer & Team Lead",
      company: "Kodo Technologies",
      location: "Bengaluru",
      dates: "Aug 2022 – Present",
      context:
        "Fintech platform for corporate cards and B2B payments: 2,000+ companies, 1M+ cards issued, $100M+ spend.",
      bullets: [
        "Lead 2–3 developers and 1–2 interns across four products; review code and set frontend standards.",
        "Built KodoNorth from scratch (Next.js, TypeScript, NestJS, PostgreSQL), an AI treasury platform that puts idle company cash into low-risk liquid funds and redeems it before vendor payments are due.",
        "Built its chat-style agent interface, streaming LLM responses over Server-Sent Events (SSE); each recommendation from the LangChain/RAG agent needs approval before it runs.",
        "Created an atomic-design component library on shadcn/ui and Radix UI, shared by the KodoNorth app and its admin console (onboarding, fund schemes, MFU and BSE StAR MF rails).",
        "Built the procure-to-pay (P2P) platform in React and NestJS with configurable approval workflows (maker-checker, nested chains, RBAC); clients include Mensa, Dharma and Eight Finance.",
        "Created reusable Form.io components so client companies can build their own no-code forms, plus purchase order and invoice screens that pre-fill from the OCR agent and pay through Kodo Pay.",
        "Built invoice capture in the Kodo app (Angular, NestJS): an OCR agent reads line items from PDF invoices to pre-fill payment requests, via web, Claude and ChatGPT (MCP), email or WhatsApp.",
        "Built Kodo Konsole, a React internal console with role-based access for admin, ops, support and underwriting teams: company onboarding, KYC, credit limits and card management.",
        "Cut page load from 3–5 s to under 1.5 s with code splitting, dynamic imports and component caching.",
        "Set up Vitest and Playwright (E2E and visual snapshot) tests, with an audit trail of design changes.",
        "Built an AI coding agent that picks up tagged Azure DevOps tasks, writes fixes that follow team conventions and past PR review feedback, and opens pull requests with updated Playwright snapshots. Use Claude Code and Codex daily for tests, refactors, reviews and prototypes.",
      ],
    },
    {
      title: "Senior Frontend Developer & Team Lead",
      company: "Artivatic Data Labs (acquired by RenewBuy)",
      location: "Bengaluru",
      dates: "Mar 2021 – Aug 2022",
      context: "AI insurtech company building underwriting and claims platforms for life, health and motor insurers.",
      bullets: [
        "Led a team of 4–5 frontend, backend and ML engineers delivering Angular and React interfaces for AI underwriting and claims products, backed by Python ML services and PostgreSQL.",
        "Built the underwriter workbench, document viewer and risk-score screens for AUSIS, an AI underwriting platform launched with Aditya Birla Sun Life Insurance that handles ~10,000 policies a day, automates 93%+ of decisions in under 60 seconds and cuts turnaround time by 70–90%.",
        "The workbench shows 1,200+ risk parameters from 15+ data sources (KYC, bureau, medical, wearables) for the fewer than 7% of cases that need a human decision.",
        "Led the migration of VINCRM, an AI vehicle-damage claims platform for OEMs and insurers, from Angular to React. Built a React design system first, then claim creation, a damage photo and video viewer, and quote screens. Claim approvals dropped from 1–2 days to 2–3 hours.",
        "Built Angular UIs for ALFRED Health (claims intake, pre-authorization, auto-adjudication), ProdX (product and rule designer), NiOHealth (ABHA ID health app) and MiO (AI sales tools).",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "Swipebucks Softs Pvt. Ltd.",
      location: "Mohali, Punjab",
      dates: "Apr 2018 – Mar 2021",
      context: null,
      bullets: [
        "Built a shared component library and design system on Angular Material for all company products.",
        "Built Houzzcart, an omnichannel marketplace for discovering, comparing and buying home interior and decor materials, with Angular, Angular Material, Node.js and MongoDB.",
        "Built Classroam, EdTerra Edventures' showcase for students' creative media projects from trips.",
        "Improved load speed and Core Web Vitals with lazy-loaded modules, smaller bundles and caching, and added Progressive Web App (PWA) support with service-worker caching.",
        "Followed WCAG guidelines in shared components (semantic HTML, keyboard navigation, ARIA attributes) and built complex dynamic forms with centralized state management.",
        "Built the Node.js and MongoDB backend for a Tambola game app.",
      ],
    },
  ],

  projects: [
    {
      name: "mCharge – AI Assistant for Doctors in India",
      link: "mcharge.in",
      dates: "Jun 2026 – Present",
      tech: "TypeScript, React Native, Expo, Node.js, MongoDB, MCP, Cloudflare Workers",
      bullets: [
        "Shipped an Android app (Google Play) and a web app in six weeks, with chat, projects, skills and consent-based patient memory.",
        "Wrote clinical-mcp, a TypeScript MCP server on Cloudflare Workers with 60+ tools: ICD-10/11, LOINC, HCPCS and RxNorm lookups, drug interaction checks and 35 clinical calculators.",
        "Built document reading for photos of lab reports, ECGs and prescriptions using a vision model, cached by content hash; doses and clinical scores come from deterministic calculators, not the LLM.",
      ],
    },
    {
      name: "Unusual Flow – Real-Time Options Analytics",
      link: "unusualflow.com",
      dates: "Nov 2024 – Mar 2025",
      tech: "React, TypeScript, WebSockets",
      bullets: [
        "Built a real-time WebSocket dashboard of unusual options activity; traders decided 35% faster.",
        "Added filters with saved presets per trading strategy, lifting daily active engagement by 45%.",
        "Designed a responsive S&P 500 heatmap that renders stocks by sector for fast visual scanning.",
      ],
    },
  ],

  education: [
    {
      degree: "B.Tech., Electronics and Communication Engineering",
      institution: "NSUT East Campus (formerly AIACTR), GGSIPU",
      location: "Delhi",
      dates: "Aug 2014 – May 2018",
    },
    {
      degree: "Secondary and Senior Secondary (Class 10–12)",
      institution: "Sarvodaya Bal Vidyalaya (SBV), Mori Gate",
      location: "Delhi",
      dates: null,
    },
  ],
};
