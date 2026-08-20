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
 * Helper to extract clean summary from README.md content as-is (without translation)
 */
function extractSummaryFromReadme(markdown) {
  if (!markdown) return null;

  // Clean HTML tags, comments, badge links, and images for the preview summary
  const clean = markdown
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\[!\[.*?\]\(.*?\)\]\(.*?\)/g, "")
    .replace(/!\[.*?\]\(.*?\)/g, "")
    .replace(/<[^>]*>/g, "");

  const lines = clean.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  for (const line of lines) {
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

    if (text.length > 20) {
      return text.length > 200 ? text.slice(0, 197) + "..." : text;
    }
  }

  return null;
}

/**
 * Helper to generate simple summary from code if README is absent
 */
function generateFallbackSummary(repoName, language) {
  const lower = repoName.toLowerCase();
  if (lower.includes("book")) {
    return "Aplikasi web interaktif untuk mengelola dan mencatat koleksi buku bacaan pribadi dengan status rak dan localStorage.";
  }
  if (lower.includes("calc")) {
    return "Aplikasi web kalkulator sederhana dengan operasi matematika dasar menggunakan HTML, CSS, dan JavaScript.";
  }
  if (lower.includes("advisor") || lower.includes("ai")) {
    return "Aplikasi web rekomendasi laptop berbasis AI menggunakan Google Gemini API.";
  }
  if (lower.includes("secure") || lower.includes("solution")) {
    return "Website profil perusahaan SecureTech Solutions di bidang layanan keamanan siber.";
  }
  return `Proyek open-source di GitHub yang dibangun menggunakan ${language || "web technologies"}.`;
}

/**
 * Fetch Recent Projects live from GitHub REST API with full original README.md content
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

            let readmeText = null;
            let summary = repo.description || "";

            // Attempt to fetch full original README.md from repo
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
                readmeText = await readmeRes.text();
                const extracted = extractSummaryFromReadme(readmeText);
                if (extracted) {
                  summary = extracted;
                }
              }
            } catch {
              // Ignore fetch error
            }

            if (!summary) {
              summary = generateFallbackSummary(repo.name, repo.language);
            }

            return {
              _id: String(repo.id),
              title: formattedTitle,
              rawName: repo.name,
              summary: summary,
              readmeContent: readmeText,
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
