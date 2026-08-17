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
 * Fetch Recent Projects live from GitHub REST API with fallback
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
        return validRepos.map((repo) => {
          // Format repository name for clean title (e.g. laptop-advisor-ai -> Laptop Advisor AI)
          const formattedTitle = repo.name
            .replace(/[-_]/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());

          // Description or clean fallback
          const summary =
            repo.description ||
            `Open source project on GitHub built with ${repo.language || "modern web technologies"}.`;

          return {
            _id: String(repo.id),
            title: formattedTitle,
            summary: summary,
            coverImage: `https://opengraph.githubassets.com/1/${username}/${repo.name}`,
            techStack: [repo.language, ...(repo.topics || [])].filter(Boolean),
            demoUrl:
              repo.homepage && repo.homepage.startsWith("http")
                ? repo.homepage
                : null,
            repoUrl: repo.html_url,
            stars: repo.stargazers_count,
            forks: repo.forks_count,
          };
        });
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
