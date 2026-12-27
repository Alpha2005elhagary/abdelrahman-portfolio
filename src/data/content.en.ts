export const profile = {
  monogram: "AM",
  // Set to "/images/profile.jpg" once the portrait file exists in public/images.
  photo: "/images/profile.jpg",
  location: "Egypt",
  education: "Computer & Artificial Intelligence",
  university: "Menoufia National University, Egypt",
  graduation: "Expected 2027",
  github: "https://github.com/Alpha2005elhagary",
  linkedin: "https://www.linkedin.com/in/abdelrhman-mohamed-attia-47059822b/",
  email: "alphaelhagary@gmail.com",
  phone: "01017301151",
  phoneIntl: "+201017301151",
  whatsapp: "https://wa.me/201017301151",
  summary:
    "I am a Software Engineer passionate about building practical software solutions, intelligent applications, backend systems, and AI-powered automation workflows.",
  summaryLong: [
    "I work across software development, backend engineering, mobile applications, data processing, and AI integrations. I enjoy transforming complex business requirements into reliable, scalable, and maintainable solutions.",
    "My primary interests are AI Agents, RAG Systems, Workflow Automation, Backend Development, and Full-Stack Applications.",
  ],
  focus: ["AI Agents", "RAG Systems", "Workflow Automation", "Backend Development", "Full-Stack Applications"],
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "spatial", label: "3D" },
  { id: "services", label: "Services" },
  { id: "freelance", label: "Freelance" },
  { id: "contact", label: "Contact" },
];

export type SkillIcon = "code" | "server" | "brain" | "workflow" | "device" | "terminal";

export type SkillGroup = {
  title: string;
  icon: SkillIcon;
  description: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: "code",
    description: "Core languages I use to build services, tools and automation.",
    items: ["Python", "C++", "C#", "JavaScript", "SQL"],
  },
  {
    title: "Backend Development",
    icon: "server",
    description: "API design, data modelling and maintainable architectures.",
    items: [
      "ASP.NET Core",
      "REST APIs",
      "Entity Framework Core",
      "PostgreSQL",
      "SQL Server",
      "Firebase",
      "Supabase",
      "Clean Architecture",
      "MVVM",
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: "brain",
    description: "Retrieval, agents and LLM integration for real products.",
    items: [
      "Large Language Models (LLMs)",
      "Retrieval-Augmented Generation (RAG)",
      "AI Agents",
      "Prompt Engineering",
      "OCR",
      "AI API Integration",
      "Vector Databases",
      "pgvector",
      "Google Gemini",
      "Groq",
      "Ollama",
    ],
  },
  {
    title: "Automation & Integration",
    icon: "workflow",
    description: "Connecting systems and removing manual work from operations.",
    items: [
      "n8n",
      "Telegram Bot API",
      "Slack & Discord Bots",
      "Webhooks",
      "API Integration",
      "Google Sheets Automation",
      "Gmail Automation",
      "Workflow Design",
      "Error Handling",
    ],
  },
  {
    title: "Mobile & Frontend",
    icon: "device",
    description: "Interfaces that feel native, responsive and consistent.",
    items: ["Flutter", "Dart", "Responsive Web Design", "HTML", "CSS"],
  },
  {
    title: "DevOps & Tools",
    icon: "terminal",
    description: "The environment I ship, version and inspect work in.",
    items: ["Docker", "Docker Compose", "Git", "GitHub", "Linux", "Redis", "Qdrant", "MinIO", "DBeaver"],
  },
];

export const projectCategories = ["All", "AI & LLM", "Automation", "Documents", "Data", "Business"] as const;
export type ProjectFilter = (typeof projectCategories)[number];
export type ProjectCategory = Exclude<ProjectFilter, "All">;

