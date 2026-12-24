import React from 'react'

function ContactRow({ personal, color }) {
  const items = [
    personal.email,
    personal.phone,
    personal.location,
    personal.website,
    personal.linkedin,
  ].filter(Boolean)
  if (!items.length) return null
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem 0.7rem', fontSize: '0.78em', color, marginTop: '0.45rem' }}>
      {items.map((item, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
          {i > 0 && <span style={{ opacity: 0.45 }}>•</span>}
          {item}
        </span>
      ))}
    </div>
  )
}

function SectionHeading({ children, color, lineColor, font }) {
  return (
    <h2
      style={{
        fontFamily: font,
        fontSize: '0.76em',
        fontWeight: 700,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color,
        borderBottom: `1.5px solid ${lineColor}`,
        paddingBottom: '0.3rem',
        marginBottom: '0.65rem',
        marginTop: 0,
      }}
    >
      {children}
    </h2>
  )
}

export default function ClassicLayout({ data, theme }) {
  const { personal = {}, summary, experience = [], education = [], skills = [], projects = [], certifications = [], languages = [] } = data || {}
  const c = theme.colors
  const f = theme.fonts
  const sp = theme.spacing || { pad: '2.4rem 2.65rem', gap: '1.15rem', line: 1.52 }

  return (
    <div
      className="resume-paper"
      style={{
        fontFamily: f.body,
        color: c.text,
        padding: sp.pad,
        fontSize: `${13.2 * (theme.scale || 1)}px`,
        lineHeight: sp.line,
      }}
    >
      {/* Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.25rem',
          borderBottom: `2.5px solid ${c.primary}`,
          paddingBottom: '1rem',
          marginBottom: sp.gap,
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1
            style={{
              fontFamily: f.display,
              fontSize: '2.15em',
              fontWeight: 700,
              color: c.primary,
              margin: 0,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
            }}
          >
            {personal.fullName || 'Your Full Name'}
          </h1>
          <p
            style={{
              margin: '0.28rem 0 0',
              fontSize: '1.02em',
              fontWeight: 600,
              color: c.accent,
              letterSpacing: '0.02em',
            }}
          >
            {personal.role || 'Target Job Title'}
          </p>
          <ContactRow personal={personal} color={c.muted} />
        </div>
        {theme.showPhoto && theme.photoShape !== 'none' && personal.photo && (
          <img
            src={personal.photo}
            alt=""
            style={{
              width: 78,
              height: 78,
              objectFit: 'cover',
              borderRadius: theme.photoShape === 'circle' ? '50%' : '8px',
              border: `2px solid ${c.accent}`,
              flexShrink: 0,
            }}
          />
        )}
      </header>

      {/* Summary */}
      {summary && (
        <section style={{ marginBottom: sp.gap }}>
          <SectionHeading color={c.primary} lineColor={c.line} font={f.display}>Professional Summary</SectionHeading>
          <p style={{ margin: 0, fontSize: '0.94em', color: c.text }}>{summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section style={{ marginBottom: sp.gap }}>
          <SectionHeading color={c.primary} lineColor={c.line} font={f.display}>Experience</SectionHeading>
          {experience.map((exp, i) => (
            <div key={exp.id || i} style={{ marginBottom: i < experience.length - 1 ? '0.9rem' : 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem', flexWrap: 'wrap' }}>
                <div>
                  <strong style={{ fontSize: '0.98em', color: c.primary }}>{exp.role || 'Role Title'}</strong>
                  {exp.company && <span style={{ color: c.muted, fontWeight: 500 }}> · {exp.company}</span>}
                </div>
                {(exp.start || exp.end) && (
                  <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.75em', color: c.muted, whiteSpace: 'nowrap' }}>
                    {exp.start || ''}{exp.start && exp.end ? ' — ' : ''}{exp.end || ''}
                  </span>
                )}
              </div>
              {exp.description && (
                <p style={{ margin: '0.32rem 0 0', fontSize: '0.9em', whiteSpace: 'pre-line', color: c.text }}>
                  {exp.description}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section style={{ marginBottom: sp.gap }}>
          <SectionHeading color={c.primary} lineColor={c.line} font={f.display}>Selected Projects</SectionHeading>
          {projects.map((pr, i) => (
            <div key={pr.id || i} style={{ marginBottom: i < projects.length - 1 ? '0.65rem' : 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.94em', color: c.primary }}>{pr.name || 'Project Name'}</strong>
                {pr.link && <span style={{ fontSize: '0.76em', color: c.accent }}>{pr.link}</span>}
              </div>
              {pr.description && <p style={{ margin: '0.2rem 0 0', fontSize: '0.88em', color: c.muted }}>{pr.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section style={{ marginBottom: sp.gap }}>
          <SectionHeading color={c.primary} lineColor={c.line} font={f.display}>Education</SectionHeading>
          {education.map((ed, i) => (
            <div key={ed.id || i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem', marginBottom: i < education.length - 1 ? '0.45rem' : 0 }}>
              <div>
                <strong style={{ fontSize: '0.93em', color: c.primary }}>{ed.school || 'Institution'}</strong>
                {ed.degree && <span style={{ color: c.muted, fontSize: '0.88em' }}> — {ed.degree}</span>}
              </div>
              {ed.year && <span style={{ fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.75em', color: c.muted }}>{ed.year}</span>}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section style={{ marginBottom: (certifications.length || languages.length) ? sp.gap : 0 }}>
          <SectionHeading color={c.primary} lineColor={c.line} font={f.display}>Core Skills</SectionHeading>
          <p style={{ margin: 0, fontSize: '0.89em', color: c.text }}>
            {skills.join('  ·  ')}
          </p>
        </section>
      )}

      {/* Bottom 2-col Certifications & Languages */}
      {(certifications.length > 0 || languages.length > 0) && (
        <div style={{ display: 'grid', gridTemplateColumns: certifications.length && languages.length ? '1.35fr 1fr' : '1fr', gap: '1.5rem' }}>
          {certifications.length > 0 && (
            <section>
              <SectionHeading color={c.primary} lineColor={c.line} font={f.display}>Certifications</SectionHeading>
              {certifications.map((cert, i) => (
                <div key={cert.id || i} style={{ fontSize: '0.87em', marginBottom: '0.28rem' }}>
                  <strong>{cert.name}</strong>{cert.year && <span style={{ color: c.muted }}> · {cert.year}</span>}
                </div>
              ))}
            </section>
          )}
          {languages.length > 0 && (
            <section>
              <SectionHeading color={c.primary} lineColor={c.line} font={f.display}>Languages</SectionHeading>
              <p style={{ margin: 0, fontSize: '0.87em', color: c.text }}>
                {languages.map((l) => `${l.name}${l.level ? ` (${l.level})` : ''}`).join('  ·  ')}
              </p>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
