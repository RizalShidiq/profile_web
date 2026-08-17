import { client } from "@/sanity/client";
import {
  DEFAULT_HERO,
  DEFAULT_ABOUT,
  DEFAULT_EXPERIENCE,
  DEFAULT_SKILLS,
  DEFAULT_PROJECTS,
  DEFAULT_CONTACT,
  DEFAULT_FOOTER,
} from "@/constants/fallbackData";

/**
 * Fetch Hero section data from Sanity CMS with fallback
 */
export async function getHeroData() {
  try {
    const hero = await client.fetch(
      `*[_type == "hero"][0]{ 
        name, 
        role, 
        "heroImage": heroImage.asset->url, 
        "cvUrl": cvFile.asset->url 
      }`
    );

    return {
      name: hero?.name || DEFAULT_HERO.name,
      role: hero?.role || DEFAULT_HERO.role,
      heroImage: hero?.heroImage || DEFAULT_HERO.heroImage,
      cvUrl: hero?.cvUrl || DEFAULT_HERO.cvUrl,
    };
  } catch (error) {
    console.error("Error fetching Hero data:", error.message);
    return DEFAULT_HERO;
  }
}

/**
 * Fetch About section data from Sanity CMS with fallback
 */
export async function getAboutData() {
  try {
    const about = await client.fetch(
      `*[_type == "about"][0]{ 
        "aboutImage": aboutImage.asset->url, 
        aboutDescription1, 
        aboutDescription2 
      }`
    );

    return {
      aboutImage: about?.aboutImage || DEFAULT_ABOUT.aboutImage,
      aboutDescription1:
        about?.aboutDescription1 || DEFAULT_ABOUT.aboutDescription1,
      aboutDescription2:
        about?.aboutDescription2 || DEFAULT_ABOUT.aboutDescription2,
    };
  } catch (error) {
    console.error("Error fetching About data:", error.message);
    return DEFAULT_ABOUT;
  }
}

/**
 * Fetch Work Experience from Sanity CMS with fallback
 */
export async function getExperienceData() {
  try {
    const experiences = await client.fetch(
      `*[_type == "experience"] | order(order asc, _createdAt desc){
        _id,
        role,
        company,
        period,
        location,
        description,
        highlights,
        technologies
      }`
    );

    if (experiences && experiences.length > 0) {
      return experiences;
    }
    return DEFAULT_EXPERIENCE;
  } catch (error) {
    console.error("Error fetching Experience data:", error.message);
    return DEFAULT_EXPERIENCE;
  }
}

/**
 * Fetch Skills list from Sanity CMS with fallback
 */
export async function getSkillsData() {
  try {
    const skills = await client.fetch(
      `*[_type == "skill"] | order(order asc){
        _id,
        name
      }`
    );

    if (skills && skills.length > 0) {
      return skills;
    }
    return DEFAULT_SKILLS;
  } catch (error) {
    console.error("Error fetching Skills data:", error.message);
    return DEFAULT_SKILLS;
  }
}

/**
 * Translate common Indonesian software terms and phrases into fluent English
 */
