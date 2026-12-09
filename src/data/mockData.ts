import {
  ServiceDepartmentInfo,
  ClientOrganization,
  CaseStudy,
  Project,
  Lead,
  FinancialInvoice,
  TalentPayoutBatch,
  SecurityAuditLog,
  TalentRank,
  TalentRankDetails,
  RevenueSplitBreakdown,
} from "../types/ndh.js";

// Hero images for the case studies below live in `public/case-studies/` as
// plain static files (not bundled via Vite's module-import pipeline). That
// lets the exact same plain string URL be used here, in the server-side
// case-study collection that seeds the admin CRUD API, and in any
// admin-authored case study going forward -- one storage location, one URL
// format, no duplicate bundling story.
const apexAgriCapitalImg = "/case-studies/apex-agri-capital-custom.webp";
const miftahAlArabiyyahImg = "/case-studies/miftah-al-arabiyyah-custom.webp";
const inheritanceOfShadowsImg = "/case-studies/inheritance-of-shadows-custom.webp";
const najeebAcademyImg = "/case-studies/najeeb-academy.jpg";
const schoolDeskImg = "/case-studies/schooldesk.jpg";
const ndhEstoreImg = "/case-studies/ndh-estore.jpg";
const hagueExportImg = "/case-studies/hague-export.jpg";

