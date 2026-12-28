export const PROFILE = {
  name: "Mohammad Raza",
  shortName: "Raza",
  monogram: "MR",
  roleTitle: "Full Stack Website and Mobile Application Developer",
  rotatingRoles: [
    "Full Stack Website and Mobile Application Developer",
    "Mobile App Developer",
    "React Native Developer",
    "Full Stack Web Developer",
  ],
  location: "New Delhi, India",
  intro:
    "Mobile App Developer specializing in React Native and Expo, building cross-platform mobile apps (deployed to Play Store & App Store) and full-stack websites published with custom domains (.com, .in, .io, etc.).",
  heroDeliveryHighlights: [
    "Deploy Mobile Apps on Play Store & App Store",
    "Publish Websites with Custom Domains (.com, .in, .io)",
  ],
  aboutParagraphs: [
    "Full Stack Website and Mobile Application Developer specializing in React Native, Expo, and React.js. Proficient in RESTful API integration, Redux Toolkit, JWT/RBAC authentication, and responsive UI engineering.",
    "At Creditors Academy & LMS Athena in New Delhi, I architect and develop LMS Athena, Athena AI, and EduLectual web and mobile applications using React.js and React Native - translating Google Stitch designs into modular components and integrating MCP for AI-driven capabilities.",
    "Beyond development, I handle complete end-to-end launches: deploying mobile apps to Google Play Store and Apple App Store, and publishing production websites with custom domains (.com, .in, .io, etc.). Previously at Metawish AI in Indore, I built end-to-end web applications and deployed 3 cross-platform React Native mobile apps.",
  ],
  email: "razamohammad0589@gmail.com",
  phone: "+91 6268053340",
  phoneHref: "tel:+916268053340",
  whatsapp: "916268053340",
  whatsappMessage:
    "Hello Raza,\nI visited your portfolio and I want to connect with you.",
  linkedin: "https://www.linkedin.com/in/mohammad-raza-493623237/",
  liveSite: "https://raza-portfolio-pink.vercel.app",
  portrait: "/assets/logo/raza11.png",
  portraitAlt: "/assets/projects/profile22.jpg",
  heroTech: [
    "React Native",
    "Expo",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Postgres",
    "TailwindCSS",
    "TypeScript",
    "Prisma"
  ],
};