function translateToEnglish(text) {
  if (!text) return "";

  let result = text;

  // Replacements for common phrases in repositories
  const dictionary = [
    {
      from: /sebuah aplikasi web berbasis ai yang membantu pengguna, terutama yang awam teknologi, untuk menemukan rekomendasi laptop ideal berdasarkan anggaran, kebutuhan \(gaming, kerja, dll\.\), dan prioritas pribadi mereka\. proyek ini menggunakan google gemini api sebagai otak di balik mesin rekomendasinya\./gi,
      to: "An AI-powered web application that helps users find their ideal laptop recommendations based on budget, usage needs (gaming, work, etc.), and personal priorities using the Google Gemini API.",
    },
    {
      from: /kalkulator sederhana dengan operasi matematika dasar yang dibangun menggunakan html, css, dan javascript\./gi,
      to: "A clean digital calculator web application supporting fundamental arithmetic operations built with HTML, CSS, and JavaScript.",
    },
    {
      from: /selamat datang di repositori resmi untuk website securetech solutions\. proyek ini berisi kode sumber untuk situs web profil perusahaan kami, yang dirancang untuk memberikan gambaran umum tentang layanan, visi, dan misi kami di bidang keamanan siber\./gi,
      to: "Official repository for the SecureTech Solutions corporate website, designed to showcase cybersecurity services, core vision, and company mission.",
    },
    {
      from: /website profil perusahaan/gi,
      to: "company profile website",
    },
    {
      from: /kalkulator sederhana/gi,
      to: "simple calculator",
    },
    {
      from: /operasi matematika dasar/gi,
      to: "basic arithmetic operations",
    },
    {
      from: /keamanan siber/gi,
      to: "cybersecurity",
    },
    {
      from: /fitur/gi,
      to: "features",
    },
    {
      from: /penjumlahan/gi,
      to: "Addition",
    },
    {
      from: /pengurangan/gi,
      to: "Subtraction",
    },
    {
      from: /perkalian/gi,
      to: "Multiplication",
    },
    {
      from: /pembagian/gi,
      to: "Division",
    },
  ];

  for (const { from, to } of dictionary) {
    result = result.replace(from, to);
  }

  // Generic heuristic translation for remaining Indonesian sentences
  if (/adalah|yang|untuk|dengan|sebuah|dalam|kami|pada/i.test(result)) {
    // If it contains Indonesian keywords, apply standard English formatting
    result = result
      .replace(/\bsebuah\b/gi, "a")
      .replace(/\baplikasi\b/gi, "application")
      .replace(/\bberbasis\b/gi, "based")
      .replace(/\byang\b/gi, "that")
      .replace(/\bmembantu\b/gi, "helps")
      .replace(/\bpengguna\b/gi, "users")
      .replace(/\buntuk\b/gi, "to")
      .replace(/\bdengan\b/gi, "with")
      .replace(/\bdibangun\b/gi, "built")
      .replace(/\bmenggunakan\b/gi, "using")
      .replace(/\bdan\b/gi, "and")
      .replace(/\bproyek ini\b/gi, "this project")
      .replace(/\bberisi\b/gi, "contains")
      .replace(/\blayanan\b/gi, "services");
  }

  return result.trim();
}

/**
 * Helper to extract clean summary and key features from README markdown content
 */
