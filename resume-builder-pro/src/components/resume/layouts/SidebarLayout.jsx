import React from 'react'

export default function SidebarLayout({ data, theme }) {
  const { personal = {}, summary, experience = [], education = [], skills = [], projects = [], certifications = [], languages = [] } = data || {}
  const c = theme.colors
  const f = theme.fonts
  const sp = theme.spacing || { pad: '2.2rem 2.2rem', gap: '1.15rem', line: 1.5 }
  const isRight = theme.side === 'right'
  const initials = (personal.fullName || 'Your Name')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('')

  const contactItems = [
    personal.email,
    personal.phone,
    personal.location,
    personal.website,
    personal.linkedin,
  ].filter(Boolean)

  const sidebar = (
    <aside
      style={{
        width: '32%',
        background: c.sidebarBg,
        color: c.sidebarText,
        padding: '2rem 1.45rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.35rem',
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
      }}
    >
      {/* Avatar / Photo */}
      {theme.showPhoto && (
        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          {personal.photo ? (
            <img
              src={personal.photo}
              alt=""
              style={{
                width: 86,
                height: 86,
                objectFit: 'cover',
                borderRadius: theme.photoShape === 'circle' ? '50%' : '12px',
                border: `2.5px solid ${c.accent}`,
              }}
            />
          ) : (
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: theme.photoShape === 'circle' ? '50%' : '12px',
                background: 'rgba(255,255,255,0.1)',
                border: `2px solid ${c.accent}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: f.display,
                fontWeight: 700,
                fontSize: '1.45em',
                color: c.accent,
                letterSpacing: '0.04em',
              }}
            >
              {initials || 'YN'}
            </div>
          )}
        </div>
      )}

      {/* Contact */}
      {contactItems.length > 0 && (
        <div>
          <p style={{ fontFamily: f.display, fontSize: '0.7em', textTransform: 'uppercase', letterSpacing: '0.14em', color: c.accent, fontWeight: 700, margin: '0 0 0.55rem' }}>
            Contact
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {contactItems.map((item, i) => (
              <p key={i} style={{ margin: 0, fontSize: '0.78em', opacity: 0.92, wordBreak: 'break-word', lineHeight: 1.4 }}>
                {item}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div>
          <p style={{ fontFamily: f.display, fontSize: '0.7em', textTransform: 'uppercase', letterSpacing: '0.14em', color: c.accent, fontWeight: 700, margin: '0 0 0.55rem' }}>
            Skills
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.32rem' }}>
            {skills.map((s, i) => (
              <span
                key={i}
                style={{
                  fontSize: '0.72em',
                  background: 'rgba(255,255,255,0.12)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  padding: '0.18rem 0.52rem',
                  borderRadius: '6px',
                  lineHeight: 1.3,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div>
          <p style={{ fontFamily: f.display, fontSize: '0.7em', textTransform: 'uppercase', letterSpacing: '0.14em', color: c.accent, fontWeight: 700, margin: '0 0 0.55rem' }}>
            Education
          </p>
          {education.map((ed, i) => (
            <div key={ed.id || i} style={{ marginBottom: i < education.length - 1 ? '0.65rem' : 0 }}>
              <p style={{ fontSize: '0.82em', margin: 0, fontWeight: 700, lineHeight: 1.35 }}>{ed.school || 'Institution'}</p>
              {ed.degree && <p style={{ fontSize: '0.74em', margin: '0.12rem 0 0', opacity: 0.85, lineHeight: 1.35 }}>{ed.degree}</p>}
              {ed.year && <p style={{ fontSize: '0.7em', margin: '0.12rem 0 0', color: c.accent, fontFamily: '"IBM Plex Mono", monospace' }}>{ed.year}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div>
          <p style={{ fontFamily: f.display, fontSize: '0.7em', textTransform: 'uppercase', letterSpacing: '0.14em', color: c.accent, fontWeight: 700, margin: '0 0 0.5rem' }}>
            Certifications
          </p>
          {certifications.map((cert, i) => (
            <p key={cert.id || i} style={{ fontSize: '0.76em', margin: '0 0 0.35rem', opacity: 0.92, lineHeight: 1.38 }}>
              {cert.name}{cert.year ? ` · ${cert.year}` : ''}
            </p>
          ))}
        </div>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <div>
          <p style={{ fontFamily: f.display, fontSize: '0.7em', textTransform: 'uppercase', letterSpacing: '0.14em', color: c.accent, fontWeight: 700, margin: '0 0 0.5rem' }}>
            Languages
          </p>
          {languages.map((l, i) => (
            <div key={l.id || i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76em', marginBottom: '0.28rem', opacity: 0.92 }}>
              <span>{l.name}</span>
              {l.level && <span style={{ opacity: 0.72 }}>{l.level}</span>}
            </div>
          ))}
        </div>
      )}
    </aside>
  )

  const main = (
    <main style={{ flex: 1, padding: sp.pad, minWidth: 0 }}>
      <header style={{ borderBottom: `2px solid ${c.line}`, paddingBottom: '0.95rem', marginBottom: sp.gap }}>
        <h1 style={{ fontFamily: f.display, fontSize: '2em', fontWeight: 700, color: c.text, margin: 0, lineHeight: 1.12, letterSpacing: '-0.02em' }}>
          {personal.fullName || 'Your Full Name'}
        </h1>
        <p style={{ margin: '0.28rem 0 0', fontSize: '0.98em', fontWeight: 600, color: c.sidebarBg }}>
          {personal.role || 'Target Job Title'}
        </p>
      </header>

      {summary && (
        <section style={{ marginBottom: sp.gap }}>
          <h2 style={{ fontFamily: f.display, fontSize: '0.76em', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c.sidebarBg, margin: '0 0 0.5rem' }}>
            Profile
          </h2>
          <p style={{ margin: 0, fontSize: '0.91em', color: c.text }}>{summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section style={{ marginBottom: sp.gap }}>
          <h2 style={{ fontFamily: f.display, fontSize: '0.76em', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c.sidebarBg, margin: '0 0 0.65rem' }}>
            Experience
          </h2>
          {experience.map((exp, i) => (
            <div key={exp.id || i} style={{ marginBottom: i < experience.length - 1 ? '0.95rem' : 0, paddingLeft: '0.75rem', borderLeft: `2px solid ${c.accent}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.96em', color: c.text }}>{exp.role || 'Role'}</strong>
                {(exp.start || exp.end) && (
                  <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.72em', color: c.muted }}>
                    {exp.start || ''}{exp.start && exp.end ? ' — ' : ''}{exp.end || ''}
                  </span>
                )}
              </div>
              {exp.company && <p style={{ margin: '0.1rem 0 0', fontSize: '0.84em', fontWeight: 600, color: c.sidebarBg }}>{exp.company}</p>}
              {exp.description && (
                <p style={{ margin: '0.32rem 0 0', fontSize: '0.87em', whiteSpace: 'pre-line', color: c.text }}>
                  {exp.description}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section>
          <h2 style={{ fontFamily: f.display, fontSize: '0.76em', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: c.sidebarBg, margin: '0 0 0.6rem' }}>
            Projects
          </h2>
          {projects.map((pr, i) => (
            <div key={pr.id || i} style={{ marginBottom: i < projects.length - 1 ? '0.7rem' : 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.92em', color: c.text }}>{pr.name || 'Project'}</strong>
                {pr.link && <span style={{ fontSize: '0.72em', color: c.muted }}>{pr.link}</span>}
              </div>
              {pr.description && <p style={{ margin: '0.18rem 0 0', fontSize: '0.85em', color: c.muted }}>{pr.description}</p>}
            </div>
          ))}
        </section>
      )}
    </main>
  )

  return (
    <div
      className="resume-paper"
      style={{
        display: 'flex',
        flexDirection: 'row',
        padding: 0,
        fontFamily: f.body,
        color: c.text,
        fontSize: `${13 * (theme.scale || 1)}px`,
        lineHeight: sp.line,
      }}
    >
      {isRight ? <>{main}{sidebar}</> : <>{sidebar}{main}</>}
    </div>
  )
}
