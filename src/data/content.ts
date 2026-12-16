/**
 * Portfolio Content Configuration
 * Single source of truth for all portfolio content.
 * Edit this file to update your portfolio without touching components.
 */

export const siteConfig = {
  name: "Sumeet Dhangare",
  title: "AI/ML & Backend Engineer",
  tagline: "Final-year CS student turning ML models into real, shippable products.",
  email: "sumeetdhangare38@gmail.com",
  location: "Chhatrapati Sambhajinagar, Maharashtra",
  links: {
    github: "https://github.com/Sumeetd04",
    linkedin: "https://linkedin.com/in/sumeet_dhangare",
    email: "mailto:sumeetdhangare38@gmail.com",
  },
  ogImage: "/images/og-image.png",
  favicon: "/favicon.ico",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#timeline" },
  { label: "Open Source", href: "#opensource" },
  { label: "Contact", href: "#contact" },
];

export const aboutContent = {
  headline: "Building production-grade AI systems from scratch.",
  paragraphs: [
    "I'm a final-year Computer Science student (B.Tech, 2027) who likes turning AI/ML ideas into working, production-style systems. My work spans statistical modeling, REST APIs, databases, and web dashboards.",
    "For Smart India Hackathon 2026, I led development of APIx — India's real-time airfare price index with a 33-endpoint FastAPI/PostgreSQL backend and a 13-screen React/TypeScript frontend. In another hackathon, I built an XGBoost model with SHAP explainability to detect urban heat-stress hotspots from satellite data.",
    "I work mainly in Python and Java, have solved 200+ DSA problems on LeetCode (1416 rating), contribute to open source across 4 organizations, and serve as a Google Student Ambassador.",
  ],
  highlights: [
    { label: "LeetCode", value: "200+ solved", sub: "1416 rating" },
    { label: "Open Source", value: "8+ PRs", sub: "4 organizations" },
    { label: "Hackathons", value: "2", sub: "National level" },
    { label: "CGPA", value: "7.20", sub: "B.Tech CSE" },
  ],
};

export const skillsData = {
  categories: [
    {
      name: "Deep Learning & GenAI",
      icon: "brain",
      skills: [
        { name: "PyTorch", level: 90 },
        { name: "Transformers", level: 85 },
        { name: "LLMs & RAG", level: 80 },
        { name: "OpenAI API", level: 85 },
        { name: "Agentic AI", level: 75 },
        { name: "Computer Vision", level: 80 },
        { name: "NLP", level: 80 },
      ],
    },
    {
      name: "Machine Learning",
      icon: "chart-bar",
      skills: [
        { name: "XGBoost", level: 90 },
        { name: "Scikit-learn", level: 95 },
        { name: "SHAP Explainability", level: 85 },
        { name: "Feature Engineering", level: 85 },
        { name: "Model Evaluation", level: 90 },
        { name: "Statistical Modeling", level: 85 },
      ],
    },
    {
      name: "Deployment & MLOps",
      icon: "server",
      skills: [
        { name: "FastAPI", level: 95 },
        { name: "Docker", level: 85 },
        { name: "REST APIs", level: 95 },
        { name: "PostgreSQL", level: 90 },
        { name: "CI/CD Pipelines", level: 80 },
        { name: "Git/GitHub Actions", level: 90 },
      ],
    },
    {
      name: "Programming & Data",
      icon: "code",
      skills: [
        { name: "Python", level: 95 },
        { name: "Java", level: 85 },
        { name: "JavaScript/TypeScript", level: 80 },
        { name: "SQL", level: 90 },
        { name: "NumPy/Pandas", level: 95 },
        { name: "Statistics", level: 85 },
      ],
    },
    {
      name: "Cloud & Infrastructure",
      icon: "cloud",
      skills: [
        { name: "AWS (Cloud Practitioner)", level: 75 },
        { name: "Kubernetes", level: 70 },
        { name: "MySQL", level: 85 },
        { name: "Supabase", level: 80 },
        { name: "Streamlit", level: 85 },
      ],
    },
  ],
};

