export const profile = {
  name: "Laith Khlaf",
  title: "Informatics Engineer | Full-Stack Developer | IT Specialist",
  tagline: "Engineering Ideas Into Digital Reality.",
  support: "Build. Innovate. Grow.",
  badge: "Open to Freelance Projects and Suitable Employment Opportunities.",
  availability:
    "Open to freelance projects and suitable employment opportunities.",
  location: "Damascus, Syria",
  email: "laith.khlaf1998@gmail.com",
  phone: "+963 993668464",
  linkedin: "https://linkedin.com/in/laith-khlaf",
  github: "https://github.com/khlaf-laith",
  bio: "I’m an Informatics Engineer and full-stack developer with over two years of experience in software development and IT support. At Don Bosco Center, I built a system for attendance, reporting, and laptop loans used by 150 students. I also support the center’s devices, network, and biometric systems.",
  achievement:
    "Designed and deployed a management system serving 150 students and operated by one staff member, reducing report preparation time from 1–2 days to approximately 2 minutes.",
};

export const skillGroups = [
  { title: "Frontend Development", icon: "layout", items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js"] },
  { title: "Backend Development", icon: "server", items: ["PHP", "Laravel"] },
  { title: "Programming Languages", icon: "code", items: ["C", "C++", "Python"] },
  { title: "Databases", icon: "database", items: ["SQL", "MySQL"] },
  { title: "Data Analysis", icon: "chart", items: ["Microsoft Power BI", "Microsoft Excel"] },
  { title: "UI/UX and Design Concepts", icon: "pen", items: ["Wireframe Creation", "Responsive Web Design", "Design Thinking"] },
  { title: "IT Infrastructure and Technical Support", icon: "wrench", items: ["System Maintenance", "Network Troubleshooting", "Biometric System Configuration", "Hardware Deployment"] },
  { title: "Tools and Platforms", icon: "git", items: ["Git", "GitHub", "Microsoft Office Suite"] },
];

export type Project = {
  id: string; name: string; flagship?: boolean; description: string;
  features?: string[]; impact?: string[]; tech: string[]; github?: string;
  variant: "dashboard" | "network" | "wave" | "terminal";
};

export const projects: Project[] = [
  {
    id: "study-zone", name: "Study Zone Management System", flagship: true, variant: "dashboard",
    description: "I built Study Zone for Don Bosco Center to replace paper attendance records. Staff use it to track attendance, prepare reports, and manage laptop loans for 150 students.",
    features: [
      "Real-time check-in/check-out tracking",
      "Filtering students by academic specialization",
      "Daily and monthly attendance analytics",
      "One-click reporting",
      "Laptop lending records: borrower, checkout and return times, usage duration for 10 devices",
    ],
    impact: ["150 students served", "Operated by 1 staff member", "Reports: 1–2 days → ~2 minutes"],
    tech: ["PHP", "Laravel", "Blade", "React.js"],
  },
  {
    id: "bee-connect", name: "Bee Connect", variant: "network",
    description: "Bee Connect brings job seekers and employers together, with tools for networking and finding collaborators on projects.",
    tech: ["TypeScript", "HTML5", "CSS3", "JavaScript", "SQL"],
    github: "https://github.com/khlaf-laith/BeeConnect.git",
  },
  {
    id: "neuro-note", name: "Neuro Note", variant: "wave",
    description: "Neuro Note uses signals from an Edge headpiece to trigger piano notes in a web app, allowing real-time musical playback.",
    tech: ["TypeScript", "HTML5", "CSS3", "JavaScript", "React.js", "Edge Device API Integration"],
    github: "https://github.com/khlaf-laith/NeuroNote-Typescript.git",
  },
  {
    id: "car-logix", name: "Car Logix", variant: "terminal",
    description: "A C desktop app for a car warehouse to manage vehicle details and parts inventory, with filters to find records quickly.",
    tech: ["C"],
    github: "https://github.com/khlaf-laith/CarLogix-C.git",
  },
];

export const experience = {
  org: "Don Bosco Center", place: "Damascus, Syria", role: "IT Specialist & Web Developer (Full-time)", period: "May 2024 – Present",
  items: [
    { text: "Designed, built, and deployed the Study Zone Management System.", highlight: true },
    { text: "Implemented real-time attendance tracking." },
    { text: "Developed automated daily and monthly reporting, cutting report preparation from 1–2 days to approximately 2 minutes.", highlight: true },
    { text: "Created a laptop-lending management module for 10 devices." },
    { text: "Configured and maintained Windows laptops." },
    { text: "Managed biometric attendance and access-control devices." },
    { text: "Maintained the center's network infrastructure." },
    { text: "Provided daily hardware and software support to students and administrative staff." },
  ],
};

export const education = { degree: "Bachelor's Degree in Informatics Engineering", school: "Al-Rasheed Private University, Damascus, Syria", period: "2020 – 2025" };
export const certificate = { name: "Data Analysis Using Microsoft Power BI Tools", provider: "Insight" };

export const volunteering = [
  { org: "Faith and Light Organization", place: "Khabab, Daraa", period: "2021 – Present", text: "Organized and supported educational, recreational, and physical activities for individuals with special needs.", hours: "About 3 hours a week (approximately 156 hours annually)" },
  { org: "St. Ephrem Patriarchal Development Committee", place: "Daraa", period: "2020 – 2021", text: "Participated in a two-month agricultural assistance project, supporting beneficiary registration, data verification, and the organized distribution of agricultural supplies to local rural communities.", hours: "About 6 hours per distribution day" },
  { org: "Sham Star House", place: "Damascus", period: "2020 – Present", text: "Provided personal care, educational assistance, and daily support for residents with special needs.", hours: "About 18 hours a month (approximately 216 hours annually)" },
];

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Professional Working Proficiency" },
  { name: "German", level: "Elementary (A2)" },
];

export const navItems = [
  { id: "home", label: "Home" }, { id: "about", label: "About" }, { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" }, { id: "experience", label: "Experience" },
  { id: "education", label: "Education" }, { id: "contact", label: "Contact" },
];
