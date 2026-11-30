/**
 * Portfolio Data Configuration - Mudita Purohit
 * Minimal, editorial portfolio structure optimized for clarity, typography, and whitespace.
 */

const base = import.meta.env.BASE_URL || '/';

export const personalInfo = {
  name: "Mudita Purohit",
  initials: "MP",
  roles: "WordPress Developer | Web Developer | AI/ML Enthusiast",
  headline: "Building Digital Experiences That Work.",
  tagline: "Specializing in modern WordPress architecture, custom WooCommerce plugins, and clean frontend engineering.",
  bio: "WordPress Developer with 1 year of professional experience building and maintaining responsive websites using WordPress, Divi, Elementor, and WooCommerce. Also brings an academic and project background in AI/ML, along with practical familiarity with generative AI tools and AI-assisted workflows.",
  email: "purohitmudita2@gmail.com",
  linkedin: "https://www.linkedin.com/in/mudita-purohit-082225238",
  github: "https://github.com/muditapurohit",
  location: "Jodhpur, Rajasthan, India",
  status: "Available for Projects & Full-time Roles",
  resumeUrl: `${base}resume.pdf`,
};

export const experience = [
  {
    company: "Digital Suncity",
    position: "WordPress Developer",
    period: "Oct 2025 – Present",
    location: "Agency",
    summary: "Develop and maintain WordPress websites using Divi and Elementor, customize functionality with PHP/JS/CSS, and support WooCommerce and performance improvements.",
    responsibilities: [
      "Develop and maintain WordPress websites using Divi and Elementor, with attention to responsive layouts and user experience.",
      "Customize website sections, pages, menus, forms, and styling using WordPress, HTML, CSS, JavaScript, and PHP as required.",
      "Work with WooCommerce, plugins, integrations, and custom functionality to meet project requirements.",
      "Support website content updates, troubleshooting, performance improvements, and basic on-page SEO tasks."
    ],
    technologies: ["WordPress", "Divi 4/5", "Elementor", "WooCommerce", "PHP", "JavaScript"]
  },
  {
    company: "Dream Team Technologies",
    position: "AI/ML Intern",
    period: "Apr 2025 – Jun 2025",
    location: "Internship",
    summary: "Built an AI-based startup scoring model using Python, Scikit-learn, and Pandas, evaluating 20+ business parameters.",
    responsibilities: [
      "Built an AI-based startup scoring model using Python, Scikit-learn, and Pandas.",
      "Evaluated 20+ business parameters to support startup funding and mentorship recommendations.",
      "Performed iterative testing and refinement to improve model accuracy and relevance."
    ],
    technologies: ["Python", "Scikit-learn", "Pandas"]
  },
  {
    company: "Dream Team Technologies",
    position: "AI/ML Intern",
    period: "Feb 2025 – Apr 2025",
    location: "Internship",
    summary: "Developed a real-time face recognition and attendance system using OpenCV.",
    responsibilities: [
      "Developed a real-time face recognition and attendance system using OpenCV.",
      "Supported data collection and system testing across different environments."
    ],
    technologies: ["Python", "OpenCV", "MySQL"]
  }
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Aishwarya College of Education, Jodhpur (2023–2025)",
    period: "8.17 CGPA",
    focus: "Postgraduate degree in Computer Applications. Certifications: RHCSA (Red Hat), Smart Chatbot Using React.js (SkillEcted, Jun 2025), AI for Beginners (HP LIFE, Jul 2025)."
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Jai Narayan Vyas University, Jodhpur",
    period: "83%",
    focus: "Undergraduate degree covering computer science fundamentals, programming, databases, and web technologies."
  }
];

/**
 * Clean 4-Category Skills Structure
 */
export const skillGroups = [
  {
    category: "Website Development",
    description: "End-to-end CMS architecture, page building, and optimization",
    skills: ["WordPress Core", "Divi 4 & Divi 5", "Elementor", "Responsive Layouts", "Speed & Core Web Vitals", "Site Maintenance"]
  },
  {
    category: "WordPress & WooCommerce",
    description: "Custom plugin development, hooks, and e-commerce customization",
    skills: ["WooCommerce Core", "Custom Post Types (CPT)", "Plugin Architecture (PSR-4)", "HPOS Compatibility", "Database Safety & Nonces", "REST APIs"]
  },
  {
    category: "Frontend Development",
    description: "Modern, accessible, and responsive user interfaces",
    skills: ["HTML5 Semantic", "CSS3 / Modern Flex & Grid", "JavaScript (ES6+)", "React.js", "Tailwind CSS", "Vite"]
  },
  {
    category: "AI & Software Solutions",
    description: "Automated testing, full-stack portals, and developer tooling",
    skills: ["Python Automation", "Playwright Web QA", "Node.js & Express", "Prisma ORM & MySQL", "Firebase & Firestore", "Git & GitHub"]
  }
];