export const projectsData = [
  {
    id: "apix",
    title: "APIx — India's Real-Time Airfare Price Index",
    shortDesc: "CPI-compatible daily airfare index with 33-endpoint FastAPI backend & 13-screen React dashboard",
    longDesc: `APIx operationalizes the CPI 2024 methodology continuously — turning public fare quotes into a statistically defensible, auditable price index. Built for Smart India Hackathon 2026 (MoSPI Problem Statement 26056).

**Core Achievement**: Directed end-to-end development of a production-grade system: 33 REST endpoints over PostgreSQL 16, a deterministic index engine (Jevons elementary indices + Young/Modified Laspeyres aggregation), and a 13-screen React/TypeScript dashboard for monitoring, reproduction, and data quality.

**Technical Highlights**:
- **Statistical Rigor**: Implemented Jevons short-formula (chain-base) elementary indices and Young/Modified Laspeyres higher-level aggregation — matching CPI 2024 exactly
- **Determinism Gate**: \`make verify\` reseeds from fixed seed, rebuilds index, compares against committed fingerprint — byte-identical output guaranteed
- **Full Provenance**: Every index value traces back through: raw HTML snapshot → parsed observation → normalized fare → trimmed/imputed → elementary index → aggregated index
- **13 Dashboard Screens**: Route Explorer, Lead-Time Cube, Index Explorer, Reproduction, Alerts, Data Quality, Lineage, Exports, Methodology, Demo Control, Design System, About
- **Quality Infrastructure**: 98% unit test coverage on index engine, golden parser tests, anomaly detection (MAD trimming), secret scanning, no-hardcoded-metrics CI gate`,
    tech: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "Docker", "Pytest", "ECharts", "TanStack Query", "Zod", "Alembic"],
    images: {
      thumbnail: "/images/projects/apix-thumb.webp",
      hero: "/images/projects/apix-hero.webp",
      screenshots: [
        "/images/projects/apix-dashboard.webp",
        "/images/projects/apix-route-explorer.webp",
        "/images/projects/apix-reproduction.webp",
      ],
    },
    links: {
      repo: "https://github.com/Sumeetd04/apix", // TODO: Add when public
      demo: "https://apix-demo.vercel.app", // TODO: Add when deployed
      caseStudy: "/projects/apix",
    },
    featured: true,
    role: "Tech Lead / Backend Architect",
    context: "Smart India Hackathon 2026 • MoSPI • Team of 4",
    stats: [
      { label: "Endpoints", value: "33" },
      { label: "Routes Tracked", value: "50" },
      { label: "Collection Days", value: "540" },
      { label: "Dashboard Screens", value: "13" },
      { label: "Test Coverage", value: "98%" },
    ],
  },
  {
    id: "urban-heat",
    title: "Urban Heat Stress Hotspot Detection",
    shortDesc: "XGBoost + SHAP model predicting land surface temperature from satellite features",
    longDesc: `Team project for Bharatiya Antariksh Hackathon 2026. Built an end-to-end ML pipeline to predict and rank urban heat-stress hotspots using satellite-derived features.

**Core Achievement**: Developed an XGBoost regression model predicting land surface temperature (LST) from multi-spectral satellite indices (NDVI, NDBI, elevation, population density), with SHAP-based explainability for interpretable insights.

**Technical Highlights**:
- **Feature Engineering**: Derived NDVI, NDBI, MNDWI, elevation, and population density from satellite rasters
- **Explainability**: SHAP values for global feature importance and local prediction explanations — critical for policy decisions
- **Production Pipeline**: FastAPI endpoint serving predictions, Streamlit dashboard for interactive exploration
- **Model Validation**: Cross-validated RMSE/MAE, residual analysis, spatial autocorrelation checks`,
    tech: ["Python", "XGBoost", "Pandas", "SHAP", "Streamlit", "FastAPI", "GeoPandas", "Rasterio", "Scikit-learn"],
    images: {
      thumbnail: "/images/projects/urban-heat-thumb.webp",
      hero: "/images/projects/urban-heat-hero.webp",
      screenshots: [
        "/images/projects/urban-heat-dashboard.webp",
        "/images/projects/urban-heat-shap.webp",
      ],
    },
    links: {
      repo: "https://github.com/Sumeetd04/urban-heat-stress", // TODO: Add when public
      demo: "https://urban-heat.vercel.app", // TODO: Add when deployed
      caseStudy: "/projects/urban-heat",
    },
    featured: true,
    role: "ML Engineer",
    context: "Bharatiya Antariksh Hackathon 2026 • Team of 3",
    stats: [
      { label: "Features", value: "12+" },
      { label: "R² Score", value: "0.87" },
      { label: "Cities Analyzed", value: "50+" },
      { label: "SHAP Features", value: "Top 10" },
    ],
  },
  {
    id: "ai-attendance",
    title: "AI Attendance App",
    shortDesc: "Face + voice recognition classroom attendance system with Streamlit & Supabase",
    longDesc: `AI-powered classroom attendance system using dual-modal biometric verification (face + voice recognition) built with Streamlit and Supabase for real-time sync.

**Core Achievement**: Production-ready attendance system with anti-spoofing measures, real-time database sync, and an intuitive Streamlit interface for educators.

**Technical Highlights**:
- **Face Recognition**: Deep learning-based face embedding extraction and matching
- **Voice Recognition**: Speaker verification for dual-factor authentication
- **Real-time Sync**: Supabase (PostgreSQL) for instant attendance records across devices
- **Anti-spoofing**: Liveness detection to prevent photo/video replay attacks
- **Streamlit Dashboard**: Teacher-facing UI with class management, reports, export`,
    tech: ["Python", "Streamlit", "Supabase", "OpenCV", "Face Recognition", "Librosa", "PostgreSQL"],
    images: {
      thumbnail: "/images/projects/ai-attendance-thumb.webp",
      hero: "/images/projects/ai-attendance-hero.webp",
      screenshots: [
        "/images/projects/ai-attendance-main.webp",
        "/images/projects/ai-attendance-reports.webp",
      ],
    },
    links: {
      repo: "https://github.com/Sumeetd04/AI-Attendance-App",
      demo: "https://ai-attendance-app.streamlit.app", // TODO: Verify
      caseStudy: "/projects/ai-attendance",
    },
    featured: true,
    role: "Full-Stack Developer",
    context: "Personal Project • 2026",
    stats: [
      { label: "GitHub Stars", value: "2" },
      { label: "Biometric Modes", value: "2" },
      { label: "Real-time Sync", value: "Yes" },
    ],
  },
  {
    id: "scholarship-hub",
    title: "Scholarship Hub",
    shortDesc: "Full-stack government scholarship portal — discover, apply, track",
    longDesc: `A complete full-stack portal for students to discover, apply for, and track government scholarships across International, National, State, and Private categories.

**Core Achievement**: End-to-end product with student-facing portal, admin dashboard, application workflow, and notification system.

**Technical Highlights**:
- **Full-Stack Architecture**: HTML/CSS/JS frontend, Node.js/Express backend, MySQL database
- **Role-Based Access**: Student portal (discover, apply, track) + Admin dashboard (manage scholarships, review applications)
- **Application Workflow**: Multi-step forms with document upload, status tracking, deadline notifications
- **Search & Filter**: Category, eligibility, deadline, and keyword-based discovery
- **Responsive Design**: Mobile-first, accessible across devices`,
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MySQL"],
    images: {
      thumbnail: "/images/projects/scholarship-hub-thumb.webp",
      hero: "/images/projects/scholarship-hub-hero.webp",
      screenshots: [
        "/images/projects/scholarship-hub-discover.webp",
        "/images/projects/scholarship-hub-apply.webp",
      ],
    },
    links: {
      repo: "https://github.com/Sumeetd04/Scholarship-Hub",
      demo: "https://scholarship-hub-demo.vercel.app", // TODO: Add when deployed
      caseStudy: "/projects/scholarship-hub",
    },
    featured: false,
    role: "Full-Stack Developer",
    context: "Personal Project • 2026",
    stats: [
      { label: "Scholarship Types", value: "4 categories" },
      { label: "User Roles", value: "2 (Student/Admin)" },
      { label: "Database", value: "MySQL" },
    ],
  },
];