export const SERVICE_DEPARTMENTS: ServiceDepartmentInfo[] = [
  {
    id: "brand_strategy",
    category: "design",
    name: "Brand Strategy & Visual Identity",
    tagline: "World-class positioning, visual systems, and sovereign market identity.",
    description:
      "We craft iconic visual identities, narrative positioning, and comprehensive design systems that command authority across African and global markets.",
    activeTalentsCount: 14,
    averageTurnaroundDays: 14,
    coverImage:
      "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "Brand Architecture & Archetype Mapping",
      "Visual Identity Systems & Brand Guidelines",
      "Custom Typography & Iconography",
      "Rebranding & Market Repositioning",
      "Investor Pitch Decks & Corporate Collateral",
    ],
    deliverables: [
      "Vector Asset Master Package",
      "Interactive Design Token Guidelines",
      "Component Library & Typography Spec",
      "Executive Brand Playbook (PDF & Web)",
    ],
    techStack: ["Figma Enterprise", "Adobe Illustrator", "FontLab", "Storybook Tokens"],
    startingBudgetUSD: 190,
    startingBudgetNGN: 45000,
    iconName: "Sparkles",
  },
  {
    id: "ui_ux_design",
    category: "design",
    name: "Product & UI/UX Design",
    tagline: "High-conversion, accessible, and frictionless digital product experiences.",
    description:
      "From complex fintech dashboards to consumer mobile apps, we design high-converting, accessible user journeys backed by user research and behavioral telemetry.",
    activeTalentsCount: 19,
    averageTurnaroundDays: 14,
    coverImage:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "User Research & Usability Benchmarking",
      "High-Fidelity Wireframes & Clickable Prototypes",
      "Design System Engineering (WCAG 2.2 AA)",
      "Multi-Platform Mobile App Design (iOS/Android)",
      "Enterprise SaaS Dashboard UX Architecture",
    ],
    deliverables: [
      "Figma Component Library & UI Kits",
      "Interactive Micro-Interaction Prototypes",
      "Design-to-Code Handoff Tokens",
      "Usability Test Research Synthesis",
    ],
    techStack: ["Figma", "Protopie", "Maze", "Zeroheight", "Tokens Studio"],
    startingBudgetUSD: 240,
    startingBudgetNGN: 55000,
    iconName: "Layout",
  },
  {
    id: "web_app_development",
    category: "engineering",
    name: "Website & Full-Stack Web Development",
    tagline: "Production-grade full-stack engineering with zero technical debt.",
    description:
      "Engineered with modern TypeScript, React, Next.js, Node.js, and robust cloud infrastructure. High speed, military-grade security, and 99.99% uptime.",
    activeTalentsCount: 28,
    averageTurnaroundDays: 18,
    coverImage:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "Modern Jamstack & Full-Stack Web Platforms",
      "High-Speed Landing Pages & Corporate Portals",
      "High-Throughput REST & GraphQL APIs",
      "Cloud Architecture (AWS, Cloudflare, Supabase)",
      "Performance Optimization & Core Web Vitals 95+",
    ],
    deliverables: [
      "Clean Modular TypeScript Codebase",
      "Automated CI/CD Pipeline & Staging Previews",
      "API Schema Specs & Swagger Documentation",
      "Zero-Downtime Production Deployment",
    ],
    techStack: ["React 19", "TypeScript", "Next.js", "Node.js", "PostgreSQL", "Cloudflare Workers"],
    startingBudgetUSD: 290,
    startingBudgetNGN: 65000,
    iconName: "Code",
  },
  {
    id: "mobile_app_development",
    category: "engineering",
    name: "Mobile App Engineering (iOS & Android)",
    tagline: "Native and cross-platform mobile apps with buttery smooth 60fps performance.",
    description:
      "Cross-platform Flutter and React Native mobile applications engineered with offline-first synchronization, biometric authentication, and push notifications.",
    activeTalentsCount: 20,
    averageTurnaroundDays: 24,
    coverImage:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "Flutter & React Native Cross-Platform Apps",
      "Offline-First Local Database & Cloud Sync",
      "Biometric KYC & Mobile Security Encryption",
      "In-App Purchases & Multi-Currency Checkout",
      "App Store & Google Play Deployment & Compliance",
    ],
    deliverables: [
      "Production iOS (IPA) & Android (AAB) Release Builds",
      "Source Code in Monorepo with Automated Fastlane CI",
      "Store Listing Graphics & Compliance Approval",
      "Crashlytics & Telemetry Monitoring Setup",
    ],
    techStack: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "Fastlane"],
    startingBudgetUSD: 490,
    startingBudgetNGN: 120000,
    iconName: "Smartphone",
  },
  {
    id: "ai_automation",
    category: "ai",
    name: "AI Solutions, Agents & Workflow Automation",
    tagline: "Autonomous agentic workflows and custom enterprise intelligence.",
    description:
      "We integrate LLM orchestration, custom RAG knowledge engines, WhatsApp automated CRM pipelines, and intelligent data parsers to reduce operational friction by up to 80%.",
    activeTalentsCount: 12,
    averageTurnaroundDays: 10,
    coverImage:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "Custom Enterprise RAG & Semantic Search",
      "LLM Tool Calling & Multi-Agent Planning",
      "Automated CRM & Operations Pipelines (n8n/Make)",
      "Document Parsing & OCR Extraction Engines",
      "Customer Support Agentic Review Bots",
    ],
    deliverables: [
      "Custom LLM Pipeline API Integration",
      "Self-Hosted n8n Workflow Automation Blueprints",
      "Enterprise Knowledge Vector Database",
      "AI Safeguard & Hallucination Mitigation Layer",
    ],
    techStack: ["Python", "LangChain", "OpenAI / Claude APIs", "Pinecone", "n8n", "FastAPI"],
    startingBudgetUSD: 320,
    startingBudgetNGN: 75000,
    iconName: "Bot",
  },
  {
    id: "ecommerce",
    category: "marketing",
    name: "E-Commerce & Digital Storefronts",
    tagline: "Scalable commerce architectures with seamless multi-currency checkout.",
    description:
      "High-velocity e-commerce stores, custom Shopify Plus liquid themes, headless storefronts, and seamless local/international payment gateways (Paystack, Stripe, Moniepoint).",
    activeTalentsCount: 15,
    averageTurnaroundDays: 14,
    coverImage:
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "Shopify Plus Custom Theme & App Development",
      "Headless Commerce (Next.js / Medusa / Saleor)",
      "Multi-Currency & Cross-Border Tax Integration",
      "Conversion Rate Optimization (CRO)",
      "Inventory Sync & ERP Connectors",
    ],
    deliverables: [
      "High-Speed Commerce Storefront (Sub-second load)",
      "Integrated Multi-Gateway Checkout (Paystack/Stripe)",
      "Automated Abandoned Cart Funnels",
      "Merchant Operations Guidebook",
    ],
    techStack: ["Shopify Plus", "Next.js Commerce", "Paystack API", "Stripe", "Klaviyo"],
    startingBudgetUSD: 220,
    startingBudgetNGN: 50000,
    iconName: "ShoppingBag",
  },
  {
    id: "fintech_payments",
    category: "engineering",
    name: "FinTech & Payment Gateway Systems",
    tagline: "Bank-grade transaction settlement, safe payment engines, and sub-300ms APIs.",
    description:
      "End-to-end FinTech infrastructure, automated split payouts, Paystack/Flutterwave/Stripe webhook engines, virtual account issuance, and NIBSS banking integrations.",
    activeTalentsCount: 16,
    averageTurnaroundDays: 16,
    coverImage:
      "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "Paystack, Flutterwave, Stripe & Moniepoint Integrations",
      "Virtual Account Generation & Webhook Processing",
      "Multi-Tier Safe Payment & Dual-Approval Payout Engines",
      "PCI-DSS Compliance Audits & Tokenized Vaults",
      "High-Throughput Financial Ledger Engineering",
    ],
    deliverables: [
      "Zero-Loss Transaction Processing Layer",
      "Automated Reconciliations Dashboard",
      "Cryptographic Webhook Signature Verifier",
      "Sandbox & Production Testing Matrix",
    ],
    techStack: ["Node.js", "PostgreSQL", "Redis", "Paystack API", "Flutterwave API", "Stripe"],
    startingBudgetUSD: 380,
    startingBudgetNGN: 85000,
    iconName: "CreditCard",
  },
  {
    id: "cloud_devops",
    category: "engineering",
    name: "Cloud Architecture, DevOps & SRE",
    tagline: "High-availability Kubernetes, automated CI/CD, and global edge computing.",
    description:
      "Distributed multi-cloud deployments, Docker container orchestration, automated GitHub Actions pipelines, Cloudflare Workers edge caching, and 99.99% SLA management.",
    activeTalentsCount: 14,
    averageTurnaroundDays: 12,
    coverImage:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "AWS / GCP / Cloudflare Multi-Region Architecture",
      "Docker & Kubernetes Cluster Planning",
      "Automated Zero-Downtime CI/CD Pipelines",
      "Edge CDN Optimization & Sub-100ms Latency",
      "24/7 Datadog / Prometheus Telemetry & SRE",
    ],
    deliverables: [
      "Terraform Infrastructure as Code (IaC)",
      "Automated Deployment Pipelines in Git",
      "Live Uptime Monitoring & Alerting Matrix",
      "Cloud Security Hardening Report",
    ],
    techStack: ["AWS", "Cloudflare Workers", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
    startingBudgetUSD: 260,
    startingBudgetNGN: 60000,
    iconName: "Server",
  },
  {
    id: "cybersecurity_compliance",
    category: "engineering",
    name: "Cybersecurity, Penetration Audits & Compliance",
    tagline: "Sovereign protection, NDPR/GDPR compliance, and penetration testing.",
    description:
      "Vulnerability assessments, automated ethical hacking, cryptographic key safe payment, SOC 2 Type II audit readiness, and NDPR data protection governance.",
    activeTalentsCount: 10,
    averageTurnaroundDays: 10,
    coverImage:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "Full Web & API Penetration Testing (OWASP Top 10)",
      "NDPR (Nigeria Data Protection Regulation) Compliance",
      "GDPR & SOC 2 Readiness Frameworks",
      "End-to-End Cryptographic Secret Management",
      "Incident Response & Disaster Recovery Playbooks",
    ],
    deliverables: [
      "Certified Vulnerability & Penetration Audit Report",
      "NDPR Legal Compliance Certificate of Readiness",
      "Remediation Code Patches & Security Runbook",
      "Executive Risk Assessment Scorecard",
    ],
    techStack: ["OWASP ZAP", "Burp Suite", "Wazuh", "Trivy", "HashiCorp Vault"],
    startingBudgetUSD: 310,
    startingBudgetNGN: 70000,
    iconName: "ShieldCheck",
  },
  {
    id: "digital_marketing",
    category: "marketing",
    name: "Digital Marketing & Paid Media (PPC)",
    tagline: "Precision performance marketing, high CAC efficiency, and measurable ROI.",
    description:
      "Data-driven performance marketing campaigns, search engine optimization (SEO), paid user acquisition, and lifecycle retention funnels tailored for scale.",
    activeTalentsCount: 16,
    averageTurnaroundDays: 10,
    coverImage:
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "Paid Search & Social Acquisition (Meta, Google, LinkedIn)",
      "Programmatic SEO & Content Keyword Engines",
      "Conversion Tracking & Server-Side Telemetry (CAPI)",
      "Email Lifecycle Marketing & Retention Automation",
      "Growth Analytics & Attribution Modeling",
    ],
    deliverables: [
      "Full-Funnel Campaign Strategy & Creative Assets",
      "Real-Time Looker Studio Analytics Dashboard",
      "Bi-Weekly Attribution & RoAS Reports",
      "A/B Testing Experiments Log",
    ],
    techStack: ["Google Ads", "Meta Business Manager", "GA4", "PostHog", "Mixpanel", "Klaviyo"],
    startingBudgetUSD: 180,
    startingBudgetNGN: 40000,
    iconName: "TrendingUp",
  },
  {
    id: "seo_growth",
    category: "marketing",
    name: "SEO & Organic Search Dominance",
    tagline: "Dominate high-intent search terms with programmatic & technical SEO.",
    description:
      "Technical site audits, Core Web Vitals optimization, programmatic keyword landing page clusters, high-authority backlink acquisition, and local search dominance.",
    activeTalentsCount: 12,
    averageTurnaroundDays: 12,
    coverImage:
      "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "Technical SEO Audits & Core Web Vitals 95+",
      "Programmatic SEO Scaled Content Clusters",
      "Local SEO & Google Business Profile Ranking",
      "High-Authority Domain Backlink Strategy",
      "Competitor Keyword Gap & Search Intent Analysis",
    ],
    deliverables: [
      "Actionable SEO Technical Roadmap",
      "Keyword Research Blueprint & Target Matrix",
      "On-Page Schema & Structured Data Injection",
      "Monthly Ranking & Organic Traffic Reports",
    ],
    techStack: ["Ahrefs", "SEMrush", "Screaming Frog", "Google Search Console", "SurferSEO"],
    startingBudgetUSD: 160,
    startingBudgetNGN: 35000,
    iconName: "Search",
  },
  {
    id: "content_copywriting",
    category: "marketing",
    name: "Content Writing & Technical Copywriting",
    tagline: "Compelling narrative, conversion copy, and thought-leadership editorial.",
    description:
      "High-impact landing page copy, technical whitepapers, executive thought leadership, and SEO content engines crafted by veteran African journalists and tech copywriters.",
    activeTalentsCount: 11,
    averageTurnaroundDays: 7,
    coverImage:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "High-Conversion Landing Page & Sales Copy",
      "Technical Whitepapers & Research Reports",
      "Executive Ghostwriting & LinkedIn Thought Leadership",
      "Brand Voice Guidelines & Messaging Matrix",
      "SEO Content Clusters & Editorial Calendars",
    ],
    deliverables: [
      "Comprehensive Copy Deck with A/B Variations",
      "Brand Voice Tone & Style Guide",
      "Publish-Ready SEO Markdown Articles",
      "Product Messaging Value Pillars Document",
    ],
    techStack: ["Notion Enterprise", "Clearscope", "Grammarly Business", "SurferSEO"],
    startingBudgetUSD: 140,
    startingBudgetNGN: 30000,
    iconName: "PenTool",
  },
  {
    id: "social_media",
    category: "marketing",
    name: "Social Media Management & Community",
    tagline: "Audience growth, viral cultural moments, and high engagement communities.",
    description:
      "End-to-end social media architecture, high-frequency creative production, community moderation, and strategic cultural campaigns across LinkedIn, X, TikTok, and Instagram.",
    activeTalentsCount: 10,
    averageTurnaroundDays: 10,
    coverImage:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "Social Strategy & Platform Positioning",
      "Short-Form Video Production (Reels / TikTok / Shorts)",
      "Community Management & Executive X Accounts",
      "Influencer Collabs & Creator Gifting Campaigns",
      "Crisis Communication & Reputation Defense",
    ],
    deliverables: [
      "Monthly Content Calendar & Asset Package",
      "High-Definition Motion Graphics & Video Assets",
      "Weekly Engagement & Sentiment Analytics",
      "Community Playbook & Escalation Rules",
    ],
    techStack: ["CapCut Pro", "Figma", "Sprout Social", "Brand24", "Buffer"],
    startingBudgetUSD: 160,
    startingBudgetNGN: 35000,
    iconName: "Share2",
  },
  {
    id: "video_media",
    category: "media",
    name: "Video Production, 3D & Motion Graphics",
    tagline: "Cinema-grade brand films, 3D product renders, and explanatory motion graphics.",
    description:
      "World-class visual storytelling, 3D product showcases, cinematic brand trailers, UI interactive motion reels, and commercial broadcast production.",
    activeTalentsCount: 8,
    averageTurnaroundDays: 14,
    coverImage:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "3D Product Modeling & Photorealistic Renders",
      "2D/3D Kinetic Motion Graphics & Explainer Films",
      "Commercial Brand Trailers & Video Ads",
      "UI Micro-Interaction Animation Specs",
      "Audio Post-Production, Sound Design & Voiceovers",
    ],
    deliverables: [
      "4K Master Video Renders (ProRes / H.265)",
      "Social Cutdowns & Aspect Ratios (9:16, 1:1, 16:9)",
      "Lottie & WebGL Animation Code Deliverables",
      "Raw Project Files & Audio Stems",
    ],
    techStack: ["Cinema 4D", "Blender", "After Effects", "Premiere Pro", "DaVinci Resolve"],
    startingBudgetUSD: 230,
    startingBudgetNGN: 50000,
    iconName: "Video",
  },
  {
    id: "data_business",
    category: "data",
    name: "Data Analytics, BI & Market Research",
    tagline: "Strategic African market intelligence, financial modeling, and data pipelines.",
    description:
      "Deep market sizing, pan-African regulatory feasibility studies, executive dashboards, automated BI pipelines, and fractional analytics consulting.",
    activeTalentsCount: 9,
    averageTurnaroundDays: 12,
    coverImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "Pan-African Market Intelligence & Competitor Sizing",
      "Financial Models & Unit Economics Projections",
      "Executive Business Intelligence Dashboards (PowerBI / Tableau)",
      "Customer Telemetry & Retention Cohort Modeling",
      "Operational Due Diligence Reports",
    ],
    deliverables: [
      "Comprehensive Market Intelligence Dossier (PDF)",
      "Dynamic Financial Model Spreadsheet",
      "Live Cloud Business Intelligence Dashboard",
      "Executive Summary Presentation",
    ],
    techStack: ["Python", "SQL", "Tableau", "PowerBI", "Snowflake", "dbt"],
    startingBudgetUSD: 190,
    startingBudgetNGN: 45000,
    iconName: "BarChart3",
  },
  {
    id: "nocode_rapid_mvp",
    category: "mvp",
    name: "No-Code & Rapid MVP Launchpad",
    tagline: "Launch stunning web apps and MVPs in 3 to 7 days for students & startups.",
    description:
      "Super-affordable rapid development with Framer, Webflow, Bubble, and Airtable. Perfect for students, solopreneurs, idea validation, and agile founders on a budget.",
    activeTalentsCount: 14,
    averageTurnaroundDays: 5,
    coverImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop&q=80",
    capabilities: [
      "Framer & Webflow Ultra-Fast Custom Builds",
      "Bubble Web Applications & User Portals",
      "Airtable & Zapier Automated Backends",
      "Student & Early-Stage Idea Validation MVPs",
      "1-Click CMS & Direct Handover Training",
    ],
    deliverables: [
      "Fully Published Live Website / Web App",
      "Custom Domain Connection & SSL Certificate",
      "Video Walkthrough Tutorial & Admin Access",
      "Integrated Contact & Lead Capture Forms",
    ],
    techStack: ["Framer", "Webflow", "Bubble", "Airtable", "Make", "Supabase"],
    startingBudgetUSD: 150,
    startingBudgetNGN: 35000,
    iconName: "Zap",
  },
];

