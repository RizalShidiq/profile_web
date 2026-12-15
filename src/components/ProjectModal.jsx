import { useEffect, useRef } from 'react'

export default function ProjectModal({ project, lang, t, onClose }) {
  const closeBtnRef = useRef(null)
  const previousFocusRef = useRef(null)

  useEffect(() => {
    if (!project) return
    previousFocusRef.current = document.activeElement
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus()
      }
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      style={{ backgroundColor: 'rgba(20, 19, 17, 0.72)' }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        className="w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-lg border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--rule)',
          boxShadow: 'var(--frame-shadow)',
        }}
      >
        <div
          className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-4 sm:px-7 rule-bottom"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          <div className="min-w-0">
            <p className="font-mono-meta text-xs" style={{ color: 'var(--ink-secondary)' }}>
              {project.index} · {project.year}
            </p>
            <h2 id="modal-project-title" className="heading-card mt-0.5 truncate">
              {project.name}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="btn-secondary shrink-0 px-3.5 text-sm"
          >
            {t.work.modal.close}
          </button>
        </div>

        <div className="px-5 py-6 sm:px-7 space-y-6">
          {project.recognition && (
            <p
              className="text-sm font-semibold px-3.5 py-2.5 rounded-md border"
              style={{
                backgroundColor: 'var(--bg-band)',
                borderColor: 'var(--rule)',
                color: 'var(--ink-primary)',
              }}
            >
              {t.work.modal.recognition}: {project.recognition[lang]}
            </p>
          )}

          {project.image ? (
            <div className="media-frame">
              <img
                src={project.image}
                alt={project.imageAlt[lang]}
                className="w-full h-auto block"
              />
            </div>
          ) : project.architectureDiagram ? (
            <div
              className="rounded-lg border p-4 sm:p-5 space-y-3"
              style={{ backgroundColor: 'var(--bg-band)', borderColor: 'var(--rule)' }}
            >
              {project.architectureDiagram.map((item) => (
                <div
                  key={item.layer}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-2.5 last:pb-0 border-b last:border-b-0"
                  style={{ borderColor: 'var(--rule)' }}
                >
                  <span className="font-mono-meta text-xs font-medium" style={{ color: 'var(--accent)' }}>
                    {item.layer}
                  </span>
                  <span className="text-sm" style={{ color: 'var(--ink-primary)' }}>
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-5">
            <div>
              <h3 className="font-mono-meta text-xs font-medium mb-1.5" style={{ color: 'var(--ink-secondary)' }}>
                {t.work.modal.problem}
              </h3>
              <p className="text-sm sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                {project.problem[lang]}
              </p>
            </div>

            <div className="pt-4 rule-top">
              <h3 className="font-mono-meta text-xs font-medium mb-1.5" style={{ color: 'var(--ink-secondary)' }}>
                {t.work.modal.architecture}
              </h3>
              <p className="text-sm sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                {project.architecture[lang]}
              </p>
            </div>

            <div className="pt-4 rule-top">
              <h3 className="font-mono-meta text-xs font-medium mb-1.5" style={{ color: 'var(--ink-secondary)' }}>
                {t.work.modal.engineeringProof}
              </h3>
              <p className="text-sm sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                {project.proof[lang]}
              </p>
            </div>

            <div className="pt-4 rule-top">
              <h3 className="font-mono-meta text-xs font-medium mb-2" style={{ color: 'var(--ink-secondary)' }}>
                {t.work.modal.stack}
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="font-mono-meta text-xs px-2.5 py-1 rounded border"
                    style={{
                      backgroundColor: 'var(--bg-band)',
                      borderColor: 'var(--rule)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-5 rule-top flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                {t.work.liveDemoLabel}
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              {t.work.repoLabel}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
