import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import ProjectModal from './components/ProjectModal'
import ContactForm from './components/ContactForm'
import { CONTENT, PROFILE, PROJECTS } from './data/content'

function readSavedTheme() {
  try {
    const saved = localStorage.getItem('rs_theme')
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // Ignore storage block
  }
  if (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark') {
    return 'dark'
  }
  return 'light'
}

function readSavedLang() {
  try {
    const saved = localStorage.getItem('rs_lang')
    if (saved === 'id' || saved === 'en') return saved
  } catch {
    // Ignore storage block
  }
  return 'id'
}

export default function App() {
  const [lang, setLang] = useState(readSavedLang)
  const [theme, setTheme] = useState(readSavedTheme)
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProject, setSelectedProject] = useState(null)
  const [copyState, setCopyState] = useState('idle')

  const t = CONTENT[lang]

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('rs_theme', theme)
    } catch {
      // Ignore storage block
    }
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('rs_lang', lang)
    } catch {
      // Ignore storage block
    }
  }, [lang])

  // Subtle MOTION 2 scroll-reveal that respects reduced motion
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || typeof IntersectionObserver === 'undefined') return

    const sections = Array.from(document.querySelectorAll('[data-reveal]'))
    sections.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add('is-pending')
      }
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-pending')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 }
    )

    sections.forEach((el) => {
      if (el.classList.contains('is-pending')) {
        observer.observe(el)
      }
    })

    return () => observer.disconnect()
  }, [])

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return PROJECTS.filter((project) => {
      const matchesCategory = activeFilter === 'all' || project.categories.includes(activeFilter)
      if (!matchesCategory) return false
      if (!query) return true
      const haystack = [
        project.name,
        project.tagline[lang],
        project.architecture[lang],
        project.stack.join(' '),
        project.recognition ? project.recognition[lang] : '',
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(query)
    })
  }, [activeFilter, searchQuery, lang])

  const flagshipProject = filteredProjects.find((p) => p.tier === 'flagship')
  const featuredProjects = filteredProjects.filter((p) => p.tier === 'featured')
  const archiveProjects = filteredProjects.filter((p) => p.tier === 'archive')

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopyState('copied')
      window.setTimeout(() => setCopyState('idle'), 2600)
    } catch {
      setCopyState('failed')
    }
  }

  return (
    <div id="beranda" className="min-h-screen flex flex-col">
      <Header
        t={t}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'id' ? 'en' : 'id'))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main id="main-content" className="flex-1">
        {/* HERO: Asymmetric Editorial Opening */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 min-w-0">
              <h1 className="heading-hero">{t.hero.headline}</h1>
              <p
                className="mt-6 text-base sm:text-lg max-w-2xl leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {t.hero.lead}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#kontak" className="btn-primary">
                  {t.hero.primaryCta}
                </a>
                <a href="#karya" className="btn-secondary">
                  {t.hero.secondaryCta}
                </a>
              </div>
            </div>

            <aside
              aria-label={t.hero.ledgerHeading}
              className="lg:col-span-5 min-w-0 surface-card p-5 sm:p-6"
            >
              <p
                className="font-mono-meta text-xs pb-3 rule-bottom"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {t.hero.ledgerHeading}
              </p>
              <dl className="divide-y" style={{ borderColor: 'var(--rule)' }}>
                {t.hero.ledgerRows.map((row) => (
                  <div
                    key={row.label}
                    className="py-3.5 first:pt-3.5 last:pb-0 flex flex-col gap-1"
                    style={{ borderColor: 'var(--rule)' }}
                  >
                    <dt className="font-mono-meta text-xs" style={{ color: 'var(--ink-secondary)' }}>
                      {row.label}
                    </dt>
                    <dd className="text-sm font-medium flex items-center gap-2" style={{ color: 'var(--ink-primary)' }}>
                      {row.live && (
                        <span
                          aria-hidden="true"
                          className="inline-block w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: 'var(--status-success)' }}
                        />
                      )}
                      <span>{row.value}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        {/* SECTION 01: SELECTED WORK (Tiered Hierarchy + Filter + Search) */}
        <section
          id="karya"
          data-reveal
          className="reveal-section max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 rule-top"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 min-w-0">
              <p className="font-mono-meta text-xs" style={{ color: 'var(--accent)' }}>
                {t.work.index}
              </p>
              <h2 className="heading-section mt-2">{t.work.heading}</h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
              {t.work.intro}
            </p>
          </div>

          {/* Filter & Search Bar */}
          <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 rule-bottom">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter proyek">
              {t.work.filters.map((filter) => {
                const isActive = activeFilter === filter.id
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className="min-h-[44px] px-4 text-sm font-semibold rounded-md border cursor-pointer"
                    style={{
                      backgroundColor: isActive ? 'var(--ink-primary)' : 'var(--bg-surface)',
                      borderColor: isActive ? 'var(--ink-primary)' : 'var(--input-border)',
                      color: isActive ? 'var(--bg-canvas)' : 'var(--ink-primary)',
                    }}
                  >
                    {filter.label}
                  </button>
                )
              })}
            </div>

            <div className="w-full md:w-80">
              <label htmlFor="project-search" className="sr-only">
                {t.work.searchLabel}
              </label>
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.work.searchPlaceholder}
                className="field-control"
              />
            </div>
          </div>

          {/* Empty State (R-27) */}
          {filteredProjects.length === 0 ? (
            <div className="mt-10 surface-card p-8 sm:p-10 text-center max-w-xl mx-auto">
              <h3 className="heading-card">{t.work.emptyTitle}</h3>
              <p className="mt-2 text-sm sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                {t.work.emptyBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('all')
                  setSearchQuery('')
                }}
                className="btn-primary mt-5"
              >
                {t.work.emptyReset}
              </button>
            </div>
          ) : (
            <div className="mt-10 space-y-12">
              {/* Flagship Full-Width Editorial Spread */}
              {flagshipProject && (
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                  <div className="lg:col-span-7 min-w-0">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(flagshipProject)}
                      className="media-frame block w-full text-left cursor-pointer group"
                      aria-label={`${t.work.detailsLabel}: ${flagshipProject.name}`}
                    >
                      <img
                        src={flagshipProject.image}
                        alt={flagshipProject.imageAlt[lang]}
                        className="w-full h-auto block"
                      />
                    </button>
                  </div>

                  <div className="lg:col-span-5 min-w-0 space-y-4">
                    <p className="font-mono-meta text-xs" style={{ color: 'var(--ink-secondary)' }}>
                      {flagshipProject.index} · {flagshipProject.year}
                    </p>
                    <h3 className="heading-section">{flagshipProject.name}</h3>
                    {flagshipProject.recognition && (
                      <p className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                        {flagshipProject.recognition[lang]}
                      </p>
                    )}
                    <p className="text-sm sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                      {flagshipProject.tagline[lang]}
                    </p>
                    <p className="text-sm" style={{ color: 'var(--ink-primary)' }}>
                      {flagshipProject.proof[lang]}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {flagshipProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-meta text-xs px-2 py-0.5 rounded border"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--rule)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2.5 pt-2">
                      <a
                        href={flagshipProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary text-sm"
                      >
                        {t.work.liveDemoLabel}
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(flagshipProject)}
                        className="btn-secondary text-sm"
                      >
                        {t.work.detailsLabel}
                      </button>
                    </div>
                  </div>
                </article>
              )}

              {/* Featured Pair: Asymmetric Visual vs Architecture Spec */}
              {featuredProjects.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-7 pt-8 rule-top">
                  {featuredProjects.map((project) => (
                    <article key={project.id} className="surface-card p-5 sm:p-6 flex flex-col justify-between gap-5 min-w-0">
                      <div className="space-y-4">
                        <div className="flex items-baseline justify-between gap-3">
                          <p className="font-mono-meta text-xs" style={{ color: 'var(--ink-secondary)' }}>
                            {project.index} · {project.year}
                          </p>
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono-meta text-xs underline underline-offset-4 min-h-[44px] inline-flex items-center"
                            style={{ color: 'var(--ink-secondary)' }}
                          >
                            GitHub
                          </a>
                        </div>

                        {project.image ? (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="media-frame block w-full text-left cursor-pointer"
                            aria-label={`${t.work.detailsLabel}: ${project.name}`}
                          >
                            <img
                              src={project.image}
                              alt={project.imageAlt[lang]}
                              loading="lazy"
                              className="w-full h-auto block"
                            />
                          </button>
                        ) : project.architectureDiagram ? (
                          <div
                            className="rounded-md border p-4 space-y-2.5"
                            style={{ backgroundColor: 'var(--bg-band)', borderColor: 'var(--rule)' }}
                          >
                            {project.architectureDiagram.map((row) => (
                              <div
                                key={row.layer}
                                className="pb-2 last:pb-0 border-b last:border-b-0"
                                style={{ borderColor: 'var(--rule)' }}
                              >
                                <p className="font-mono-meta text-xs font-medium" style={{ color: 'var(--accent)' }}>
                                  {row.layer}
                                </p>
                                <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'var(--ink-primary)' }}>
                                  {row.detail}
                                </p>
                              </div>
                            ))}
                          </div>
                        ) : null}

                        <div>
                          <h3 className="heading-card">{project.name}</h3>
                          {project.recognition && (
                            <p className="text-xs sm:text-sm font-semibold mt-1" style={{ color: 'var(--accent)' }}>
                              {project.recognition[lang]}
                            </p>
                          )}
                          <p className="text-sm mt-2" style={{ color: 'var(--ink-secondary)' }}>
                            {project.tagline[lang]}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono-meta text-xs px-2 py-0.5 rounded border"
                              style={{
                                backgroundColor: 'var(--bg-band)',
                                borderColor: 'var(--rule)',
                                color: 'var(--ink-secondary)',
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-2.5">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-primary text-sm"
                            >
                              {t.work.liveDemoLabel}
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="btn-secondary text-sm"
                          >
                            {t.work.detailsLabel}
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Compact Editorial Archive Rows */}
              {archiveProjects.length > 0 && (
                <div className="pt-8 rule-top">
                  <div className="max-w-2xl mb-5">
                    <h3 className="heading-card">{t.work.archiveHeading}</h3>
                    <p className="text-sm mt-1" style={{ color: 'var(--ink-secondary)' }}>
                      {t.work.archiveSub}
                    </p>
                  </div>

                  <div className="divide-y rule-top rule-bottom" style={{ borderColor: 'var(--rule)' }}>
                    {archiveProjects.map((project) => (
                      <article
                        key={project.id}
                        className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
                        style={{ borderColor: 'var(--rule)' }}
                      >
                        <div className="lg:col-span-3 min-w-0">
                          <p className="font-mono-meta text-xs" style={{ color: 'var(--ink-secondary)' }}>
                            {project.index} · {project.year}
                          </p>
                          <h4 className="font-display text-lg font-medium mt-0.5">{project.name}</h4>
                        </div>

                        <div className="lg:col-span-5 min-w-0">
                          <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
                            {project.tagline[lang]}
                          </p>
                          <p className="font-mono-meta text-xs mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
                            {project.stack.join(' · ')}
                          </p>
                        </div>

                        <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="btn-secondary text-xs px-3.5"
                          >
                            {t.work.detailsLabel}
                          </button>
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-secondary text-xs px-3.5"
                            >
                              Demo
                            </a>
                          ) : (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-secondary text-xs px-3.5"
                            >
                              GitHub
                            </a>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* SECTION 02: FREELANCE SERVICES & 4-STAGE PROCESS (Warm Band) */}
        <section id="layanan" data-reveal className="reveal-section surface-band py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-24 min-w-0 space-y-4">
                <p className="font-mono-meta text-xs" style={{ color: 'var(--accent)' }}>
                  {t.services.index}
                </p>
                <h2 className="heading-section">{t.services.heading}</h2>
                <p className="text-sm sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                  {t.services.intro}
                </p>
                <p className="text-sm font-medium" style={{ color: 'var(--ink-primary)' }}>
                  {t.services.availabilityNote}
                </p>
                <div className="pt-2">
                  <a href="#kontak" className="btn-primary">
                    {t.services.cta}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-8 min-w-0 divide-y rule-top rule-bottom" style={{ borderColor: 'var(--rule)' }}>
                {t.services.items.map((service) => (
                  <div
                    key={service.code}
                    className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5"
                    style={{ borderColor: 'var(--rule)' }}
                  >
                    <p className="sm:col-span-2 font-mono-meta text-sm font-medium" style={{ color: 'var(--accent)' }}>
                      {service.code}
                    </p>
                    <div className="sm:col-span-10 space-y-2 min-w-0">
                      <h3 className="heading-card">{service.title}</h3>
                      <p className="text-sm sm:text-base" style={{ color: 'var(--ink-primary)' }}>
                        {service.summary}
                      </p>
                      <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
                        {service.deliverables}
                      </p>
                      <p className="font-mono-meta text-xs pt-1" style={{ color: 'var(--ink-secondary)' }}>
                        {service.stack}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4-Step Editorial Workflow */}
            <div className="mt-14 pt-10 rule-top">
              <h3 className="heading-card mb-6">{t.services.workflowHeading}</h3>
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {t.services.workflow.map((stage) => (
                  <li key={stage.step} className="surface-card p-5 space-y-2">
                    <span className="font-mono-meta text-xs font-medium" style={{ color: 'var(--accent)' }}>
                      {stage.step}
                    </span>
                    <h4 className="font-display text-lg font-medium">{stage.title}</h4>
                    <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
                      {stage.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* SECTION 03: PROFILE, RECOGNITION & STACK */}
        <section
          id="profil"
          data-reveal
          className="reveal-section max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
        >
          <p className="font-mono-meta text-xs" style={{ color: 'var(--accent)' }}>
            {t.profile.index}
          </p>
          <h2 className="heading-section mt-2 max-w-3xl">{t.profile.heading}</h2>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-6 space-y-4 min-w-0">
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {t.profile.bioP1}
              </p>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {t.profile.bioP2}
              </p>

              <div className="pt-6">
                <h3 className="heading-card mb-4">{t.profile.credentialsHeading}</h3>
                <ul className="divide-y rule-top rule-bottom" style={{ borderColor: 'var(--rule)' }}>
                  {t.profile.credentials.map((cred) => (
                    <li
                      key={`${cred.year}-${cred.title}`}
                      className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                      style={{ borderColor: 'var(--rule)' }}
                    >
                      <span className="sm:col-span-3 font-mono-meta text-xs" style={{ color: 'var(--ink-secondary)' }}>
                        {cred.year}
                      </span>
                      <div className="sm:col-span-9 min-w-0">
                        <p className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                          {cred.title}
                        </p>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                          {cred.org}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <div className="surface-card p-5 sm:p-7">
                <h3 className="heading-card">{t.profile.stackHeading}</h3>
                <dl className="mt-5 divide-y" style={{ borderColor: 'var(--rule)' }}>
                  {t.profile.stackGroups.map((group) => (
                    <div
                      key={group.category}
                      className="py-4 first:pt-2 last:pb-0"
                      style={{ borderColor: 'var(--rule)' }}
                    >
                      <dt className="font-mono-meta text-xs font-medium" style={{ color: 'var(--accent)' }}>
                        {group.category}
                      </dt>
                      <dd className="text-sm sm:text-base mt-1.5" style={{ color: 'var(--ink-primary)' }}>
                        {group.items}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: START A PROJECT / CONTACT */}
        <section id="kontak" data-reveal className="reveal-section surface-band py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-5 min-w-0">
                <p className="font-mono-meta text-xs" style={{ color: 'var(--accent)' }}>
                  {t.contact.index}
                </p>
                <h2 className="heading-section">{t.contact.heading}</h2>
                <p className="text-sm sm:text-base" style={{ color: 'var(--ink-secondary)' }}>
                  {t.contact.intro}
                </p>

                <div className="pt-4 rule-top space-y-3">
                  <p className="font-mono-meta text-xs" style={{ color: 'var(--ink-secondary)' }}>
                    {t.contact.directHeading}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-mono-meta text-sm font-medium underline underline-offset-4 min-h-[44px] inline-flex items-center"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="btn-secondary text-xs px-3"
                    >
                      {copyState === 'copied'
                        ? t.contact.copiedEmail
                        : copyState === 'failed'
                          ? t.contact.copyFailed
                          : t.contact.copyEmail}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-sm"
                    >
                      GitHub ({PROFILE.githubHandle})
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-sm"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 min-w-0">
                <ContactForm t={t} lang={lang} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* COMPACT EDITORIAL FOOTER */}
      <footer className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
          <p style={{ color: 'var(--ink-secondary)' }}>{t.footer.note}</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center underline underline-offset-4"
              style={{ color: 'var(--ink-primary)' }}
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center underline underline-offset-4"
              style={{ color: 'var(--ink-primary)' }}
            >
              LinkedIn
            </a>
            <a
              href="#beranda"
              className="min-h-[44px] inline-flex items-center underline underline-offset-4"
              style={{ color: 'var(--accent)' }}
            >
              {t.footer.backToTop}
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        lang={lang}
        t={t}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