export const CLIENT_ORGANIZATIONS: ClientOrganization[] = [
  {
    id: "org-kobopay",
    name: "KoboPay Global Inc.",
    legalEntity: "KoboPay Financial Technologies Limited",
    country: "Nigeria & United Kingdom",
    city: "Lagos & London",
    industry: "Fintech & Remittances",
    tier: "Enterprise",
    billingCurrency: "USD",
    activeProjectsCount: 2,
    totalSpentUSD: 48500,
    totalSpentNGN: 72750000,
    primaryContact: {
      name: "Dr. Folake Adeleke",
      role: "Chief Product Officer",
      email: "folake@kobopay.com",
      avatarUrl:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    },
    teamMembersCount: 6,
    ndaSigned: true,
    ndaSignedDate: "2026-01-15",
    avatar:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: "org-helios",
    name: "Helios AgriTech Ltd.",
    legalEntity: "Helios Precision Agriculture West Africa PLC",
    country: "Nigeria",
    city: "Abuja & Kano",
    industry: "AgriTech & Climate Supply Chain",
    tier: "Growth",
    billingCurrency: "NGN",
    activeProjectsCount: 1,
    totalSpentUSD: 24000,
    totalSpentNGN: 36000000,
    primaryContact: {
      name: "Ibrahim Sanusi",
      role: "Head of Operations & Digital",
      email: "ibrahim@heliosagri.ng",
      avatarUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    },
    teamMembersCount: 4,
    ndaSigned: true,
    ndaSignedDate: "2026-03-02",
    avatar:
      "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: "org-diaspora",
    name: "DiasporaDirect Diaspora Services",
    legalEntity: "DiasporaDirect LLC",
    country: "United States & Canada",
    city: "New York & Toronto",
    industry: "Cross-Border Real Estate & Wealth",
    tier: "Global Sovereign",
    billingCurrency: "USD",
    activeProjectsCount: 2,
    totalSpentUSD: 78000,
    totalSpentNGN: 117000000,
    primaryContact: {
      name: "Marcus Sterling",
      role: "Managing Director",
      email: "m.sterling@diasporadirect.io",
      avatarUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    },
    teamMembersCount: 8,
    ndaSigned: true,
    ndaSignedDate: "2025-11-10",
    avatar:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150&auto=format&fit=crop&q=80",
  },
];

