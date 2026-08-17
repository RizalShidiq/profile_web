export const DEFAULT_HERO = {
  name: "Rizal Nur Afifuddin Shidiq",
  role: "Web & AI Developer",
  heroImage: "/img/1.jpg",
  cvUrl: "#",
};

export const DEFAULT_ABOUT = {
  aboutImage:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDctr6jjJNqOyw2s53e8IM9hfGLjhM0XIVmpzQ0E_dWfTkrbkoydVVzbeSkWJ7eiZ4BYltboa37_1BqPWGg0wIqBO6mNZ0KyTDU0smgM1Y8ptAZM-kRaavaizxBkLZVbaBWEvb6XGnp25m_mbQidvoUL37-YOVE0rwlu3soydfGw2ytGEuldTiErRgX-y3C0LrqlfRAJ2AMYvs4e_fNEGi3vBV_OsHx7_-Mm7-HuhKl0_g5JwUs5wDx3tfINxIXIBpAdbIs2VZs6Zcy",
  aboutDescription1:
    "Passionate Web & AI Developer with an Informatics Engineering background (GPA 3.91/4.00) and enterprise internship experience at IT Strategy & Architecture Division, PT Bank Negara Indonesia (Persero) Tbk.",
  aboutDescription2:
    "Skilled in developing modern, responsive web interfaces with HTML, CSS, JavaScript (React.js, Vue.js, Next.js, Tailwind CSS), backend services (Node.js), and Python-based AI modules with a strong commitment to clean architecture, microservices, and software quality assurance. Nominated internationally at the 24th APICTA Awards in Kaohsiung, Taiwan.",
};

export const DEFAULT_EXPERIENCE = [
  {
    _id: "1",
    role: "IT Strategy & Architecture Intern",
    company: "PT. Bank Negara Indonesia (Persero) Tbk.",
    period: "April 2026 – Juli 2026",
    location: "Jakarta, Indonesia",
    description:
      "Implemented Software Testing Life Cycle (STLC) for the DigiMS Enhancement project (P24105) based on enterprise microservices architecture and Oracle DB.",
    highlights: [
      "Designed comprehensive Flow Test Cases matrices (positive & negative testing) for Debit Card Module, Photo Card Module, and New CMS Instant Card API integration.",
      "Executed SIT environment testing validating UI workflows, cross-service REST API integrations, and Stored Procedures with a 100% Pass Rate.",
      "Managed defect tracking and verification using ICC Delivery Form (ICC_DF) on BNI GitLab to resolve critical functional defects.",
      "Conducted Regression Testing ensuring system stability across KCU/KCP branch levels without regression bugs prior to production release.",
    ],
    technologies: [
      "Microservices",
      "REST API",
      "Oracle DB",
      "GitLab",
      "STLC",
      "SIT Testing",
    ],
  },
];

export const DEFAULT_SKILLS = [
  { _id: "1", name: "React.js / Next.js" },
  { _id: "2", name: "Vue.js" },
  { _id: "3", name: "JavaScript (ES6+)" },
  { _id: "4", name: "Node.js" },
  { _id: "5", name: "Tailwind CSS" },
  { _id: "6", name: "HTML5 & CSS3" },
  { _id: "7", name: "Python & AI Integration" },
  { _id: "8", name: "RESTful APIs" },
  { _id: "9", name: "Software QA & Testing" },
  { _id: "10", name: "Git & GitHub" },
  { _id: "11", name: "Postman" },
  { _id: "12", name: "Oracle DB / SQL" },
];

export const DEFAULT_PROJECTS = [
  {
    _id: "1",
    title: "E-Commerce Dashboard",
    summary: "A modern admin dashboard for an e-commerce platform.",
    coverImage: "/img/1.jpg",
    techStack: ["Next.js", "Tailwind CSS", "Sanity"],
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    _id: "2",
    title: "AI Image Generator",
    summary: "Web app that generates images using OpenAI API.",
    coverImage: "/img/1.jpg",
    techStack: ["React", "Node.js", "OpenAI"],
    demoUrl: "#",
    repoUrl: "#",
  },
];

export const DEFAULT_CONTACT = {
  contactHeading: "Let's Work Together",
  contactDescription:
    "I'm currently open to new opportunities. Whether you have a project proposal or just want to say hi, feel free to connect with me!",
  email: "rzl.nas247@gmail.com",
  githubUrl: "https://github.com/RizalShidiq",
  githubUsername: "RizalShidiq",
  linkedinUrl: "https://www.linkedin.com/in/rizal-shidiq/",
  linkedinLabel: "Let's connect!",
  instagramUrl: "https://www.instagram.com/rizalshidiq/",
  instagramUsername: "@rizalshidiq",
};

export const DEFAULT_FOOTER = {
  brandName: "Rizal Nur Afifuddin Shidiq",
  copyrightText: "All rights reserved.",
};