export const PROJECTS_LIST = [
  // Featured Mobile & Web
  {
    id: "edulectual",
    title: "EduLectual",
    category: "mobile",
    categoryLabel: "Mobile Application",
    featured: true,
    year: "2025",
    image: "/assets/projects/k12.jpg",
    aspect: "portrait",
    description:
      "Cross-platform LMS mobile app with authentication, course management, dashboards, and API integration.",
    contribution:
      "Built the React Native & Expo mobile experience with authentication flows, course progress tracking, student dashboards, Redux Toolkit state management, and RESTful API integration.",
    tags: ["React Native", "Expo", "Redux Toolkit", "RESTful APIs"],
    liveUrl: "",
  },
  {
    id: "athena-lms",
    title: "Athena LMS",
    category: "web",
    categoryLabel: "Web Application",
    featured: true,
    year: "2025",
    image: "/assets/projects/lmsathena.png",
    aspect: "landscape",
    description:
      "Learning Management System platform built for structured course workflows, user administration, and responsive learning experiences.",
    contribution:
      "Architected and developed LMS Athena web and mobile modules using React.js and React Native with Express.js REST APIs, JWT/RBAC authentication, and MCP integration.",
    tags: ["React.js", "React Native", "Express.js", "MongoDB"],
    liveUrl: "https://lmsathena.com/",
  },
  {
    id: "youlite-mobile",
    title: "YouLite",
    category: "mobile",
    categoryLabel: "Mobile Application",
    featured: true,
    year: "2025",
    image: "/assets/projects/youlite.png",
    aspect: "portrait",
    description:
      "E-commerce mobile app for browsing and managing lighting products.",
    contribution:
      "Built the cross-platform React Native shopping interface, product browsing workflows, state management, and e-commerce API integration.",
    tags: ["React Native", "Redux Toolkit", "RESTful APIs"],
    liveUrl: "https://play.google.com/store/apps/details?id=com.youlite.store",
    liveLabel: "Play Store",
  },
  {
    id: "webstudio",
    title: "WebStudio",
    category: "web",
    categoryLabel: "Web Application",
    featured: true,
    year: "2025",
    image: "/assets/projects/webstudio.png",
    aspect: "landscape",
    description:
      "Website builder platform designed for fast, visual web creation with interactive editor controls.",
    contribution:
      "Built modular React.js interface components, interactive editor controls, and responsive styling with Tailwind CSS.",
    tags: ["React.js", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://webstudio.lmsathena.com/",
  },
  {
    id: "basilstar",
    title: "BasilStar",
    category: "web",
    categoryLabel: "Web Application",
    featured: true,
    year: "2025",
    image: "/assets/projects/basilstar.png",
    aspect: "landscape",
    description:
      "Stock market web platform with structured market views and responsive UI engineering.",
    contribution:
      "Developed structured market dashboard interfaces, reusable React components, and predictable Redux state flows.",
    tags: ["React.js", "Redux", "Tailwind CSS"],
    liveUrl: "https://www.basilstar.com/",
  },
  {
    id: "unicx",
    title: "Unicx",
    category: "web",
    categoryLabel: "Web Application",
    featured: true,
    year: "2025",
    image: "/assets/projects/unicx.png",
    aspect: "landscape",
    description:
      "Performance-focused React and full-stack web application.",
    contribution:
      "Built performance-focused React UI components, optimized rendering efficiency, and delivered responsive layouts across screen sizes.",
    tags: ["React.js", "Node.js", "Tailwind CSS"],
    liveUrl: "https://www.unicx.in",
  },

  // Remaining Archive Projects
  {
    id: "easeshope",
    title: "EaseShope",
    category: "web",
    categoryLabel: "Web Application",
    featured: false,
    year: "2024",
    image: "/assets/projects/e-commerce.png",
    aspect: "landscape",
    description:
      "E-commerce platform with authentication, product catalog, cart, and admin routes.",
    contribution:
      "Built end-to-end full-stack web features including JWT authentication, protected admin routes, product catalog management, and cart workflows.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    liveUrl: "https://shopease-mern.vercel.app/",
  },
  {
    id: "vedaro",
    title: "Vedaro",
    category: "web",
    categoryLabel: "Web Application",
    featured: false,
    year: "2025",
    image: "/assets/projects/vedaro.png",
    aspect: "landscape",
    description:
      "Performance-focused React and full-stack web application for jewellery catalog and management.",
    contribution:
      "Built dynamic React components, responsive catalog views, and Express/MongoDB backend API integration.",
    tags: ["React.js", "Tailwind CSS", "Express.js", "MongoDB"],
    liveUrl: "https://vedaro.in/",
  },
  {
    id: "metawish-ai",
    title: "Metawish AI",
    category: "web",
    categoryLabel: "Web Application",
    featured: false,
    year: "2025",
    image: "/assets/projects/metawish.png",
    aspect: "landscape",
    description:
      "Performance-focused React and full-stack web application.",
    contribution:
      "Developed end-to-end full-stack web features, reusable UI components, and secure JWT/cookie-based authentication.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    liveUrl: "https://metawish.ai/",
  },
  {
    id: "basilstar-mobile",
    title: "Basilstar Mobile",
    category: "mobile",
    categoryLabel: "Mobile Application",
    featured: false,
    year: "2025",
    image: "/assets/projects/basilstar.png",
    aspect: "landscape",
    description:
      "Stock market mobile app delivering real-time market insights and interactive views.",
    contribution:
      "Built cross-platform React Native screens for real-time market data, structured lists, and interactive user views.",
    tags: ["React Native", "Redux", "RESTful APIs"],
    liveUrl: "",
  },
  {
    id: "vedaro-mobile",
    title: "Vedaro Mobile",
    category: "mobile",
    categoryLabel: "Mobile Application",
    featured: false,
    year: "2025",
    image: "/assets/projects/vedaro.png",
    aspect: "landscape",
    description:
      "Staff management mobile application tailored for jewellery operations.",
    contribution:
      "Built the React Native mobile app to support internal staff operations with Express.js and MongoDB APIs.",
    tags: ["React Native", "Express.js", "MongoDB", "Tailwind CSS"],
    liveUrl: "",
  },
];

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend & Mobile",
    description:
      "Cross-platform React Native apps and responsive web interfaces engineered for performance.",
    items: [
      { name: "React.js", iconKey: "react" },
      { name: "React Native", iconKey: "react" },
      { name: "Expo", iconKey: "expo" },
      { name: "Redux", iconKey: "redux" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "HTML5", iconKey: "html" },
      { name: "CSS3", iconKey: "css" },
      { name: "JavaScript", iconKey: "js" },
    ],
  },
  {
    id: "backend-db",
    index: "02",
    title: "Backend, Database & Auth",
    description:
      "RESTful APIs, MongoDB & PostgreSQL data modeling, Prisma ORM, secure authentication, and predictable state management.",
    items: [
      { name: "Node.js", iconKey: "node" },
      { name: "Express.js", iconKey: "express" },
      { name: "RESTful APIs", iconKey: "api" },
      { name: "PostgreSQL", iconKey: "postgres" },
      { name: "Prisma", iconKey: "prisma" },
      { name: "MongoDB", iconKey: "mongo" },
      { name: "Mongoose", iconKey: "mongoose" },
      { name: "MongoDB Atlas", iconKey: "mongo" },
      { name: "JWT", iconKey: "auth" },
      { name: "Cookies", iconKey: "auth" },
      { name: "Bcrypt", iconKey: "auth" },
      { name: "Redux Toolkit", iconKey: "redux" },
      { name: "Context API", iconKey: "react" },
    ],
  },
  {
    id: "tools",
    index: "03",
    title: "Developer Tools & Cloud",
    description:
      "Daily version control, API testing, web hosting, custom domain publishing (.com, .in, .io), and Play Store / App Store deployment.",
    items: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "Postman", iconKey: "postman" },
      { name: "VS Code", iconKey: "vscode" },
      { name: "Netlify", iconKey: "netlify" },
      { name: "Vercel", iconKey: "vercel" },
      { name: "Google Play Store", iconKey: "playstore" },
      { name: "Apple App Store", iconKey: "appstore" },
      { name: "Custom Domains (.com, .in, .io)", iconKey: "domain" },
    ],
  },
  {
    id: "ai-design",
    index: "04",
    title: "AI, Design & CS Fundamentals",
    description:
      "Design-to-code tools, AI-assisted engineering workflows, MCP integrations, and problem solving.",
    items: [
      { name: "Cursor", iconKey: "ai" },
      { name: "Antigravity", iconKey: "spark" },
      { name: "ChatGPT", iconKey: "openai" },
      { name: "Perplexity", iconKey: "search" },
      { name: "Google Stitch", iconKey: "layers" },
      { name: "Figma", iconKey: "figma" },
      { name: "MCP", iconKey: "mcp" },
      { name: "200+ DSA Problems Solved", iconKey: "dsa" },
      { name: "Data Structures & Algorithms", iconKey: "dsa" },
    ],
  },
];