export const TALENT_RANK_CONFIGS: Record<TalentRank, TalentRankDetails> = {
  "Bronze Prodigy": {
    rank: "Bronze Prodigy",
    level: 1,
    minProjects: 1,
    minQAScore: 80,
    bonusRatePercentage: 0,
    badgeColor: "from-amber-700/80 to-amber-900/90 border-amber-600/40 text-amber-200",
    perks: [
      "Standard Task Allocation Queue",
      "Basic Task Milestone Payout (1.0x Rate)",
      "14-Day Bi-Weekly Standard Settlement",
    ],
  },
  "Silver Artisan": {
    rank: "Silver Artisan",
    level: 2,
    minProjects: 5,
    minQAScore: 90,
    bonusRatePercentage: 5,
    badgeColor: "from-slate-400/80 to-slate-700/90 border-slate-300/50 text-slate-100",
    perks: [
      "Priority PM Task Allocation",
      "+5% Performance Task Bonus (1.05x Rate)",
      "Access to Mid-Tier Client Sprints",
      "Bi-Weekly Direct Bank Settlement",
    ],
  },
  "Gold Master": {
    rank: "Gold Master",
    level: 3,
    minProjects: 15,
    minQAScore: 95,
    bonusRatePercentage: 10,
    badgeColor: "from-yellow-400/80 to-amber-700/90 border-yellow-400/50 text-yellow-100",
    perks: [
      "VIP Priority Queue & High-Ticket Briefs",
      "+10% Performance Task Bonus (1.10x Rate)",
      "Fast-Track Safe Payment Release",
      "Eligible for Hybrid PM-Lead Appointed Roles",
    ],
  },
  "Diamond Principal": {
    rank: "Diamond Principal",
    level: 4,
    minProjects: 30,
    minQAScore: 98,
    bonusRatePercentage: 15,
    badgeColor: "from-cyan-400/80 to-blue-700/90 border-cyan-400/60 text-cyan-100",
    perks: [
      "Elite Sovereign Architecture Projects",
      "+15% Maximum Task Bonus (1.15x Rate)",
      "Dual-Role PM-Lead Certified (Earns PM 15% + Talent 40% = 55% pool)",
      "Priority NIBSS/Wise Same-Day Wire Verification",
    ],
  },
};

export const DEFAULT_PROFIT_SPLIT = {
  adminMarginPercent: 45, // 45% Agency Owner Profit & Infrastructure
  pmFeePercent: 15, // 15% PM Management & QA Score Fee
  talentPoolPercent: 40, // 40% Talent Execution Milestone Pool
};

export function calculateRevenueSplit(
  amountNGN: number,
  amountUSD: number,
  isHybridPMTalent: boolean = false,
): RevenueSplitBreakdown {
  const adminMarginNGN = Math.round(amountNGN * 0.45);
  const adminMarginUSD = Math.round(amountUSD * 0.45);

  const pmFeeNGN = Math.round(amountNGN * 0.15);
  const pmFeeUSD = Math.round(amountUSD * 0.15);

  const talentPoolNGN = Math.round(amountNGN * 0.4);
  const talentPoolUSD = Math.round(amountUSD * 0.4);

  return {
    totalClientPaidNGN: amountNGN,
    totalClientPaidUSD: amountUSD,
    adminMarginPercent: 45,
    adminMarginNGN,
    adminMarginUSD,
    pmFeePercent: 15,
    pmFeeNGN,
    pmFeeUSD,
    talentPoolPercent: 40,
    talentPoolNGN,
    talentPoolUSD,
    isHybridDualRolePMTalent: isHybridPMTalent,
    ...(isHybridPMTalent
      ? {
          hybridTotalPayoutNGN: pmFeeNGN + talentPoolNGN,
          hybridTotalPayoutUSD: pmFeeUSD + talentPoolUSD,
        }
      : {}),
  };
}

// VETTED_TALENTS used to live here as a client-bundled array containing every
// talent's real full name, internal hourly rate, lifetime earnings, and bank
// details -- shipped to EVERY visitor's browser (confirmed via production
// bundle inspection) regardless of login state, directly contradicting the
// product's "Strict Confidential PM Isolation Layer" pitch. That data now
// lives only on the server (see server/collections.ts) and is served through
// role-gated endpoints: GET /api/talents (public-safe pseudonym/tier/skills
// only), GET /api/talents/internal (PM/Admin, full record), GET
// /api/talents/me (a talent's own full record). See src/lib/databaseStore.ts
// `useInternalTalents`/`usePublicTalents`/`useMyTalentProfile`.

