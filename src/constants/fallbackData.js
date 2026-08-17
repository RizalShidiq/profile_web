export const DEFAULT_HERO = {
  name: "Rizal Nur Afifuddin Shidiq",
  role: "Web Developer",
  heroImage: "/img/1.jpg",
  cvUrl: "#",
};

export const DEFAULT_ABOUT = {
  aboutImage:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDctr6jjJNqOyw2s53e8IM9hfGLjhM0XIVmpzQ0E_dWfTkrbkoydVVzbeSkWJ7eiZ4BYltboa37_1BqPWGg0wIqBO6mNZ0KyTDU0smgM1Y8ptAZM-kRaavaizxBkLZVbaBWEvb6XGnp25m_mbQidvoUL37-YOVE0rwlu3soydfGw2ytGEuldTiErRgX-y3C0LrqlfRAJ2AMYvs4e_fNEGi3vBV_OsHx7_-Mm7-HuhKl0_g5JwUs5wDx3tfINxIXIBpAdbIs2VZs6Zcy",
  aboutDescription1:
    "I am a passionate web developer with 5 years of experience creating seamless user interfaces. My journey began with a curiosity for how things work on the internet, which quickly turned into a career obsession.",
  aboutDescription2:
    "I specialize in front-end development but love diving into back-end logic. When I'm not coding, I'm exploring new design trends or hiking in the mountains.",
};

export const DEFAULT_SKILLS = [
  { _id: "1", name: "HTML & CSS", icon: "html", percentage: 95 },
  { _id: "2", name: "JavaScript", icon: "javascript", percentage: 85 },
  { _id: "3", name: "React / Next.js", icon: "code_blocks", percentage: 80 },
  { _id: "4", name: "UI/UX Design", icon: "brush", percentage: 75 },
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

export const DEFAULT_BLOG_POSTS = [
  {
    _id: "1",
    title: "Building Modern Interfaces with Next.js",
    slug: "building-modern-interfaces-nextjs",
    mainImage:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    publishedAt: "2024-05-12T08:00:00Z",
    body: [
      {
        _type: "block",
        style: "normal",
        children: [
          {
            _type: "span",
            text: "This is a dummy content paragraph to demonstrate the blog modal. You can add real content by logging into the Sanity Studio. Our rich text editor supports headings, bold text, lists, and links out of the box.",
          },
        ],
      },
    ],
  },
  {
    _id: "2",
    title: "Why Tailwind CSS is My Go-To Framework",
    slug: "why-tailwind-css-go-to-framework",
    mainImage:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    publishedAt: "2024-04-20T10:30:00Z",
    body: [
      {
        _type: "block",
        style: "normal",
        children: [
          {
            _type: "span",
            text: "This is a dummy content paragraph to demonstrate the blog modal. You can add real content by logging into the Sanity Studio. Our rich text editor supports headings, bold text, lists, and links out of the box.",
          },
        ],
      },
    ],
  },
  {
    _id: "3",
    title: "The Future of Web Development in 2025",
    slug: "future-web-development-2025",
    mainImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    publishedAt: "2024-03-15T09:15:00Z",
    body: [
      {
        _type: "block",
        style: "normal",
        children: [
          {
            _type: "span",
            text: "This is a dummy content paragraph to demonstrate the blog modal. You can add real content by logging into the Sanity Studio. Our rich text editor supports headings, bold text, lists, and links out of the box.",
          },
        ],
      },
    ],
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
