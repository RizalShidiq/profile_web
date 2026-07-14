import { client } from "@/sanity/client";
import BlogClient from "./BlogClient";

export default async function BlogSection() {
  let posts = [];
  
  try {
    // Fetch 3 most recent posts from Sanity, include body
    posts = await client.fetch(
      `*[_type == "post"] | order(publishedAt desc)[0...3]{
        title,
        "slug": slug.current,
        "mainImage": mainImage.asset->url,
        publishedAt,
        body
      }`
    );
  } catch (error) {
    console.error("Sanity fetch error:", error.message);
  }

  // Fallback data if Sanity is not yet configured or returns empty
  if (!posts || posts.length === 0) {
    const dummyBody = [
      {
        _type: "block",
        style: "normal",
        children: [{ _type: "span", text: "This is a dummy content paragraph to demonstrate the blog modal. You can add real content by logging into the Sanity Studio. Our rich text editor supports headings, bold text, lists, and links out of the box." }]
      }
    ];

    posts = [
      {
        title: "Building Modern Interfaces with Next.js",
        slug: "building-modern-interfaces-nextjs",
        mainImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        publishedAt: "2024-05-12T08:00:00Z",
        body: dummyBody
      },
      {
        title: "Why Tailwind CSS is My Go-To Framework",
        slug: "why-tailwind-css-go-to-framework",
        mainImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        publishedAt: "2024-04-20T10:30:00Z",
        body: dummyBody
      },
      {
        title: "The Future of Web Development in 2025",
        slug: "future-web-development-2025",
        mainImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        publishedAt: "2024-03-15T09:15:00Z",
        body: dummyBody
      }
    ];
  }

  return (
    <section className="py-20 px-6" id="blog">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h3 className="text-primary font-bold text-sm uppercase tracking-widest mb-2">Insights</h3>
          <h2 className="text-3xl font-bold text-white">Latest Articles</h2>
        </div>
        
        <BlogClient posts={posts} />

      </div>
    </section>
  );
}