/**
 * 4 Featured Websites for the Homepage (Clean, curated)
 */
export const featuredWebsites = [
  {
    id: "jobsitecabinets",
    title: "Job Site Cabinets",
    category: "Wholesale & Construction",
    liveUrl: "https://jobsitecabinets.com/",
    screenshot: `${base}projects/jobsitecabinets.jpg`,
    brief: "A wholesale cabinetry portal engineered for contractors and builders in New Jersey, featuring custom door style catalogs and fast quote workflows.",
    overview: "Job Site Cabinets is a wholesale cabinetry provider in New Jersey. The website serves contractors, home builders, and commercial developers by showcasing premium door lines (Fabuwood and Wolf Home Products), interactive style catalogs, and streamlined inquiry and appointment workflows.",
    problemSolved: "The client needed a modern, responsive website that would clearly present technical door line specifications, facilitate rapid quote inquiries, and load fast without clunky e-commerce bloat.",
    myContribution: "WordPress Website Development, Divi Layout Customization, Product Catalog Structuring, and Responsive Mobile Optimization.",
    technologies: ["WordPress", "Divi Builder", "Responsive CSS", "Inquiry Workflow"],
    highlights: [
      "Custom Divi visual architecture tailored for wholesale cabinet contractors",
      "Interactive door styles catalog and specifications showcase",
      "Seamless pop-up modal inquiry triggers for high-intent visitors",
      "Fully responsive navigation tested across mobile, tablet, and desktop"
    ],
    challengesSolutions: "Balancing high-resolution cabinet photography with fast load speeds was achieved through responsive image scaling, deferred scripts, and clean modular Divi structures.",
    outcome: "A high-converting, professional wholesale portal actively serving the New Jersey construction market."
  },
  {
    id: "teamliberty",
    title: "Team Liberty",
    category: "Advisory & Partner Network",
    liveUrl: "https://teamliberty.us/",
    screenshot: `${base}projects/teamliberty.jpg`,
    brief: "A multidisciplinary partner referral directory connecting clients with vetted advisors across health, wealth, real estate, and legacy planning.",
    overview: "Team Liberty is a multidisciplinary service network that connects individuals with trusted professionals and strategic partners across healthcare, wealth preservation, trusts/probate, real estate, and personal development.",
    problemSolved: "The network required an organized digital directory that presents multiple distinct service verticals under one unified brand identity with clear navigation pathways.",
    myContribution: "Website Migration, WordPress & Divi Redesign, Services Directory Module, Accessibility Compliance, and Responsive Implementation.",
    technologies: ["WordPress", "Divi Builder", "Custom CSS/JS", "Directory Module"],
    highlights: [
      "Granular content migration ensuring zero content loss across 12+ service pages",
      "Custom services directory interface with interactive card transitions",
      "WCAG 2.1 accessible color contrast and typography hierarchy",
      "Mobile-friendly navigation and clear strategic partner contact flows"
    ],
    challengesSolutions: "Handling diverse content domains without visual clutter was solved by engineering a uniform design token system and modular cards.",
    outcome: "A unified, authoritative web portal facilitating strategic client-to-advisor connections."
  },
  {
    id: "threelakesmd",
    title: "Three Lakes MD",
    category: "Medical Wellness Clinic",
    liveUrl: "https://threelakesmd.com/",
    screenshot: `${base}projects/threelakesmd.jpg`,
    brief: "A physician-guided medical weight loss and wellness clinic website in South Carolina, featuring educational treatment layouts and consultation booking.",
    overview: "Three Lakes MD provides personalized medical weight loss, NAD+ Injection Therapy, and Peptide Therapy under expert clinical guidance in Seneca, South Carolina.",
    problemSolved: "The clinic needed dedicated, educational service pages that explain complex medical treatments clearly while inspiring patient trust and driving consultation bookings.",
    myContribution: "WordPress Website Customization, Divi Modular Page Building, Service Page Restructuring, and Speed/Asset Optimization.",
    technologies: ["WordPress", "Divi Builder", "Rank Math SEO", "JSON Layouts"],
    highlights: [
      "Custom layout engineering for NAD+ Injection Therapy and Peptide Therapy",
      "Interactive symptoms checklist cards and treatment benefit matrices",
      "Optimized healthcare consultation booking workflows",
      "Search engine optimization and structured metadata integration"
    ],
    challengesSolutions: "Medical pages require patient clarity and mobile ease of use. Created clean modular comparison tables and scannable symptom sections.",
    outcome: "An established medical wellness web presence delivering patient education and steady inbound consultation requests."
  }
];

