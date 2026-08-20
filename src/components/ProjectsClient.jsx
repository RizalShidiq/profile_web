"use client";
import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

export default function ProjectsClient({ projects }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const closeModal = () => setSelectedProject(null);

  // Lock body scroll when modal is open and handle ESC key
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e) => {
        if (e.key === "Escape") closeModal();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "unset";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "unset";
    }
  }, [selectedProject]);

  return (
    <>
      {/* Project Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            key={project._id || index}
            onClick={() => setSelectedProject(project)}
            className="group bg-surface-dark rounded-2xl p-7 border border-border-card hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 flex flex-col justify-between hover:-translate-y-1 cursor-pointer"
          >
            <div>
              {/* Top Bar: Icon + Action Links */}
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-surface-dark border border-border-card flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-[#0f0f1e] transition-colors">
                  <span className="material-symbols-outlined text-2xl">
                    folder_open
                  </span>
                </div>

                <div
                  className="flex items-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  {project.stars > 0 && (
                    <span className="inline-flex items-center gap-1 text-xs text-yellow-400 bg-surface-dark px-2.5 py-1 rounded-md border border-border-card">
                      <span className="material-symbols-outlined text-xs">
                        star
                      </span>
                      {project.stars}
                    </span>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-surface-dark border border-border-card text-gray-300 hover:text-white hover:border-primary hover:bg-primary/10 flex items-center justify-center transition-all"
                      title="View Live Demo"
                    >
                      <span className="material-symbols-outlined text-lg">
                        visibility
                      </span>
                    </a>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-surface-dark border border-border-card text-gray-300 hover:text-white hover:border-primary hover:bg-primary/10 flex items-center justify-center transition-all"
                      title="View Source Code on GitHub"
                    >
                      <span className="material-symbols-outlined text-lg">
                        code
                      </span>
                    </a>
                  )}
                </div>
              </div>

              {/* Project Title */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              {/* Project Summary */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-3">
                {project.summary}
              </p>
            </div>

            <div>
              {/* Read Details Button Trigger */}
              <div className="flex items-center justify-between pt-4 border-t border-border-card">
                <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                  {project.techStack?.slice(0, 2).map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 bg-surface-dark text-primary text-xs font-medium rounded-md border border-border-card"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack?.length > 2 && (
                    <span className="px-1.5 py-0.5 text-gray-400 text-xs">
                      +{project.techStack.length - 2}
                    </span>
                  )}
                </div>

                <span className="inline-flex items-center text-xs font-bold text-primary group-hover:translate-x-1 transition-transform">
                  Details{" "}
                  <span className="material-symbols-outlined text-sm ml-0.5">
                    arrow_forward
                  </span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Full Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity duration-300"
          onClick={closeModal}
        >
          <div
            className="bg-[#121424] border border-border-card rounded-3xl w-full max-w-3xl max-h-[88vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl animate-in fade-in zoom-in-95 duration-200 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-surface-dark border border-border-card text-gray-400 hover:text-white hover:border-primary flex items-center justify-center transition-colors z-10"
              title="Close modal (Esc)"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>

            {/* Modal Header */}
            <div className="flex items-start gap-4 mb-6 pr-12">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-3xl">
                  folder_open
                </span>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                  {selectedProject.stars > 0 && (
                    <span className="inline-flex items-center gap-1 text-xs text-yellow-400 bg-surface-dark px-2 py-0.5 rounded-md border border-border-card">
                      <span className="material-symbols-outlined text-xs">
                        star
                      </span>
                      {selectedProject.stars}
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 font-mono">
                  github.com/RizalShidiq/{selectedProject.rawName}
                </p>
              </div>
            </div>

            {/* Technologies Badges */}
            {selectedProject.techStack && selectedProject.techStack.length > 0 && (
              <div className="mb-6 pb-4 border-b border-border-card flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-surface-dark text-white text-xs font-medium rounded-lg border border-border-card"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {/* Modal Body: Rich Markdown Viewer with HTML Support */}
            <div className="flex-grow overflow-y-auto pr-1">
              {selectedProject.readmeContent ? (
                <div className="markdown-content text-gray-200">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypeRaw]}
                    components={{
                      h1: ({ children }) => (
                        <h1 className="text-2xl sm:text-3xl font-bold text-white mt-6 mb-4 border-b border-border-card pb-2">
                          {children}
                        </h1>
                      ),
                      h2: ({ children }) => (
                        <h2 className="text-xl sm:text-2xl font-bold text-primary mt-6 mb-3 border-b border-border-card/40 pb-1.5">
                          {children}
                        </h2>
                      ),
                      h3: ({ children }) => (
                        <h3 className="text-lg sm:text-xl font-semibold text-white mt-5 mb-2">
                          {children}
                        </h3>
                      ),
                      h4: ({ children }) => (
                        <h4 className="text-base font-semibold text-gray-200 mt-4 mb-2">
                          {children}
                        </h4>
                      ),
                      p: ({ align, children, ...props }) => (
                        <p
                          className={`text-gray-300 text-sm sm:text-base leading-relaxed my-3 ${
                            align === "center" ? "text-center" : ""
                          }`}
                          {...props}
                        >
                          {children}
                        </p>
                      ),
                      ul: ({ children }) => (
                        <ul className="list-disc pl-6 space-y-2 my-3 text-gray-300 text-sm sm:text-base leading-relaxed marker:text-primary">
                          {children}
                        </ul>
                      ),
                      ol: ({ children }) => (
                        <ol className="list-decimal pl-6 space-y-2 my-3 text-gray-300 text-sm sm:text-base leading-relaxed marker:text-primary">
                          {children}
                        </ol>
                      ),
                      li: ({ children }) => (
                        <li className="leading-relaxed">{children}</li>
                      ),
                      blockquote: ({ children }) => (
                        <blockquote className="border-l-4 border-primary pl-4 py-2 my-4 bg-surface-dark/40 rounded-r-xl italic text-gray-300 text-sm sm:text-base">
                          {children}
                        </blockquote>
                      ),
                      code: ({ inline, className, children, ...props }) => {
                        return inline ? (
                          <code
                            className="px-1.5 py-0.5 rounded bg-[#0b0c16] border border-border-card text-primary font-mono text-xs"
                            {...props}
                          >
                            {children}
                          </code>
                        ) : (
                          <code className="text-xs sm:text-sm font-mono text-gray-200" {...props}>
                            {children}
                          </code>
                        );
                      },
                      pre: ({ children }) => (
                        <pre className="bg-[#0b0c16] border border-border-card p-4 sm:p-5 rounded-2xl overflow-x-auto my-4 shadow-inner text-xs sm:text-sm font-mono text-gray-200">
                          {children}
                        </pre>
                      ),
                      a: ({ href, children }) => (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary underline hover:text-white transition-colors break-words font-medium inline-flex items-center gap-1"
                        >
                          {children}
                        </a>
                      ),
                      table: ({ children }) => (
                        <div className="overflow-x-auto my-4 rounded-xl border border-border-card">
                          <table className="w-full border-collapse text-left text-sm">
                            {children}
                          </table>
                        </div>
                      ),
                      thead: ({ children }) => (
                        <thead className="bg-surface-dark text-white font-semibold border-b border-border-card">
                          {children}
                        </thead>
                      ),
                      th: ({ children }) => (
                        <th className="p-3 border-r border-border-card last:border-r-0">
                          {children}
                        </th>
                      ),
                      td: ({ children }) => (
                        <td className="p-3 border-t border-r border-border-card last:border-r-0 text-gray-300">
                          {children}
                        </td>
                      ),
                      hr: () => <hr className="my-6 border-border-card" />,
                      img: ({ src, alt, ...props }) => {
                        // If it's a small badge image (like shields.io), display inline-block
                        const isBadge = src && (src.includes("shields.io") || src.includes("badge"));
                        return (
                          <img
                            src={src}
                            alt={alt || ""}
                            className={
                              isBadge
                                ? "inline-block align-middle mr-1.5 mb-1.5 max-h-7 rounded"
                                : "rounded-2xl max-w-full my-4 border border-border-card shadow-lg"
                            }
                            {...props}
                          />
                        );
                      },
                    }}
                  >
                    {selectedProject.readmeContent}
                  </ReactMarkdown>
                </div>
              ) : (
                <div className="py-6">
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                    Deskripsi Project
                  </h4>
                  <p className="text-gray-200 text-base leading-relaxed">
                    {selectedProject.summary}
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer / Action Buttons */}
            <div className="mt-8 pt-6 border-t border-border-card flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-primary text-[#0f0f1e] font-bold text-sm hover:brightness-110 transition-all shadow-lg shadow-primary/20"
                  >
                    <span className="material-symbols-outlined text-lg">
                      visibility
                    </span>
                    Live Demo
                  </a>
                )}

                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-surface-dark border border-border-card hover:border-primary text-white hover:text-primary font-bold text-sm transition-all"
                  >
                    <span className="material-symbols-outlined text-lg">
                      code
                    </span>
                    View Code on GitHub
                  </a>
                )}
              </div>

              <button
                onClick={closeModal}
                className="w-full sm:w-auto text-xs text-gray-400 hover:text-white transition-colors"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