export const openSourceData = {
  mergedPRs: [
    {
      id: "pecan-4266",
      org: "PecanProject",
      repo: "pecan",
      title: "Fix AmeriFlux timestamp extraction for paths containing spaces",
      number: 4266,
      url: "https://github.com/PecanProject/pecan/pull/4266",
      date: "2026-11-20",
      status: "merged",
      language: "R",
      description: "Fixed timestamp parsing in AmeriFlux data ingestion to handle file paths with spaces, ensuring robust data collection from flux tower networks.",
    },
    {
      id: "pecan-4230",
      org: "PecanProject",
      repo: "pecan",
      title: "Remove unused orphaned function checker",
      number: 4230,
      url: "https://github.com/PecanProject/pecan/pull/4230",
      date: "2026-11-06",
      status: "merged",
      language: "R",
      description: "Cleaned up dead code in the model quality checker, reducing maintenance burden and false positives in CI.",
    },
    {
      id: "rizin-6802",
      org: "rizinorg",
      repo: "rizin",
      title: "arch: fix heap buffer overflow in rz_analysis_mask()",
      number: 6802,
      url: "https://github.com/rizinorg/rizin/pull/6802",
      date: "2026-09-26",
      status: "merged",
      language: "C",
      description: "Fixed a security-critical heap buffer overflow in the analysis masking function of the Rizin reverse engineering framework.",
    },
  ],
  openPRs: [
    {
      id: "pecan-4347",
      org: "PecanProject",
      repo: "pecan",
      title: "Clarify read.output() docs: ncfiles must be YYYY.nc when years are given",
      number: 4347,
      url: "https://github.com/PecanProject/pecan/pull/4347",
      date: "2026-12-12",
      status: "open",
      language: "R",
    },
    {
      id: "criu-3478",
      org: "checkpoint-restore",
      repo: "criu",
      title: "pycriu: fix dumps() on Python 3 in image handlers",
      number: 3478,
      url: "https://github.com/checkpoint-restore/criu/pull/3478",
      date: "2026-12-07",
      status: "open",
      language: "C/Python",
    },
    {
      id: "pecan-4327",
      org: "PecanProject",
      repo: "pecan",
      title: "Fix get.gi.phii() error when maxn is NULL with list input",
      number: 4327,
      url: "https://github.com/PecanProject/pecan/pull/4327",
      date: "2026-12-05",
      status: "open",
      language: "R",
    },
    {
      id: "rizin-6987",
      org: "rizinorg",
      repo: "rizin",
      title: "Accept || between interval constraints",
      number: 6987,
      url: "https://github.com/rizinorg/rizin/pull/6987",
      date: "2026-11-01",
      status: "open",
      language: "C",
    },
    {
      id: "unikraft-1943",
      org: "unikraft",
      repo: "unikraft",
      title: "lib/uktimeconv: Fix carry in uk_time_spec_sum()",
      number: 1943,
      url: "https://github.com/unikraft/unikraft/pull/1943",
      date: "2026-10-23",
      status: "open",
      language: "C",
    },
  ],
  organizations: [
    { name: "PecanProject", url: "https://github.com/PecanProject", description: "Ecological bioinformatics toolbox", prCount: 4 },
    { name: "rizinorg", url: "https://github.com/rizinorg", description: "UNIX-like reverse engineering framework", prCount: 2 },
    { name: "checkpoint-restore", url: "https://github.com/checkpoint-restore", description: "Checkpoint/Restore userspace tool (CRIU)", prCount: 1 },
    { name: "unikraft", url: "https://github.com/unikraft", description: "Cloud-native kernel for unikernels", prCount: 1 },
  ],
  stats: {
    totalMerged: 3,
    totalOpen: 5,
    totalOrgs: 4,
    topLanguages: ["R", "C"],
  },
};

