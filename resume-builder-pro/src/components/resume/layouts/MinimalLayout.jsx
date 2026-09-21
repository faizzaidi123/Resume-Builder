import React from 'react'

function Photo({ photo, shape, size = 58 }) {
  if (!photo) return null
  const radius = shape === 'circle' ? '50%' : shape === 'square' ? '4px' : '10px'
  return <img src={photo} alt="" style={{ width: size, height: size, objectFit: 'cover', borderRadius: radius }} />
}

export default function MinimalLayout({ data, theme }) {
  const { personal, summary, experience, education, skills, projects, certifications, languages } = data
  const c = theme.colors
  const f = theme.fonts
  const heading = { fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: c.accent, marginBottom: '0.8rem' }

  return (
    <div className="resume-paper" style={{ fontFamily: f.body, color: c.text, padding: '3rem' }}>
      <div className="d-flex align-items-center gap-3 mb-1">
        {theme.photoShape !== 'none' && <Photo photo={personal.photo} shape={theme.photoShape} />}
        <div>
          <h1 style={{ fontFamily: f.display, fontSize: '1.9rem', fontWeight: 500, margin: 0, letterSpacing: '0.01em' }}>{personal.fullName || 'Your Name'}</h1>
          <p style={{ fontSize: '0.95rem', color: c.muted, margin: '0.2rem 0 0' }}>{personal.role || 'Your Target Role'}</p>
        </div>
      </div>
      <p style={{ fontSize: '0.76rem', color: c.muted, margin: '0.8rem 0 2rem' }}>
        {[personal.email, personal.phone, personal.location, personal.website].filter(Boolean).join('   ')}
      </p>

      {summary && (
        <section className="mb-4">
          <p style={{ fontSize: '0.92rem', lineHeight: 1.65 }}>{summary}</p>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-4">
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: c.accent, marginBottom: '0.8rem' }}>Experience</p>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-3">
              <div className="d-flex justify-content-between flex-wrap">
                <span style={{ fontSize: '0.95rem', fontWeight: 600 }}>{exp.role || 'Role'}</span>
                <span style={{ fontSize: '0.76rem', color: c.muted }}>{exp.start} – {exp.end}</span>
              </div>
              <p style={{ fontSize: '0.82rem', color: c.muted, margin: '0 0 0.3rem' }}>{exp.company || 'Company'}</p>
              <p style={{ fontSize: '0.86rem', lineHeight: 1.55, whiteSpace: 'pre-line', margin: 0 }}>{exp.description}</p>
            </div>
          ))}
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-4">
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: c.accent, marginBottom: '0.8rem' }}>Education</p>
          {education.map((ed) => (
            <div key={ed.id} className="d-flex justify-content-between flex-wrap mb-1">
              <span style={{ fontSize: '0.88rem' }}>{ed.school || 'School'} — {ed.degree}</span>
              <span style={{ fontSize: '0.76rem', color: c.muted }}>{ed.year}</span>
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <p style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: c.accent, marginBottom: '0.8rem' }}>Skills</p>
          <p style={{ fontSize: '0.86rem' }}>{skills.join('  /  ')}</p>
        </section>
      )}

      {projects?.length > 0 && (
        <section className="mt-4">
          <p style={heading}>Projects</p>
          {projects.map((p) => (
            <div key={p.id} className="mb-2">
              <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{p.name}</span>
              {p.link && <span style={{ fontSize: '0.78rem', color: c.muted }}> — {p.link}</span>}
              <p style={{ fontSize: '0.84rem', lineHeight: 1.5, margin: '0.15rem 0 0' }}>{p.description}</p>
            </div>
          ))}
        </section>
      )}

      {certifications?.length > 0 && (
        <section className="mt-4">
          <p style={heading}>Certifications</p>
          {certifications.map((cert) => (
            <div key={cert.id} className="d-flex justify-content-between flex-wrap mb-1">
              <span style={{ fontSize: '0.85rem' }}>{cert.name} {cert.issuer && `— ${cert.issuer}`}</span>
              <span style={{ fontSize: '0.75rem', color: c.muted }}>{cert.year}</span>
            </div>
          ))}
        </section>
      )}

      {languages?.length > 0 && (
        <section className="mt-4">
          <p style={heading}>Languages</p>
          <p style={{ fontSize: '0.85rem' }}>{languages.map((l) => `${l.name} (${l.level})`).join('  ·  ')}</p>
        </section>
      )}
    </div>
  )
}
