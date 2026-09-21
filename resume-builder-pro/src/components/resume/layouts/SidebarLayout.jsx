import React from 'react'

function Photo({ photo, shape, size = 84 }) {
  if (!photo) return null
  const radius = shape === 'circle' ? '50%' : shape === 'square' ? '6px' : '10px'
  return <img src={photo} alt="" style={{ width: size, height: size, objectFit: 'cover', borderRadius: radius, border: '3px solid rgba(255,255,255,0.15)' }} />
}

export default function SidebarLayout({ data, theme }) {
  const { personal, summary, experience, education, skills, projects, certifications, languages } = data
  const c = theme.colors
  const f = theme.fonts
  const side = theme.side || 'left'

  const Sidebar = (
    <div style={{ width: '34%', background: c.sidebarBg, color: c.sidebarText, padding: '2rem 1.4rem' }}>
      {theme.photoShape !== 'none' && (
        <div className="mb-3 d-flex justify-content-center">
          <Photo photo={personal.photo} shape={theme.photoShape} />
        </div>
      )}
      <h1 style={{ fontFamily: f.display, fontSize: '1.25rem', margin: 0, textAlign: theme.photoShape !== 'none' ? 'center' : 'left' }}>{personal.fullName || 'Your Name'}</h1>
      <p style={{ fontSize: '0.82rem', color: c.accent, marginTop: '0.2rem', textAlign: theme.photoShape !== 'none' ? 'center' : 'left' }}>{personal.role || 'Your Target Role'}</p>

      <div className="mt-4">
        <p style={{ fontFamily: f.display, fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: c.accent }}>Contact</p>
        {[personal.email, personal.phone, personal.location, personal.website].filter(Boolean).map((item) => (
          <p key={item} style={{ fontSize: '0.76rem', margin: '0.2rem 0', wordBreak: 'break-word', opacity: 0.9 }}>{item}</p>
        ))}
      </div>

      {skills.length > 0 && (
        <div className="mt-4">
          <p style={{ fontFamily: f.display, fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: c.accent }}>Skills</p>
          <div className="d-flex flex-wrap gap-1 mt-1">
            {skills.map((s) => (
              <span key={s} style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.12)', padding: '0.15rem 0.5rem', borderRadius: '999px' }}>{s}</span>
            ))}
          </div>
        </div>
      )}

      {education.length > 0 && (
        <div className="mt-4">
          <p style={{ fontFamily: f.display, fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: c.accent }}>Education</p>
          {education.map((ed) => (
            <div key={ed.id} className="mb-2">
              <p style={{ fontSize: '0.78rem', margin: 0, fontWeight: 600 }}>{ed.school || 'School'}</p>
              <p style={{ fontSize: '0.72rem', margin: 0, opacity: 0.85 }}>{ed.degree} {ed.year && `· ${ed.year}`}</p>
            </div>
          ))}
        </div>
      )}

      {certifications?.length > 0 && (
        <div className="mt-4">
          <p style={{ fontFamily: f.display, fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: c.accent }}>Certifications</p>
          {certifications.map((cert) => (
            <p key={cert.id} style={{ fontSize: '0.74rem', margin: '0.2rem 0', opacity: 0.9 }}>{cert.name}{cert.year && ` · ${cert.year}`}</p>
          ))}
        </div>
      )}

      {languages?.length > 0 && (
        <div className="mt-4">
          <p style={{ fontFamily: f.display, fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: c.accent }}>Languages</p>
          {languages.map((l) => (
            <p key={l.id} style={{ fontSize: '0.74rem', margin: '0.2rem 0', opacity: 0.9 }}>{l.name} — {l.level}</p>
          ))}
        </div>
      )}
    </div>
  )

  const Main = (
    <div style={{ width: '66%', padding: '2rem 1.6rem' }}>
      {summary && (
        <section className="mb-3">
          <h2 style={{ fontFamily: f.display, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: c.sidebarBg }}>Profile</h2>
          <p style={{ fontSize: '0.9rem', lineHeight: 1.55 }}>{summary}</p>
        </section>
      )}
      {experience.length > 0 && (
        <section>
          <h2 style={{ fontFamily: f.display, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: c.sidebarBg }}>Experience</h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-3">
              <div className="d-flex justify-content-between flex-wrap">
                <strong style={{ fontSize: '0.94rem' }}>{exp.role || 'Role'}</strong>
                <span style={{ fontSize: '0.76rem', color: c.muted }}>{exp.start} – {exp.end}</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: c.muted, margin: '0 0 0.2rem' }}>{exp.company || 'Company'}</p>
              <p style={{ fontSize: '0.86rem', lineHeight: 1.5, whiteSpace: 'pre-line', margin: 0 }}>{exp.description}</p>
            </div>
          ))}
        </section>
      )}
      {projects?.length > 0 && (
        <section className="mt-3">
          <h2 style={{ fontFamily: f.display, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: c.sidebarBg }}>Projects</h2>
          {projects.map((p) => (
            <div key={p.id} className="mb-2">
              <strong style={{ fontSize: '0.9rem' }}>{p.name}</strong>{p.link && <span style={{ fontSize: '0.78rem', color: c.muted }}> — {p.link}</span>}
              <p style={{ fontSize: '0.84rem', lineHeight: 1.5, margin: '0.15rem 0 0' }}>{p.description}</p>
            </div>
          ))}
        </section>
      )}
    </div>
  )

  return (
    <div className="resume-paper p-0" style={{ fontFamily: f.body, color: c.text, display: 'flex' }}>
      {side === 'left' ? <>{Sidebar}{Main}</> : <>{Main}{Sidebar}</>}
    </div>
  )
}
