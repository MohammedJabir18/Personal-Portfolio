export const SITE = {
  name: "Mohammed Jabir",
  legalName: "Mohammed Jabir M",
  role: "AI-Native Product & Automation Engineer",
  tagline:
    "Architecting GCC-ready ERP (UAE PINT-AE), Rust & PostgreSQL RLS systems, Cloudflare Edge SaaS, and Applied AI/MCP workflows through Spec-Driven Engineering.",
  location: "Kerala, India → Dubai / Abu Dhabi, UAE",
  availability: "Relocating to UAE · Mid-March 2027 (Immediate Joiner)",
  email: "jabirahmedz111@gmail.com",
  url: "https://mohammedjabir.me",
  cvUrl: "/Mohammed_Jabir_CV.pdf",
  links: {
    github: "https://github.com/MohammedJabir18",
    linkedin: "https://www.linkedin.com/in/mohammed--jabir",
    x: "https://x.com/mohammedjabir__",
    medium: "https://medium.com/@mohammed-jabir",
    reddit: "https://www.reddit.com/u/Mohammadjabir",
    buymeacoffee: "https://buymeacoffee.com/mohammedjabir",
    caseStudies: "https://github.com/MohammedJabir18/engineering-case-studies",
  },
} as const;

export const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohammed Jabir",
  alternateName: "Mohammed Jabir M",
  url: SITE.url,
  image: `${SITE.url}/images/avatar.webp`,
  jobTitle: SITE.role,
  description: SITE.tagline,
  email: `mailto:${SITE.email}`,
  address: {
    "@type": "PostalAddress",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  sameAs: [
    SITE.links.github,
    SITE.links.linkedin,
    SITE.links.x,
    SITE.links.medium,
    SITE.links.reddit,
    SITE.links.buymeacoffee,
  ],
  knowsAbout: [
    "AI Workflow Automation",
    "Spec-Driven Engineering",
    "UAE PINT-AE E-Invoicing",
    "Rust",
    "PostgreSQL Row-Level Security",
    "Next.js",
    "TypeScript",
    "Python",
    "Cloudflare Workers",
    "Cloudflare Durable Objects",
    "Kotlin",
    "Model Context Protocol (MCP)",
  ],
};

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export const METRICS: MetricItem[] = [
  {
    value: "350k+ LOC",
    label: "Production Systems Shipped",
    detail: "Rust, TypeScript, Python, Kotlin & Edge SQL across 15+ builds",
  },
  {
    value: "612 req/s",
    label: "Verified Load Throughput",
    detail: "121,152-req test (p95 103ms, 0 errors) & 224ms PG18 restore",
  },
  {
    value: "74,246",
    label: "Verified UAE Employers",
    detail: "6-layer TDRA, DNS/MX, Dubai VARA & Abu Dhabi DMT pipeline",
  },
  {
    value: "Live UAE",
    label: "Abu Dhabi Client Proof",
    detail: "bitbondit.com (ADMCC-Approved IT Integrator) + UAE PINT-AE ERP",
  },
];

export interface FlagshipSystem {
  id: string;
  badge: string;
  title: string;
  clientOrScope: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlightMetric: string;
  tech: string[];
  architecturePoints: string[];
  verification: string;
  primaryLink: { label: string; href: string };
  secondaryLink?: { label: string; href: string };
}

