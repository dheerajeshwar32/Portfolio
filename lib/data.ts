export const NAV_TABS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export interface CaseStudy {
  challenge: string;
  architecture: {
    title: string;
    description: string;
  }[];
  technicalHighlights: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  outcomes: string[];
}

export interface Project {
  slug: string;
  hasCaseStudy?: boolean;
  headline: string;
  excerpt: string;
  fullDescription: string;
  tools: string[];
  cover: string;
  tag: string;
  githubUrl?: string;
  liveUrl?: string;
  caseStudy?: CaseStudy;
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  location: string;
  certificateUrl?: string;
  points: string[];
  accent: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  grade: string;
  period: string;
  location: string;
  isPursuing?: boolean;
}

export interface CertificationItem {
  title: string;
  org: string;
  id: string;
  url?: string;
}

export const projects: Project[] = [
  {
    slug: "perfectbyte",
    hasCaseStudy: true,
    headline: "PerfectByte — Local-First File Compression",
    excerpt: "Zero-server file compression suite across 4 image codecs & PDFs hitting a 98.8% decimal byte ceiling entirely on-device.",
    fullDescription: "A zero-server compression and media optimization suite engineered with React, TypeScript, Vite, and WebAssembly across 4 image codecs (WebP, JPEG, PNG, AVIF) & PDFs. Uses a two-stage binary search targeting a 98.8% decimal byte ceiling with 0 bytes uploaded, backed by a bounded 4-way concurrent pipeline with JSZip export, Service Worker precaching (up to 5 MB WASM assets), a 4x magnifier loupe, and a rate-limited serverless Google Gemini API proxy.",
    tools: ["React", "TypeScript", "Vite", "WebAssembly", "Web Workers", "Gemini API", "Upstash Redis", "Tailwind CSS"],
    cover: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80",
    tag: "Web Architecture",
    githubUrl: "https://github.com/dheerajeshwar32/PerfectByte",
    liveUrl: "https://perfectbyte.vercel.app",
    caseStudy: {
      challenge: "Users frequently need to submit documents and images under strict file-size limits for government, university, and employment portals enforcing decimal limits (N × 1,000 bytes). Conventional utilities upload private documents to remote cloud servers, causing privacy leaks and round-trip latency.",
      architecture: [
        {
          title: "In-Browser WebAssembly Codec Pipeline",
          description: "Runs native C/Rust encoders compiled to WebAssembly (@jsquash/webp, @jsquash/jpeg, @jsquash/png, @jsquash/avif) and local PDF engines directly inside the browser with zero bytes leaving the device."
        },
        {
          title: "Two-Stage Binary Search & 98.8% Decimal Ceiling",
          description: "Implements a logarithmic binary-search quality heuristic targeting 98.8% of the user's decimal byte budget, paired with an untouched bypass guard and adaptive resolution scaling (0.85 down to 0.15)."
        },
        {
          title: "Bounded 4-Way Concurrent Batch & PWA Cache",
          description: "Orchestrates a 4-way concurrent processing queue with client-side JSZip export and Workbox Service Worker precaching up to 5 MB of WASM payloads for seamless offline execution."
        },
        {
          title: "Rate-Limited Gemini Command Center & 4x Loupe",
          description: "Deploys a Vercel serverless Gemini API proxy mapping natural-language intents to 4 automated compression workflows under a 5 req/min Upstash Redis sliding-window limit, alongside an interactive 4x magnifier loupe."
        }
      ],
      technicalHighlights: [
        "100% local-first execution across 4 WASM image codecs & PDFs with 0 bytes uploaded",
        "Bounded 4-way concurrent pipeline with JSZip batch export and up to 5 MB Service Worker WASM precaching",
        "Interactive 4x zoom magnifier loupe, +/- KB target stepper, and live decimal byte-meter UI",
        "Serverless Gemini API proxy (gemini-3.5-flash) with 4 tool declarations & 5 req/min Upstash Redis rate limit",
        "Lighthouse SEO & agentic discovery optimization (route splitting, llms.txt, .well-known/ai-catalog.json)"
      ],
      metrics: [
        { label: "Data Uploaded", value: "0 Bytes (Local)" },
        { label: "Decimal Ceiling", value: "98.8% Safety Cap" },
        { label: "Worker Pool", value: "4-Way Bounded" },
        { label: "AI Rate Limit", value: "5 req/min (Redis)" }
      ],
      outcomes: [
        "Eliminated cloud storage & egress costs completely through pure client-side WASM compute.",
        "Achieved deterministic decimal compliance across government & portal uploads with offline PWA readiness.",
        "Delivered 4-tier cosmic dark mode, mobile viewport responsiveness, and Enterprise Privacy Policy UX."
      ]
    }
  },
  {
    slug: "carbonroute",
    hasCaseStudy: true,
    headline: "CarbonRoute — Carbon-Aware LLM Router",
    excerpt: "Carbon-aware Gemini inference proxy routing across 5 global cloud regions via live grid telemetry and AWS ECS/Terraform.",
    fullDescription: "A carbon-aware AI inference gateway in Node.js and TypeScript that routes Google Gemini LLM workloads across 5 global cloud regions with automatic failover, cutting estimated carbon emissions by up to 92.7%. Features a continuous 3-objective simplex scheduler ingesting live Electricity Maps API telemetry under <200ms SLAs, Upstash Redis caching (sub-10ms, 100% emission-free hits), Infrastructure-as-Code via Terraform & Docker on AWS (VPC, ECR, ECS Fargate), OpenAPI 3.1 contracts, and 38 passing Vitest tests.",
    tools: ["TypeScript", "Node.js", "React", "AWS (ECS, ECR, VPC)", "Terraform", "Docker", "Upstash Redis", "Gemini API"],
    cover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    tag: "Systems / Edge Compute",
    githubUrl: "https://github.com/dheerajeshwar32/CarbonRoute",
    liveUrl: "https://carbon-route-alpha.vercel.app",
    caseStudy: {
      challenge: "Large Language Model inference carries large, geographically variable carbon intensity—fossil thermal grids emit up to 10x more gCO2e/kWh than renewable hydro/wind hubs. Conventional API gateways route purely on ping latency or price without real-time carbon awareness.",
      architecture: [
        {
          title: "Continuous 3-Objective Simplex Scheduler",
          description: "Evaluates 5 global cloud regions (Finland, Ireland, Netherlands, N. Virginia, Mumbai) using simplex-normalized carbon, cost, and latency weights rounded to 4-decimal precision under hard <200ms latency SLA bounds."
        },
        {
          title: "Mutex-Locked Grid Telemetry Worker",
          description: "Background worker continuously polls the Electricity Maps API with AbortSignal timeouts, atomically swapping in-memory regional carbon snapshots (gCO2e/kWh) and fallback states."
        },
        {
          title: "Zero-Emission Upstash Redis Edge Cache",
          description: "Intercepts repeated prompts in distributed Redis / LRU memory caches, serving hits in under 10ms with 0g CO2e emissions and 100% token savings."
        },
        {
          title: "AWS ECS/Terraform & Nordic Observatory UI",
          description: "Containerized Express gateway provisioned with Terraform across AWS VPC, ECR, and ECS Fargate (plus Render production deployment), paired with a React 19 Nordic Observatory telemetry console and OpenAPI 3.1 spec."
        }
      ],
      technicalHighlights: [
        "Cuts estimated inference emissions by up to 92.7% across 5 global cloud regions with automatic failover",
        "Infrastructure-as-Code provisioning across AWS VPC, ECR, and ECS Fargate using Terraform & Docker",
        "Strict <200ms SLA enforcement with HTTP 422 relaxation diagnostics and model-aware Gemini thinkingLevel routing",
        "Sub-10ms Upstash Redis cache hits delivering 100% emission-free responses",
        "Verified by 38 unit and integration test cases across 4 Vitest suites and Zod schema validation"
      ],
      metrics: [
        { label: "Emission Savings", value: "Up to 92.7%" },
        { label: "Cache Hit Speed", value: "Sub-10ms (0g CO2)" },
        { label: "Cloud Infra", value: "AWS ECS / Terraform" },
        { label: "Test Coverage", value: "38 / 38 (Vitest)" }
      ],
      outcomes: [
        "Reduced estimated inference emissions up to 92.7% vs. baseline coal-heavy regions within a 200ms SLA.",
        "Verified reliability with 38 Vitest unit/integration tests and machine-readable OpenAPI 3.1 contracts.",
        "Shipped full-stack split architecture across Vercel (React 19 UI), Render, and AWS ECS/ECR."
      ]
    }
  },
  {
    slug: "kyc-job-skill-matching",
    hasCaseStudy: true,
    headline: "KYC — Edge AI Career & Skill Matcher",
    excerpt: "Privacy-first Edge AI career PWA ranking 174 vectorized profiles (55 roles) via 384-D client embeddings, VoiceInterview & CodeArena.",
    fullDescription: "A privacy-first Edge AI career intelligence PWA powered by React, Web Workers, and Transformers.js (Xenova/all-MiniLM-L6-v2), ranking top 9 role matches across 174 vectorized profiles (55 roles) using 384-D client-side embeddings with zero server-side inference. Features an adaptive Google Gemini API career coach generating 3-step roadmaps in 4 languages (English, Hindi, Telugu, Tamil), a multi-turn VoiceInterview studio (/api/interview), a sandboxed CodeArena verifier, and a 5-axis skill analytics dashboard with offline Guest Mode.",
    tools: ["React", "Transformers.js", "Web Workers", "Gemini API", "Firebase", "Tailwind CSS"],
    cover: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=800&q=80",
    tag: "AI / Edge ML",
    githubUrl: "https://github.com/dheerajeshwar32/CodePerfect",
    liveUrl: "https://code-perfect-innohack.vercel.app",
    caseStudy: {
      challenge: "Recruiting platforms force candidates to upload private resumes to remote servers and rely on brittle keyword matching. Applicants also lack private environments to validate technical skills via live coding or realistic multi-turn voice interviews.",
      architecture: [
        {
          title: "384-D MiniLM Web Worker Matching Engine",
          description: "Executes quantized Xenova/all-MiniLM-L6-v2 inside a dedicated Web Worker, mapping resumes and 174 vectorized job profiles across 55 unique roles into 384-dimensional vectors to rank the top 9 matches strictly on-device."
        },
        {
          title: "Multi-Turn VoiceInterview Studio",
          description: "Built an adaptive 3-round conversational interview studio backed by /api/interview and browser Web Speech API synthesis with offline rubric scoring and automatic competency persistence."
        },
        {
          title: "Sandboxed CodeArena & 5-Axis Radar Analytics",
          description: "Integrated live role-tailored coding challenges executed safely in an isolated sandbox alongside a 5-axis Recharts skill radar dashboard backed by IndexedDB (Dexie)."
        },
        {
          title: "Multilingual Gemini API Career Coach",
          description: "Streams personalized 3-step upskilling roadmaps with automatic Gemini model fallback and full internationalization across 4 languages (English, Hindi, Telugu, Tamil)."
        }
      ],
      technicalHighlights: [
        "Ranks top 9 role matches across 174 vectorized profiles (55 roles) via 384-D in-browser cosine similarity",
        "Zero server-side resume inference; offline-first IndexedDB persistence and Guest Mode support",
        "Adaptive multi-turn VoiceInterview Studio (/api/interview) paired with sandboxed CodeArena coding verification",
        "Multilingual UI and Gemini career coach localized across English, Hindi, Telugu, and Tamil (i18next)",
        "Warm Champagne Ivory & Velvet Aubergine design system using TopLayerDialog semantics and llms.txt"
      ],
      metrics: [
        { label: "Role Corpus", value: "174 Profiles / 55 Roles" },
        { label: "Vector Space", value: "384-D MiniLM" },
        { label: "Localization", value: "4 Languages (PWA)" },
        { label: "Live Verification", value: "Voice + CodeArena" }
      ],
      outcomes: [
        "Built at InnoHack 2.0 (VIT Vellore) and continuously evolved into a full Edge-AI career preparation suite.",
        "Eliminated resume data exfiltration completely via local WASM vector embeddings and Web Workers.",
        "Deployed production React 19 + Vercel serverless experience with Firebase Google Auth and Guest Mode."
      ]
    }
  },
  {
    slug: "vital",
    hasCaseStudy: true,
    headline: "VITAL — National Organ Transplant & Allocation Engine",
    excerpt: "Organ/kidney transplant allocation and matching database system featuring automated compatibility scoring, triggers, and clinical telemetry.",
    fullDescription: "An enterprise clinical database engine engineered with Oracle 19c PL/SQL for kidney and organ transplant allocation. Implements automated compatibility scoring, triggers, stored procedures, cursors, and strict ACID relational integrity paired with an interactive frontend interface.",
    tools: ["Oracle SQL", "PL/SQL", "React", "TypeScript", "Tailwind CSS"],
    cover: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80",
    tag: "Database / Clinical Systems",
    githubUrl: "https://github.com/dheerajeshwar32/VITAL",
    liveUrl: "https://dheerajeshwar32.github.io/VITAL/",
    caseStudy: {
      challenge: "Kidney allocation requires rigorous mathematical precision, zero organ wastage, and absolute clinical transparency. A single concurrency glitch, double allocation, or Cold Ischemia Time expiration can result in organ loss or patient fatality. Traditional systems often rely on application-tier logic rather than atomic, ACID-compliant database guarantees.",
      architecture: [
        {
          title: "Strict 3NF Relational Data Architecture",
          description: "Engineered on Oracle 19c normalized strictly to Third Normal Form (3NF). Implements schema check constraints ('CHECK (organ_type = 'KIDNEY')') that physically block non-renal organ hallucinations at the storage layer."
        },
        {
          title: "Multi-Variable Clinical Compatibility Scoring",
          description: "Automated PL/SQL scoring algorithm evaluating HLA 6-antigen matching (A, B, DR loci), ABO blood group compatibility, recipient Panel Reactive Antibodies (PRA), waiting time seniority, and pediatric urgency."
        },
        {
          title: "Active Cold Ischemia Time (CIT) Telemetry",
          description: "Maintains a live countdown tracking organ viability against a strict 36-hour clinical ceiling, continuously elevating priority weights as the preservation window advances."
        },
        {
          title: "Autonomous PL/SQL Triggers & Serializable Transactions",
          description: "Enforces zero double-allocation guarantees, cross-match verification, and audit logging via row-level locks under SERIALIZABLE transaction isolation."
        }
      ],
      technicalHighlights: [
        "100% database-enforced integrity: clinical rules execute in Oracle PL/SQL, never solely in frontend code",
        "Zero double-allocation guarantee backed by SERIALIZABLE transactions and row locks",
        "Real-time HLA-A, HLA-B, HLA-DR 6-antigen matching and strict ABO blood compatibility matrix",
        "Active Cold Ischemia Time decay countdown with dynamic urgency recalculation",
        "Interactive React 18 clinical dashboard displaying real-time donor-recipient matches and radar telemetry"
      ],
      metrics: [
        { label: "Normal Form", value: "Strict 3NF" },
        { label: "Double Allocations", value: "0 (Guaranteed)" },
        { label: "Max CIT Ceiling", value: "24.0 Hours" },
        { label: "Transaction Isolation", value: "SERIALIZABLE" }
      ],
      outcomes: [
        "Successfully scored and ranked donor-recipient allocations with 100% clinical rubric compliance.",
        "Prevented all race conditions and allocation collisions under high concurrent transaction loads.",
        "Deployed public interactive clinical telemetry portal to GitHub Pages."
      ]
    }
  },
  {
    slug: "simmer",
    hasCaseStudy: true,
    headline: "Simmer — Custom LLVM Optimizing Compiler",
    excerpt: "Custom optimizing programming language compiler that translates source code into ASTs, LLVM IR, native machine object code (.o), and JIT execution outputs.",
    fullDescription: "A high-performance domain-specific language compiler featuring a hand-rolled recursive-descent frontend and an industrial LLVM backend via llvmlite. Translates high-level scripts into ASTs, optimized LLVM IR, native machine object code, and JIT execution, paired with an interactive web playground.",
    tools: ["Python", "LLVM", "Compiler Design", "AST", "React", "Vite"],
    cover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    tag: "Compilers / Systems",
    githubUrl: "https://github.com/dheerajeshwar32/Simmer",
    liveUrl: "https://simmer-6v9k.onrender.com/",
    caseStudy: {
      challenge: "Academic compiler projects routinely suffer from two critical limitations: relying on automated parser generators (Flex/Bison) that obscure the mechanics of tokenization and recursive parsing, or stopping at an Abstract Syntax Tree interpreter without ever producing native machine binaries for physical CPUs.",
      architecture: [
        {
          title: "100% Hand-Rolled Recursive-Descent Frontend",
          description: "Custom lexer, recursive-descent parser, AST node definitions, and symbol-table semantic analyzer constructed from scratch without any external parser generator dependencies."
        },
        {
          title: "Multi-Pass Symbol-Table Semantic Analysis",
          description: "Enforces lexical scope rules, detects duplicate variable declarations, verifies type consistency, and flags undeclared identifiers prior to code generation."
        },
        {
          title: "Strongly-Typed LLVM IR Codegen",
          description: "Transforms AST nodes into strongly-typed 32-bit LLVM Intermediate Representation, emitting proper alloca, load/store instructions, basic blocks, and conditional branching."
        },
        {
          title: "LLVM PassBuilder -O3 Optimization Pipeline",
          description: "Executes modern LLVM optimization passes to perform constant folding, dead code elimination, loop unrolling, and instruction reduction."
        },
        {
          title: "Dual JIT & AOT Native Compilation",
          description: "Provides instant in-memory Just-In-Time execution as well as Ahead-Of-Time compilation emitting physical assembly (.s) and native machine object (.o) binaries for x86_64 and ARM64."
        }
      ],
      technicalHighlights: [
        "Zero parser generators: transparent lexical tokenization and recursive-descent parsing with operator precedence",
        "Production LLVM backend via llvmlite producing valid, verifiable bitcode",
        "LLVM PassBuilder optimization pipeline running at speed_level=3 (-O3)",
        "Emits physical .s assembly and .o object files linkable with standard C runtimes (libc/printf)",
        "Full web dashboard with interactive code editor, AST tree visualization, LLVM IR inspector, and JIT terminal"
      ],
      metrics: [
        { label: "Test Suite Pass", value: "30 / 30 (100%)" },
        { label: "Optimization Level", value: "LLVM -O3" },
        { label: "Target Architectures", value: "x86_64 / ARM64" },
        { label: "Parser Generators", value: "0 (Hand-Rolled)" }
      ],
      outcomes: [
        "Validated across 13 diverse benchmark programs demonstrating arithmetic, nested loops, conditional branches, and function calls.",
        "Compiled high-level scripts into native machine code executing directly on physical hardware.",
        "Deployed interactive web compiler playground to Render with live Monaco editor and JIT runner."
      ]
    }
  },
  {
    slug: "vaultfs",
    hasCaseStudy: true,
    headline: "VaultFS — Virtual File System & Visual Workbench",
    excerpt: "Persistent virtual file system stored in a binary disk-image file with real-time block matrix visualization and multi-strategy allocation.",
    fullDescription: "A kernel-grade virtual file system stored in a persistent binary disk-image file. Simulates Contiguous, Linked, and Indexed allocation, external vs internal fragmentation, seek distance dynamics, live disk defragmentation, fault injection, and automated fsck repairs with an interactive browser terminal.",
    tools: ["Python", "FastAPI", "WebSockets", "React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
    cover: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    tag: "Operating Systems / Storage",
    githubUrl: "https://github.com/dheerajeshwar32/VaultFS",
    liveUrl: "https://vaultfs.onrender.com/",
    caseStudy: {
      challenge: "Operating systems courses typically teach file system implementation conceptually through slides. Students rarely experience physical sector mutations, observe how external fragmentation empirically blocks contiguous allocation, or understand how fsck reconstructs corrupted disk metadata from inode ground truth.",
      architecture: [
        {
          title: "Standardized Binary Disk Geometry",
          description: "Formats a persistent 131,072-byte (128 KB) raw disk image (disk.img) partitioned into 256 sectors of 512 bytes each: Superblock (Sector 0), Free-Space Bitmap (Sector 1), Inode Table (Sectors 2..9, 64 inodes), and Data/Index Sectors (Sectors 10..255)."
        },
        {
          title: "Side-by-Side Allocation Strategies",
          description: "Contiguous (0) for direct O(1) block addressing with external fragmentation detection, Linked (1) for tail-pointer chains (<i at bytes 508..512) eliminating external fragmentation, and Indexed (2) with dedicated index blocks packing 256 16-bit pointers (<256h>)."
        },
        {
          title: "Live Defragmentation Engine",
          description: "Sequentially compacts allocated sectors, updates pointer chains, and consolidates all free sectors into a single continuous extent."
        },
        {
          title: "Fault Injection & Automated fsck Healing",
          description: "Injects bitmap leaks, orphan allocations, and superblock counter drift, then verifies and heals disk consistency via ground-truth inode traversal."
        },
        {
          title: "Obsidian Telemetry Workbench",
          description: "React 18 frontend featuring an interactive 16x16 sector matrix with live Hex/ASCII sector drawer, animated SVG Bezier pointer overlay, full web terminal, and 3-way comparative benchmark lab."
        }
      ],
      technicalHighlights: [
        "True binary persistence: seeks and mutates physical sectors inside disk.img using Python struct (zero in-memory illusions)",
        "Empirical ExternalFragmentationError raised in real-time when no contiguous block extent satisfies allocation requests",
        "Animated SVG Bezier pointer overlay tracing file block chains across the 16x16 sector grid",
        "Autonomous defragmenter reducing external fragmentation to 0.0% and minimizing head seek distances",
        "Complete interactive web terminal supporting ls, stat, cat, touch, mkdir, rm, df, age, defrag, corrupt, and fsck"
      ],
      metrics: [
        { label: "Disk Volume", value: "128 KB (256 Sectors)" },
        { label: "Sector Size", value: "512 Bytes" },
        { label: "Automated Tests", value: "14 / 14 Passing" },
        { label: "Defrag Fragmentation", value: "0.0% (Post-Run)" }
      ],
      outcomes: [
        "Validated 14 pytest unit tests covering contiguous fit, linked chains, indexed tables, defrag, and fsck in < 2.5s.",
        "Mathematically evaluated 3-way storage trade-offs across execution time, fragmentation, and head seek dynamics.",
        "Deployed turnkey web telemetry workbench and terminal to production on Render."
      ]
    }
  },
  {
    slug: "estora",
    hasCaseStudy: true,
    headline: "Estora — AI-Powered Real Estate Platform",
    excerpt: "Luxury Royal Navy & Gold AI real estate discovery platform featuring Gemini search, 14 lazy route chunks, and paginated Firestore.",
    fullDescription: "A high-performance luxury real estate discovery platform styled in a Royal Navy Blue & Champagne Gold visual system, built with React 19, Vite, Firebase/Firestore, and Tailwind CSS v4. Integrates a serverless Google Gemini API search assistant with 3-attempt exponential-backoff retries, 14 lazy-loaded route chunks, paginated Firestore queries (12/page), a 3-property side-by-side comparison matrix, realistic INR pricing telemetry, interactive Google Maps, and an authenticated broker Admin Dashboard.",
    tools: ["React", "Firebase", "Gemini API", "Serverless Functions", "Tailwind CSS", "Vite", "Framer Motion", "Vercel"],
    cover: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    tag: "AI / Web Platform",
    githubUrl: "https://github.com/dheerajeshwar32/Estora",
    liveUrl: "https://estora-realestate.vercel.app",
    caseStudy: {
      challenge: "Real estate portals often rely on rigid tabular search filters and ship monolithic JavaScript bundles that suffer from layout shifts and transient serverless AI API failures, while static listing cards block side-by-side comparison across INR pricing and mortgage terms.",
      architecture: [
        {
          title: "Resilient Gemini AI Search Pipeline",
          description: "Deploys a Vercel serverless API gateway (/api/ai-search) invoking Google's Gemini API with 3-attempt exponential-backoff retries to parse conversational buyer prompts into structured JSON filters."
        },
        {
          title: "14 Lazy-Loaded Routes & Paginated Firestore",
          description: "Code-splits 14 route chunks via React.lazy/Suspense and queries Firebase Firestore in cursor-based pages of 12 listings alongside 0 CLS and instant hero LCP performance tuning."
        },
        {
          title: "Side-by-Side 3-Property Comparison & EMI Matrix",
          description: "Engineered a 3-property comparison modal across carpet area, INR pricing, and luxury amenities paired with an interactive mortgage amortization calculator."
        },
        {
          title: "Royal Navy & Gold UI + Broker Admin Portal",
          description: "Styled in a Royal Navy Blue & Champagne Gold luxury design system with adaptive Google Maps integration, Framer Motion 3D physics, wishlist sync, and a secure Firebase Admin Dashboard."
        }
      ],
      technicalHighlights: [
        "3-attempt exponential-backoff retry pipeline hardening serverless Gemini AI natural-language search",
        "14 lazy-loaded Vite route chunks paired with cursor-paginated Firebase Firestore queries (12/page)",
        "0 Cumulative Layout Shift (CLS), instant Hero LCP optimization, and agentic discovery via llms-full.txt",
        "Royal Navy Blue & Champagne Gold luxury palette grounded in realistic INR regional metrics",
        "3-property side-by-side comparison matrix, EMI calculator, and authenticated Admin Dashboard"
      ],
      metrics: [
        { label: "Route Splitting", value: "14 Lazy Chunks" },
        { label: "AI Retry Policy", value: "3x Exp. Backoff" },
        { label: "Firestore Page", value: "12 Listings/Page" },
        { label: "Layout Stability", value: "0 CLS (Optimized)" }
      ],
      outcomes: [
        "Shipped as the 5-week AICTE Netmaxin Group Web Development Internship capstone project.",
        "Eliminated layout shifts and cut initial JS payload via Vite route code-splitting and non-blocking assets.",
        "Deployed to production on Vercel with zero-cache favicon headers and full SEO sitemap coverage."
      ]
    }
  },
  {
    slug: "healthos",
    headline: "healthOS Digital Dashboard",
    excerpt: "Web-based digital healthcare dashboard featuring Web Speech API voice logging and live metrics.",
    fullDescription: "Developed healthOS, a comprehensive web-based digital healthcare dashboard. Integrated Web Speech API for seamless, accessible voice logging and utilized Chart.js for rendering dynamic, real-time data visualizations.",
    tools: ["HTML5", "CSS3", "JavaScript", "Chart.js", "Web Speech API"],
    cover: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tag: "Frontend Application",
    githubUrl: "https://github.com/dheerajeshwar32/healthOS",
    liveUrl: "https://dheerajeshwar32.github.io/healthOS/"
  },
  {
    slug: "smart-city-traffic-analytics",
    headline: "Smart City Traffic Analytics (MPMC)",
    excerpt: "Arduino-based hardware prototype for multi-lane adaptive signal control.",
    fullDescription: "Engineered the C++ logic for multi-lane timing, handled circuit wiring, and implemented precise microcontroller hardware timer configurations for synchronous signal switching without thread blocking.",
    tools: ["Arduino", "C++", "Microcontrollers", "Hardware Architecture"],
    cover: "https://images.unsplash.com/photo-1494522855154-9297ac14b55f?w=800&q=80",
    tag: "Hardware / Core Systems",
    githubUrl: "https://github.com/dheerajeshwar32"
  },
  {
    slug: "edge-cloud-inference-scheduler",
    headline: "Edge-Cloud Inference Scheduler",
    excerpt: "Java-based algorithms for collaborative inference scheduling built for the ICPC Challenge.",
    fullDescription: "Iteratively optimized Java solutions for the edge-cloud collaborative scheduling problem during the ICPC Challenge powered by Huawei. Focused on low-latency resource allocation algorithms.",
    tools: ["Java", "Data Structures", "Algorithm Design"],
    cover: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    tag: "Algorithms",
    githubUrl: "https://github.com/dheerajeshwar32"
  }
];

export const featuredProjects = projects.slice(0, 3);
export const otherProjects = projects.slice(3);

export const skills: Record<string, string[]> = {
  Languages: ["C", "C++", "Java", "Python", "JavaScript (ES6+)", "TypeScript", "SQL"],
  "Web Technologies": ["React.js", "Next.js", "Node.js", "Express.js", "HTML5 / CSS3", "WebAssembly", "Web Workers", "Service Workers (PWA)"],
  "Cloud, DevOps & UI": ["AWS (ECS, ECR, VPC)", "Terraform", "Docker", "Tailwind CSS", "Framer Motion", "Vite", "Vercel", "Git & GitHub"],
  "Databases & Caching": ["Oracle SQL / PL-SQL", "MySQL", "MongoDB", "Firebase / Firestore", "Upstash Redis"],
  "AI & Edge Compute": ["OCI Generative AI", "Gemini API", "Transformers.js", "RAG & Vector Search", "Prompt Engineering"],
  "Academic Coursework": ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks", "Compiler Design", "Artificial Intelligence"],
};

export const experience: ExperienceItem[] = [
  {
    role: "Web Development Intern (5-Week Intensive)",
    org: "Netmaxin Group (AICTE Internship)",
    period: "Sep 2026 - Oct 2026",
    location: "Remote",
    certificateUrl: "https://drive.google.com/file/d/1up6XC5lNwqkDpkFUN6k4kQWClB-UTDuX/view?usp=sharing",
    points: [
      "Developed responsive, mobile-first web interfaces and modular component libraries using React.js, JavaScript, HTML5, CSS3, and Tailwind CSS.",
      "Integrated asynchronous RESTful APIs with 3-attempt exponential-backoff retries, implemented 14 lazy-loaded route chunks and paginated Firestore queries (12/page) via Vite bundling, and managed Git/GitHub workflows.",
      "Spearheaded the capstone development of Estora, an AI real estate platform featuring Google Gemini API search, 3-property side-by-side comparison, Firebase inventory management, and a secure Admin Dashboard.",
    ],
    accent: "#f59e0b",
  },
  {
    role: "Summer Industrial Training — Generative AI",
    org: "Oracle MyLearn (VIT BCSE399J)",
    period: "Jun 2026 - Jul 2026",
    location: "Online",
    certificateUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=7B2126EC6B5F86CE8B7B468F5845A682E7195E9FDEC54299A5C8D6F553258C29",
    points: [
      "Completed 50-day structured industrial training on LLM architectures, OCI Generative AI clusters, T-Few fine-tuning, Oracle Database 23ai vector search (HNSW/IVF), and RAG agents with LangChain.",
      "Passed the proctored Oracle 1Z0-1127-25 certification exam with 92%, earning Oracle Certified Professional status.",
    ],
    accent: "#ef4444",
  },
  {
    role: "Hackathon Participant (AI & ML Track)",
    org: "InnoHack 2.0 — VIT Vellore",
    period: "Aug 2026",
    location: "Vellore, India",
    certificateUrl: "https://innovation-vit-innohack-participants.web.app/verify/INOHAC260004441.4bdb2a7e923ed9b7",
    points: [
      "Built KYC, a privacy-first Edge AI career intelligence PWA ranking top 9 role matches across 174 vectorized profiles (55 roles) via 384-D Transformers.js embeddings.",
      "Added an adaptive Google Gemini API career coach across 4 languages alongside a multi-turn VoiceInterview Studio, sandboxed CodeArena verifier, and 5-axis skill radar dashboard.",
    ],
    accent: "#3b82f6",
  },
];

export const education: EducationItem[] = [
  {
    school: "Vellore Institute of Technology (VIT)",
    degree: "B.Tech in Computer Science & Engineering (Core)",
    grade: "8.88 CGPA",
    period: "Jul 2024 - 2028 (Expected)",
    location: "Vellore, Tamil Nadu",
    isPursuing: true,
  },
  {
    school: "Sri Chaitanya Junior College",
    degree: "Intermediate Education (MPC)",
    grade: "94.6%",
    period: "2022 - 2024",
    location: "Andhra Pradesh, India",
  },
  {
    school: "Aditya Talent School",
    degree: "Secondary Education (Class X)",
    grade: "93.33%",
    period: "2019 - 2022",
    location: "Andhra Pradesh, India",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "AWS Certified Cloud Practitioner",
    org: "Amazon Web Services (AWS)",
    id: "Validation: 8e72ef2d732b496c9470b912a8936385 · Nov 2026",
    url: "https://www.credly.com/badges/c6382f44-f9b0-4e88-a56e-f2a3aca67356/public_url",
  },
  {
    title: "OCI 2025 Certified Generative AI Professional",
    org: "Oracle",
    id: "ID: 329728285OCI25GAIOCP · Score: 92%",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=7B2126EC6B5F86CE8B7B468F5845A682E7195E9FDEC54299A5C8D6F553258C29",
  },
  {
    title: "Web Development Virtual Internship Certificate",
    org: "Netmaxin Group (AICTE)",
    id: "ID: NMX-1000017WD10212193675 · Oct 2026",
    url: "https://drive.google.com/file/d/1up6XC5lNwqkDpkFUN6k4kQWClB-UTDuX/view?usp=sharing",
  },
  {
    title: "Deloitte Technology Job Simulation",
    org: "Forage",
    id: "ID: uoD2eFweqoHbeQne8",
    url: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/udmxiyHeqYQLkTPvf_9PBTqmSxAf6zZTseP_6a3f35a39bd7724d459ee4d6_1782549561128_completion_certificate.pdf",
  },
  {
    title: "INNOHACK 2.0 Certificate of Participation",
    org: "Institution's Innovation Council, VIT Vellore",
    id: "ID: INOHAC260004441 · Aug 2026",
    url: "https://innovation-vit-innohack-participants.web.app/verify/INOHAC260004441.4bdb2a7e923ed9b7",
  },
  {
    title: "Software Test Engineer Certificate",
    org: "MSDE Skill India & NASSCOM",
    id: "Issued: Jul 2026",
  },
];
