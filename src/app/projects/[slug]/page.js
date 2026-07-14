import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { client } from "@/sanity/client";
import { notFound } from "next/navigation";

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  
  let project = null;
  try {
    project = await client.fetch(
      `*[_type == "project" && slug.current == $slug][0]{
        title,
        "coverImage": coverImage.asset->url,
        summary,
        techStack,
        demoUrl,
        repoUrl,
        content
      }`,
      { slug }
    );
  } catch (error) {
    console.error(error);
  }

  if (!project && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    // Only throw 404 if Sanity is configured but project not found
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 px-6 min-h-screen">
        <div className="max-w-4xl mx-auto">
          {project ? (
            <>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{project.title}</h1>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.techStack?.map((tech, i) => (
                  <span key={i} className="text-xs font-bold px-3 py-1 bg-surface-dark text-primary rounded-full uppercase tracking-wider">{tech}</span>
                ))}
              </div>
              
              {project.coverImage && (
                <div className="w-full h-64 md:h-96 rounded-2xl overflow-hidden mb-12 border border-[#254632]">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${project.coverImage})` }}
                  ></div>
                </div>
              )}
              
              <div className="prose prose-invert prose-primary max-w-none">
                {/* Normally you'd use @portabletext/react here to render project.content */}
                <p className="text-gray-300 text-lg leading-relaxed">{project.summary}</p>
                <div className="mt-8 p-6 bg-surface-dark rounded-xl border border-[#254632]">
                  <p className="text-gray-400 italic">
                    Note: Detailed content rendering requires PortableText setup once CMS is populated.
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <h2 className="text-2xl font-bold text-white mb-4">Project detail view</h2>
              <p className="text-gray-400">Please connect Sanity CMS to view project details for "{slug}".</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