/**
 * Curated Top Plugins & Systems for the Homepage (Clean, curated)
 */
export const curatedPlugins = [
  {
    id: "woo-bundlecraft",
    title: "Woo BundleCraft",
    category: "WooCommerce Plugin",
    brief: "Modular Mix & Match product bundle builder for WooCommerce with custom relation index tables and Divi compatibility.",
    mainTech: "PHP 8 & WooCommerce",
    status: "Production Ready",
    overview: "Woo BundleCraft is an enterprise-grade WooCommerce plugin developed to allow e-commerce stores to offer flexible Mix & Match product bundles (such as custom fragrance boxes). Built with clean PSR-4 autoloaded architecture, it enforces box capacity constraints, dynamic pricing, and deep WooCommerce hook integration.",
    problemSolved: "Standard bundle plugins are often bloated, conflict with page builders like Divi, and fail to synchronize child item inventory correctly. Woo BundleCraft was built to be lightweight, database-safe, and native to WooCommerce.",
    myContribution: "Full plugin architecture, PSR-4 structure, database table creation, admin metabox controls, frontend selection grid, and cart calculation hooks.",
    technologies: ["PHP 8.0+", "WooCommerce Core", "MySQL Custom Table", "Divi 4 & 5 Compatible", "JavaScript"],
    highlights: [
      "Custom `{wp_prefix}woo_bundlecraft_relations` relational table for fast queries",
      "Fixed pricing and dynamic pricing modes with real-time calculations",
      "Box capacity enforcement (Min / Max quantity constraints per bundle)",
      "Native WooCommerce cart item data hooks for accurate checkout pricing",
      "Inventory synchronization ensuring out-of-stock items cannot be bundled"
    ],
    challengesSolutions: "Stock deduction for bundled child items during checkout was solved by hooking into WooCommerce order item creation and inventory reduction filters.",
    outcome: "A modular, production-ready WooCommerce bundle engine with multi-version releases."
  },
  {
    id: "woobookify",
    title: "Woobookify",
    category: "WordPress Booking Platform",
    brief: "Universal service-based booking platform supporting CPT services, categories, staff, resources, and modular checkout modes.",
    mainTech: "WordPress CPT & PHP",
    status: "Completed",
    overview: "Woobookify is an extensible booking system engineered as a clean WordPress plugin. It provides a full booking infrastructure with four Custom Post Types (Services, Categories, Staff, Resources), customizable availability strategies, and flexible booking modes.",
    problemSolved: "Businesses needed a unified booking engine that could either run lightweight in Standalone Mode (inquiry-only) or Hybrid Mode (connecting directly to WooCommerce checkout for payment processing).",
    myContribution: "Plugin architecture, CPT definitions, Feature Manager class, booking context router, timeslot availability strategies, and security nonce validation.",
    technologies: ["PHP 8.0+", "WordPress CPT", "WooCommerce Integration", "CSRF Nonces", "JavaScript"],
    highlights: [
      "Four dedicated Custom Post Types: `swsb_service`, `swsb_category`, `swsb_staff`, and `swsb_resource`",
      "Feature Manager architecture allowing modules to be enabled or disabled dynamically",
      "Timeslot and Day-Range availability strategies with automated conflict resolution",
      "Dual operation: Standalone Mode (direct form) or Hybrid Mode (WooCommerce cart checkout)",
      "Strict security compliance: capability checks, CSRF nonces, and database-safe query construction"
    ],
    challengesSolutions: "Preventing double-booking across overlapping time slots without locking database tables was accomplished through an availability strategy layer that validates availability immediately prior to reservation commit.",
    outcome: "An enterprise booking engine that powers client appointment workflows with zero theme lock-in."
  },
  {
    id: "wc-google-sheets-sync",
    title: "WooCommerce Google Sheets Sync",
    category: "WooCommerce Extension",
    brief: "High-performance synchronization of WooCommerce orders to month-wise Google Sheets tabs with retry queue and duplicate prevention.",
    mainTech: "PHP & Google Sheets API",
    status: "HPOS Certified",
    overview: "WooCommerce Google Sheets Sync is an automated bridge plugin that transmits newly placed and updated WooCommerce orders directly into Google Sheets in real time. Features tab partitioning by month, line-item breakout, duplicate prevention, and background retry queues.",
    problemSolved: "Store owners struggle to manually export orders or pay heavy monthly SaaS subscriptions for third-party automation tools that periodically drop orders.",
    myContribution: "Engineered HPOS compatibility layer, Google Sheets REST API client, AES encryption for stored API keys, duplicate detection, and sync queue management.",
    technologies: ["PHP 8.0+", "WooCommerce HPOS", "Google Sheets API", "AES-256 Encryption", "WP-Cron Queue"],
    highlights: [
      "Officially declares High-Performance Order Storage (HPOS) compatibility",
      "Automated month-wise tab creation (e.g. `Orders - Nov 2026`) in target Google Spreadsheet",
      "Multi-item order handling with granular SKU, price, tax, and customer details formatting",
      "Built-in duplicate prevention mechanism to prevent double-entry across webhook retries",
      "Asynchronous retry queue via WP-Cron for high-volume order spikes or temporary network timeouts"
    ],
    challengesSolutions: "Handling API rate limits during bulk flash sales was resolved by building a transient queue that batches order rows and safely retries failed dispatches without blocking checkout.",
    outcome: "A dependable, self-hosted operational sync tool running in live production with zero recurring subscription fees."
  },
  {
    id: "finalsuspect-shipping",
    title: "Final Suspect DTDC Shipping Integration",
    category: "Logistics Integration",
    liveUrl: "https://finalsuspect.com/dtdc-shipping-dashboard/",
    screenshot: `${base}projects/finalsuspect-shipping.jpg`,
    brief: "Direct logistics integration for WooCommerce with DTDC Courier API v4, automated AWB generation, and tracking dashboards.",
    mainTech: "WooCommerce & DTDC API",
    status: "Production Implemented",
    overview: "A specialized courier integration plugin engineered for Final Suspect. It connects the WooCommerce order fulfillment workflow directly to the DTDC Courier API v4, handling automatic AWB assignment, reverse lookup, barcode shipping labels, and live order status synchronization.",
    problemSolved: "Fulfillment staff were manually copying customer addresses into external courier portals, leading to shipping errors, delayed tracking updates, and slow dispatch times.",
    myContribution: "DTDC API v4 client architecture, automated AWB importer, tracking dashboard UI, and WooCommerce order status hook integration.",
    technologies: ["PHP 8.0+", "WooCommerce", "DTDC API v4", "REST Client", "JavaScript Dashboard"],
    highlights: [
      "Automated AWB (Air Waybill) generation upon WooCommerce order transition to 'Processing'",
      "DTDC CN Reverse Lookup forensic service for consignment number verification",
      "Direct barcode shipping label print button inside the WordPress admin order screen",
      "Real-time consignment tracking dashboard for support staff"
    ],
    challengesSolutions: "Integrating with DTDC's strict payload requirements was addressed by writing an exhaustive diagnostic validator that sanitizes pincodes, weights, and phone numbers before API dispatch.",
    outcome: "Reduced warehouse dispatch time by over 70% and eliminated manual copy-paste fulfillment errors."
  }
];

