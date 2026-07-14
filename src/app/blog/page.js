import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { client } from "@/sanity/client";
import Link from "next/link";

export default async function BlogPage() {
  let posts = [];
  try {
    posts = await client.fetch(
      `*[_type == "post"] | order(publishedAt desc){
        title,
        "slug": slug.current,
        "mainImage": mainImage.asset->url,
        publishedAt
      }`
    );
  } catch (error) {
    console.error(error);
  }

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 px-6 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12">Blog</h2>
          <div className="flex flex-col gap-8">
            {posts?.length > 0 ? posts.map((post, index) => (
              <Link href={`/blog/${post.slug}`} key={index}>
                <div className="group bg-surface-dark p-6 rounded-2xl border border-[#254632] hover:border-primary/50 transition-colors flex flex-col md:flex-row gap-6 items-center">
                  {post.mainImage && (
                    <div className="w-full md:w-48 h-32 rounded-xl overflow-hidden shrink-0">
                      <div
                        className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{ backgroundImage: `url(${post.mainImage})` }}
                      ></div>
                    </div>
                  )}
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                    <p className="text-gray-400 text-sm">
                      {new Date(post.publishedAt).toLocaleDateString("en-US", {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </Link>
            )) : (
              <p className="text-gray-400">No blog posts found. Connect to Sanity CMS to add some!</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