export type Project = {
  id: string;
  title: string;
  category: string;
  tag: string;
  summary: string;
  features: string[];
  tech: string[];
  href?: string;
  demo?: string;
  status?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "eduai-course-assistant",
    title: "EduAI — University Course Assistant (DEPI)",
    category: "AI & LLM",
    tag: "DEPI Graduation Project · 16 n8n Workflows · RAG",
    summary:
      "A bilingual AI learning assistant for university courses: a Flutter app plus an end-to-end n8n automation ecosystem that answers from real course material with lecture and page citations, generates quizzes and summaries, and sends weekly analytics to instructors on Telegram, Slack and Discord.",
    features: [
      "16 automated n8n workflows orchestrated end to end",
      "Flutter app for students, with Google Drive upload of lectures, PDFs and slides",
      "RAG answers in Arabic and English, grounded in the uploaded course material",
      "Source citations with lecture names and page numbers",
      "Document ingestion: text extraction, chunking, embedding and vector search",
      "One assistant on three platforms: Telegram, Slack and Discord",
      "Lecture summaries, AI quizzes and automatic grading with explanations",
      "Student-specific conversation memory",
      "Detects questions the course material cannot answer",
      "Weekly AI reports for instructors, with hard topics and repeated questions",
      "Rate limiting, error handling, monitoring and a Groq fallback model",
    ],
    tech: [
      "Flutter",
      "n8n",
      "Supabase",
      "PostgreSQL",
      "pgvector",
      "Google Gemini",
      "Groq",
      "Google Drive",
      "Telegram",
      "Slack",
      "Discord",
      "RAG",
    ],
    status: "DEPI Graduation Project",
    featured: true,
  },
  {
    id: "medicare",
    title: "MediCare — Medical Appointment Booking App",
    category: "Business",
    tag: "ITI React Project · Live Web App · Firebase / ASP.NET Core",
    summary:
      "A responsive medical appointment booking web app built for the ITI Menofya DotNet Belts React project. Patients search doctors, check working days and time slots, then book, reschedule or cancel visits from their own account.",
    features: [
      "Search doctors and filter by specialty, with favorites and sorting",
      "Doctor profiles with working days, available time slots and ratings",
      "Book, reschedule and cancel appointments with form validation",
      "Account, profile and photo management with protected routes",
      "Light and dark mode, loading and empty states, and a 404 page",
      "Two backends: Firebase (Auth + Firestore) or an ASP.NET Core Web API with SQL Server",
      "Live demo with a ready demo account",
    ],
    tech: [
      "React",
      "React Router",
      "Vite",
      "Tailwind CSS",
      "Axios",
      "Firebase",
      "Zustand",
      "React Hook Form",
      "ASP.NET Core",
      "SQL Server",
    ],
    status: "ITI · T25/T26",
    href: "https://github.com/Alpha2005elhagary/medicare",
    demo: "https://sublime-formula-461415-v7.web.app/",
  },
  {
    id: "ai-project-manager",
    title: "AI Project Manager",
    category: "AI & LLM",
    tag: "AI Agents · Workflow Automation",
    summary:
      "An AI-powered project management system designed to assist with managing tasks, project information, and productivity workflows.",
    features: [
      "Gmail integration for project communication",
      "Google Calendar scheduling",
      "Airtable as the structured project store",
      "Search APIs for context gathering",
      "AI agents that process tasks",
      "Automated task processing",
    ],
    tech: ["AI Agents", "Gmail", "Google Calendar", "Airtable", "Search APIs"],
    href: "https://github.com/Alpha2005elhagary/AI-project-manager",
  },
  {
    id: "wasy-search",
    title: "Wasy Search — Multi-Engine Search Bot",
    category: "Automation",
    tag: "AI Agents · n8n Orchestration",
    summary:
      "A multi-engine search bot built entirely in n8n, powered by modular sub-workflows and intelligent routing across web, video, maps and Telegram.",
    features: [
      "Main Telegram orchestrator routes intents through an interactive callback switch",
      "AI agents on the Qwen Cloud model parse natural language and extract search intent",
      "Video and media lookups routed through SerpApi",
      "Dedicated map search for geographic discovery",
      "Deep web retrieval via Oxylabs AI Studio, Apify actors and custom crawlers",
      "JavaScript nodes clean raw payloads into rich Telegram responses",
      "Separate sub-workflows keep execution logs clean and isolate debugging",
    ],
    tech: ["n8n", "Telegram Bot API", "Qwen Cloud", "SerpApi", "Oxylabs", "Apify", "JavaScript"],
  },
  {
    id: "telegram-icpc-bot",
    title: "Telegram ICPC Bot",
    category: "Automation",
    tag: "Workflow Automation · Competitive Programming",
    summary:
      "A Telegram automation bot designed to support competitive programming activities and university-related ICPC information collection.",
    features: [
      "Telegram-based interactions",
      "Automated workflows",
      "Data collection and processing",
      "University-related competitive programming support",
    ],
    tech: ["n8n", "Telegram Bot API", "APIs", "Data Processing"],
  },
  {
    id: "student-data-pipeline",
    title: "Student Data Automation & Management Pipeline",
    category: "Data",
    tag: "Data Pipeline · Community Automation",
    summary:
      "An automated n8n pipeline that collects, cleans, validates and stores student data for the ICPC Menoufia National University community.",
    features: [
      "End-to-end workflow: collect → clean → validate → store → retrieve",
      "n8n form for structured student data collection",
      "Automated cleaning and validation of inconsistent or incomplete submissions",
      "Standardized fields for names, academic levels and student information",
      "Validated data stored as a single source of truth for downstream workflows",
      "Retrieval, filtering and querying over the cleaned records",
    ],
    tech: ["n8n", "Google Sheets", "Data Validation", "Workflow Automation", "No-Code Automation"],
  },
  {
    id: "invoice-ocr",
    title: "Invoice OCR Automation",
    category: "Documents",
    tag: "Document Processing · AI Automation",
    summary:
      "An automated invoice processing pipeline that receives PDF documents and extracts structured information from them.",
    features: [
      "Receive invoices through webhooks",
      "Process digital and scanned PDF files",
      "OCR using Tesseract",
      "Extract invoice text",
      "Process structured information",
      "Connect extracted data to downstream workflows",
      "Error handling and validation",
    ],
    tech: ["n8n", "Docker", "Tesseract OCR", "Python", "Webhooks", "PDF Processing"],
  },
  {
    id: "ai-cv-reviewer",
    title: "AI CV Reviewer",
    category: "AI & LLM",
    tag: "AI Automation · Recruitment",
    summary:
      "An automated recruitment assistant that evaluates candidate CVs against job requirements and prepares structured evaluations.",
    features: [
      "Receive candidate CVs",
      "Extract candidate information",
      "Evaluate skills and experience",
      "Support Junior, Senior, and Expert classifications",
      "Generate structured evaluation results",
      "Prepare acceptance and rejection email drafts",
    ],
    tech: ["n8n", "AI Models", "Gmail Integration", "Document Processing"],
  },
  {
    id: "news-automation",
    title: "News Automation System",
    category: "Data",
    tag: "Data Collection · Automation",
    summary: "An automated news collection and notification platform built around scheduled workflows.",
    features: [
      "Retrieve news through APIs",
      "Process and organize news content",
      "Deliver updates through Telegram",
      "Store information in Google Sheets",
      "Automate scheduled notifications",
    ],
    tech: ["n8n", "Telegram", "News APIs", "Google Sheets"],
  },
  {
    id: "excel-automation",
    title: "Excel Data Processing Automation",
    category: "Data",
    tag: "Business Automation · Data Processing",
    summary:
      "Automation workflows for processing business spreadsheets and organizing operational data into clean, validated outputs.",
    features: [
      "Process Excel files",
      "Clean and organize data",
      "Validate data fields",
      "Automate spreadsheet operations",
      "Generate structured outputs and reports",
    ],
    tech: ["Python", "ExcelJS", "n8n", "JavaScript"],
  },
  {
    id: "bank-churn-prediction",
    title: "Bank Customer Churn Prediction System",
    category: "AI & LLM",
    tag: "Machine Learning · Predictive Analytics",
    summary:
      "An end-to-end churn prediction application pairing trained machine learning classification models with a Flutter client.",
    features: [
      "Developed and trained churn classification models in Python",
      "Prediction API delivered through a Supabase Edge Function",
      "Flutter interface for real-time customer churn predictions",
      "Data preparation and model evaluation with Pandas and Scikit-learn",
    ],
    tech: ["Python", "Pandas", "Scikit-learn", "Flutter", "Dart", "Supabase", "REST API"],
  },
  {
    id: "foodcare",
    title: "FoodCare — AI Diagnostic Application",
    category: "AI & LLM",
    tag: "Machine Learning · AI Diagnostics",
    summary:
      "An AI-powered diagnostic application combining custom machine learning and deep learning models with a Flutter mobile interface.",
    features: [
      "Regression and classification models built from scratch with custom neural network architectures",
      "Preprocessing pipeline covering feature engineering, normalization and class balancing",
      "Training with MSE/MAE for regression and cross-entropy loss for classification",
      "Evaluation with R², RMSE, MAE, accuracy, precision, recall, F1-score and confusion matrix",
      "Flutter app with Firebase Authentication and Cloud Firestore",
      "Inference service deployed on Railway with real-time prediction endpoints",
    ],
    tech: [
      "Python",
      "TensorFlow/Keras",
      "Scikit-learn",
      "Pandas",
      "Flutter",
      "Firebase",
      "Railway",
      "Figma",
    ],
  },
  {
    id: "finance-scoring-app",
    title: "Finance Scoring System",
    category: "Business",
    tag: "Mobile Application · Clean Architecture",
    summary:
      "A Flutter mobile application for evaluating and managing financial scoring, built for maintainability, scalability and offline usability.",
    features: [
      "Flutter and Dart built on MVVM Clean Architecture",
      "Clear separation between presentation, domain and data layers",
      "Scalable state management for predictable application behavior",
      "Local storage for efficient offline data handling and persistence",
      "Modular, test-friendly components designed for maintainability",
      "Built collaboratively, contributing to architecture and implementation",
    ],
    tech: ["Flutter", "Dart", "MVVM", "Clean Architecture", "Local Storage", "State Management"],
  },
  {
    id: "worksphare",
    title: "WorkSphare — Job & Career Networking Platform",
    category: "Business",
    tag: "DEPI Graduation Project · Mobile Platform",
    summary:
      "A cross-platform Flutter application connecting university students and fresh graduates with opportunities at startups and emerging companies.",
    features: [
      "Job listings with advanced job search",
      "Social posts and feeds",
      "Real-time chat",
      "User profiles",
      "Firebase authentication and real-time database",
      "Scalable MVVM architecture with Cubit state management",
      "Responsive UI/UX designed in Figma",
    ],
    tech: ["Flutter", "Dart", "Firebase", "Cubit", "MVVM", "Figma"],
    status: "Graduation Project",
  },
  {
    id: "attendance-system",
    title: "Attendance & Absence Management System",
    category: "Business",
    tag: "Business Software · Graduation Project Concept",
    summary:
      "A business-oriented attendance management platform for organizations, covering employee records, attendance tracking and reporting.",
    features: [
      "Employee management",
      "Attendance tracking",
      "Absence management",
      "Employee and administrator interfaces",
      "Multiple attendance methods",
      "Reporting and analytics",
      "Automated notifications",
    ],
    tech: ["Flutter", "Backend APIs", "Database Systems", "n8n"],
    status: "Concept",
  },
  {
    id: "ai-news-bots",
    title: "AI News & Telegram Bots",
    category: "Automation",
    tag: "AI Agents · Telegram Automation",
    summary:
      "A collection of Telegram bots and AI-powered workflows for content processing, notifications and search automation.",
    features: [
      "Automated content processing",
      "AI-assisted responses",
      "News notifications",
      "Search automation",
      "Data collection",
      "Spreadsheet integrations",
    ],
    tech: ["n8n", "Telegram API", "AI Models", "Webhooks"],
  },
];

