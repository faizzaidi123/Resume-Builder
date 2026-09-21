import React from 'react'

const CHECKS = [
  { label: 'Photo added', test: (d) => !!d.personal.photo, weight: 5 },
  { label: 'Name & target role', test: (d) => d.personal.fullName && d.personal.role, weight: 10 },
  { label: 'Contact details', test: (d) => d.personal.email && d.personal.phone, weight: 10 },
  { label: 'Summary written', test: (d) => d.summary && d.summary.length > 30, weight: 15 },
  { label: 'At least 1 experience entry', test: (d) => d.experience.length > 0, weight: 20 },
  { label: 'Experience has details', test: (d) => d.experience.some((e) => e.description && e.description.length > 20), weight: 10 },
  { label: 'At least 1 education entry', test: (d) => d.education.length > 0, weight: 10 },
  { label: '5+ skills selected', test: (d) => d.skills.length >= 5, weight: 15 },
  { label: 'Extra section added', test: (d) => d.projects.length + d.certifications.length + d.languages.length > 0, weight: 5 },
]

export default function CompletenessMeter({ data }) {
  const passed = CHECKS.filter((c) => c.test(data))
  const score = passed.reduce((sum, c) => sum + c.weight, 0)
  const missing = CHECKS.filter((c) => !c.test(data)).slice(0, 3)

  const color = score >= 85 ? 'var(--emerald)' : score >= 50 ? 'var(--gold)' : 'var(--danger)'

  return (
    <div className="p-3" style={{ borderBottom: '1px solid var(--line)', background: '#fff' }}>
      <div className="d-flex justify-content-between align-items-center mb-1">
        <span className="fw-600" style={{ fontSize: '0.82rem' }}>Resume strength</span>
        <span className="font-mono" style={{ fontSize: '0.75rem', color }}>{score}%</span>
      </div>
      <div style={{ height: '6px', background: 'var(--paper-dim)', borderRadius: '999px', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${score}%`, background: color, transition: 'width 0.3s ease' }} />
      </div>
      {missing.length > 0 && (
        <p className="mb-0 mt-2" style={{ fontSize: '0.74rem', color: 'var(--ink-soft)' }}>
          Next: {missing.map((m) => m.label).join(' · ')}
        </p>
      )}
    </div>
  )
}