export const FLAGSHIP_SYSTEMS: FlagshipSystem[] = [
  {
    id: "cubix-erp",
    badge: "UAE PINT-AE · ENTERPRISE ERP",
    title: "CUBIX Next-Gen ERP",
    clientOrScope: "SIMBITS SOFTWARE · Private Client Modernization",
    summary:
      "Forensic reverse-engineering of a 527k-LOC legacy .NET ERP (exposing 4,090 SQLi vectors & 8,398 float bugs) rebuilt into a zero-unsafe Rust 2024 + PostgreSQL 18 multi-branch UAE trading & accounting core.",
    image: "/images/work/cubix-pint-ae.webp",
    imageAlt: "CUBIX ERP UAE PINT-AE Rust and PostgreSQL 18 architecture diagram",
    highlightMetric: "~58.6k LOC · 39 FORCE RLS Tables · 9-Gate CI",
    tech: ["Rust 2024", "Axum 0.8", "PostgreSQL 18 RLS", "UAE PINT-AE", "Typst RTL", "React 19", "Tauri v2"],
    architecturePoints: [
      "Compiled with #![forbid(unsafe_code)], unwrap/panic denied, and <=400 LOC/file cap across 4 Cargo crates.",
      "UAE PINT-AE Peppol 0235 validation, 8-mode UAE VAT, zero-float NUMERIC(18,6) + 50k proptest cases.",
      "Bilingual EN LTR / AR RTL UI, embedded Typst 0.15 PDF engine, and read-only AI MCP role (cubix_mcp_ro).",
    ],
    verification: "Phases 0–2 9-gate green: 151+ API/DB tests, 50k proptest, 7 Playwright E2E, 208 KB gzip bundle.",
    primaryLink: {
      label: "Read Case Study",
      href: "https://github.com/MohammedJabir18/engineering-case-studies/tree/main/01-cubix-erp-uae-pint-ae",
    },
  },
  {
    id: "greenara-ops",
    badge: "612 REQ/S · OFFLINE FIELD PWA",
    title: "Greenara Life Field Ops",
    clientOrScope: "Greenara Life LLP · Production-Hardened Platform",
    summary:
      "Offline-first field operations & WBS project management PWA uniting Rust/Axum, 1-tap WebAuthn Passkeys, MapLibre geofencing, embedded Typst PDFs, and a Cloudflare Worker same-origin R2 media proxy.",
    image: "/images/work/greenara-field-ops.webp",
    imageAlt: "Greenara Life Field Operations Rust and Cloudflare Edge architecture diagram",
    highlightMetric: "~74.4k LOC · 121k-Req Load Test · 224ms PG Restore",
    tech: ["Rust Axum", "Next.js 16 PWA", "PostgreSQL 18", "Cloudflare Workers", "R2 Proxy", "WebAuthn Passkeys", "MapLibre"],
    architecturePoints: [
      "Same-origin Cloudflare Worker proxy (/api/v1/media/*) secured by ORIGIN_PROXY_SECRET eliminates regional ISP R2 blocks.",
      "Dexie IndexedDB offline outbox + progressive geolocation + direct camera capture prevent DPR photo loss on site.",
      "Zero-drift utoipa OpenAPI 3.1 -> TypeScript SDK across 55 API paths & 66 operations.",
    ],
    verification: "198 tests (85 Rust, 107 Vitest, 6 E2E), 612 req/s burst, 224ms pg_restore DR drill, BOPLA security audit.",
    primaryLink: {
      label: "Read Case Study",
      href: "https://github.com/MohammedJabir18/engineering-case-studies/tree/main/02-greenara-life-field-ops",
    },
  },
  {
    id: "billzen-edge",
    badge: "OPEN-SOURCE + CLOUDFLARE EDGE",
    title: "BillZen & Edge Mobile Sync",
    clientOrScope: "India & 6 GCC Markets (AED/SAR/QAR/KWD/BHD/OMR)",
    summary:
      "Offline-first SMB cashbook, inventory & invoicing suite pairing an Ed25519-signed Tauri 2/Rust desktop app with an Expo 54 mobile companion synced via per-tenant Cloudflare SQLite Durable Objects.",
    image: "/images/work/billzen-edge-sync.webp",
    imageAlt: "BillZen Desktop and Cloudflare SQLite Durable Objects sync architecture",
    highlightMetric: "~83.3k LOC · Per-Tenant SQLite DO · 4 OS Releases",
    tech: ["Tauri 2", "Rust", "Expo 54", "Cloudflare Durable Objects", "Hono", "D1", "Arabic RTL"],
    architecturePoints: [
      "Each SME gets physical ledger isolation inside a SQLite Durable Object with WebSocket Hibernation & 02:00 UTC R2 backups.",
      "Exact integer minor-unit arithmetic protecting 3-decimal Gulf currencies (KWD/BHD/OMR) + EN/ML/AR RTL A4 PDFs.",
      "Includes Laya Python ONNX local AI evaluation harness enforcing a strict Zero Financial Authority guardrail.",
    ],
    verification: "159 mobile/edge tests + 213+ desktop Rust/Vitest tests; signed Win/Mac/Linux/Android releases (v0.1.6).",
    primaryLink: {
      label: "GitHub (MIT)",
      href: "https://github.com/MohammedJabir18/BillZen",
    },
    secondaryLink: {
      label: "Edge Case Study",
      href: "https://github.com/MohammedJabir18/engineering-case-studies/tree/main/06-billzen-edge-sync-mobile",
    },
  },
  {
    id: "nexapply",
    badge: "UAE DATA & AI AUTOMATION OS",
    title: "NexApply GCC Agency OS",
    clientOrScope: "UAE & KSA Recruitment Automation Engine",
    summary:
      "End-to-end GCC career intelligence and agency dispatch platform featuring a 6-layer UAE employer verifier, live Dubai VARA & Abu Dhabi DMT collectors, dual-agent Typst CVs, and 30s IMAP triage.",
    image: "/images/work/nexapply-uae.webp",
    imageAlt: "NexApply 6-layer UAE employer verification and GCC dispatch dataflow",
    highlightMetric: "74,246 UAE Employers · 2M Rows in 45s · 139 Tests",
    tech: ["Python", "FastAPI", "SQLite WAL", "Scrapling", "Gemini 2.5", "Typst", "IMAP / SMTP"],
    architecturePoints: [
      "Verified 74,246 genuine UAE employers across TDRA telecom rules, 48k DNS/MX mail gateways & VARA/DMT registers.",
      "Enforces UAE Mon–Fri 08:30–13:00 GST window with automatic Friday 12:30 Jumu'ah prayer cutoff & <2% bounce guard.",
      "Adversarial Drafter-Reviewer CV tailoring with cached Typst compilation and RFC 5322 threaded reply relay.",
    ],
    verification: "139 passing pytest suites + 52/52 Obscura UI checks across 7 Agency OS modules.",
    primaryLink: {
      label: "Read Case Study",
      href: "https://github.com/MohammedJabir18/engineering-case-studies/tree/main/03-nexapply-uae-agency-os",
    },
  },
  {
    id: "spendly",
    badge: "NATIVE ANDROID · CRYPTOGRAPHY",
    title: "Spendly Cashbook",
    clientOrScope: "Shipped Android Product (v1.1.0 Public APK)",
    summary:
      "Privacy-first native Kotlin & Jetpack Compose cashbook for expats and small businesses with Play-Store-independent NIST P-256 ECDSA signed updates, 6 GCC 3-decimal currencies, and 4-language RTL.",
    image: "/images/work/spendly-android.webp",
    imageAlt: "Spendly native Android dark mode cashbook interface",
    highlightMetric: "522 Unit Tests (>1.1:1 Ratio) · P-256 Signed Updater",
    tech: ["Kotlin 2.0", "Jetpack Compose", "Room SQLite", "NIST P-256 ECDSA", "Arabic RTL", "OOXML / PDF"],
    architecturePoints: [
      "Offline NIST P-256 ECDSA release metadata signer + pre-install SHA-256, size & signing-cert verification in app.",
      "875-line Python Disposable-AVD chaos QA orchestrator proves real hosted upgrades retain 100% ledger & PIN state.",
      "Exact integer minor units across AED, SAR, QAR, KWD, BHD, OMR + streaming native Excel & PDF exports.",
    ],
    verification: "522 passing unit tests across 70 files + 31 native Android acceptance suites + 0 Lint errors.",
    primaryLink: {
      label: "Download APK",
      href: "https://github.com/MohammedJabir18/Spendly-distribution",
    },
  },
  {
    id: "bitbond-uae",
    badge: "LIVE UAE CLIENT · ABU DHABI",
    title: "BitBond IT Digital Flagship",
    clientOrScope: "BitBond Information Technology LLC · ADMCC Approved",
    summary:
      "Production corporate flagship and interactive IT infrastructure estimator engineered for an Abu Dhabi ADMCC-approved structured cabling, fiber optics, and CCTV security integrator.",
    image: "/images/work/bitbond-abu-dhabi.webp",
    imageAlt: "BitBond IT Abu Dhabi production website interface",
    highlightMetric: "Live on bitbondit.com · WCAG 2.18:1 -> >9.8:1",
    tech: ["Next.js 16", "React 19", "TypeScript", "GSAP", "Zustand", "Google Sheets API", "Vercel"],
    architecturePoints: [
      "Interactive cabling, CCTV & rack Project Estimator computes indicative scope and pipes leads directly into the RFQ form.",
      "Zero-database lead pipeline combining Google Sheets API v4 logging + instant Nodemailer SMTP alerts.",
      "Systematic dark-mode WCAG contrast audit upgrading typography & input contrast from 2.18:1 to >9.85:1.",
    ],
    verification: "Live production deployment serving Abu Dhabi commercial clients at bitbondit.com.",
    primaryLink: {
      label: "Visit Live Site",
      href: "https://www.bitbondit.com",
    },
    secondaryLink: {
      label: "Case Study",
      href: "https://github.com/MohammedJabir18/engineering-case-studies/tree/main/04-bitbond-abu-dhabi-flagship",
    },
  },
];

