// Single source of truth. Edit here, then run `npm run db:seed`.
export const profile = {
  name: "Mubashir Idrees",
  title: "Full Stack Developer",
  location: "Karachi, Pakistan",
  email: "mubashiridrees66@gmail.com",
  phone: "+92 340 0201172",
  linkedin: "https://linkedin.com/in/mubashir-idrees-602982327",
  whatsapp: "923400201172", // international format, no "+"
  github: "", // add your GitHub URL, e.g. "https://github.com/yourname"
  summary:
    "Two years of building and shipping web applications end to end: React and Next.js on the front, Node.js, Laravel and ASP.NET Core on the back, MySQL and SQL Server underneath.",
  available: true,
};

export const education = [
  {
    degree: "Advanced Diploma in Software Engineering (ACCP Prime 2.0)",
    school: "Aptech Learning, Karachi",
    period: "2024 – Present",
    blurb: "Industry-focused software engineering program, studied alongside full-time professional work.",
    tags: ["Web & Mobile App Development", "Database Management", "Object-Oriented Programming", "Modern Frameworks"],
  },
];

export const faq = [
  { q: "Who is Mubashir Idrees?", a: "Mubashir Idrees is a full stack developer and software engineer in Karachi, Pakistan, with 2 years of experience building web applications with React, Next.js, TypeScript, Node.js, Laravel and ASP.NET Core." },
  { q: "What has he built?", a: "Client web apps with secure JWT authentication, REST APIs and payment and notification integrations, plus Vireon Sentinel, an AI fraud detection platform built on ASP.NET Core, SQL Server and React." },
  { q: "Is he available for work?", a: "Yes. He is open to full-time roles, freelance projects and remote collaboration. The fastest way to reach him is WhatsApp or the contact form below." },
  { q: "Where is he located?", a: "Karachi, Pakistan. He already works remotely with teams and international clients." },
  { q: "What is his education?", a: "He is completing an Advanced Diploma in Software Engineering (ACCP Prime 2.0) at Aptech Learning, Karachi." },
  { q: "Which stacks does he specialize in?", a: "Next.js, React and TypeScript on the frontend; Node.js, Laravel and ASP.NET Core on the backend; PostgreSQL with Prisma, MySQL and SQL Server for data." },
];

export const experience = [
  {
    role: "Full Stack Developer", company: "BuildMeApp", period: "Nov 2024 – Present",
    location: "Remote", order: 0,
    points: [
      "Build and maintain client web apps with React, Next.js, TypeScript and Node.js.",
      "Design REST APIs with JWT authentication and role-based access control.",
      "Model MySQL schemas and tune queries to cut response times.",
      "Integrate Firebase and third-party APIs for auth, real-time data, notifications and payments.",
      "Turn Figma designs into responsive, reusable components; ship through Git, GitHub and Jira sprints.",
    ],
  },
  {
    role: "Junior Software Engineer (Freelance)", company: "International clients", period: "Sep 2025 – Mar 2026",
    location: "Remote, part-time", order: 1,
    points: [
      "Delivered custom web solutions for clients found on freelancing platforms.",
      "Built Laravel, PHP and MySQL apps using MVC architecture.",
      "Wrote secure authentication systems and optimized slow database queries.",
      "Integrated REST APIs, handled deployments and kept code documented.",
    ],
  },
];

export const projects = [
  {
    title: "Vireon Sentinel", period: "Jul – Aug 2026", order: 0, url: null as string | null,
    summary: "An AI fraud detection platform that scores risk in real time and flags suspicious activity automatically.",
    stack: ["ASP.NET Core", "C#", "SQL Server", "React", "ML APIs"],
    highlights: [
      "AI fake review detection and AI transaction monitoring.",
      "VPN detection and a rule-based risk engine.",
      "Security dashboards with live risk indicators.",
    ],
  },
    {
    title: "Covera", period: "Inquixa Solutions", order: 1, url: null as string | null,
    summary: "A complete insurance management system for handling insurance operations, built with ASP.NET Core and SQL Server.",
    stack: ["ASP.NET Core", "C#", "SQL Server", "MVC"],
    highlights: [
      "Full-stack build: frontend, backend and database.",
      "Developed under Inquixa Solutions, which focuses on insurance and fintech software.",
    ],
  },
  {
    title: "Citi Guide", period: "", order: 2, url: null as string | null,
    summary: "A Flutter mobile app that brings city information together so users can explore destinations and discover places of interest.",
    stack: ["Flutter", "Dart", "Firebase", "Cloud Firestore"],
    highlights: [
      "Modules for cities, tourist attractions, hotels, restaurants and events.",
      "User management and cloud data storage with Firebase.",
    ],
  },
];

export const skills = [
  { name: "Languages", order: 0, items: ["JavaScript (ES6+)", "TypeScript", "PHP", "C#", "SQL"] },
  { name: "Frontend", order: 1, items: ["React", "Next.js", "Angular", "Redux Toolkit", "Tailwind CSS", "Bootstrap"] },
  { name: "Backend", order: 2, items: ["Node.js", "Express", "Laravel", "ASP.NET Core", "REST APIs", "JWT auth"] },
  { name: "Data", order: 3, items: ["PostgreSQL", "Prisma", "MySQL", "SQL Server", "Firebase"] },
  { name: "AI", order: 4, items: ["AI / ML API integration", "Fraud and risk detection", "AI coding tools"] },
  { name: "Tooling", order: 5, items: ["Git", "GitHub", "Jira", "Figma", "Postman", "Vercel", "AI coding tools"] },
];