export const timelineData = {
  education: [
    {
      id: "btech",
      period: "2023 – 2027",
      title: "B.Tech in Computer Science & Engineering",
      institution: "CSMSS Chh. Shahu College of Engineering, Sambhajinagar",
      details: "CGPA: 7.20 • Relevant coursework: ML, DL, DBMS, OS, CN, DSA",
      icon: "graduation-cap",
    },
    {
      id: "12th",
      period: "2021 – 2022",
      title: "Higher Secondary (Science)",
      institution: "SB College of Science, Aurangabad",
      details: "Score: 60% • Physics, Chemistry, Mathematics",
      icon: "award",
    },
  ],
  experience: [
    {
      id: "google-ambassador",
      period: "2024 – Present",
      title: "Google Student Ambassador",
      institution: "Google Developer Student Clubs",
      details: "Organize technical workshops, mentor peers on ML/Android/Cloud, represent campus in GDG events.",
      icon: "badge",
    },
    {
      id: "sih-2026",
      period: "2026",
      title: "Smart India Hackathon 2026 — APIx",
      institution: "MoSPI, Government of India",
      details: "Tech Lead for 4-person team. Built 33-endpoint FastAPI/PostgreSQL + 13-screen React dashboard. Problem Statement 26056.",
      icon: "trophy",
    },
    {
      id: "antariksh-2026",
      period: "2026",
      title: "Bharatiya Antariksh Hackathon 2026 — Urban Heat Stress",
      institution: "ISRO / Indian Space Research Organisation",
      details: "ML Engineer on 3-person team. XGBoost + SHAP model for satellite-based heat stress detection.",
      icon: "rocket",
    },
  ],
  certifications: [
    { name: "AWS Cloud Practitioner", issuer: "Amazon Web Services", year: "2024", icon: "cloud" },
    { name: "AI Fundamentals", issuer: "IBM", year: "2024", icon: "brain" },
    { name: "Core Java Programming Revisited", issuer: "Infosys", year: "2023", icon: "code" },
    { name: "AI/ML (Statistics, ML, DL, GenAI, Python)", issuer: "Apna College", year: "2023", icon: "graduation-cap" },
  ],
};