export const EXPERIENCE_LIST = [
  {
    id: "creditors-academy",
    role: "Software Developer",
    company: "Creditors Academy & LMS Athena",
    period: "2025 - Present",
    location: "New Delhi, India",
    current: true,
    summary:
      "Architecting and building LMS Athena, Athena AI, and EduLectual across web and mobile platforms.",
    points: [
      "Architected and developed LMS Athena, Athena AI, and EduLectual web and mobile applications using React.js and React Native.",
      "Designed responsive, pixel-accurate interfaces in Google Stitch and translated them into modular, reusable React and React Native components.",
      "Built and integrated RESTful APIs with Express.js supporting authentication, user administration, and structured course workflows.",
      "Implemented JWT authentication, role-based access control (RBAC), and predictable global state management via Redux Toolkit.",
      "Integrated Model Context Protocol (MCP) to enable AI-driven capabilities and streamlined frontend-to-service connectivity.",
      "Improved rendering efficiency, component reusability, and API request handling to optimize overall application performance.",
    ],
  },
  {
    id: "metawish-ai",
    role: "Full Stack Website and Mobile Application Developer",
    company: "Metawish AI",
    period: "Indore, India",
    location: "Indore, India",
    current: false,
    summary:
      "Delivered end-to-end full-stack web applications and 3 cross-platform React Native mobile apps.",
    points: [
      "Developed end-to-end full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
      "Built and deployed 3 cross-platform mobile applications using React Native to Google Play Store and Apple App Store.",
      "Implemented secure authentication using JWT and HTTP cookies alongside protected routes and role-based access control.",
    ],
  },
];

export const EDUCATION_LIST = [
  {
    id: "btech",
    degree: "Bachelor of Technology (B.Tech)",
    institution: "IES College of Technology, Bhopal, Madhya Pradesh, India",
    period: "2021 - 2025",
    status: "Completed",
    description:
      "Built core foundations in Data Structures & Algorithms, software engineering, and full-stack web and mobile development.",
  },
];

export const DELIVERY_SERVICES = [
  {
    id: "mobile-deploy",
    iconKey: "smartphone",
    label: "Mobile App Deployment",
    title: "Deploy Mobile Apps to Play Store & App Store",
    description:
      "End-to-end React Native & Expo builds, store listings, signing, testing, and publishing to Google Play Store and Apple App Store.",
    tags: ["Google Play Store", "Apple App Store", "React Native & Expo"],
  },
  {
    id: "domain-launch",
    iconKey: "globe",
    label: "Website Launch & Domains",
    title: "Publish Websites with Custom Domains (.com, .in, .io)",
    description:
      "Production deployment on Vercel & Netlify with custom domain configuration (.com, .in, .io, etc.), SSL, DNS setup, and responsive hosting.",
    tags: [".com", ".in", ".io", "DNS & SSL"],
  },
];

export const CREDENTIALS_LIST = [
  {
    title: "200+ DSA Problems Solved",
    issuer: "CS Fundamentals",
    tags: ["Data Structures", "Algorithms"],
  },
  {
    title: "Play Store & App Store Deployments",
    issuer: "3 Cross-Platform Mobile Apps · Metawish AI",
    tags: ["Play Store", "App Store"],
  },
  {
    title: "LMS Athena, Athena AI & EduLectual",
    issuer: "Creditors Academy",
    tags: ["React.js", "React Native"],
  },
  {
    title: "MCP & Custom Domain Launches",
    issuer: "Model Context Protocol · .com, .in, .io",
    tags: ["AI Workflows", "Custom Domains"],
  },
];
