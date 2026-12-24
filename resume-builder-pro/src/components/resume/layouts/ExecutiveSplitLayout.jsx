import React from 'react'

export default function ExecutiveSplitLayout({ data, theme }) {
  const { personal = {}, summary, experience = [], education = [], skills = [], projects = [], certifications = [], languages = [] } = data || {}
  const c = theme.colors
  const f = theme.fonts
  const sp = theme.spacing || { pad: '2.3rem 2.55rem', gap: '1.15rem', line: 1.52 }
  const contacts = [personal.email, personal.phone, personal.location, personal.website, personal.linkedin].filter(Boolean)

  return (
    <div
      className="resume-paper"
      style={{
        fontFamily: f.body,
        color: c.text,
        padding: sp.pad,
        fontSize: `${13 * (theme.scale || 1)}px`,
        lineHeight: sp.line,
      }}
    >
      {/* Centered Boardroom Double-Rule Header */}
      <header style={{ textAlign: 'center', marginBottom: sp.gap }}>
        <div style={{ borderTop: `3px solid ${c.primary}`, borderBottom: `1px solid ${c.accent}`, padding: '1rem 0.5rem 0.9rem' }}>
          <h1
            style={{
              fontFamily: f.display,
              fontSize: '2.35em',
              fontWeight: 700,
              color: c.primary,
              margin: 0,
              letterSpacing: '0.02em',
              lineHeight: 1.08,
            }}
          >
            {personal.fullName || 'Your Full Name'}
          </h1>
          <p
            style={{
              margin: '0.32rem 0 0',
              fontSize: '0.96em',
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: c.accent,
            }}
          >
            {personal.role || 'Executive Title'}
          </p>
          {contacts.length > 0 && (
            <p style={{ margin: '0.55rem 0 0', fontSize: '0.78em', color: c.muted }}>
              {contacts.join('   |   ')}
            </p>
          )}
        </div>
      </header>

      {/* Executive Summary */}
      {summary && (
        <section style={{ marginBottom: sp.gap }}>
          <p style={{ margin: 0, fontSize: '0.94em', textAlign: 'center', color: c.text, maxWidth: '94%', marginLeft: 'auto', marginRight: 'auto' }}>
            {summary}
          </p>
        </section>
      )}

      {/* Core Competencies Band */}
      {skills.length > 0 && (
        <section
          style={{
            marginBottom: sp.gap,
            background: c.softBg || '#F8FAFC',
            border: `1px solid ${c.line}`,
            borderRadius: '6px',
            padding: '0.7rem 1rem',
            WebkitPrintColorAdjust: 'exact',
            printColorAdjust: 'exact',
          }}
        >
          <div style={{ fontSize: '0.68em', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: c.accent, textAlign: 'center', marginBottom: '0.45rem' }}>
            Core Competencies
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.25rem 0.75rem', fontSize: '0.82em', color: c.primary, fontWeight: 500, textAlign: 'center' }}>
            {skills.slice(0, 12).map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
        </section>
      )}

      {/* Professional Experience */}
      {experience.length > 0 && (
        <section style={{ marginBottom: sp.gap }}>
          <h2 style={{ fontFamily: f.display, fontSize: '0.95em', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: c.primary, borderBottom: `1.5px solid ${c.primary}`, paddingBottom: '0.28rem', margin: '0 0 0.7rem' }}>
            Executive Experience
          </h2>
          {experience.map((exp, i) => (
            <div key={exp.id || i} style={{ marginBottom: i < experience.length - 1 ? '0.95rem' : 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem' }}>
                <strong style={{ fontSize: '0.99em', color: c.primary }}>{exp.company || 'Organization'}</strong>
                {(exp.start || exp.end) && (
                  <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.74em', color: c.accent, fontWeight: 600 }}>
                    {exp.start || ''}{exp.start && exp.end ? ' — ' : ''}{exp.end || ''}
                  </span>
                )}
              </div>
              <div style={{ fontSize: '0.9em', fontWeight: 600, color: c.muted, fontStyle: 'italic', marginTop: '0.08rem' }}>
                {exp.role || 'Position'}
              </div>
              {exp.description && (
                <p style={{ margin: '0.32rem 0 0', fontSize: '0.89em', whiteSpace: 'pre-line', color: c.text }}>
                  {exp.description}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Bottom 2-column Board Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '1.6rem', borderTop: `1px solid ${c.line}`, paddingTop: '0.95rem' }}>
        <div>
          {education.length > 0 && (
            <section style={{ marginBottom: projects.length ? '0.85rem' : 0 }}>
              <h2 style={{ fontFamily: f.display, fontSize: '0.86em', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: c.primary, margin: '0 0 0.45rem' }}>
                Education
              </h2>
              {education.map((ed, i) => (
                <div key={ed.id || i} style={{ marginBottom: '0.45rem' }}>
                  <strong style={{ fontSize: '0.9em', color: c.primary, display: 'block' }}>{ed.school || 'Institution'}</strong>
                  <span style={{ fontSize: '0.83em', color: c.muted }}>{ed.degree}{ed.year ? ` · ${ed.year}` : ''}</span>
                </div>
              ))}
            </section>
          )}
          {projects.length > 0 && (
            <section>
              <h2 style={{ fontFamily: f.display, fontSize: '0.86em', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: c.primary, margin: '0 0 0.45rem' }}>
                Key Initiatives
              </h2>
              {projects.map((pr, i) => (
                <div key={pr.id || i} style={{ marginBottom: '0.45rem' }}>
                  <strong style={{ fontSize: '0.88em', color: c.primary }}>{pr.name}</strong>
                  {pr.description && <p style={{ margin: '0.12rem 0 0', fontSize: '0.82em', color: c.muted }}>{pr.description}</p>}
                </div>
              ))}
            </section>
          )}
        </div>
        <div>
          {certifications.length > 0 && (
            <section style={{ marginBottom: languages.length ? '0.85rem' : 0 }}>
              <h2 style={{ fontFamily: f.display, fontSize: '0.86em', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: c.primary, margin: '0 0 0.45rem' }}>
                Credentials
              </h2>
              {certifications.map((cert, i) => (
                <p key={cert.id || i} style={{ margin: '0 0 0.3rem', fontSize: '0.84em' }}>
                  <strong>{cert.name}</strong>{cert.year ? <span style={{ color: c.muted }}> ({cert.year})</span> : ''}
                </p>
              ))}
            </section>
          )}
          {languages.length > 0 && (
            <section>
              <h2 style={{ fontFamily: f.display, fontSize: '0.86em', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: c.primary, margin: '0 0 0.4rem' }}>
                Languages
              </h2>
              <p style={{ margin: 0, fontSize: '0.84em', color: c.text }}>
                {languages.map((l) => `${l.name}${l.level ? ` (${l.level})` : ''}`).join(' · ')}
              </p>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
