import { useEffect, useState } from 'react'
import { PROFILE } from '../data/content'

function ThemeIcon({ theme }) {
  if (theme === 'dark') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    )
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

export default function Header({ t, lang, onToggleLang, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const navLinks = [
    { href: '#karya', label: t.nav.work },
    { href: '#layanan', label: t.nav.services },
    { href: '#profil', label: t.nav.profile },
    { href: '#kontak', label: t.nav.contact },
  ]

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>
      <header
        className="sticky top-0 z-40 rule-bottom"
        style={{ backgroundColor: 'var(--bg-canvas)' }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 h-16">
            <a
              href="#beranda"
              className="font-display text-lg sm:text-xl font-semibold tracking-tight inline-flex items-center min-h-[44px]"
              style={{ color: 'var(--ink-primary)' }}
            >
              {PROFILE.brandName}
            </a>

            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center min-h-[44px] px-3.5 text-sm font-medium rounded-md hover:underline underline-offset-4"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleLang}
                aria-label={t.nav.langAria}
                className="font-mono-meta inline-flex items-center justify-center min-h-[44px] min-w-[48px] px-2.5 text-xs font-medium rounded-md border cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--input-border)',
                  color: 'var(--ink-primary)',
                }}
              >
                {lang === 'id' ? 'EN' : 'ID'}
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? t.nav.themeAriaToLight : t.nav.themeAriaToDark}
                aria-pressed={theme === 'dark'}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 text-xs font-semibold rounded-md border cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--input-border)',
                  color: 'var(--ink-primary)',
                }}
              >
                <ThemeIcon theme={theme} />
                <span className="hidden sm:inline">
                  {theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                className="md:hidden inline-flex items-center justify-center min-h-[44px] px-3.5 text-sm font-semibold rounded-md border cursor-pointer"
                style={{
                  backgroundColor: menuOpen ? 'var(--accent)' : 'var(--bg-surface)',
                  borderColor: menuOpen ? 'var(--accent)' : 'var(--input-border)',
                  color: menuOpen ? 'var(--accent-ink)' : 'var(--ink-primary)',
                }}
              >
                {menuOpen ? t.nav.menuClose : t.nav.menuOpen}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              className="md:hidden py-3 rule-top"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between min-h-[44px] px-3 rounded-md text-base font-medium"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </header>
    </>
  )
}
