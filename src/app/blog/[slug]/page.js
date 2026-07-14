import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { client } from "@/sanity/client";
import { notFound } from "next/navigation";

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  
  let post = null;
  try {
    post = await client.fetch(
      `*[_type == "post" && slug.current == $slug][0]{
        title,
        "mainImage": mainImage.asset->url,
        publishedAt,
        body
      }`,
      { slug }
    );
  } catch (error) {
    console.error(error);
  }

  if (!post && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 px-6 min-h-screen">
        <div className="max-w-3xl mx-auto">
          {post ? (
            <>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{post.title}</h1>
              <p className="text-gray-400 mb-8">
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
              
              {post.mainImage && (
                <div className="w-full h-64 md:h-96 rounded-2xl overflow-hidden mb-12 border border-[#254632]">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${post.mainImage})` }}
                  ></div>
                </div>
              )}
              
              <div className="prose prose-invert prose-primary max-w-none text-gray-300">
                <div className="mt-8 p-6 bg-surface-dark rounded-xl border border-[#254632]">
                  <p className="italic">
                    Note: Detailed content rendering requires PortableText setup once CMS is populated.
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <h2 className="text-2xl font-bold text-white mb-4">Blog Post</h2>
              <p className="text-gray-400">Please connect Sanity CMS to view the blog post for "{slug}".</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