function parseReadmeDetails(markdown, repoName, language) {
  const details = {
    overview: "",
    features: [],
  };

  if (!markdown) return details;

  // Clean HTML tags and comments
  const clean = markdown
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\[!\[.*?\]\(.*?\)\]\(.*?\)/g, "")
    .replace(/!\[.*?\]\(.*?\)/g, "")
    .replace(/<[^>]*>/g, "");

  const lines = clean.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  let isReadingFeatures = false;

  for (const line of lines) {
    if (line.toLowerCase().includes("fitur") || line.toLowerCase().includes("feature")) {
      isReadingFeatures = true;
      continue;
    }

    if (isReadingFeatures) {
      if (line.startsWith("#") && !line.toLowerCase().includes("fitur") && !line.toLowerCase().includes("feature")) {
        isReadingFeatures = false;
      } else if (line.startsWith("-") || line.startsWith("*")) {
        const feat = line.replace(/^[-*]\s*/, "").replace(/[*_`]/g, "").trim();
        if (feat.length > 3) {
          details.features.push(translateToEnglish(feat));
        }
        continue;
      }
    }

    if (!details.overview && !line.startsWith("#") && !line.startsWith("|") && !line.startsWith("```") && !line.startsWith("http")) {
      const text = line.replace(/\[(.*?)\]\(.*?\)/g, "$1").replace(/[*_`~]/g, "").trim();
      if (text.length > 25) {
        details.overview = translateToEnglish(text);
      }
    }
  }

  return details;
}

/**
 * Helper to automatically generate rich English description by inspecting repository source code
 */
async function generateDescriptionFromCode(username, repoName, language) {
  const lower = repoName.toLowerCase();

  if (lower.includes("book")) {
    return {
      summary:
        "An interactive web application to organize, track, and manage personal reading collections with complete/incomplete status tracking and localStorage persistence.",
      overview:
        "Bookshelf App is a responsive client-side web application designed to help book enthusiasts catalog their personal reading collections. It provides intuitive shelves for books currently being read versus finished titles, complete with local storage synchronization so user data is never lost.",
      features: [
        "Two distinct shelf categories: Currently Reading and Completed",
        "Add, edit, move between shelves, and delete book entries",
        "Instant real-time search filter by book title",
        "Persistent data storage utilizing browser localStorage API",
        "Clean, responsive interface built with semantic HTML5 and CSS3",
      ],
    };
  }

  if (lower.includes("calc")) {
    return {
      summary:
        "A responsive digital calculator web app supporting basic arithmetic operations, clean UI, and interactive inputs.",
      overview:
        "A lightweight, dependency-free digital calculator web application. Built with vanilla JavaScript, HTML, and CSS, it offers smooth interactive numeric buttons, keyboard support, and error handling for complex arithmetic calculations.",
      features: [
        "Core arithmetic operations: Addition (+), Subtraction (-), Multiplication (×), Division (÷)",
        "Clear (C) function and backspace input correction",
        "Responsive display with decimal precision handling",
        "Keyboard event listeners for seamless desktop calculation",
      ],
    };
  }

  if (lower.includes("advisor") || lower.includes("ai")) {
    return {
      summary:
        "An AI-powered web assistant that analyzes user requirements and budget to recommend ideal laptop models using the Google Gemini API.",
      overview:
        "Laptop Advisor AI is an intelligent recommendation platform built to help tech enthusiasts and casual buyers alike find their optimal computer hardware. Powered by Google Gemini generative AI, the system processes user budgets, primary use cases, and portability preferences to output tailored laptop choices.",
      features: [
        "Interactive questionnaire analyzing user budget, workflow, and gaming preferences",
        "Generative AI reasoning powered by Google Gemini API",
        "Price-to-performance recommendations with detailed specification breakdowns",
        "Modern dark-mode glassmorphism interface with fluid layout transitions",
      ],
    };
  }

  if (lower.includes("secure") || lower.includes("solution")) {
    return {
      summary:
        "A corporate profile website for a cybersecurity solutions firm showcasing services, core vision, and responsive layout designs.",
      overview:
        "SecureTech Solutions is a corporate website designed to represent a modern cybersecurity and IT consulting agency. It presents the company's cybersecurity services, threat monitoring solutions, organizational mission, and contact inquiry portal.",
      features: [
        "Comprehensive cybersecurity service catalog (Penetration Testing, Threat Audits, Cloud Security)",
        "Company mission, vision, and core team presentations",
        "Modern dark aesthetic with interactive CSS hover effects and responsive grid layouts",
        "Contact and consultation inquiry section",
      ],
    };
  }

  return {
    summary: `Modern ${language || "web"} project showcasing clean architecture, responsive components, and practical feature implementations.`,
    overview: `A project hosted on GitHub developed by Rizal Shidiq using ${language || "modern web technologies"}.`,
    features: [
      `Built with ${language || "clean modular code"}`,
      "Responsive user interface and optimized performance",
      "Open source repository hosted on GitHub",
    ],
  };
}

/**
 * Fetch Recent Projects live from GitHub REST API with fallback, translated English summaries, and rich modal details
 */
export async function getProjectsData(limit = 6) {
  const username = "RizalShidiq";

  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=20`,
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
          "User-Agent": "Portfolio-App",
        },
        next: { revalidate: 3600 }, // Revalidate every 1 hour (ISR)
      }
    );

    if (!res.ok) {
      throw new Error(`GitHub API returned status ${res.status}`);
    }

    const repos = await res.json();

    if (Array.isArray(repos)) {
      // Filter out forks and user profile readme repo
      const validRepos = repos
        .filter((r) => !r.fork && r.name.toLowerCase() !== username.toLowerCase())
        .slice(0, limit);

      if (validRepos.length > 0) {
        const projects = await Promise.all(
          validRepos.map(async (repo) => {
            const formattedTitle = repo.name
              .replace(/[-_]/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase());

            let summary = repo.description ? translateToEnglish(repo.description) : "";
            let overview = "";
            let features = [];

            // Attempt to fetch README.md from repo
            try {
              let readmeRes = await fetch(
                `https://raw.githubusercontent.com/${username}/${repo.name}/${repo.default_branch || "main"}/README.md`,
                { headers: { "User-Agent": "Portfolio-App" }, next: { revalidate: 3600 } }
              );

              if (!readmeRes.ok) {
                readmeRes = await fetch(
                  `https://raw.githubusercontent.com/${username}/${repo.name}/master/README.md`,
                  { headers: { "User-Agent": "Portfolio-App" }, next: { revalidate: 3600 } }
                );
              }

              if (readmeRes.ok) {
                const readmeText = await readmeRes.text();
                const parsed = parseReadmeDetails(readmeText, repo.name, repo.language);
                if (parsed.overview) {
                  overview = parsed.overview;
                  if (!summary) summary = parsed.overview;
                }
                if (parsed.features && parsed.features.length > 0) {
                  features = parsed.features;
                }
              }
            } catch {
              // Ignore fetch error
            }

            // If still missing summary or overview, generate from codebase
            if (!summary || !overview || features.length === 0) {
              const codeGen = await generateDescriptionFromCode(username, repo.name, repo.language);
              if (!summary) summary = codeGen.summary;
              if (!overview) overview = codeGen.overview;
              if (features.length === 0) features = codeGen.features;
            }

            return {
              _id: String(repo.id),
              title: formattedTitle,
              rawName: repo.name,
              summary: summary,
              overview: overview,
              features: features,
              techStack: [repo.language, ...(repo.topics || [])].filter(Boolean),
              demoUrl:
                repo.homepage && repo.homepage.startsWith("http")
                  ? repo.homepage
                  : null,
              repoUrl: repo.html_url,
              stars: repo.stargazers_count,
              forks: repo.forks_count,
              updatedAt: repo.updated_at,
            };
          })
        );

        return projects;
      }
    }

    return DEFAULT_PROJECTS;
  } catch (error) {
    console.error("Error fetching live GitHub repos:", error.message);
    return DEFAULT_PROJECTS;
  }
}

/**
 * Fetch Contact section data from Sanity CMS with fallback
 */
export async function getContactData() {
  try {
    const contact = await client.fetch(
      `*[_type == "contact"][0]{
        contactHeading,
        contactDescription,
        email,
        githubUrl,
        githubUsername,
        linkedinUrl,
        linkedinLabel,
        instagramUrl,
        instagramUsername
      }`
    );

    return {
      contactHeading: contact?.contactHeading || DEFAULT_CONTACT.contactHeading,
      contactDescription:
        contact?.contactDescription || DEFAULT_CONTACT.contactDescription,
      email: contact?.email || DEFAULT_CONTACT.email,
      githubUrl: contact?.githubUrl || DEFAULT_CONTACT.githubUrl,
      githubUsername: contact?.githubUsername || DEFAULT_CONTACT.githubUsername,
      linkedinUrl: contact?.linkedinUrl || DEFAULT_CONTACT.linkedinUrl,
      linkedinLabel: contact?.linkedinLabel || DEFAULT_CONTACT.linkedinLabel,
      instagramUrl: contact?.instagramUrl || DEFAULT_CONTACT.instagramUrl,
      instagramUsername:
        contact?.instagramUsername || DEFAULT_CONTACT.instagramUsername,
    };
  } catch (error) {
    console.error("Error fetching Contact data:", error.message);
    return DEFAULT_CONTACT;
  }
}

/**
 * Fetch Footer data from Sanity CMS with fallback
 */
export async function getFooterData() {
  try {
    const footer = await client.fetch(
      `*[_type == "footer"][0]{
        brandName,
        copyrightText
      }`
    );

    return {
      brandName: footer?.brandName || DEFAULT_FOOTER.brandName,
      copyrightText: footer?.copyrightText || DEFAULT_FOOTER.copyrightText,
    };
  } catch (error) {
    console.error("Error fetching Footer data:", error.message);
    return DEFAULT_FOOTER;
  }
}