export type ServiceIcon =
  | "workflow"
  | "sparkles"
  | "server"
  | "table"
  | "send"
  | "scan"
  | "code"
  | "plug"
  | "smartphone";

export type Service = {
  icon: ServiceIcon;
  title: string;
  description: string;
  items: string[];
};

export const services: Service[] = [
  {
    icon: "workflow",
    title: "AI Automation",
    description: "Remove repetitive operations from a business without breaking the parts that already work.",
    items: ["Business process automation", "n8n workflow development", "AI-powered automation", "API integrations"],
  },
  {
    icon: "sparkles",
    title: "AI Agents & LLM Integration",
    description: "Assistants that answer from real knowledge and take useful actions, not generic chat wrappers.",
    items: ["Custom AI agents", "Chatbots", "RAG systems", "Document-based AI assistants"],
  },
  {
    icon: "server",
    title: "Web & Backend Development",
    description: "Services and data models that stay readable and maintainable as requirements grow.",
    items: ["REST API development", "Database design", "Backend architecture", "Web applications"],
  },
  {
    icon: "table",
    title: "Data Analysis & Processing",
    description: "Turn messy spreadsheets and documents into validated, structured data.",
    items: ["Excel automation", "Data cleaning", "Data extraction", "Analysis & automated reporting"],
  },
  {
    icon: "send",
    title: "Telegram Bots",
    description: "Bots that handle real interactions: notifications, lookups, assistant flows and workflows.",
    items: ["Custom Telegram bots", "Notification systems", "AI-powered Telegram assistants"],
  },
  {
    icon: "scan",
    title: "Document Automation",
    description: "Pipelines that read documents reliably, including scans, and pass clean data downstream.",
    items: ["PDF processing", "OCR systems", "Invoice extraction", "Document processing pipelines"],
  },
  {
    icon: "code",
    title: "Python Development",
    description: "Scripts, services and data tooling written so they can be read and extended later.",
    items: ["Automation scripts", "Data pipelines", "Backend services", "API clients"],
  },
  {
    icon: "plug",
    title: "API Integration",
    description: "Connect the tools a business already pays for so data moves without copy-paste.",
    items: ["Third-party APIs", "Webhooks", "Authentication flows", "Data synchronisation"],
  },
  {
    icon: "smartphone",
    title: "Mobile App Development",
    description: "Cross-platform Flutter apps backed by a real backend and a maintainable structure.",
    items: ["Flutter applications", "MVVM & Clean Architecture", "Firebase & REST backends", "Release builds"],
  },
];