/**
 * All Remaining / Additional Verified Projects (Accessible via Modal / All Work view)
 */
export const allOtherProjects = [
  {
    id: "multiplicity-site",
    title: "Multiplicity Wedding & Events",
    category: "Websites",
    type: "Luxury Event Venue & Planning",
    liveUrl: "https://www.multiplicityevents.com/",
    screenshot: `${base}projects/multiplicity.png`,
    brief: "Luxury wedding venue showcase featuring bespoke Divi layouts, service tier cards, and custom booking inquiry workflows.",
    overview: "Multiplicity Wedding & Events is a boutique venue in Katy, TX. The website showcases venue grounds, private bridal suites, corporate event packages, and floral services.",
    problemSolved: "Transforming a standard website into a soft, feminine luxury digital experience with custom service pricing tables and an intuitive date-inquiry flow.",
    myContribution: "WordPress Website Development, Divi Customization, Booking Workflow Integration, and Visual Layout Polish.",
    technologies: ["WordPress", "Divi Builder", "Custom CSS", "Booking Integration"],
    highlights: [
      "Custom Divi visual modules tailored for romantic and corporate event packages",
      "Streamlined booking inquiry workflow for prospective brides and event planners",
      "High-resolution wedding gallery layouts with fluid mobile responsiveness",
      "Consistent typography and soft luxury aesthetic across all landing pages"
    ],
    challengesSolutions: "Customizing Divi's default styles to achieve a bespoke, luxury editorial feel using precise CSS overrides and typography spacing.",
    outcome: "An elegant, high-converting digital storefront that elevated the venue's brand perception."
  },
  {
    id: "multiplicity-booking-plugin",
    title: "Multiplicity Booking Enhancement Plugin",
    category: "WordPress Plugins",
    subCategory: "Custom Booking Enhancement",
    version: "v1.1.0",
    status: "Production Implemented",
    brief: "Custom booking enhancement plugin recreating Wix Bookings on Divi with Google Calendar and Google Meet OAuth2 synchronization.",
    overview: "Built specifically for Multiplicity Wedding & Events to migrate their legacy Wix Bookings system onto a self-hosted WordPress/Divi platform with enhanced reliability, custom database tables, and real-time Google Calendar integration.",
    problemSolved: "The venue needed the flexibility of Divi while retaining the automated calendar scheduling, Google Meet link generation, and client email workflows previously handled by Wix.",
    myContribution: "Engineered database tables (`wp_mwe_bookings`, `wp_mwe_services`), custom logging system, automated HTML email dispatcher, and dependency-free Google Calendar API integration.",
    technologies: ["PHP 8.0+", "WordPress Core", "Google Calendar OAuth2", "Google Meet API", "Divi Custom CSS/JS"],
    highlights: [
      "Custom dedicated database schema (`wp_mwe_bookings` & `wp_mwe_services`)",
      "Dependency-free Google Calendar sync using native `wp_remote_post` to avoid PHP library conflicts",
      "Automated Google Meet video conference link generation for virtual event consultations",
      "Branded HTML email notifications dispatched to both clients and venue coordinators"
    ],
    challengesSolutions: "Preventing Google API token expirations was solved by implementing a secure refresh token rotation strategy stored in WordPress options.",
    outcome: "Successfully replaced expensive Wix SaaS booking fees with a permanent, owned WordPress asset."
  },
  {
    id: "my-ai-system",
    title: "MY-AI-SYSTEM: Website Edit Verification Engine",
    category: "AI Solutions",
    subCategory: "AI-Assisted QA & Visual Automation",
    status: "Active Production Workflow",
    brief: "Python-driven automated visual regression and QA verification system comparing client Google Doc change requests with live rendered websites.",
    overview: "MY-AI-SYSTEM is an automated quality assurance engine developed to verify website modifications. It extracts atomic edit items from client request documents (Google Docs/Sheets), maps each change to target site pages, drives headless Chromium browsers to inspect rendered DOM structures and capture screenshots, and verifies pixel & content parity.",
    problemSolved: "Agency developers frequently miss granular client requests across 20+ page websites, leading to repeated review cycles, missed deadlines, and regression bugs.",
    myContribution: "Engineered the permanent QA verification protocol, Google Doc request parser, Playwright headless screenshot generator, DOM discrepancy inspector, and automated Markdown report generator.",
    technologies: ["Python 3", "Playwright", "Headless Chromium", "DOM Parsing", "Regex"],
    highlights: [
      "Granular checklist extraction breaking compound requests into atomic verifications",
      "Headless browser automation capturing screenshots across desktop and mobile viewports",
      "DOM text exactness and attribute inspector detecting CSS discrepancies and broken links",
      "Four-tier verification classification ensuring zero missed client change requests"
    ],
    challengesSolutions: "Handling responsive viewports and asynchronous page builder rendering was addressed by injecting wait-for-idle hooks and evaluating bounding boxes before screenshot capture.",
    outcome: "Significantly accelerated agency QA cycles while guaranteeing zero missed client change requests."
  },
  {
    id: "final-suspect-portal",
    title: "Final Suspect Upsell Management Portal",
    category: "Full-Stack Applications",
    subCategory: "Enterprise Management Web App",
    status: "Core Implemented",
    brief: "Full-stack order and upsell management portal with granular RBAC, dynamic catalog ingestion, and automated discount calculations.",
    overview: "The Final Suspect Upsell Management Portal is an enterprise internal application built to streamline e-commerce upsell fulfillment, sales agent tracking, tiered discount calculations, and catalog synchronization.",
    problemSolved: "Sales agents and managers had no centralized system to calculate complex tiered upsell pricing, resulting in manual calculation errors and untracked sales incentives.",
    myContribution: "Backend API and database architecture (Express, Prisma, MySQL), role-based middleware, and frontend dashboard components (React 18, Vite, TanStack Table).",
    technologies: ["Node.js", "Express.js", "Prisma ORM", "MySQL", "React 18", "Tailwind CSS", "TanStack Table"],
    highlights: [
      "Role-Based Access Control (RBAC) supporting Administrator, Manager, and Sales Agent roles",
      "Prisma ORM schema with normalized models for Users, Roles, Orders, and UpsellItems",
      "Mathematical discount calculation engine enforcing strict pricing rules and margin protection",
      "High-throughput data tables with sorting, filtering, and pagination via TanStack Table v8"
    ],
    challengesSolutions: "Handling concurrent order edits without data collisions was resolved through Prisma database transactions and strict input validation schemas.",
    outcome: "An enterprise operational platform designed to eliminate billing errors and optimize order values."
  },
  {
    id: "quiz-application",
    title: "Quiz Application",
    category: "Full-Stack Applications",
    subCategory: "Cross-Platform Mobile Application",
    status: "Completed App",
    brief: "Cross-platform mobile quiz application built with React Native, Expo, and Firebase Cloud Firestore for real-time assessments.",
    overview: "A full-featured mobile learning application providing interactive, timed assessments across multiple subjects. Includes user authentication, subject question banks, real-time score tracking, and review modes.",
    problemSolved: "Students needed an engaging, offline-resilient mobile app to test their knowledge across academic subjects with instant answer reviews and performance analytics.",
    myContribution: "Full mobile app architecture (React Native 0.86, Expo 57), Firebase Authentication & Firestore integration, state management, question selection logic, and UI screens.",
    technologies: ["React Native 0.86", "Expo 57", "Firebase 12 Auth", "Cloud Firestore", "React Navigation v7"],
    highlights: [
      "Cross-platform compilation for Android and iOS devices using Expo toolchain",
      "Structured subject question banks covering Mathematics, Science, History, and Geography",
      "State-driven question transitions with timed countdowns and real-time score calculation",
      "Answer review mode displaying correct solutions and explanations after completion"
    ],
    challengesSolutions: "Ensuring smooth quiz transitions without state lag was achieved by modularizing question selector services and pre-caching subject data.",
    outcome: "A production-quality mobile quiz app built on modern React Native and Firebase cloud technologies."
  },
  {
    id: "friendverse",
    title: "FriendVerse",
    category: "Full-Stack Applications",
    subCategory: "3D Interactive Web Application",
    status: "Completed Web App",
    liveUrl: "https://github.com/mudita-tech/FriendVerse",
    brief: "Immersive 3D interactive web experience featuring Three.js memory galleries, interactive avatars, and spatial audio.",
    overview: "FriendVerse is a visually stunning 3D web application developed with Next.js 14 App Router, Three.js, React Three Fiber, and GSAP. It provides users with an interactive, gamified space to explore curated memory galleries, audio landscapes, and custom 3D scenes.",
    problemSolved: "Standard web galleries are flat and passive; FriendVerse turns personal memories and creative milestones into an exploratory 3D digital realm.",
    myContribution: "Next.js 14 architecture, Three.js canvas setup, React Three Fiber component integration, GSAP timeline animations, and Supabase cloud connectivity.",
    technologies: ["Next.js 14", "React 18", "Three.js", "@react-three/fiber", "GSAP", "Tailwind CSS", "Supabase"],
    highlights: [
      "Interactive 3D canvas with orbital camera controls and custom lighting shaders",
      "Fluid page transitions and UI micro-interactions orchestrated via GSAP and Framer Motion",
      "Spatial audio integration utilizing Howler.js for interactive ambient soundscapes",
      "Production deployment architecture on Vercel with HTTPS and global CDN caching"
    ],
    challengesSolutions: "Optimizing 3D render loop performance on mobile web was achieved through dynamic level-of-detail (LOD) and shader simplifications.",
    outcome: "An award-worthy creative web project available on GitHub (`https://github.com/mudita-tech/FriendVerse`)."
  }
];

/**
 * Helper to get any project by ID
 */
export const allProjectsList = [
  ...featuredWebsites,
  ...curatedPlugins,
  ...allOtherProjects
];
