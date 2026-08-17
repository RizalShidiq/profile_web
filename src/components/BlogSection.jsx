import { getBlogPostsData } from "@/services/portfolioService";
import BlogClient from "./BlogClient";

export default async function BlogSection() {
  const posts = await getBlogPostsData(3);

  return (
    <section className="py-20 px-6" id="blog">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title-design mb-16">Recent Articles</h2>
        <BlogClient posts={posts} />
      </div>
    </section>
  );
}
