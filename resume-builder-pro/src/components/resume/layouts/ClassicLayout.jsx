import React from 'react'

function Photo({ photo, shape, size = 64 }) {
  if (!photo) return null
  const radius = shape === 'circle' ? '50%' : shape === 'square' ? '4px' : '10px'
  return <img src={photo} alt="" style={{ width: size, height: size, objectFit: 'cover', borderRadius: radius, border: '1px solid #eee' }} />
}

export default function ClassicLayout({ data, theme }) {
  const { personal, summary, experience, education, skills, projects, certifications, languages } = data
  const c = theme.colors
  const f = theme.fonts
  const heading = { fontFamily: f.display, fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: c.primary, borderBottom: `1px solid ${c.line}`, paddingBottom: '2px' }

  return (
    <div className="resume-paper" style={{ fontFamily: f.body, color: c.text }}>
      <div className="d-flex justify-content-between align-items-center mb-2" style={{ borderBottom: `2px solid ${c.primary}`, paddingBottom: '1rem' }}>
        <div>
          <h1 style={{ fontFamily: f.display, fontSize: '1.85rem', margin: 0, color: c.primary }}>{personal.fullName || 'Your Name'}</h1>
          <p style={{ margin: '0.25rem 0', fontSize: '1rem', color: c.accent }}>{personal.role || 'Your Target Role'}</p>
          <p style={{ margin: 0, fontSize: '0.78rem', color: c.muted }}>
            {[personal.email, personal.phone, personal.location, personal.website].filter(Boolean).join('  ·  ')}
          </p>
        </div>
        {theme.photoShape !== 'none' && <Photo photo={personal.photo} shape={theme.photoShape} size={72} />}
      </div>

      {summary && (
        <section className="mb-3">
          <h2 style={{ fontFamily: f.display, fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: c.primary, borderBottom: `1px solid ${c.line}`, paddingBottom: '2px' }}>Summary</h2>
          <p style={{ fontSize: '0.9rem', lineHeight: 1.55 }}>{summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-3">
          <h2 style={{ fontFamily: f.display, fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: c.primary, borderBottom: `1px solid ${c.line}`, paddingBottom: '2px' }}>Experience</h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-2">
              <div className="d-flex justify-content-between flex-wrap">
                <strong style={{ fontSize: '0.95rem' }}>{exp.role || 'Role'} — {exp.company || 'Company'}</strong>
                <span style={{ fontSize: '0.78rem', color: c.muted }}>{exp.start} – {exp.end}</span>
              </div>
              <p style={{ fontSize: '0.87rem', lineHeight: 1.5, whiteSpace: 'pre-line', margin: '0.2rem 0 0' }}>{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-3">
          <h2 style={{ fontFamily: f.display, fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: c.primary, borderBottom: `1px solid ${c.line}`, paddingBottom: '2px' }}>Education</h2>
          {education.map((ed) => (
            <div key={ed.id} className="d-flex justify-content-between flex-wrap mb-1">
              <span style={{ fontSize: '0.88rem' }}><strong>{ed.school || 'School'}</strong> — {ed.degree || 'Degree'}</span>
              <span style={{ fontSize: '0.78rem', color: c.muted }}>{ed.year}</span>
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <h2 style={{ fontFamily: f.display, fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: c.primary, borderBottom: `1px solid ${c.line}`, paddingBottom: '2px' }}>Skills</h2>
          <div className="d-flex flex-wrap gap-2 mt-1">
            {skills.map((s) => (
              <span key={s} style={{ fontSize: '0.78rem', border: `1px solid ${c.line}`, borderRadius: '999px', padding: '0.15rem 0.6rem' }}>{s}</span>
            ))}
          </div>
        </section>
      )}

      {projects?.length > 0 && (
        <section className="mt-3">
          <h2 style={heading}>Projects</h2>
          {projects.map((p) => (
            <div key={p.id} className="mb-2">
              <strong style={{ fontSize: '0.9rem' }}>{p.name}{p.link && <span style={{ fontWeight: 400, color: c.muted }}> — {p.link}</span>}</strong>
              <p style={{ fontSize: '0.85rem', lineHeight: 1.5, margin: '0.15rem 0 0' }}>{p.description}</p>
            </div>
          ))}
        </section>
      )}

      {certifications?.length > 0 && (
        <section className="mt-3">
          <h2 style={heading}>Certifications</h2>
          {certifications.map((cert) => (
            <div key={cert.id} className="d-flex justify-content-between flex-wrap mb-1">
              <span style={{ fontSize: '0.86rem' }}>{cert.name} {cert.issuer && `— ${cert.issuer}`}</span>
              <span style={{ fontSize: '0.76rem', color: c.muted }}>{cert.year}</span>
            </div>
          ))}
        </section>
      )}

      {languages?.length > 0 && (
        <section className="mt-3">
          <h2 style={heading}>Languages</h2>
          <p style={{ fontSize: '0.86rem' }}>{languages.map((l) => `${l.name} (${l.level})`).join('  ·  ')}</p>
        </section>
      )}
    </div>
  )
}