/** Production portfolio destinations approved for public linking. */
export const LIVE_CLIENT_PLATFORMS = [
  {
    name: "Hague Export",
    category: "B2B agro-export marketplace",
    description: "B2B agro-export marketplace.",
    tags: ["B2B trade", "Agro-export"],
    url: "https://export.hagueco.com",
  },
  {
    name: "Hague Corporation",
    category: "Global corporate & trade holding",
    description: "Global corporate and trade holding.",
    tags: ["Corporate", "Trade"],
    url: "https://hagueco.com",
  },
  {
    name: "NDH SchoolOS",
    category: "Education SaaS",
    description:
      "School operating system for terminal report cards, staff payroll, and fee collection.",
    tags: ["Education", "SaaS"],
    url: "https://schoolos.ndhnet.app",
  },
  {
    name: "NDH ShopOS",
    category: "Retail technology",
    description: "Cloud retail engine and multi-currency merchant storefront platform.",
    tags: ["Commerce", "Multi-currency"],
    url: "https://shopos.ndhnet.com",
  },
  {
    name: "NDH FarmFund",
    category: "Agricultural technology",
    description:
      "Agricultural investment ledger, farm operations tracking, and cooperative equity platform.",
    tags: ["Agriculture", "Investment"],
    url: "https://farmfund.ndhnet.com",
  },
  {
    name: "FMIE",
    category: "Industrial engineering",
    description: "Facilities Management, Industrial Engineering, and technical compliance portal.",
    tags: ["Facilities", "Compliance"],
    url: "https://fmie.lovable.app",
  },
  {
    name: "SureGrade",
    category: "Consultancy & student intake",
    description: "Consultancy and student intake platform.",
    tags: ["Consultancy", "Student intake"],
    url: "https://suregrade.name.ng",
  },
] as const;

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs-001",
    slug: "ndh-farmfund-agricultural-investment-platform",
    liveUrl: "https://farmfund.ndhnet.com",
    liveUrlLabel: "NDH FarmFund",
    title: "NDH FarmFund: Agricultural Investment Platform",
    clientName: "NDH FarmFund",
    isAnonymized: false,
    industry: "Agriculture / Investment Cooperative",
    department: "web_app_development",
    location: "Nigeria",
    heroImage: apexAgriCapitalImg,
    galleryImages: [],
    summary:
      "Agricultural investment ledger, farm operations tracking, and cooperative equity platform.",
    challenge:
      "A growing agriculture investment cooperative needed transparent tracking of contributions, expenses, and member equity across catfish, poultry, and goat farming operations. Manual, informal tracking made it hard for a founding group to onboard new investing members with confidence.",
    insight:
      "Trust in a member-funded cooperative depends on every contributor being able to see, at any time, exactly what role they play and exactly where the money has gone — without needing to see information meant for a different role.",
    strategy:
      "Rather than one generic dashboard for everyone, NDH designed three distinct, purpose-built views so each member only sees what's relevant to them, reducing both confusion and the risk of oversharing sensitive operational detail.",
    process:
      "Built a role-based web application where Admin, Operator (day-to-day farm management), and Contributor (funding members) each see only what is relevant to their role.",
    solution:
      "Contributions, expenses, and current status are tracked transparently for all members, with a structure built to scale from a small founding group toward a much larger investor base.",
    measurableOutcomes: [],
    testimonial: {
      quote:
        "The Shared Farm Ledger gave our co-operative full transparency over every Naira contributed and spent. Having clear role-based views made member onboarding effortless.",
      author: "Najeeb Ahmad",
      title: "Co-Founding Partner",
      company: "NDH FarmFund",
      verifiedNDH: true,
    },
    techStack: ["Web Application", "Role-Based Access Control"],
    featured: true,
    status: "published",
    clientApprovalRecorded: true,
    publishedDate: "2026-09-11",
  },
  {
    id: "cs-002",
    slug: "miftah-al-arabiyyah-arabic-curriculum",
    title: "Miftah al-Arabiyyah: Arabic Curriculum Series",
    clientName: "Miftah al-Arabiyyah Project",
    isAnonymized: false,
    industry: "Education / Curriculum Development",
    department: "content_copywriting",
    location: "Nigeria",
    heroImage: miftahAlArabiyyahImg,
    galleryImages: [],
    summary:
      "An 8-book Arabic-language curriculum series for Nigerian non-native Arabic speakers, spanning Nursery 1-3, Basic 1-5, and JSS 1-3, written and directed from concept through production.",
    challenge:
      "Nigerian non-native Arabic speakers lacked a structured, level-by-level Arabic curriculum covering Nursery through JSS. Existing materials weren't built for a staged, age-appropriate learning path.",
    insight:
      "A curriculum only works if every level is checked against the one before and after it — without a formal review pass across the full series, small inconsistencies compound into a confusing learning path.",
    strategy:
      "NDH took full ownership of curriculum authorship across all 8 levels rather than writing them in isolation, then layered a dedicated teacher review process over the entire series before anything was finalized.",
    process:
      "Full curriculum authorship and structuring across all 8 levels, with a formal teacher review process across the entire series to catch and correct content issues before release. Coordinated multi-format production including original Arabic-style audio resources matched to unit vocabulary.",
    solution:
      "Delivered a complete, reviewed 8-book series (Nursery 1-3, Basic 1-5, JSS 1-3) with matched audio resources, written and directed from concept through production.",
    measurableOutcomes: [],
    testimonial: {
      quote:
        "NDH delivered top-tier curriculum structure and production coordination across an 8-book series. The attention to educational accuracy and pedagogical detail was outstanding.",
      author: "Muhsin Musa",
      title: "Lead Review Committee Member",
      company: "Miftah al-Arabiyyah Project",
      verifiedNDH: true,
    },
    techStack: ["Curriculum Design", "Editorial Review", "Audio Production"],
    featured: true,
    status: "published",
    clientApprovalRecorded: true,
    publishedDate: "2026-09-11",
  },
  {
    id: "cs-003",
    slug: "ndh-shopos-multi-vendor-commerce-platform",
    title: "NDH ShopOS: Multi-Vendor Commerce Platform",
    clientName: "NDH ShopOS",
    isAnonymized: false,
    industry: "E-Commerce / SaaS",
    department: "web_app_development",
    location: "Nigeria",
    heroImage: ndhEstoreImg,
    galleryImages: [],
    summary:
      "A multi-vendor commerce platform letting African merchants launch an online store in minutes — selling products, services, and experiences with payments, delivery pricing, and a vendor dashboard built in from day one.",
    challenge:
      "Merchants selling across Nigeria and the diaspora were running products, orders, payments, and delivery pricing through a patchwork of separate apps and spreadsheets, with no single system built for how they actually sell — products, services, and bookings together, often across more than one currency.",
    insight:
      "A merchant doesn't need more sales channels — they need one system that already understands local payment rails, state-level delivery pricing, and WhatsApp as a real checkout flow instead of a generic storefront with those pieces missing.",
    strategy:
      "Built ShopOS as a complete multi-tenant commerce operating system rather than a single storefront template: every vendor gets their own dashboard, their own public storefront, and their own payout and delivery configuration from the moment they sign up.",
    process:
      "Designed and built a vendor dashboard covering product management, order management, payouts, and shipping configuration; a dynamic per-vendor storefront; and tiered plans from local Naira-only selling up to a multi-currency, custom-domain Global Enterprise tier with Stripe and Flutterwave payment processing and Meta ad-pixel integration.",
    solution:
      "A live multi-vendor platform where a merchant can publish a store the same day, accept WhatsApp or card checkout, track inventory and orders from one dashboard, and request payouts — with state-level delivery pricing built in rather than negotiated manually per order.",
    measurableOutcomes: [
      {
        metric: "3 Tiers",
        label: "Starter → Pro → Global Enterprise",
        evidenceNote: "From solo Naira sellers to multi-currency global brands",
      },
      {
        metric: "14 Days",
        label: "Free Trial, No Card Required",
        evidenceNote: "Merchants can publish a live store before paying anything",
      },
    ],
    techStack: [
      "Vendor Dashboard",
      "Stripe & Flutterwave Payments",
      "Multi-Currency Storefronts",
      "WhatsApp Checkout",
    ],
    featured: false,
    status: "published",
    clientApprovalRecorded: true,
    publishedDate: "2026-09-11",
    liveUrl: "https://shopos.ndhnet.com",
    liveUrlLabel: "NDH ShopOS",
  },
  {
    id: "cs-004",
    slug: "the-inheritance-of-shadows-story-series",
    title: "The Inheritance of Shadows: Digital Story Series",
    clientName: "StoryMinta",
    isAnonymized: false,
    industry: "Serial Fiction / Cover Art Direction",
    department: "content_copywriting",
    location: "Nigeria",
    heroImage: inheritanceOfShadowsImg,
    galleryImages: [],
    summary:
      "Rebuilding an abandoned web serial into a structured novel engine — a story bible, a three-season roadmap, and a repeatable episode cover system, published under the StoryMinta imprint.",
    challenge:
      "The serial had stalled as an abandoned web story with no structure behind it — no story bible, no mapped episode arc, and no repeatable way to produce cover art for each new release.",
    insight:
      "A stalled serial usually isn't a writing problem — it's a missing system. Without a story bible and a mapped season arc, every new episode is written from scratch with no throughline, and nothing ships on a predictable rhythm.",
    strategy:
      'Rather than writing episodes one at a time, NDH rebuilt the series around a reusable "story engine": a full story bible, a three-season roadmap mapping the arc in advance, and a repeatable cover-art template so every new episode launches with consistent, on-brand visuals.',
    process:
      "Built a story bible and a three-season roadmap mapping 36 episodes in advance, generated a bank of 200 story-engine names for recurring characters and plot threads, and designed a repeatable digital cover system used to publish each episode under the StoryMinta imprint.",
    solution:
      "A structured novel engine now powers the series: 5 episodes live and publishing, 36 episodes already mapped across three seasons, and a 200-name story-engine bank feeding future plot and character work.",
    measurableOutcomes: [
      {
        metric: "5",
        label: "Episodes Live",
        evidenceNote: "Published under the StoryMinta imprint",
      },
      {
        metric: "36",
        label: "Episodes Mapped",
        evidenceNote: "Across a three-season roadmap",
      },
      {
        metric: "200",
        label: "Story Engine Names",
        evidenceNote: "Reusable character & plot-thread bank",
      },
    ],
    techStack: ["Story Bible Development", "Serial Roadmapping", "Cover Art Direction"],
    featured: false,
    status: "published",
    clientApprovalRecorded: true,
    publishedDate: "2026-09-11",
  },
  {
    id: "cs-005",
    slug: "najeeb-academy-ai-skills-platform",
    title: "Najeeb Academy: AI Skills Learning Platform",
    clientName: "Najeeb Academy",
    isAnonymized: false,
    industry: "EdTech / Online Learning",
    department: "web_app_development",
    location: "Nigeria",
    heroImage: najeebAcademyImg,
    galleryImages: [],
    summary:
      "A self-paced AI skills academy with 60+ project-based courses across 6 tracks, each ending in a graded assessment, a real portfolio capstone, and a publicly verifiable certificate.",
    challenge:
      "Most AI-skills content online is video-only tutorials with no real assessment — learners finish a playlist with no proof of what they can actually do, and no portfolio piece to show for it.",
    insight:
      "Watching a course doesn't change a career outcome — a course only proves something once it ends in a real capstone build and a certificate that anyone, like an employer or client, can actually verify.",
    strategy:
      "Built the academy as a direct extension of NDH Agency's own delivery workflows rather than generic theory, with a mandatory graded assessment and a shippable capstone project required before any certificate is issued.",
    process:
      "Designed and built 60+ self-paced courses across 6 skill tracks (Video, Audio & Media; Design & Brand; Writing & Content; Marketing & Growth; Business & Operations; AI Engineering), each following a Learn → Assess → Build → Certify structure with a 70% graded pass bar and a real capstone project.",
    solution:
      "A live academy platform offering lifetime access on a one-time local-currency fee, with every completed course issuing a signed certificate carrying a unique code anyone can verify online.",
    measurableOutcomes: [
      {
        metric: "60+",
        label: "AI Courses Live",
        evidenceNote: "Across 6 distinct skill tracks",
      },
      {
        metric: "100%",
        label: "Project-Based",
        evidenceNote: "Every course ends in a graded capstone build",
      },
    ],
    testimonial: {
      quote:
        "The workflow automation course paid for itself in the first month. We automated our order confirmations and lead follow-ups in n8n, and I didn't write a single line of code. My capstone project is now running live in our business.",
      author: "Ibrahim Musa",
      title: "Operations Manager",
      company: "Najeeb Academy Graduate, Kano",
      verifiedNDH: true,
    },
    techStack: [
      "Course & Assessment Platform",
      "Certificate Verification",
      "Multi-Track Curriculum",
    ],
    featured: false,
    status: "published",
    clientApprovalRecorded: true,
    publishedDate: "2026-09-11",
    liveUrl: "https://ndhacademy.lovable.app",
    liveUrlLabel: "ndhacademy.lovable.app (moving to academy.ndh.com.ng)",
  },
  {
    id: "cs-006",
    slug: "ndh-schoolos-reports-payroll-fees-platform",
    liveUrl: "https://schoolos.ndhnet.app",
    liveUrlLabel: "NDH SchoolOS",
    title: "NDH SchoolOS: Reports, Payroll & Fees Platform",
    clientName: "NDH SchoolOS",
    isAnonymized: false,
    industry: "Education / School Administration",
    department: "data_business",
    location: "Nigeria",
    heroImage: schoolDeskImg,
    galleryImages: [],
    summary:
      "School operating system for terminal report cards, staff payroll, and fee collection.",
    challenge:
      "Schools were running report-sheet generation, staff salary payment, and fee collection as three separate manual processes, each prone to errors and slow at the end of every term.",
    insight:
      "A school's administrative load doesn't come from any single task — it's the handoffs between grading, payroll, and fee reconciliation that eat the most staff time when each lives in its own spreadsheet.",
    strategy:
      "Built NDH SchoolOS as one connected system rather than three separate tools, so report sheets, salary payments, and fee tracking all pull from the same underlying student and staff records.",
    process:
      "Designed and built a web platform covering report sheet generation and grading, staff salary payment processing, and school fees tracking and reconciliation, all drawing from shared school records.",
    solution:
      "A live platform giving school administrators one place to generate report sheets, process staff salaries, and track fee payments by term.",
    measurableOutcomes: [],
    techStack: ["Report Generation", "Payroll Processing", "Fees Tracking"],
    featured: false,
    status: "published",
    clientApprovalRecorded: true,
    publishedDate: "2026-09-11",
  },
  {
    id: "cs-007",
    slug: "hague-export-b2b-agro-export-marketplace",
    liveUrl: "https://export.hagueco.com",
    liveUrlLabel: "Hague Export",
    title: "Hague Export: Verified B2B Agro-Export Marketplace",
    clientName: "Hague Export",
    isAnonymized: false,
    industry: "B2B Trade / AgriTech Marketplace",
    department: "web_app_development",
    location: "Nigeria",
    heroImage: hagueExportImg,
    galleryImages: [],
    summary:
      "A B2B marketplace connecting verified Nigerian agro-commodity exporters to international buyers, built around a 4-tier trust system and a structured RFQ workflow instead of an open, unverified listings board.",
    challenge:
      "Agro-export sourcing is full of unverified middlemen and listings nobody can trust — a buyer sourcing cocoa, cashews, or spices from Nigeria has no reliable way to tell a real, capable exporter from a reseller with no stock, no certifications, and no shipping track record.",
    insight:
      "Trust, not catalog size, is the actual product in cross-border commodity trade — a buyer will pay more and move faster for an exporter whose verification tier is visible upfront than for the cheapest unverified listing on an open board.",
    strategy:
      "Built trust as a first-class, visible system rather than a one-time onboarding checkbox: every exporter sits in one of four tiers (Bronze, Silver, Gold, Platinum) shown directly on their profile, with buyers able to filter and sort by tier before ever opening an RFQ.",
    process:
      "Designed and built a structured sourcing workflow — Search & Verify, Submit RFQ, Negotiate & Contract, Inspect & Ship — covering commodity categories from oilseeds and nuts to cocoa, spices, and dried fruit, with third-party inspection (SGS, Bureau Veritas) built into the shipping stage rather than left to buyer and seller to arrange independently.",
    solution:
      "A live B2B marketplace where buyers search a verified exporter directory by trust tier and commodity, submit a structured RFQ instead of a cold email, negotiate and contract on-platform, and ship with independent inspection built into the process.",
    measurableOutcomes: [
      {
        metric: "480+",
        label: "Verified Exporters",
        evidenceNote: "Across 4 trust tiers",
      },
      {
        metric: "35",
        label: "Commodity Categories",
        evidenceNote: "Oilseeds to dried fruit",
      },
      {
        metric: "62",
        label: "Destination Countries",
        evidenceNote: "Buyers sourcing from Nigeria",
      },
    ],
    techStack: ["B2B Marketplace", "4-Tier Verification System", "Structured RFQ Workflow"],
    featured: true,
    status: "published",
    clientApprovalRecorded: true,
    publishedDate: "2026-10-02",
  },
];

