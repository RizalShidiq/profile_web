"use client";
import { useState, useEffect } from "react";
import { PortableText } from "next-sanity";

export default function BlogClient({ posts }) {
  const [selectedPost, setSelectedPost] = useState(null);

  const closeModal = () => setSelectedPost(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedPost) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedPost]);

  return (
    <>
      <div className="grid md:grid-cols-3 gap-8">
        {posts.map((post, index) => (
          <div key={post._id || index} className="group bg-surface-dark rounded-2xl overflow-hidden border border-border-card hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 flex flex-col cursor-pointer">
            <div 
              className="block relative h-48 overflow-hidden cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              {post.mainImage ? (
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${post.mainImage})` }}
                ></div>
              ) : (
                <div className="w-full h-full bg-surface-dark flex items-center justify-center">
                  <span className="material-symbols-outlined text-4xl text-gray-500">article</span>
                </div>
              )}
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <p className="text-gray-400 text-xs mb-3 font-medium uppercase tracking-wider">
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </p>
              <h4 className="text-white text-xl font-bold mb-2 group-hover:text-primary transition-colors cursor-pointer" onClick={() => setSelectedPost(post)}>
                {post.title}
              </h4>
              <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                {/* Optional: Add summary logic here if you add summary to post schema later */}
              </p>
              <div className="mt-auto pt-4 border-t border-border-card">
                <button 
                  onClick={() => setSelectedPost(post)}
                  className="flex items-center text-primary text-sm font-bold"
                >
                  <span>Read Article</span>
                  <span className="material-symbols-outlined text-sm ml-1 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Popup */}
      {selectedPost && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm transition-opacity">
          <div 
            className="absolute inset-0 cursor-pointer"
            onClick={closeModal}
          ></div>
          <div className="relative w-full max-w-3xl max-h-[90vh] bg-surface-dark border border-border-card rounded-2xl flex flex-col shadow-2xl shadow-primary/10">
            {/* Close Button */}
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-primary text-white hover:text-[#0f0f1e] rounded-full transition-colors flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>

            {/* Modal Content - Scrollable Area */}
            <div className="overflow-y-auto w-full rounded-2xl custom-scrollbar">
              {selectedPost.mainImage && (
                <div 
                  className="w-full h-64 sm:h-80 bg-cover bg-center"
                  style={{ backgroundImage: `url(${selectedPost.mainImage})` }}
                ></div>
              )}
              <div className="p-6 sm:p-10">
                <p className="text-primary text-sm font-medium uppercase tracking-wider mb-3">
                  {new Date(selectedPost.publishedAt).toLocaleDateString("en-US", {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  {selectedPost.title}
                </h2>
                
                <div className="prose prose-invert prose-primary max-w-none text-gray-300 leading-relaxed space-y-4">
                  {selectedPost.body ? (
                    <PortableText 
                      value={selectedPost.body} 
                      components={{
                        block: {
                          normal: ({children}) => <p className="mb-4">{children}</p>,
                          h1: ({children}) => <h1 className="text-3xl font-bold text-white mb-4 mt-8">{children}</h1>,
                          h2: ({children}) => <h2 className="text-2xl font-bold text-white mb-4 mt-8">{children}</h2>,
                          h3: ({children}) => <h3 className="text-xl font-bold text-white mb-3 mt-6">{children}</h3>,
                          blockquote: ({children}) => <blockquote className="border-l-4 border-primary pl-4 italic text-gray-400 mb-4 bg-primary/5 py-2 rounded-r-lg">{children}</blockquote>,
                        },
                        list: {
                          bullet: ({children}) => <ul className="list-disc list-inside mb-4 space-y-2">{children}</ul>,
                          number: ({children}) => <ol className="list-decimal list-inside mb-4 space-y-2">{children}</ol>,
                        },
                        marks: {
                          strong: ({children}) => <strong className="text-white font-bold">{children}</strong>,
                          em: ({children}) => <em className="italic">{children}</em>,
                          link: ({value, children}) => <a href={value?.href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{children}</a>,
                        }
                      }}
                    />
                  ) : (
                    <p className="text-gray-400">No content available for this article.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
