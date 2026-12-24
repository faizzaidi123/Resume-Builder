import React from 'react'

export default function MinimalLayout({ data, theme }) {
  const { personal = {}, summary, experience = [], education = [], skills = [], projects = [], certifications = [], languages = [] } = data || {}
  const c = theme.colors
  const f = theme.fonts
  const sp = theme.spacing || { pad: '2.5rem 2.7rem', gap: '1.3rem', line: 1.54 }
  const contacts = [personal.email, personal.phone, personal.location, personal.website, personal.linkedin].filter(Boolean)

  const Row = ({ label, children }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '126px 1fr', gap: '1.25rem', marginBottom: sp.gap, alignItems: 'start' }}>
      <div style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.72em', textTransform: 'uppercase', letterSpacing: '0.12em', color: c.accent, paddingTop: '0.2rem', fontWeight: 600 }}>
        {label}
      </div>
      <div style={{ minWidth: 0 }}>{children}</div>
    </div>
  )

  return (
    <div
      className="resume-paper"
      style={{
        fontFamily: f.body,
        color: c.text,
        padding: sp.pad,
        fontSize: `${13.1 * (theme.scale || 1)}px`,
        lineHeight: sp.line,
      }}
    >
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', paddingBottom: '1.15rem', marginBottom: sp.gap, borderBottom: `1px solid ${c.line}` }}>
        <div>
          <h1 style={{ fontFamily: f.display, fontSize: '2.15em', fontWeight: 700, margin: 0, color: c.primary, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
            {personal.fullName || 'Your Full Name'}
          </h1>
          <p style={{ margin: '0.32rem 0 0', fontSize: '1em', color: c.muted, fontWeight: 500 }}>
            {personal.role || 'Target Job Title'}
          </p>
        </div>
        <div style={{ textAlign: 'right', fontSize: '0.77em', color: c.muted, lineHeight: 1.65 }}>
          {contacts.map((item, i) => <div key={i}>{item}</div>)}
        </div>
      </header>

      {summary && (
        <Row label="Profile">
          <p style={{ margin: 0, fontSize: '0.92em', color: c.text }}>{summary}</p>
        </Row>
      )}

      {experience.length > 0 && (
        <Row label="Experience">
          {experience.map((exp, i) => (
            <div key={exp.id || i} style={{ marginBottom: i < experience.length - 1 ? '0.95rem' : 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.96em', color: c.primary }}>
                  {exp.role || 'Role'} <span style={{ color: c.muted, fontWeight: 500 }}>— {exp.company || 'Company'}</span>
                </strong>
                {(exp.start || exp.end) && (
                  <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.72em', color: c.muted }}>
                    {exp.start || ''}{exp.start && exp.end ? ' – ' : ''}{exp.end || ''}
                  </span>
                )}
              </div>
              {exp.description && <p style={{ margin: '0.28rem 0 0', fontSize: '0.89em', whiteSpace: 'pre-line', color: c.text }}>{exp.description}</p>}
            </div>
          ))}
        </Row>
      )}

      {projects.length > 0 && (
        <Row label="Projects">
          {projects.map((pr, i) => (
            <div key={pr.id || i} style={{ marginBottom: i < projects.length - 1 ? '0.65rem' : 0 }}>
              <strong style={{ fontSize: '0.93em', color: c.primary }}>{pr.name || 'Project'}</strong>
              {pr.link && <span style={{ fontSize: '0.75em', color: c.muted, marginLeft: '0.5rem' }}>{pr.link}</span>}
              {pr.description && <p style={{ margin: '0.18rem 0 0', fontSize: '0.87em', color: c.muted }}>{pr.description}</p>}
            </div>
          ))}
        </Row>
      )}

      {education.length > 0 && (
        <Row label="Education">
          {education.map((ed, i) => (
            <div key={ed.id || i} style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', marginBottom: i < education.length - 1 ? '0.45rem' : 0 }}>
              <div>
                <strong style={{ fontSize: '0.92em', color: c.primary }}>{ed.school || 'Institution'}</strong>
                {ed.degree && <span style={{ fontSize: '0.86em', color: c.muted }}> · {ed.degree}</span>}
              </div>
              {ed.year && <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.72em', color: c.muted }}>{ed.year}</span>}
            </div>
          ))}
        </Row>
      )}

      {skills.length > 0 && (
        <Row label="Skills">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem 0.65rem', fontSize: '0.88em', color: c.text }}>
            {skills.map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
        </Row>
      )}

      {certifications.length > 0 && (
        <Row label="Credentials">
          {certifications.map((cert, i) => (
            <div key={cert.id || i} style={{ fontSize: '0.86em', marginBottom: '0.25rem' }}>
              <strong>{cert.name}</strong>{cert.year && <span style={{ color: c.muted }}> · {cert.year}</span>}
            </div>
          ))}
        </Row>
      )}

      {languages.length > 0 && (
        <Row label="Languages">
          <p style={{ margin: 0, fontSize: '0.86em', color: c.text }}>
            {languages.map((l) => `${l.name}${l.level ? ` (${l.level})` : ''}`).join('  ·  ')}
          </p>
        </Row>
      )}
    </div>
  )
}