export const ACTIVE_PROJECTS: Project[] = [
  {
    id: "proj-001",
    code: "NDH-2026-089",
    title: "KoboPay Global Web App & Edge API Re-Architecture",
    organizationId: "org-kobopay",
    organizationName: "KoboPay Global Inc.",
    department: "web_app_development",
    assignedPMId: "pm-01",
    assignedPMName: "NDH PM Team",
    assignedPMAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    status: "active_sprint",
    healthScore: "healthy",
    progressPercentage: 68,
    startDate: "2026-08-15",
    targetEndDate: "2026-10-30",
    totalClientBudgetUSD: 28500,
    totalClientBudgetNGN: 42750000,
    totalTalentCostUSD: 11400,
    grossMarginPercentage: 60.0,
    currency: "USD",
    milestones: [
      {
        id: "ms-01",
        title: "Milestone 1: Architectural Blueprint & Edge API Specification",
        description:
          "Complete OpenAPI spec, Cloudflare worker topology, and security threat model.",
        department: "web_app_development",
        dueDate: "2026-09-01",
        status: "approved",
        clientCostUSD: 9500,
        clientCostNGN: 14250000,
        talentAllocationUSD: 3800,
        assignedTalentId: "tal-001",
        assignedTalentPseudonym: "Architect-Alpha",
        qaScore: 5.0,
        deliverableFileCount: 4,
        latestDeliverableVersion: "v2.1",
      },
      {
        id: "ms-02",
        title: "Milestone 2: High-Performance Frontend & Biometric KYC Flow",
        description:
          "React 19 implementation, non-blocking KYC verification, and transaction state engine.",
        department: "web_app_development",
        dueDate: "2026-10-05",
        status: "in_client_review",
        clientCostUSD: 11000,
        clientCostNGN: 16500000,
        talentAllocationUSD: 4400,
        assignedTalentId: "tal-001",
        assignedTalentPseudonym: "Architect-Alpha",
        qaScore: 4.95,
        deliverableFileCount: 6,
        latestDeliverableVersion: "v2.0",
      },
      {
        id: "ms-03",
        title: "Milestone 3: Dual-Gateway Settlement Engine & Pen-Testing",
        description:
          "Paystack/NIBSS automated routing, error recovery queues, and dark-launch stress tests.",
        department: "web_app_development",
        dueDate: "2026-10-30",
        status: "in_progress",
        clientCostUSD: 8000,
        clientCostNGN: 12000000,
        talentAllocationUSD: 3200,
        assignedTalentId: "tal-011",
        assignedTalentPseudonym: "Cloud-Sentinel",
        deliverableFileCount: 0,
      },
    ],
    unreadClientMessagesCount: 1,
    unreadTalentMessagesCount: 0,
    ndaStatus: "executed",
    lastActivity: "12 minutes ago",
  },
  {
    id: "proj-002",
    code: "NDH-2026-094",
    title: "Helios AgriTech Supply Chain Automation & SMS Dispatcher",
    organizationId: "org-helios",
    organizationName: "Helios AgriTech Ltd.",
    department: "ai_automation",
    assignedPMId: "pm-02",
    assignedPMName: "NDH PM Team",
    assignedPMAvatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    status: "qa_review",
    healthScore: "healthy",
    progressPercentage: 85,
    startDate: "2026-08-01",
    targetEndDate: "2026-10-15",
    totalClientBudgetUSD: 24000,
    totalClientBudgetNGN: 36000000,
    totalTalentCostUSD: 9600,
    grossMarginPercentage: 60.0,
    currency: "NGN",
    milestones: [
      {
        id: "ms-11",
        title: "Milestone 1: n8n Workflow Automation Architecture",
        description:
          "Automated grain weigh-bridge data ingestion and multi-point notification pipelines.",
        department: "ai_automation",
        dueDate: "2026-08-25",
        status: "approved",
        clientCostUSD: 8000,
        clientCostNGN: 12000000,
        talentAllocationUSD: 3200,
        assignedTalentId: "tal-003",
        assignedTalentPseudonym: "Neural-Craft",
        qaScore: 4.9,
        deliverableFileCount: 3,
        latestDeliverableVersion: "v1.4",
      },
      {
        id: "ms-12",
        title: "Milestone 2: SMS Bot Review & Route Optimization",
        description: "Twilio SMS/WhatsApp integration and automated logistics dispatch queues.",
        department: "ai_automation",
        dueDate: "2026-09-30",
        status: "in_qa",
        clientCostUSD: 16000,
        clientCostNGN: 24000000,
        talentAllocationUSD: 6400,
        assignedTalentId: "tal-003",
        assignedTalentPseudonym: "Neural-Craft",
        deliverableFileCount: 5,
        latestDeliverableVersion: "v2.1",
      },
    ],
    unreadClientMessagesCount: 0,
    unreadTalentMessagesCount: 2,
    ndaStatus: "executed",
    lastActivity: "45 minutes ago",
  },
  {
    id: "proj-003",
    code: "NDH-2026-101",
    title: "DiasporaDirect Sovereign Investor Portal & Safe Payment Vault",
    organizationId: "org-diaspora",
    organizationName: "DiasporaDirect Diaspora Services",
    department: "brand_strategy",
    assignedPMId: "pm-01",
    assignedPMName: "NDH PM Team",
    assignedPMAvatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    status: "proposal_review",
    healthScore: "needs_attention",
    healthReason: "Client requested custom safe payment verification clause in Section 4.2",
    progressPercentage: 25,
    startDate: "2026-09-10",
    targetEndDate: "2026-11-20",
    totalClientBudgetUSD: 36000,
    totalClientBudgetNGN: 54000000,
    totalTalentCostUSD: 13500,
    grossMarginPercentage: 62.5,
    currency: "USD",
    milestones: [
      {
        id: "ms-21",
        title: "Milestone 1: Brand System & Investor Deck",
        description: "Sovereign design tokens, investor presentation, and luxury asset guidelines.",
        department: "brand_strategy",
        dueDate: "2026-10-10",
        status: "in_progress",
        clientCostUSD: 14000,
        clientCostNGN: 21000000,
        talentAllocationUSD: 5200,
        assignedTalentId: "tal-004",
        assignedTalentPseudonym: "Brand-Vanguard",
        deliverableFileCount: 2,
      },
      {
        id: "ms-22",
        title: "Milestone 2: Safe Payment Portal UI/UX Prototypes",
        description:
          "High-fidelity Figma prototypes for tokenized asset ownership and legal vault.",
        department: "ui_ux_design",
        dueDate: "2026-11-01",
        status: "pending",
        clientCostUSD: 22000,
        clientCostNGN: 33000000,
        talentAllocationUSD: 8300,
        assignedTalentId: "tal-002",
        assignedTalentPseudonym: "Pixel-Prime",
        deliverableFileCount: 0,
      },
    ],
    unreadClientMessagesCount: 2,
    unreadTalentMessagesCount: 1,
    ndaStatus: "executed",
    lastActivity: "2 hours ago",
  },
];