export interface AdditionalProject {
  title: string;
  category: string;
  summary: string;
  tech: string[];
  href: string;
  linkLabel: string;
}

export const ADDITIONAL_PROJECTS: AdditionalProject[] = [
  {
    title: "Tabby BNPL MCP Server",
    category: "Open Source · UAE FinTech",
    summary:
      "Zero-dependency MCP server exposing Tabby 4-installment UAE/GCC calculations (AED/SAR/KWD/BHD) & API v2 checkout sessions for AI agents.",
    tech: ["TypeScript", "MCP JSON-RPC", "Tabby API v2"],
    href: "https://github.com/MohammedJabir18/tabby-mcp-server",
    linkLabel: "GitHub (MIT)",
  },
  {
    title: "InvoiceFlow",
    category: "Open Source · Rust + PG RLS",
    summary:
      "5-crate Rust/Tauri invoicing desktop suite + Fastify 5 / PostgreSQL 18 fail-closed RLS multi-tenant SaaS backed by 75 security/isolation tests.",
    tech: ["Rust", "Fastify 5", "PostgreSQL RLS", "Tauri 2"],
    href: "https://github.com/MohammedJabir18/InvoiceFlow",
    linkLabel: "GitHub",
  },
  {
    title: "Lintel (RentSlip)",
    category: "PropTech · Voice AI",
    summary:
      "Native Kotlin Android rent ledger with Malayalam/English Gemini Voice-to-Receipt AI, signed PDF counterfoils & 463-line immutable Firestore Rules.",
    tech: ["Kotlin", "Gemini AI", "Firestore Rules", "Canvas PDF"],
    href: "https://github.com/MohammedJabir18/engineering-case-studies/tree/main/05-lintel-voice-ai-android",
    linkLabel: "Case Study",
  },
  {
    title: "Simpliven & Milestone Academy",
    category: "Live Commercial Web",
    summary:
      "Production Shopify D2C storefront with Razorpay UPI + WhatsApp OTP COD (simpliven.com) & Kerala/UAE Taxation academy platform (milestonefinacademy.info).",
    tech: ["Next.js", "Shopify", "Supabase", "WhatsApp OTP"],
    href: "https://simpliven.com",
    linkLabel: "simpliven.com",
  },
  {
    title: "Villa Sol 3D (WebGL2 R&D Lab)",
    category: "3D / Graphics Experiment",
    summary:
      "Blender + MCP + Three.js R&D experiment optimizing a Cycles-baked architectural walkthrough from 11 FPS → 60 FPS (-96% draw calls) on $0/mo CF Pages.",
    tech: ["Three.js", "R3F", "GLSL", "KTX2/Meshopt"],
    href: "https://github.com/MohammedJabir18/villa-sol-3d",
    linkLabel: "R&D Repo",
  },
];

