import React from 'react'

function Photo({ photo, shape, size = 76 }) {
  if (!photo) return null
  const radius = shape === 'circle' ? '50%' : shape === 'square' ? '6px' : '10px'
  return <img src={photo} alt="" style={{ width: size, height: size, objectFit: 'cover', borderRadius: radius, border: '3px solid rgba(255,255,255,0.25)' }} />
}

export default function HeaderBandLayout({ data, theme }) {
  const { personal, summary, experience, education, skills, projects, certifications, languages } = data
  const c = theme.colors
  const f = theme.fonts

  return (
    <div className="resume-paper p-0" style={{ fontFamily: f.body, color: c.text }}>
      <div className="d-flex align-items-center gap-3" style={{ background: c.band, color: c.bandText, padding: '2rem 2.2rem' }}>
        {theme.photoShape !== 'none' && <Photo photo={personal.photo} shape={theme.photoShape} />}
        <div>
          <h1 style={{ fontFamily: f.display, fontSize: '1.7rem', margin: 0 }}>{personal.fullName || 'Your Name'}</h1>
          <p style={{ margin: '0.2rem 0', fontSize: '0.95rem', opacity: 0.9 }}>{personal.role || 'Your Target Role'}</p>
          <p style={{ margin: 0, fontSize: '0.75rem', opacity: 0.8 }}>
            {[personal.email, personal.phone, personal.location, personal.website].filter(Boolean).join('  ·  ')}
          </p>
        </div>
      </div>

      <div style={{ padding: '1.75rem 2.2rem' }}>
        {summary && (
          <section className="mb-3">
            <h2 style={{ fontFamily: f.display, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: c.accent }}>Summary</h2>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.55 }}>{summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="mb-3">
            <h2 style={{ fontFamily: f.display, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: c.accent }}>Experience</h2>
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

        <div className="row">
          {education.length > 0 && (
            <div className="col-6">
              <h2 style={{ fontFamily: f.display, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: c.accent }}>Education</h2>
              {education.map((ed) => (
                <div key={ed.id} className="mb-1">
                  <p style={{ fontSize: '0.85rem', margin: 0, fontWeight: 600 }}>{ed.school || 'School'}</p>
                  <p style={{ fontSize: '0.76rem', margin: 0, color: c.muted }}>{ed.degree} {ed.year && `· ${ed.year}`}</p>
                </div>
              ))}
            </div>
          )}
          {skills.length > 0 && (
            <div className="col-6">
              <h2 style={{ fontFamily: f.display, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: c.accent }}>Skills</h2>
              <div className="d-flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span key={s} style={{ fontSize: '0.76rem', border: `1px solid ${c.line}`, borderRadius: '999px', padding: '0.15rem 0.55rem' }}>{s}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {projects?.length > 0 && (
          <section className="mt-3">
            <h2 style={{ fontFamily: f.display, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: c.accent }}>Projects</h2>
            {projects.map((p) => (
              <div key={p.id} className="mb-2">
                <strong style={{ fontSize: '0.9rem' }}>{p.name}</strong>{p.link && <span style={{ fontSize: '0.78rem', color: c.muted }}> — {p.link}</span>}
                <p style={{ fontSize: '0.84rem', lineHeight: 1.5, margin: '0.15rem 0 0' }}>{p.description}</p>
              </div>
            ))}
          </section>
        )}

        {certifications?.length > 0 && (
          <section className="mt-3">
            <h2 style={{ fontFamily: f.display, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: c.accent }}>Certifications</h2>
            {certifications.map((cert) => (
              <div key={cert.id} className="d-flex justify-content-between flex-wrap mb-1">
                <span style={{ fontSize: '0.85rem' }}>{cert.name} {cert.issuer && `— ${cert.issuer}`}</span>
                <span style={{ fontSize: '0.75rem', color: c.muted }}>{cert.year}</span>
              </div>
            ))}
          </section>
        )}

        {languages?.length > 0 && (
          <section className="mt-3">
            <h2 style={{ fontFamily: f.display, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: c.accent }}>Languages</h2>
            <p style={{ fontSize: '0.85rem' }}>{languages.map((l) => `${l.name} (${l.level})`).join('  ·  ')}</p>
          </section>
        )}
      </div>
    </div>
  )
}