export const INCOMING_LEADS: Lead[] = [
  {
    id: "lead-101",
    createdAt: "2026-09-28T14:22:00Z",
    companyName: "Savannah Health Technologies",
    contactName: "Dr. Chinedu Eze",
    contactEmail: "chinedu@savannahhealth.io",
    contactPhone: "+234 803 555 0192",
    country: "Nigeria & Kenya",
    department: "web_app_development",
    budgetRange: "$25,000 - $50,000",
    timeline: "8 - 12 Weeks",
    projectOverview:
      "We need a complete re-architecture of our clinical laboratory diagnostic reporting platform. Must comply with NDPR and international HIPAA standards.",
    ndaRequested: true,
    score: 94,
    qualificationStage: "inbox",
    source: "Organic Search",
  },
  {
    id: "lead-102",
    createdAt: "2026-09-27T09:15:00Z",
    companyName: "Verve Luxury Hospitality Group",
    contactName: "Genevieve Bouvier",
    contactEmail: "g.bouvier@vervegroup.com",
    country: "United Kingdom",
    department: "brand_strategy",
    budgetRange: "$15,000 - $30,000",
    timeline: "6 Weeks",
    projectOverview:
      "Comprehensive brand identity, packaging, and digital reservation experience for a new luxury boutique resort opening in Zanzibar.",
    ndaRequested: false,
    score: 88,
    qualificationStage: "qualified",
    assignedPMId: "pm-01",
    assignedPMName: "NDH PM Team",
    source: "Clutch",
  },
  {
    id: "lead-103",
    createdAt: "2026-09-25T17:40:00Z",
    companyName: "Apex Commodities Exchange",
    contactName: "Alhaji Mansur Bello",
    contactEmail: "m.bello@apexcommodities.ng",
    country: "Nigeria",
    department: "ai_automation",
    budgetRange: "$40,000 - $75,000",
    timeline: "12 Weeks",
    projectOverview:
      "Automated agricultural price prediction engine and warehouse receipt verification using autonomous agent pipelines.",
    ndaRequested: true,
    score: 96,
    qualificationStage: "proposal_drafted",
    assignedPMId: "pm-02",
    assignedPMName: "NDH PM Team",
    source: "NDH Academy Referral",
  },
];