export type FreelanceIcon = "store" | "sparkles" | "workflow" | "layers" | "briefcase" | "globe" | "linkedin";

export type FreelancePlatform = {
  id: string;
  name: string;
  handle: string;
  description: string;
  href: string;
  icon: FreelanceIcon;
  featured?: boolean;
};

export const freelanceServices = [
  "AI Agents & AI Automation",
  "n8n Workflow Design",
  "Python Development",
  "Web & Backend Development",
  "Data Analysis & Processing",
  "API Integration",
  "Mobile App Development",
  "Telegram · Sheets · Gmail Automation",
];

export const freelancePlatforms: FreelancePlatform[] = [
  {
    id: "freelanceyard",
    name: "Freelance Yard",
    handle: "abdelrhman-mohamed-attia",
    description: "English-first marketplace profile for international briefs.",
    href: "https://freelanceyard.com/en/freelancers/abdelrhman-mohamed-attia",
    icon: "globe",
  },
  {
    id: "khamsat-ai",
    name: "خمسات — AI Automation",
    handle: "AI Agent Automation service",
    description: "Arabic service listing for AI agents and automation builds.",
    href: "https://khamsat.com/ai-machine-learning/ai-agent-automation/4507510",
    icon: "sparkles",
  },
  {
    id: "khamsat-n8n",
    name: "خمسات — n8n Workflows",
    handle: "n8n Workflow service",
    description: "Dedicated listing for n8n workflow design and delivery.",
    href: "https://khamsat.com/ai-machine-learning/ai-agent-automation/4463906",
    icon: "workflow",
  },
  {
    id: "nafezly",
    name: "نفذلي · Nafezly",
    handle: "abdelrhman_mohamed_a",
    description: "Arabic freelance platform profile for direct project requests.",
    href: "https://nafezly.com/u/abdelrhman_mohamed_a",
    icon: "layers",
  },
  {
    id: "mostaql",
    name: "مستقل · Mostaql",
    handle: "Abdelrhman240",
    description: "Arabic marketplace profile for software and automation work.",
    href: "https://mostaql.com/u/Abdelrhman240",
    icon: "briefcase",
  },
  {
    id: "kafiil",
    name: "كفيل · Kafiil",
    handle: "alpha2005_elhagary",
    description: "Services marketplace profile for digital projects.",
    href: "https://kafiil.com/u/alpha2005_elhagary",
    icon: "store",
  },
  {
    id: "shoghlonline",
    name: "شغل أون لاين · Shoghl Online",
    handle: "Profile page",
    description: "Arabic platform for remote work and freelance services.",
    href: "https://shoghlonline.com/me/profile",
    icon: "globe",
    featured: true,
  },
  {
    id: "linkedin-services",
    name: "LinkedIn — Services",
    handle: "Service page",
    description: "Request a service directly through the LinkedIn services page.",
    href: "https://www.linkedin.com/services/page/a803b4339461811843/admin/",
    icon: "linkedin",
    featured: true,
  },
];