export const STACK_GROUPS = [
  {
    title: "AI, Automation & Spec-Driven Engineering",
    items: [
      "Spec-Driven Workflows (CLAUDE.md / AGENTS.md)",
      "Model Context Protocol (MCP)",
      "n8n Workflow Automation",
      "RAG Pipelines (Pinecone, Gemini, OpenAI)",
      "WhatsApp Business Automation",
      "Automated Verification Harnesses",
    ],
  },
  {
    title: "Systems, Backend & Database Security",
    items: [
      "Rust (Axum, SQLx, rust_decimal, Tauri v2)",
      "Python (FastAPI, Scrapling, Pandas, NumPy)",
      "Node.js / TypeScript (Fastify, Hono)",
      "PostgreSQL 18 (FORCE RLS, NUMERIC(18,6))",
      "SQLite WAL & Migrations",
      "WebAuthn Passkeys · Ed25519 / P-256",
    ],
  },
  {
    title: "Frontend, Mobile & Edge Infrastructure",
    items: [
      "Next.js 16 & React 19",
      "Tailwind CSS v4 & Accessible HTML/ARIA",
      "Kotlin & Jetpack Compose (Android)",
      "Expo / React Native (Offline SQLite)",
      "Cloudflare Workers, Durable Objects, D1, R2, Pages",
      "Docker · Coolify · GitHub Actions CI/CD",
    ],
  },
  {
    title: "GCC Domain, Compliance & BI",
    items: [
      "UAE PINT-AE (Peppol 0235) & UAE VAT",
      "6 GCC Currencies (3-Decimal KWD/BHD/OMR)",
      "Bilingual EN LTR / Arabic RTL UI & Typst PDF",
      "Power BI, Advanced Excel & KPI Dashboards",
      "SEO, GEO & AEO Structured Discovery",
      "English (Professional) · Malayalam · Arabic (Basic)",
    ],
  },
];