export const FINANCIAL_INVOICES: FinancialInvoice[] = [
  {
    id: "inv-8901",
    invoiceNumber: "NDH-INV-2026-0089-A",
    projectId: "proj-001",
    projectTitle: "KoboPay Global Web App & Edge API",
    organizationName: "KoboPay Global Inc.",
    amountUSD: 9500,
    amountNGN: 14250000,
    currency: "USD",
    status: "paid",
    dueDate: "2026-09-05",
    paidDate: "2026-09-03",
    paymentGateway: "Stripe",
    milestoneTitle: "Milestone 1: Architectural Blueprint",
  },
  {
    id: "inv-8902",
    invoiceNumber: "NDH-INV-2026-0089-B",
    projectId: "proj-001",
    projectTitle: "KoboPay Global Web App & Edge API",
    organizationName: "KoboPay Global Inc.",
    amountUSD: 11000,
    amountNGN: 16500000,
    currency: "USD",
    status: "issued",
    dueDate: "2026-10-12",
    paymentGateway: "Paystack",
    milestoneTitle: "Milestone 2: High-Performance Frontend & Biometric KYC",
  },
  {
    id: "inv-9401",
    invoiceNumber: "NDH-INV-2026-0094-A",
    projectId: "proj-002",
    projectTitle: "Helios AgriTech Supply Chain Automation",
    organizationName: "Helios AgriTech Ltd.",
    amountUSD: 8000,
    amountNGN: 12000000,
    currency: "NGN",
    status: "paid",
    dueDate: "2026-08-30",
    paidDate: "2026-08-28",
    paymentGateway: "Direct Wire (Escrow)",
    milestoneTitle: "Milestone 1: n8n Workflow Automation Architecture",
  },
  {
    id: "inv-9402",
    invoiceNumber: "NDH-INV-2026-0094-B",
    projectId: "proj-002",
    projectTitle: "Helios AgriTech Supply Chain Automation",
    organizationName: "Helios AgriTech Ltd.",
    amountUSD: 16000,
    amountNGN: 24000000,
    currency: "NGN",
    status: "draft",
    dueDate: "2026-10-20",
    paymentGateway: "Paystack",
    milestoneTitle: "Milestone 2: SMS Bot Review & Route Optimization",
  },
];

export const TALENT_PAYOUT_BATCHES: TalentPayoutBatch[] = [
  {
    id: "payout-2026-w39",
    batchNumber: "NDH-PAY-2026-W39",
    weekEnding: "2026-09-27",
    totalAmountUSD: 18450,
    totalAmountNGN: 27675000,
    talentsCount: 8,
    status: "approved",
    primaryApproverName: "Finance Admin",
    secondaryApproverName: "Managing Director",
    payoutMethod: "Nigerian Bank Settlement (NIBSS)",
    auditHash: "0x8f2a91b34cde7890fe45b0a394c8e7629bcae512",
  },
  {
    id: "payout-2026-w40",
    batchNumber: "NDH-PAY-2026-W40",
    weekEnding: "2026-10-04",
    totalAmountUSD: 24600,
    totalAmountNGN: 36900000,
    talentsCount: 11,
    status: "pending_dual_approval",
    primaryApproverName: "Finance Admin",
    payoutMethod: "Nigerian Bank Settlement (NIBSS)",
    auditHash: "0x3c7e92fa10bb4560ea91d120489cf88301abcd74",
  },
];

export const SECURITY_AUDIT_LOGS: SecurityAuditLog[] = [
  {
    id: "audit-901",
    timestamp: "2026-09-29T07:45:12Z",
    actorName: "Finance Admin",
    actorRole: "finance_admin",
    action: "Dual-Approval Initiated for Payout Batch NDH-PAY-2026-W40 (₦36,900,000 / $24,600)",
    targetEntity: "FinancePayoutBatch::payout-2026-w40",
    ipAddress: "102.89.44.18 (Lagos, Nigeria)",
    location: "Victoria Island, Lagos",
    severity: "medium",
  },
  {
    id: "audit-902",
    timestamp: "2026-09-29T06:12:08Z",
    actorName: "Project Manager",
    actorRole: "project_manager",
    action: "QA Gate Approved: Milestone 2 Deliverable v2.0 (KoboPay Global)",
    targetEntity: "Deliverable::ms-02-v2",
    ipAddress: "197.210.78.92 (Abuja, Nigeria)",
    location: "Maitama, Abuja",
    severity: "low",
  },
  {
    id: "audit-903",
    timestamp: "2026-09-28T19:30:44Z",
    actorName: "System Security Sentinel",
    actorRole: "super_admin",
    action:
      "Access Boundary Check: Blocked talent direct message payload containing external email string",
    targetEntity: "CommunicationFirewall::sandbox",
    ipAddress: "127.0.0.1 (Internal Gateway)",
    location: "Internal Edge Node",
    severity: "critical",
  },
  {
    id: "audit-904",
    timestamp: "2026-09-28T16:05:22Z",
    actorName: "Super Admin",
    actorRole: "super_admin",
    action: "Case Study Approved & Published: KoboPay Global Cross-Border Case Study",
    targetEntity: "CMSCaseStudy::cs-001",
    ipAddress: "102.89.22.105 (Lagos, Nigeria)",
    location: "Ikoyi, Lagos",
    severity: "low",
  },
];
