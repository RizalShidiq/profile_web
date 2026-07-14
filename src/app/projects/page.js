import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { client } from "@/sanity/client";
import Link from "next/link";

export default async function ProjectsPage() {
  let projects = [];
  try {
    projects = await client.fetch(
      `*[_type == "project"] | order(_createdAt desc){
        title,
        "slug": slug.current,
        "coverImage": coverImage.asset->url,
        summary,
        techStack,
        demoUrl,
        repoUrl
      }`
    );
  } catch (error) {
    console.error(error);
  }

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 px-6 min-h-screen">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12">All Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {projects?.length > 0 ? projects.map((project, index) => (
              <div key={index} className="group bg-[#112117] rounded-2xl overflow-hidden border border-[#254632] hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5">
                <Link href={`/projects/${project.slug}`}>
                  <div className="relative h-48 overflow-hidden cursor-pointer">
                    {project.coverImage ? (
                      <div
                        className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{ backgroundImage: `url(${project.coverImage})` }}
                      ></div>
                    ) : (
                      <div className="w-full h-full bg-surface-dark flex items-center justify-center">
                        <span className="material-symbols-outlined text-4xl text-gray-500">image</span>
                      </div>
                    )}
                  </div>
                </Link>
                <div className="p-6">
                  <Link href={`/projects/${project.slug}`}>
                    <h4 className="text-white text-xl font-bold mb-2 hover:text-primary transition-colors cursor-pointer">{project.title}</h4>
                  </Link>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack?.map((tech, i) => (
                      <span key={i} className="text-[10px] font-bold px-3 py-1 bg-surface-dark text-primary rounded-full uppercase tracking-wider">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            )) : (
              <p className="text-gray-400">No projects found. Add some in Sanity Studio!</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
