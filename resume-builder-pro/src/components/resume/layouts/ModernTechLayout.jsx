import React from 'react'

export default function ModernTechLayout({ data, theme }) {
  const { personal = {}, summary, experience = [], education = [], skills = [], projects = [], certifications = [], languages = [] } = data || {}
  const c = theme.colors
  const f = theme.fonts
  const sp = theme.spacing || { pad: '1.9rem 2.35rem', gap: '1.1rem', line: 1.5 }
  const accentText = c.accentText || c.accent

  return (
    <div
      className="resume-paper"
      style={{
        padding: 0,
        fontFamily: f.body,
        color: c.text,
        fontSize: `${12.9 * (theme.scale || 1)}px`,
        lineHeight: sp.line,
      }}
    >
      {/* Engineering Obsidian Top Strip */}
      <header
        style={{
          background: c.headerBg || '#0B101B',
          color: c.headerText || '#F8FAFC',
          padding: '2rem 2.35rem',
          borderBottom: `3.5px solid ${c.accent}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.2rem',
          WebkitPrintColorAdjust: 'exact',
          printColorAdjust: 'exact',
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.68em', letterSpacing: '0.16em', textTransform: 'uppercase', color: c.accent, marginBottom: '0.35rem' }}>
            // {personal.role || 'Software Engineer'}
          </div>
          <h1 style={{ fontFamily: f.display, fontSize: '2.15em', fontWeight: 700, margin: 0, lineHeight: 1.1, letterSpacing: '-0.025em' }}>
            {personal.fullName || 'Your Full Name'}
          </h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.28rem 0.9rem', marginTop: '0.65rem', fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.73em', opacity: 0.85 }}>
            {[personal.email, personal.phone, personal.location, personal.website, personal.linkedin].filter(Boolean).map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>
        {theme.showPhoto && theme.photoShape !== 'none' && personal.photo && (
          <img
            src={personal.photo}
            alt=""
            style={{
              width: 76,
              height: 76,
              objectFit: 'cover',
              borderRadius: theme.photoShape === 'circle' ? '50%' : '12px',
              border: `2px solid ${c.accent}`,
              flexShrink: 0,
            }}
          />
        )}
      </header>

      <div style={{ padding: sp.pad }}>
        {/* Summary */}
        {summary && (
          <section style={{ marginBottom: sp.gap }}>
            <p style={{ margin: 0, fontSize: '0.92em', color: c.text, paddingLeft: '0.85rem', borderLeft: `3px solid ${c.accent}` }}>
              {summary}
            </p>
          </section>
        )}

        {/* Tech Stack Chips */}
        {skills.length > 0 && (
          <section style={{ marginBottom: sp.gap }}>
            <h2 style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.72em', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: accentText, margin: '0 0 0.5rem' }}>
              01 · Technical Stack
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.32rem' }}>
              {skills.map((s, i) => (
                <span
                  key={i}
                  style={{
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontSize: '0.74em',
                    fontWeight: 500,
                    background: c.chipBg || '#EEF2FF',
                    color: accentText,
                    border: `1px solid ${c.line}`,
                    padding: '0.2rem 0.56rem',
                    borderRadius: '5px',
                    WebkitPrintColorAdjust: 'exact',
                    printColorAdjust: 'exact',
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Engineering Experience with Timeline Rail */}
        {experience.length > 0 && (
          <section style={{ marginBottom: sp.gap }}>
            <h2 style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.72em', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: accentText, margin: '0 0 0.65rem' }}>
              02 · Experience
            </h2>
            <div style={{ borderLeft: `1.5px solid ${c.line}`, paddingLeft: '1.1rem' }}>
              {experience.map((exp, i) => (
                <div key={exp.id || i} style={{ position: 'relative', marginBottom: i < experience.length - 1 ? '0.95rem' : 0 }}>
                  <span
                    style={{
                      position: 'absolute',
                      left: '-1.4rem',
                      top: '0.34rem',
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: c.accent,
                      border: '2px solid #fff',
                      boxShadow: `0 0 0 1px ${c.accent}`,
                    }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.6rem', flexWrap: 'wrap' }}>
                    <div>
                      <strong style={{ fontFamily: f.display, fontSize: '0.98em', color: c.text }}>{exp.role || 'Engineer'}</strong>
                      {exp.company && <span style={{ color: accentText, fontWeight: 600 }}> · {exp.company}</span>}
                    </div>
                    {(exp.start || exp.end) && (
                      <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.72em', color: c.muted }}>
                        {exp.start || ''}{exp.start && exp.end ? ' → ' : ''}{exp.end || ''}
                      </span>
                    )}
                  </div>
                  {exp.description && (
                    <p style={{ margin: '0.28rem 0 0', fontSize: '0.88em', whiteSpace: 'pre-line', color: c.text }}>{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Featured Projects */}
        {projects.length > 0 && (
          <section style={{ marginBottom: sp.gap }}>
            <h2 style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.72em', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: accentText, margin: '0 0 0.6rem' }}>
              03 · Featured Projects
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: projects.length > 1 ? '1fr 1fr' : '1fr', gap: '0.75rem' }}>
              {projects.map((pr, i) => (
                <div key={pr.id || i} style={{ padding: '0.7rem 0.85rem', borderRadius: '8px', border: `1px solid ${c.line}`, background: '#FAFBFC' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
                    <strong style={{ fontFamily: f.display, fontSize: '0.9em', color: c.text }}>{pr.name || 'Project'}</strong>
                  </div>
                  {pr.link && (
                    <div style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.7em', color: accentText, marginTop: '0.12rem', wordBreak: 'break-all' }}>
                      {pr.link}
                    </div>
                  )}
                  {pr.description && <p style={{ margin: '0.26rem 0 0', fontSize: '0.82em', color: c.muted, lineHeight: 1.42 }}>{pr.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education / Certs / Languages */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: '1.5rem', borderTop: `1px solid ${c.line}`, paddingTop: '0.9rem' }}>
          {education.length > 0 && (
            <section>
              <h2 style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.72em', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: accentText, margin: '0 0 0.45rem' }}>
                04 · Education
              </h2>
              {education.map((ed, i) => (
                <div key={ed.id || i} style={{ marginBottom: '0.35rem' }}>
                  <strong style={{ fontSize: '0.9em', display: 'block' }}>{ed.school || 'University'}</strong>
                  <span style={{ fontSize: '0.81em', color: c.muted }}>{ed.degree}{ed.year ? ` · ${ed.year}` : ''}</span>
                </div>
              ))}
            </section>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            {certifications.length > 0 && (
              <section>
                <h2 style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.72em', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: accentText, margin: '0 0 0.4rem' }}>
                  Certifications
                </h2>
                {certifications.map((cert, i) => (
                  <p key={cert.id || i} style={{ margin: '0 0 0.2rem', fontSize: '0.82em' }}>
                    {cert.name}{cert.year ? <span style={{ color: c.muted }}> ({cert.year})</span> : ''}
                  </p>
                ))}
              </section>
            )}
            {languages.length > 0 && (
              <section>
                <h2 style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.72em', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: accentText, margin: '0 0 0.35rem' }}>
                  Languages
                </h2>
                <p style={{ margin: 0, fontSize: '0.82em', color: c.text }}>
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