export type ActivityIcon = "graduation" | "trophy" | "layers" | "workflow" | "briefcase" | "brain";

export type Activity = {
  icon: ActivityIcon;
  title: string;
  meta: string;
  description: string;
  points?: string[];
};

export const activities: Activity[] = [
  {
    icon: "briefcase",
    title: "Trainee — AIX Smart Solutions",
    meta: "AIX Smart Solutions · Jul 2026 – Sep 2026",
    description: "Full-time trainee internship at AIX Smart Solutions.",
    points: ["Internship"],
  },
  {
    icon: "brain",
    title: "AI Intern — FlyRank AI",
    meta: "FlyRank AI · Jun 2026 – Aug 2026",
    description: "Internship with a focus on machine learning, working as an AI intern.",
    points: ["Machine Learning", "Internship"],
  },
  {
    icon: "trophy",
    title: "Problem Solving Bootcamp — Shfra Plus",
    meta: "Shfra Plus · Jan 2026 – Aug 2026",
    description:
      "Joined a problem-solving bootcamp alongside 2,000+ learners, using structured camp resources and a dedicated practice bot to strengthen coding and problem-solving skills.",
    points: ["2,000+ learners", "Problem solving", "Practice bot"],
  },
  {
    icon: "briefcase",
    title: "Trainee — National Telecommunication Institute",
    meta: "NTI · Jul 2025 – Aug 2026",
    description: "Trainee at the National Telecommunication Institute (NTI).",
  },
  {
    icon: "graduation",
    title: "Computer & Artificial Intelligence Undergraduate",
    meta: "Menoufia National University · Expected graduation 2027",
    description:
      "Fourth-year Computer & Artificial Intelligence student, working on software engineering fundamentals alongside applied AI.",
    points: ["Fourth year of study", "Egypt"],
  },
  {
    icon: "trophy",
    title: "ICPC Competitive Programming",
    meta: "Problem solving & algorithms",
    description:
      "Participation in ICPC competitive programming, practising algorithmic problem solving under time pressure and in a team.",
  },
  {
    icon: "layers",
    title: "Practical Software Engineering Projects",
    meta: "Backend · Mobile · Data",
    description:
      "Building software end to end: APIs, databases, mobile clients, document processing and the interfaces around them.",
    points: ["ASP.NET Core & Python backends", "Flutter applications", "Clean Architecture & MVVM"],
  },
  {
    icon: "workflow",
    title: "Workflow Automation Development",
    meta: "n8n · APIs · Webhooks",
    description:
      "Designing automation workflows that connect email, spreadsheets, messaging platforms and AI models into dependable processes.",
    points: ["n8n workflow design", "Webhook-driven ingestion", "Error handling & validation"],
  },
  {
    icon: "briefcase",
    title: "Freelance Software Development & Automation",
    meta: "Client projects",
    description:
      "Working with clients to translate business requirements into automation, integrations, bots and backend systems they can rely on.",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  href?: string;
};

export const certifications: Certification[] = [
  {
    title: "n8n – Basics",
    issuer: "AI Automation with Karim",
    year: "2026",
    href: "https://brainsmingle.com/certificates/f9759800-2eac-4393-a27b-607f090f5c87",
  },
  {
    title: "Software Development — Cross Platform Mobile App Developer",
    issuer: "Digital Egypt Pioneers Initiative (DEPI)",
    year: "2025",
  },
  { title: "Competitive Programming", issuer: "ICPC", year: "2025 · 2026" },
  {
    title: "UXD",
    issuer: "MaharaTech — ITIMooca",
    year: "2025",
    href: "https://maharatech.gov.eg/mod/customcert/view.php?id=9542&downloadown=1",
  },
  { title: "UI/UX Design", issuer: "National Telecommunication Institute (NTI)", year: "2025" },
  { title: "Business English Track (Round 3)", issuer: "Digital Egypt Pioneers Initiative (DEPI)", year: "2025" },
  { title: "Introduction to Big Data", issuer: "Simplilearn", year: "2025" },
  { title: "Dart", issuer: "Udemy", year: "2025" },
];

export const projectImages: Record<string, string> = {
  "AI & LLM": "/images/ai-llm.jpg",
  Automation: "/images/automation.jpg",
  Documents: "/images/documents.jpg",
  Data: "/images/data.jpg",
  Business: "/images/business.jpg",
};

export const coverImage = {
  src: "/images/cover.jpg",
  alt: "Abstract technology cover graphic in LinkedIn blue",
};

/** Every figure below is taken from the cheque in the photo itself. */
export const achievement = {
  badge: "2nd place",
  meta: "Winners · November 6, 2026",
  title: "n8n Hackathon Cairo",
  prize: "€600 + $150",
  details: [
    "n8n Cloud Pro for 1 year for every member",
    "Meshpool API credits for the team",
    "n8n swag kit for every member",
  ],
  image: {
    src: "/images/n8n-hackathon.jpg",
    alt: "Abdelrahman holding the n8n Hackathon Cairo second-place cheque, dated November 6, 2026",
  },
};

export const marqueeItems = [
  "AI Agents",
  "RAG Systems",
  "n8n",
  "Python",
  "ASP.NET Core",
  "Flutter",
  "Telegram Bots",
  "OCR Pipelines",
  "PostgreSQL",
  "Docker",
  "Vector Databases",
  "Workflow Automation",
];

export const contactChannels = [
  {
    id: "email",
    label: "Email",
    value: profile.email,
    description: "Send a brief, a document or a question directly.",
    href: `mailto:${profile.email}`,
  },
  {
    id: "phone",
    label: "Phone",
    value: profile.phone,
    description: "Call or message — Egypt time.",
    href: `tel:${profile.phoneIntl}`,
  },
  {
    id: "github",
    label: "GitHub",
    value: "Alpha2005elhagary",
    description: "Projects, experiments and source code.",
    href: profile.github,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "Abdelrahman Mohamed Attia",
    description: "Professional background and direct messages.",
    href: profile.linkedin,
  },
] as const;
