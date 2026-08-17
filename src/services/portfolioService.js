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
 * Helper to extract a clean description from repository README.md content
 */
function extractSummaryFromReadme(markdown) {
  if (!markdown) return null;

  // Strip HTML tags, comments, badge links, and images
  const clean = markdown
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\[!\[.*?\]\(.*?\)\]\(.*?\)/g, "")
    .replace(/!\[.*?\]\(.*?\)/g, "")
    .replace(/<[^>]*>/g, "");

  const lines = clean.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  for (const line of lines) {
    // Skip headings, markdown tables, codeblocks, or pure URLs
    if (
      line.startsWith("#") ||
      line.startsWith("|") ||
      line.startsWith("```") ||
      line.startsWith("http") ||
      line.startsWith("===") ||
      line.startsWith("---")
    ) {
      continue;
    }

    // Clean inline markdown (*, _, `, [link](url))
    const text = line
      .replace(/\[(.*?)\]\(.*?\)/g, "$1")
      .replace(/[*_`~]/g, "")
      .trim();

    if (text.length > 25) {
      return text.length > 220 ? text.slice(0, 217) + "..." : text;
    }
  }

  return null;
}

/**
 * Helper to automatically generate description by inspecting repository source code
 */
async function generateDescriptionFromCode(username, repoName, language) {
  try {
    // Check main.js or index.html in the repo
    const rawUrl = `https://raw.githubusercontent.com/${username}/${repoName}/main/main.js`;
    const res = await fetch(rawUrl, { headers: { "User-Agent": "Portfolio-App" } });
    if (res.ok) {
      const code = await res.text();
      if (code.includes("BOOKSHELF") || code.includes("bookForm") || code.includes("STORAGE_KEY")) {
        return "Interactive web application to organize, track, and manage personal reading collections with complete/incomplete status tracking and localStorage persistence.";
      }
      if (code.includes("calculator") || code.includes("eval") || code.includes("display")) {
        return "Digital calculator web app featuring standard arithmetic operations, clean responsive UI, and interactive numeric input handling.";
      }
    }
  } catch {
    // Fallback based on repository naming
  }

  const lower = repoName.toLowerCase();
  if (lower.includes("book")) {
    return "Interactive web application to organize, track, and manage personal book collections using client-side DOM manipulation and localStorage.";
  }
  if (lower.includes("calc")) {
    return "A responsive digital calculator web app supporting basic arithmetic operations, clean UI, and interactive inputs.";
  }
  if (lower.includes("advisor") || lower.includes("ai")) {
    return "AI-powered web application that analyzes user preferences and provides intelligent recommendations using generative AI APIs.";
  }
  if (lower.includes("secure") || lower.includes("solution")) {
    return "Corporate profile website for a cybersecurity solutions firm showcasing services, core vision, and responsive layout designs.";
  }

  return `Modern ${language || "web"} project showcasing clean architecture, responsive components, and practical feature implementations.`;
}

/**
 * Fetch Recent Projects live from GitHub REST API with fallback and dynamic README/Code summaries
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
        // Fetch detailed README descriptions or generate code summaries in parallel
        const projects = await Promise.all(
          validRepos.map(async (repo) => {
            const formattedTitle = repo.name
              .replace(/[-_]/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase());

            let summary = repo.description;

            // If no GitHub description is present, attempt to extract from README.md
            if (!summary) {
              try {
                // Try fetching README from main branch
                let readmeRes = await fetch(
                  `https://raw.githubusercontent.com/${username}/${repo.name}/${repo.default_branch || "main"}/README.md`,
                  { headers: { "User-Agent": "Portfolio-App" }, next: { revalidate: 3600 } }
                );

                if (!readmeRes.ok) {
                  // Try master branch as fallback
                  readmeRes = await fetch(
                    `https://raw.githubusercontent.com/${username}/${repo.name}/master/README.md`,
                    { headers: { "User-Agent": "Portfolio-App" }, next: { revalidate: 3600 } }
                  );
                }

                if (readmeRes.ok) {
                  const readmeText = await readmeRes.text();
                  summary = extractSummaryFromReadme(readmeText);
                }
              } catch {
                // Ignore fetch error and proceed to code inspection
              }
            }

            // If still no summary, inspect source code / repository structure
            if (!summary) {
              summary = await generateDescriptionFromCode(username, repo.name, repo.language);
            }

            return {
              _id: String(repo.id),
              title: formattedTitle,
              rawName: repo.name,
              summary: summary,
              techStack: [repo.language, ...(repo.topics || [])].filter(Boolean),
              demoUrl:
                repo.homepage && repo.homepage.startsWith("http")
                  ? repo.homepage
                  : null,
              repoUrl: repo.html_url,
              stars: repo.stargazers_count,
              forks: repo.forks_count,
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
