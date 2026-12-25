import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  description?: string;
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ProjectInterface {
  id: string;
  type: ValidExpType;
  companyName: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
}

export const Projects: ProjectInterface[] = [
  {
    id: "slow-simmer",
    companyName: "Slow Simmer — The Supper Club",
    type: "Professional",
    category: ["Full Stack", "Web Dev", "UI/UX"],
    shortDescription:
      "Full-stack booking platform and editorial site for Slow Simmer, an intimate supper club hosting seasonal evenings in Kolkata & Bangalore.",
    websiteLink: "https://slowsimmer.hotelsweethomeinternational.com/",
    techStack: [
      "Next.js",
      "React",
      "Typescript",
      "Tailwind CSS",
      "Vercel",
      "Google Cloud",
    ],
    startDate: new Date("2026-07-02"),
    endDate: new Date("2026-12-25"),
    companyLogoImg: "/projects/slow-simmer/image.png",
    pagesInfoArr: [
      {
        title: "Landing & Editorial Experience",
        description:
          "Editorial supper club landing page with Bodoni Moda & Jost typography, Lenis smooth scrolling, GSAP reveal animations, dark/light theme support, and dynamic gallery/video sections.",
        imgArr: ["/projects/slow-simmer/image.png"],
      },
      {
        title: "Registration & Payment Flow",
        description:
          "End-to-end seat reservation powered by React Hook Form, Zod validation, live per-location capacity checks via Google Sheets, Razorpay order creation/verification with webhooks, and Brevo confirmation emails.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Slow Simmer is a production Next.js 16 (App Router) web application for a private supper club hosting intimate 5–6 seat seasonal evenings in Kolkata & Bangalore. It combines an editorial, motion-led landing experience with a full-stack reservation and payment pipeline.",
      ],
      bullets: [
        "Payments & Webhooks: Razorpay order creation, signature verification, and webhook handling (/api/orders/create, /api/orders/verify, /api/webhooks/razorpay) with Brevo transactional emails.",
        "Google Workspace Backend: Google Sheets for registration persistence and live per-location seat capacity tracking, plus Google Drive API endpoints (/api/gallery, /api/videos) for dynamic media.",
        "UX & Motion: Built with Tailwind CSS v4, Radix UI/shadcn components, Lenis smooth scroll, GSAP animations, and full dark/light theme support.",
        "SEO & Reliability: Dynamic metadata, OpenGraph/Twitter tags, LocalBusiness JSON-LD schema, sitemap/robots routes, and Vitest + React Testing Library test coverage.",
      ],
    },
  },
  {
    id: "reelflow",
    companyName: "ReelFlow — AutoScroll & Time Tracker",
    type: "Personal",
    category: ["Frontend", "Web Dev", "UI/UX"],
    shortDescription:
      "Privacy-first Manifest V3 browser extension that auto-scrolls YouTube Shorts, Instagram Reels & Facebook Reels, skips ads, and tracks watch time locally.",
    websiteLink:
      "https://microsoftedge.microsoft.com/addons/detail/reelflow-autoscroll-t/kmfpeaccemhgjclfnpbpannihjelakbm",
    githubLink: "https://github.com/HackMEAny/AutoScroll",
    techStack: ["Javascript", "HTML 5", "CSS 3", "Git", "CI/CD"],
    startDate: new Date("2025-07-31"),
    endDate: new Date("2026-12-24"),
    companyLogoImg: "/projects/reelflow/dashboard.png",
    pagesInfoArr: [
      {
        title: "Insights Dashboard",
        description:
          "30-day stacked chart, platform breakdown, peak day, attention span, ad time saved, and reality-check comparisons — all computed from local storage.",
        imgArr: ["/projects/reelflow/dashboard.png"],
      },
      {
        title: "Extension Popup",
        description:
          "Quick master toggle, today vs all-time watch stats, ad-skip control, configurable scroll delay (0.1s–3s), and per-platform toggles.",
        imgArr: ["/projects/reelflow/popup.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "ReelFlow is an Apache 2.0 Manifest V3 browser extension published on the Microsoft Edge Add-ons store (works across Chrome, Edge, Brave, Vivaldi, Opera, and Arc). It automates advancing short-form video feeds while surfacing honest, local-only watch-time analytics.",
      ],
      bullets: [
        "Auto-Scroll & Ad Skip: Dedicated content scripts for YouTube Shorts, Instagram Reels, and Facebook Reels with configurable delay (0.1s–3s) and instant skipping of sponsored/paid-partnership posts.",
        "Local-Only Time & Reel Tracking: Counts active watch time and reels (>2.5s playback) per platform and day in chrome.storage.local — zero servers, zero accounts, zero network requests.",
        "On-Page HUD & Insights Dashboard: Live reel/time overlay plus a full dashboard featuring a 30-day chart, peak day, attention span, ad time saved, and reality-check stats.",
        "Quality & Release Pipeline: Smoke/validation scripts, Chromium & Brave load-testing in CI, and automated packaging for store releases.",
      ],
    },
  },
  {
    id: "results-consolidated",
    companyName: "E-MBA Term I Grade Portal",
    type: "Personal",
    category: ["Frontend", "Web Dev", "UI/UX"],
    shortDescription:
      "Vue 3 + TypeScript grade lookup portal for IIM Bodh Gaya E-MBA Batch II (2026–28), hosted on Cloudflare with PDF extraction, distributions, rankings, and peer comparison.",
    websiteLink: "https://results.anik3t.dev/",
    githubLink: "https://github.com/HackMEAny/Results_Consolidated",
    techStack: ["Vue.js", "Typescript", "Tailwind CSS", "Python", "Cloudflare"],
    startDate: new Date("2026-12-11"),
    endDate: new Date("2026-12-11"),
    companyLogoImg: "/projects/results-consolidated/image.png",
    pagesInfoArr: [
      {
        title: "Grade Portal Views",
        description:
          "Student lookup with autocomplete search, course-wise grade distributions across 7 Term I subjects, cohort rankings, and multi-member peer comparison with system-aware dark mode.",
        imgArr: ["/projects/results-consolidated/image.png"],
      },
      {
        title: "Edge Hosting on Cloudflare",
        description:
          "Deployed as a static Vite bundle served over Cloudflare's global edge network at results.anik3t.dev with low-latency HTTPS delivery and SPA routing.",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "A fast, static Vue 3 + Vite web application hosted on Cloudflare for exploring consolidated Term I grade sheets for IIM Bodh Gaya's E-MBA Batch II (2026–28). Raw PDF grade sheets are parsed and validated offline with Python into a normalized dataset, keeping runtime instant with zero backend dependencies.",
      ],
      bullets: [
        "Cloudflare Hosting & Edge Delivery: Static build served behind Cloudflare's global edge network (results.anik3t.dev) for fast, HTTPS-first delivery with zero origin server overhead.",
        "PDF Extraction Pipeline: Python script using pdfplumber parses, normalizes, and validates 7 subject PDFs into src/data/grades.json with summary statistics.",
        "Lookup & Search: Instant student search and detailed per-subject grade breakdown via StudentSearchInput and StudentLookup components.",
        "Analytics & Comparison: Course distribution explorer (SubjectsExplorer), cohort rankings (RankingsView), and multi-member side-by-side comparison (ComparisonPanel).",
        "Editorial UI & Theme: Built with Tailwind CSS v4, Instrument Serif / Manrope / JetBrains Mono typography, system-aware dark mode (useTheme), and noindex/nofollow meta tags.",
      ],
    },
  },
  {
    id: "hotel",
    companyName: "Hotel Sweet Home",
    type: "Professional",
    category: ["Web Dev", "Full Stack", "UI/UX"],
    shortDescription:
      "Website for Hotel Sweet Home International in Darjeeling, optimized for SEO/AEO and performance.",
    websiteLink: "https://hotelsweethomeinternational.com",
    // githubLink: "https://github.com/namanbarkiya/minimal-next-portfolio",
    techStack: [
      "Next.js",
      "React",
      "Typescript",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
      "AWS",
      "Cloudflare",
      "Docker",
    ],
    startDate: new Date("2025-02-01"),
    endDate: new Date("2025-12-01"),
    companyLogoImg: "/projects/hotel/image.png",
    pagesInfoArr: [
      {
        title: "Landing & Sections",
        description:
          "A modern, high-performance travel website built with Next.js and Tailwind CSS for a fast, responsive, and SEO-optimized booking experience.",
        imgArr: ["/projects/hotel/rooms.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "The website for Hotel Sweet Home International (Darjeeling) is built with a modern, high-performance tech stack focused on speed and SEO. Based on its structure and characteristics, here is a description of its technology.",
      ],
      bullets: [
        "The site is built using Next.js, a popular React-based framework. This is evident from the page routing structure and the fast, seamless transitions between sections. Next.js allows the site to use Server-Side Rendering (SSR) or Static Site Generation (SSG), which ensures that the hotel’s room details and images load quickly for users.",
        "The website utilizes Tailwind CSS for its styling. This utility-first framework allows for the clean, mobile-responsive layout seen on the site, ensuring it looks professional on both desktops and smartphones.",
        "The site uses modern image formats (like WebP) and responsive image loading to showcase high-quality photos of the Darjeeling property without sacrificing site speed.",
      ],
    },
  },
  {
    id: "dipsagency",
    companyName: "Dips Agency",
    type: "Professional",
    category: ["Full Stack", "Frontend", "Web Dev"],
    websiteLink: "https://dips.agency",
    shortDescription:
      "A minimalist, high-speed logistics landing page built with Next.js and Tailwind CSS, optimized for a mobile-first professional user experience.",
    techStack: ["Next.js", "React", "Node.js", "Typescript", "Firebase"],
    startDate: new Date("2024-04-01"),
    endDate: new Date("2024-10-01"),
    companyLogoImg: "/projects/dipsagency/logo.png",
    pagesInfoArr: [
      {
        title: "Ingestion & Retrieval",
        description:
          "The website for Dips Agency (a shipping and logistics service based in Haldia) uses a streamlined, modern tech stack designed for a clean, single-page professional presence.",
        imgArr: ["/projects/dipsagency/image.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "The website for Dips Agency (a shipping and logistics service based in Haldia) uses a streamlined, modern tech stack designed for a clean, single-page professional presence.",
      ],
      bullets: [
        "Frontend Framework: Next.js (React-based). The site is built as a fast-loading, single-page application (SPA) that utilizes server-side rendering for improved performance.",
        "Styling: Tailwind CSS. The layout uses utility-first CSS, evidenced by the responsive design, modern spacing, and clean typography typical of Tailwind-based projects.",
        "Icons & Graphics: Lucide React or similar SVG-based icon libraries for clean, lightweight visual elements.",
        "Deployment & Hosting: Likely hosted on Vercel, which is the standard platform for Next.js applications, providing high speed and global availability.",
        "Development: The site is a custom build rather than a generic template, focusing on a minimal 'vibe' that highlights speed and reliability.",
      ],
    },
  },
  {
    id: "screen-protection",
    companyName: "Screen Protection — HDMI Splitter Detection",
    type: "Professional",
    category: ["Full Stack", "Web Dev", "UI/UX"],
    shortDescription:
      "An advanced hardware-integrity API that uses EDID fingerprinting, HDCP handshakes, and Widevine probing to detect HDMI unauthorized devices and generate a weighted security risk score.",
    websiteLink: "https://niya.nbarkiya.xyz",
    githubLink: "https://github.com/HackMEAny/Screen-Cast-Detect",
    techStack: ["Spring Boot", "Java", "HTML 5"],
    startDate: new Date("2026-02-26"),
    endDate: new Date("2026-03-02"),
    companyLogoImg: "/projects/screen-protection/logo.png",
    pagesInfoArr: [
      {
        title: "Technology Stack",
        description:
          "Spring Boot 3.x (Java), JNI (Java Native Interface) to call low-level Windows/Linux display APIs, OPM (Output Protection Manager) & DXGI (DirectX Graphics Infrastructure), RESTful Endpoints with WebSocket support for real-time probing",
        imgArr: [],
      },
      {
        title: "Architecture",
        description: "",
        imgArr: ["/projects/screen-protection/image.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "This Spring Boot REST API serves as a high-security Display Integrity & Content Protection Service. It is designed to prevent content piracy and unauthorized screen recording by identifying hardware-level bypasses like HDMI 'strippers' or unauthorized capture cards.",
        "Core Mechanism: Multi-Layer Signal Analysis",
        "The system moves beyond simple software checks by analyzing the physical and cryptographic properties of the display chain:",
      ],
      bullets: [
        "EDID Fingerprinting: Extracts the Extended Display Identification Data to verify the display's 'birth certificate.' It checks for manufacturer inconsistencies or generic IDs common in 'ghost' display emulators and splitters.",
        "OPM & HDCP Handshake: Executes a full Output Protection Manager (OPM) cryptographic challenge. By forcing a hardware-level HDCP (High-bandwidth Digital Content Protection) handshake, the API can detect if the encryption is being terminated early or 'stripped' by a middleman device.",
        "Display Topology Analysis: Maps the connection tree. It detects if a single signal is being mirrored or split across multiple downstream sinks (topology 'branching'), which is a hallmark of unauthorized redistribution.",
        "Widevine DRM Probing: Uses browser-level hooks to check for Widevine L1/L3 security levels. If a hardware device degrades the DRM path to a lower security level, it signals a compromised environment.",
      ],
    },
  },
  {
    id: "birthday-card",
    companyName: "Birthday Card",
    type: "Personal",
    category: ["Web Dev", "Frontend"],
    shortDescription:
      "This website appears to be a personalized birthday celebration page created as a digital greeting.",
    websiteLink: "https://birthdaydeyasini.anik3t.dev/",
    githubLink: "https://github.com/HackMEAny/birthday-card",
    techStack: ["React", "Next.js"],
    startDate: new Date("2022-03-01"),
    endDate: new Date("2022-07-01"),
    companyLogoImg: "/projects/birthday-card/logo.png",
    pagesInfoArr: [
      {
        title: "Webpage View",
        description: "Mobile & Desktop view",
        imgArr: [
          "/projects/birthday-card/logo.png",
          "/projects/birthday-card/image.png",
        ],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Typically, such sites are built as lightweight, single-page interactive experiences (often featuring photos, animations, a timer, or a custom message) designed to deliver a personalized sentiment for a specific individual.",
      ],
      bullets: [
        "Tech Stack: A lightweight Next.js application, likely hosted on Firebase.",
        "Purpose: A bespoke, sentimental web project that demonstrates simple frontend development skills (CSS animations, responsive design, and image embedding) tailored for a personal occasion.",
        "Upload PDF & ready to go",
      ],
    },
  },
  {
    id: "smart_lms",
    companyName: "Smart LMS",
    type: "Personal",
    category: ["Backend", "UI/UX"],
    shortDescription:
      "Streamlining library operations through a clean, Swing-powered desktop app for librarians and members",
    techStack: ["Java", "Git"],
    startDate: new Date("2021-02-01"),
    endDate: new Date("2021-03-01"),
    companyLogoImg: "/projects/smart_lms/image.png",
    pagesInfoArr: [
      {
        title: "🖥️ Java Swing Desktop Architecture",
        description:
          "Built with Java SE (JDK 15+) and Swing UI, featuring modular MVC-like separation: role-based GUIs (Librarian/Member), custom components (GradientPanel), and event-driven workflows for borrowing, returns, and user management.",
        imgArr: [],
      },
      {
        title: "💾 Hybrid File-Based Persistence",
        description:
          "Uses JSON (dtb-member.json, dtb-array.json) for structured data storage and CSV fallback for compatibility, with shutdown hooks for safe writes—no external database required, making it lightweight and portable.",
        imgArr: [],
      },
      {
        title: "🛠️ Developer-Ready Tooling",
        description:
          "Developed in NetBeans 12+ with Ant build (build.xml), packaged as an executable JAR (dist/LMS.jar), includes basic unit tests (test/LMS_Test), and follows Git-friendly contribution workflows (fork → branch → PR).",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "A desktop-based Library Management System designed to streamline book issuance, returns, and user management for educational institutions. Built with Java (JDK 15+) and developed in NetBeans, Smart_LMS features role-based interfaces for librarians and members, enabling efficient tracking of books, user profiles, borrowing history, and payment records.",
        "Key Features:",
      ],
      bullets: [
        "🔐 Secure user registration & authentication",
        "👥 Dual GUI: Librarian dashboard (add/manage books, view member details) + Member portal (browse, borrow, track payments)",
        "💾 Local JSON/CSV-based data persistence",
        "🎨 Clean Swing-based UI with loading screens, forms, and data tables",
        "🛠️ Modular architecture with test coverage",
      ],
    },
  },
  {
    id: "metadata-delete",
    companyName: "🔒 Metadata Delete",
    type: "Personal",
    category: ["Backend"],
    shortDescription:
      "A lightweight Python script that strips EXIF and embedded metadata from image files to protect user privacy before sharing online.",
    githubLink: "https://github.com/HackMEAny/Metadata-Delete",
    techStack: ["Python", "Linux"],
    startDate: new Date("2021-07-01"),
    endDate: new Date("2022-07-01"),
    companyLogoImg: "/projects/metadata-delete/image.png",
    pagesInfoArr: [
      {
        title: "Tech Stack",
        description: "Python 3.x, Pillow (PIL), MIT License",
        imgArr: [],
      },
      {
        title: "Before Deleting ( Raw Metadata )",
        description: "Contain several sensitive data like location, phone, etc",
        imgArr: ["/projects/metadata-delete/Before_Deleting.png"],
      },
      {
        title: "After Deleting",
        description: "No personal information exposed",
        imgArr: ["/projects/metadata-delete/After.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Metadata-Delete is a focused privacy utility designed to remove sensitive metadata (EXIF, GPS coordinates, device info, timestamps) from image files before they are shared publicly. Built with Python 3 and common imaging libraries, this tool helps users mitigate unintentional data leakage — a critical concern for journalists, activists, photographers, and privacy-conscious individuals.",
        "Why It Matters:",
        "When you share a photo online, hidden metadata can reveal your location, device model, software used, and even editing history GitHub. This script provides a simple, offline-first solution to sanitize images without altering visual quality",
        "Key Features:",
      ],
      bullets: [
        "🧹 Removes EXIF, IPTC, and XMP metadata blocks from JPEG/PNG images.",
        "📍 Strips geolocation data to prevent location tracking.",
        "🔒 Offline execution — no cloud upload, ensuring file confidentiality.",
        "🖼️ Preserves image dimensions and visual fidelity during cleanup.",
        "🧪 Includes before/after validation screenshots for transparency.",
        "⚙️ Simple CLI workflow: `python3 MetaData_Remover.py`",
      ],
    },
  },
  {
    id: "googlemeet-automate",
    companyName: "Smart Meeting Attendance",
    type: "Personal",
    category: ["Mobile Dev", "Full Stack", "UI/UX"],
    shortDescription:
      "A Python script that automates Google Meet session joining using Selenium, designed to streamline attendance for online classes and scheduled meetings.",
    githubLink: "https://github.com/HackMEAny/GoogleMeet_Automate",
    techStack: ["Python"],
    startDate: new Date("2020-12-01"),
    endDate: new Date("2021-08-31"),
    companyLogoImg: "/projects/googlemeet-automate/logo.png",
    pagesInfoArr: [
      {
        title: "Tech Stack",
        description:
          "Python 3.x, Selenium WebDriver, ChromeDriver, Batch scripting, MIT License",
        imgArr: ["/projects/googlemeet-automate/demo.gif"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        `GoogleMeet_Automate is a lightweight automation utility built with Python and Selenium WebDriver to programmatically join Google Meet sessions. Originally designed to help students never miss scheduled online classes GitHub, this tool demonstrates practical application of web automation, credential handling, and browser interaction workflows.`,
        "How It Works:",
        "The script leverages Selenium to control a Chrome browser instance, navigate to Google Meet, authenticate via Gmail (user-configured), and join meetings at predefined times — reducing manual effort and human error in attendance tracking.",
        "Key Features:",
      ],
      bullets: [
        "🕒 Schedule-based auto-join: Configure meeting links, times, and credentials in GoogleMeet.py",
        "🌐 Selenium-driven browser automation for reliable Google Meet interaction",
        "🔐 Local config file for secure, user-controlled credential management",
      ],
    },
  },
  {
    id: "qwinos",
    companyName: "Q OS",
    type: "Personal",
    category: ["Backend"],
    shortDescription:
      "A collection of modular Bash scripts for automating Artix Linux installation — supporting bare-metal, chroot, and complete deployment workflows.",
    githubLink: "https://github.com/QWinOS/Q-OS",
    techStack: ["Shell ( Bash / Zsh )", "DevOps"],
    startDate: new Date("2021-07-14"),
    endDate: new Date("2022-07-01"),
    companyLogoImg: "/projects/qwinos/image.png",
    pagesInfoArr: [
      {
        title: "Tech Stack:",
        description:
          "Bash/Shell scripting, Artix/Arch Linux package management (pacman), chroot environments, MIT License",
        imgArr: [],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "Q-OS is a lightweight, open-source automation toolkit built entirely in Shell script to streamline the installation and configuration of Arch/Artix Linux — a lightweight, init-flexible Arch-based distribution. Designed for developers and system enthusiasts who value reproducibility and minimalism, this project provides ready-to-use scripts for multiple installation scenarios.",
        "How It Works:",
        "The repository includes purpose-built scripts for different deployment needs:",
        "-> Bare_Install.sh → Minimal base system setup with optimized pacman mirror lists",
        "-> Chroot_Install.sh / Chroot_Artix.sh → Chroot environment configuration for advanced customization",
        "-> Complete_Install.sh → Full-featured installation with parallel downloads, xdg-user-dirs, and desktop-ready defaults",
        "-> Bare_Install_Artix.sh → Specialized workflow for Artix-specific init systems (OpenRC, dinit, runit)",
        "Key Features:",
      ],
      bullets: [
        "🔄 Modular design: Mix-and-match scripts based on deployment requirements",
        "⚡ Performance-optimized: Parallel download configuration in pacman.conf for faster package retrieval",
        "🧭 Init-agnostic: Compatible with Artix's multiple init systems (OpenRC, dinit, runit, s6) ",
        "🔧 Idempotent-friendly: Scripts designed for repeatable, scriptable system provisioning",
        "📦 Zero dependencies: Pure Bash — runs in any Artix/Arch live environment without external tooling",
        "📜 Transparent: All operations visible in-terminal; no hidden binaries or opaque installers",
      ],
    },
  },
];

export const featuredProjects = Projects.slice(0, 3);
