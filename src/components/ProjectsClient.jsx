"use client";
import { useState, useEffect } from "react";

/**
 * Component to render markdown content with clean styling
 */
function MarkdownRenderer({ content }) {
  if (!content) return null;

  const lines = content.split(/\r?\n/);
  const elements = [];
  let inCodeBlock = false;
  let codeBlockContent = [];
  let currentList = [];

  const flushList = () => {
    if (currentList.length > 0) {
      elements.push(
        <ul key={`list-${elements.length}`} className="space-y-2 my-3 pl-2">
          {currentList.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-gray-300 text-sm leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
              <span>{renderInlineMarkdown(item)}</span>
            </li>
          ))}
        </ul>
      );
      currentList = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Handle code blocks (```)
    if (line.trim().startsWith("```")) {
      flushList();
      if (inCodeBlock) {
        elements.push(
          <pre
            key={`code-${elements.length}`}
            className="bg-[#0b0c16] border border-border-card p-4 rounded-xl text-xs font-mono text-gray-200 overflow-x-auto my-4"
          >
            <code>{codeBlockContent.join("\n")}</code>
          </pre>
        );
        codeBlockContent = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockContent.push(line);
      continue;
    }

    // Ignore empty lines
    if (!line.trim()) {
      flushList();
      continue;
    }

    // Headings
    if (line.startsWith("# ")) {
      flushList();
      elements.push(
        <h3
          key={`h1-${elements.length}`}
          className="text-xl sm:text-2xl font-bold text-white mt-6 mb-3 border-b border-border-card pb-2"
        >
          {renderInlineMarkdown(line.replace(/^#\s+/, ""))}
        </h3>
      );
    } else if (line.startsWith("## ")) {
      flushList();
      elements.push(
        <h4
          key={`h2-${elements.length}`}
          className="text-lg sm:text-xl font-bold text-primary mt-5 mb-2.5"
        >
          {renderInlineMarkdown(line.replace(/^##\s+/, ""))}
        </h4>
      );
    } else if (line.startsWith("### ")) {
      flushList();
      elements.push(
        <h5
          key={`h3-${elements.length}`}
          className="text-base font-semibold text-white mt-4 mb-2"
        >
          {renderInlineMarkdown(line.replace(/^###\s+/, ""))}
        </h5>
      );
    } else if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
      // List items
      currentList.push(line.trim().replace(/^[-*]\s+/, ""));
    } else if (/^\d+\.\s+/.test(line.trim())) {
      // Numbered items
      currentList.push(line.trim().replace(/^\d+\.\s+/, ""));
    } else {
      flushList();
      // Regular paragraph
      elements.push(
        <p
          key={`p-${elements.length}`}
          className="text-gray-300 text-sm sm:text-base leading-relaxed my-2.5"
        >
          {renderInlineMarkdown(line)}
        </p>
      );
    }
  }

  flushList();

  return <div className="markdown-body space-y-1">{elements}</div>;
}

/**
 * Helper to render inline markdown like bold, code, links
 */
function renderInlineMarkdown(text) {
  if (!text) return "";

  // Split by inline markdown patterns
  const parts = text.split(/(\*\*.*?\*\*|`.*?`|\[.*?\]\(.*?\))/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={index}
          className="px-1.5 py-0.5 rounded bg-[#0b0c16] border border-border-card text-primary font-mono text-xs"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
    if (linkMatch) {
      return (
        <a
          key={index}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline hover:text-white transition-colors"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return part;
  });
}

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

      {/* Full Project README Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity duration-300"
          onClick={closeModal}
        >
          <div
            className="bg-[#121424] border border-border-card rounded-3xl w-full max-w-3xl max-h-[85vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-surface-dark border border-border-card text-gray-400 hover:text-white hover:border-primary flex items-center justify-center transition-colors"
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

            {/* Technologies */}
            {selectedProject.techStack && selectedProject.techStack.length > 0 && (
              <div className="mb-6 pb-6 border-b border-border-card flex flex-wrap gap-2">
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

            {/* Modal Body: Full README Content */}
            <div className="space-y-4">
              {selectedProject.readmeContent ? (
                <MarkdownRenderer content={selectedProject.readmeContent} />
              ) : (
                <div className="py-4">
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