export const EXPERIENCE = [
  {
    role: "Independent AI-Native Product & Automation Engineer",
    org: "Self-Employed · Remote (Serving UAE & India Clients)",
    period: "2024 – Present",
    highlights: [
      "Architected and delivered live UAE commercial engineering for BitBond IT LLC (Abu Dhabi, ADMCC-approved) plus production-hardened platforms across ERP (CUBIX UAE PINT-AE), field operations (Greenara Life, 612 req/s), edge mobile sync (BillZen), and native Android fintech (Spendly, 522 tests).",
      "Pioneered Spec-Driven Engineering harnesses (PRDs, ADRs, PostgreSQL FORCE RLS, zero-drift OpenAPI/ts-rs contracts, Playwright E2E & load-test gates) across ~350k+ LOC of multi-language production systems.",
      "Built AI automation pipelines (n8n + Pinecone + OpenAI RAG cutting manual document processing by 70%; NexApply verifying 74,246 UAE employers; open-source Tabby UAE BNPL MCP server).",
    ],
  },
  {
    role: "Business Executive — Data Reporting & Automation",
    org: "Bismi Traders and Exporters",
    period: "Sep 2025 – Mar 2026",
    highlights: [
      "Built automated Power BI KPI dashboards and AI-driven lead-generation workflows, reducing manual reporting effort by 50% and lifting qualified lead conversions by 35%.",
      "Standardized operational data pipelines to enable 40% faster management reporting cycles.",
    ],
  },
  {
    role: "Python Development Intern",
    org: "SOFTRONIICS",
    period: "May 2023 – Jul 2023",
    highlights: [
      "Developed Python automation scripts and Pandas/NumPy ETL pipelines to streamline recurring business reporting workflows.",
    ],
  },
  {
    role: "Web Design Intern",
    org: "SYSBREEZE TECHNOLOGIES",
    period: "May 2022 – Jun 2022",
    highlights: [
      "Engineered responsive, cross-browser web interfaces using semantic HTML5, CSS3, and JavaScript across client projects.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Diploma in Computer Engineering",
    institution: "Majlis Polytechnic College, Puramannur (Kerala SBTE)",
    period: "Jan 2021 – Dec 2024",
    detail: "Coursework completed; final supplementary paper written (awaiting result for UAE MOFA attestation).",
  },
  {
    degree: "Senior Secondary Education",
    institution: "National Institute of Open Schooling (NIOS)",
    period: "Jan 2019 – Dec 2020",
    detail: "Completed higher secondary foundation in science and computing.",
  },
];