export const contactData = {
  headline: "Let's build something together.",
  subtext: "Looking for a Trainee Software Engineer role where I can keep building, learning, and collaborating with distributed teams. Open to remote and on-site.",
  cta: {
    primary: { label: "Email Me", href: "mailto:sumeetdhangare38@gmail.com" },
    secondary: { label: "View Resume", href: "/resume.pdf" }, // TODO: Add resume PDF
  },
  social: [
    { name: "GitHub", href: "https://github.com/Sumeetd04", icon: "github" },
    { name: "LinkedIn", href: "https://linkedin.com/in/sumeet_dhangare", icon: "linkedin" },
    { name: "Email", href: "mailto:sumeetdhangare38@gmail.com", icon: "mail" },
  ],
  formFields: [
    { name: "name", label: "Name", type: "text", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "subject", label: "Subject", type: "text", required: true },
    { name: "message", label: "Message", type: "textarea", required: true, rows: 5 },
  ],
};

export const easterEggs = {
  konamiCode: ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "KeyB", "KeyA"],
  shortcuts: {
    "KeyD": "Toggle dark/light mode",
    "KeyT": "Scroll to top",
    "KeyP": "Open projects section",
    "KeyS": "Open skills section",
    "KeyC": "Open contact section",
  },
};

export const githubSyncConfig = {
  username: "Sumeetd04",
  revalidateHours: 6,
  snapshotPath: "src/data/github-snapshot.json",
  overridesPath: "src/data/overrides.ts",
  excludedRepos: ["Sumeetd04", "Neural-Style-Transfer", "sign-bridge"],
  pinnedRepos: ["apix", "urban-heat-stress", "AI-Attendance-App", "Scholarship-Hub"],
  orgsToTrack: ["PecanProject", "rizinorg", "checkpoint-restore", "unikraft"],
};