import { useState } from 'react'
import { PROFILE } from '../data/content'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function ContactForm({ t, lang }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [projectType, setProjectType] = useState(0)
  const [timeline, setTimeline] = useState(1)
  const [details, setDetails] = useState('')
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [generatedBrief, setGeneratedBrief] = useState('')

  const typeLabel = t.contact.fields.typeOptions[projectType] || t.contact.fields.typeOptions[0]
  const timelineLabel = t.contact.fields.timelineOptions[timeline] || t.contact.fields.timelineOptions[0]

  function validate() {
    const nextErrors = {}
    if (name.trim().length < 2) {
      nextErrors.name = t.contact.errors.name
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = t.contact.errors.email
    }
    if (details.trim().length < 20) {
      nextErrors.details = t.contact.errors.details
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function buildBriefText() {
    if (lang === 'en') {
      return [
        `Project Inquiry for ${PROFILE.fullName}`,
        `Name: ${name.trim()}`,
        `Reply Email: ${email.trim()}`,
        `Project Type: ${typeLabel}`,
        `Estimated Timeline: ${timelineLabel}`,
        '',
        'Project Summary:',
        details.trim(),
      ].join('\n')
    }
    return [
      `Brief Proyek untuk ${PROFILE.fullName}`,
      `Nama: ${name.trim()}`,
      `Email Balasan: ${email.trim()}`,
      `Jenis Pekerjaan: ${typeLabel}`,
      `Perkiraan Linimasa: ${timelineLabel}`,
      '',
      'Ringkasan Kebutuhan:',
      details.trim(),
    ].join('\n')
  }

  function handleEmailSubmit(event) {
    event.preventDefault()
    if (!validate()) {
      setStatus({ type: 'error', message: t.contact.errors.summaryPrefix })
      return
    }

    const bodyText = buildBriefText()
    setGeneratedBrief(bodyText)
    const subject =
      lang === 'en'
        ? `[Freelance Inquiry] ${typeLabel} - ${name.trim()}`
        : `[Brief Freelance] ${typeLabel} - ${name.trim()}`

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`
    setStatus({ type: 'success', message: t.contact.successEmail })
    window.location.href = mailtoHref
  }

  async function handleCopyBrief() {
    if (!validate()) {
      setStatus({ type: 'error', message: t.contact.errors.summaryPrefix })
      return
    }
    const bodyText = buildBriefText()
    setGeneratedBrief(bodyText)

    try {
      await navigator.clipboard.writeText(bodyText)
      setStatus({ type: 'success', message: t.contact.successCopy })
    } catch {
      setStatus({ type: 'error', message: t.contact.copyError })
    }
  }

  return (
    <div className="surface-card p-5 sm:p-7">
      <h3 className="heading-card">{t.contact.formHeading}</h3>
      <p className="text-sm mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
        {t.contact.formHint}
      </p>

      <form onSubmit={handleEmailSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="brief-name" className="block text-sm font-semibold mb-1.5">
              {t.contact.fields.nameLabel}
            </label>
            <input
              id="brief-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
              }}
              placeholder={t.contact.fields.namePlaceholder}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'brief-name-error' : undefined}
              className="field-control"
            />
            {errors.name && (
              <p id="brief-name-error" role="alert" className="text-xs font-medium mt-1.5" style={{ color: 'var(--status-error)' }}>
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="brief-email" className="block text-sm font-semibold mb-1.5">
              {t.contact.fields.emailLabel}
            </label>
            <input
              id="brief-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
              }}
              placeholder={t.contact.fields.emailPlaceholder}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'brief-email-error' : undefined}
              className="field-control"
            />
            {errors.email && (
              <p id="brief-email-error" role="alert" className="text-xs font-medium mt-1.5" style={{ color: 'var(--status-error)' }}>
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="brief-type" className="block text-sm font-semibold mb-1.5">
              {t.contact.fields.typeLabel}
            </label>
            <select
              id="brief-type"
              value={projectType}
              onChange={(e) => setProjectType(Number(e.target.value))}
              className="field-control"
            >
              {t.contact.fields.typeOptions.map((option, idx) => (
                <option key={option} value={idx}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="brief-timeline" className="block text-sm font-semibold mb-1.5">
              {t.contact.fields.timelineLabel}
            </label>
            <select
              id="brief-timeline"
              value={timeline}
              onChange={(e) => setTimeline(Number(e.target.value))}
              className="field-control"
            >
              {t.contact.fields.timelineOptions.map((option, idx) => (
                <option key={option} value={idx}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="brief-details" className="block text-sm font-semibold mb-1.5">
            {t.contact.fields.detailsLabel}
          </label>
          <textarea
            id="brief-details"
            rows={4}
            value={details}
            onChange={(e) => {
              setDetails(e.target.value)
              if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }))
            }}
            placeholder={t.contact.fields.detailsPlaceholder}
            aria-invalid={Boolean(errors.details)}
            aria-describedby={errors.details ? 'brief-details-error' : undefined}
            className="field-control resize-y"
          />
          {errors.details && (
            <p id="brief-details-error" role="alert" className="text-xs font-medium mt-1.5" style={{ color: 'var(--status-error)' }}>
              {errors.details}
            </p>
          )}
        </div>

        {status && (
          <div
            role={status.type === 'error' ? 'alert' : 'status'}
            className="text-sm font-medium px-4 py-3 rounded-md border"
            style={{
              backgroundColor: status.type === 'error' ? 'var(--status-error-bg)' : 'var(--status-success-bg)',
              borderColor: status.type === 'error' ? 'var(--status-error)' : 'var(--status-success)',
              color: status.type === 'error' ? 'var(--status-error)' : 'var(--status-success)',
            }}
          >
            {status.message}
          </div>
        )}

        <div className="flex flex-wrap gap-3 pt-1">
          <button type="submit" className="btn-primary">
            {t.contact.submitEmail}
          </button>
          <button type="button" onClick={handleCopyBrief} className="btn-secondary">
            {t.contact.copyBrief}
          </button>
        </div>

        {generatedBrief && (
          <div className="pt-4 rule-top">
            <p className="font-mono-meta text-xs mb-2" style={{ color: 'var(--ink-secondary)' }}>
              {t.contact.previewLabel}
            </p>
            <pre
              className="font-mono-meta text-xs p-3.5 rounded-md border overflow-x-auto whitespace-pre-wrap"
              style={{
                backgroundColor: 'var(--bg-band)',
                borderColor: 'var(--rule)',
                color: 'var(--ink-primary)',
              }}
            >
              {generatedBrief}
            </pre>
          </div>
        )}
      </form>
    </div>
  )
}
