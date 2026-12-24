import React from 'react'

export default function HeaderBandLayout({ data, theme }) {
  const { personal = {}, summary, experience = [], education = [], skills = [], projects = [], certifications = [], languages = [] } = data || {}
  const c = theme.colors
  const f = theme.fonts
  const sp = theme.spacing || { pad: '2rem 2.5rem', gap: '1.15rem', line: 1.5 }
  const contacts = [personal.email, personal.phone, personal.location, personal.website, personal.linkedin].filter(Boolean)

  return (
    <div
      className="resume-paper"
      style={{
        padding: 0,
        fontFamily: f.body,
        color: c.text,
        fontSize: `${13.1 * (theme.scale || 1)}px`,
        lineHeight: sp.line,
      }}
    >
      <header
        style={{
          background: c.band,
          color: c.bandText,
          padding: '2.2rem 2.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1.3rem',
          WebkitPrintColorAdjust: 'exact',
          printColorAdjust: 'exact',
        }}
      >
        {theme.showPhoto && theme.photoShape !== 'none' && personal.photo && (
          <img
            src={personal.photo}
            alt=""
            style={{
              width: 82,
              height: 82,
              objectFit: 'cover',
              borderRadius: theme.photoShape === 'circle' ? '50%' : '12px',
              border: '3px solid rgba(255,255,255,0.28)',
              flexShrink: 0,
            }}
          />
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1 style={{ fontFamily: f.display, fontSize: '2.1em', fontWeight: 700, margin: 0, lineHeight: 1.12, letterSpacing: '-0.02em' }}>
            {personal.fullName || 'Your Full Name'}
          </h1>
          <p style={{ margin: '0.3rem 0 0', fontSize: '1.02em', fontWeight: 500, opacity: 0.92 }}>
            {personal.role || 'Target Job Title'}
          </p>
          {contacts.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem 0.65rem', marginTop: '0.6rem', fontSize: '0.78em', opacity: 0.85 }}>
              {contacts.map((item, i) => (
                <span key={i}>
                  {i > 0 && <span style={{ marginRight: '0.65rem', opacity: 0.5 }}>|</span>}
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      <div style={{ padding: sp.pad }}>
        {summary && (
          <section style={{ marginBottom: sp.gap }}>
            <h2 style={{ fontFamily: f.display, fontSize: '0.78em', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c.accent, margin: '0 0 0.45rem' }}>
              Summary
            </h2>
            <p style={{ margin: 0, fontSize: '0.92em', color: c.text }}>{summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section style={{ marginBottom: sp.gap }}>
            <h2 style={{ fontFamily: f.display, fontSize: '0.78em', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c.accent, margin: '0 0 0.65rem', borderBottom: `1px solid ${c.line}`, paddingBottom: '0.3rem' }}>
              Experience
            </h2>
            {experience.map((exp, i) => (
              <div key={exp.id || i} style={{ marginBottom: i < experience.length - 1 ? '0.9rem' : 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <strong style={{ fontSize: '0.97em', color: c.text }}>
                    {exp.role || 'Role'} <span style={{ color: c.accent, fontWeight: 600 }}>@ {exp.company || 'Company'}</span>
                  </strong>
                  {(exp.start || exp.end) && (
                    <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.74em', color: c.muted }}>
                      {exp.start || ''}{exp.start && exp.end ? ' — ' : ''}{exp.end || ''}
                    </span>
                  )}
                </div>
                {exp.description && (
                  <p style={{ margin: '0.28rem 0 0', fontSize: '0.89em', whiteSpace: 'pre-line', color: c.text }}>{exp.description}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section style={{ marginBottom: sp.gap }}>
            <h2 style={{ fontFamily: f.display, fontSize: '0.78em', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c.accent, margin: '0 0 0.6rem', borderBottom: `1px solid ${c.line}`, paddingBottom: '0.3rem' }}>
              Projects
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: projects.length > 1 ? '1fr 1fr' : '1fr', gap: '0.85rem' }}>
              {projects.map((pr, i) => (
                <div key={pr.id || i} style={{ padding: '0.65rem 0.8rem', borderRadius: '8px', border: `1px solid ${c.line}`, background: '#FAFBFC' }}>
                  <strong style={{ fontSize: '0.9em', color: c.text, display: 'block' }}>{pr.name || 'Project'}</strong>
                  {pr.link && <span style={{ fontSize: '0.72em', color: c.accent, display: 'block', marginTop: '0.1rem' }}>{pr.link}</span>}
                  {pr.description && <p style={{ margin: '0.25rem 0 0', fontSize: '0.82em', color: c.muted, lineHeight: 1.42 }}>{pr.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: '1.75rem', borderTop: `1px solid ${c.line}`, paddingTop: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            {education.length > 0 && (
              <section>
                <h2 style={{ fontFamily: f.display, fontSize: '0.76em', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c.accent, margin: '0 0 0.45rem' }}>
                  Education
                </h2>
                {education.map((ed, i) => (
                  <div key={ed.id || i} style={{ marginBottom: '0.45rem' }}>
                    <strong style={{ fontSize: '0.9em', display: 'block' }}>{ed.school || 'Institution'}</strong>
                    <span style={{ fontSize: '0.82em', color: c.muted }}>{ed.degree}{ed.year ? ` · ${ed.year}` : ''}</span>
                  </div>
                ))}
              </section>
            )}
            {certifications.length > 0 && (
              <section>
                <h2 style={{ fontFamily: f.display, fontSize: '0.76em', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c.accent, margin: '0 0 0.4rem' }}>
                  Certifications
                </h2>
                {certifications.map((cert, i) => (
                  <p key={cert.id || i} style={{ margin: '0 0 0.25rem', fontSize: '0.84em' }}>
                    <strong>{cert.name}</strong>{cert.year ? <span style={{ color: c.muted }}> · {cert.year}</span> : ''}
                  </p>
                ))}
              </section>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            {skills.length > 0 && (
              <section>
                <h2 style={{ fontFamily: f.display, fontSize: '0.76em', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c.accent, margin: '0 0 0.5rem' }}>
                  Skills
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.32rem' }}>
                  {skills.map((s, i) => (
                    <span key={i} style={{ fontSize: '0.76em', fontWeight: 500, padding: '0.2rem 0.55rem', borderRadius: '6px', background: '#F1F5F9', color: c.text, border: `1px solid ${c.line}` }}>
                      {s}
                    </span>
                  ))}
                </div>
              </section>
            )}
            {languages.length > 0 && (
              <section>
                <h2 style={{ fontFamily: f.display, fontSize: '0.76em', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c.accent, margin: '0 0 0.4rem' }}>
                  Languages
                </h2>
                <p style={{ margin: 0, fontSize: '0.84em', color: c.text }}>
                  {languages.map((l) => `${l.name}${l.level ? ` (${l.level})` : ''}`).join('  ·  ')}
                </p>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
