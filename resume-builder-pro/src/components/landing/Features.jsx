import React from 'react'

const features = [
  { title: '25 professional templates', desc: 'Five layouts — Classic, Sidebar, Header Band, Minimal — each in five color and font pairings.' },
  { title: 'Profile photo support', desc: 'Add a headshot in one click; every template places it cleanly, or hide it for pure-ATS layouts.' },
  { title: 'Skills, auto-suggested', desc: 'Pick your role or technology and relevant skills appear as tappable chips — no typing required.' },
  { title: 'Live preview', desc: 'Every field you fill updates your resume instantly on the page beside it.' },
  { title: 'One-click PDF export', desc: 'Download a print-ready PDF whenever you like — no limits, no watermark.' },
  { title: 'Autosave to your browser', desc: 'Your drafts save locally as you type, so refreshing never costs you progress.' },
]

export default function Features() {
  return (
    <section className="section" style={{ background: 'var(--paper-dim)' }}>
      <div className="container">
        <p className="eyebrow mb-2">Features</p>
        <h2 className="font-display fw-600 mb-5" style={{ fontSize: '2.1rem' }}>Everything you need, nothing you have to pay for</h2>
        <div className="row g-4">
          {features.map((f, i) => (
            <div className="col-md-6 col-lg-4" key={f.title}>
              <div className="card-soft hover-lift h-100 p-4">
                <span className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--emerald)' }}>{String(i + 1).padStart(2, '0')}</span>
                <h5 className="font-display fw-600 mt-2 mb-2">{f.title}</h5>
                <p className="mb-0" style={{ color: 'var(--ink-soft)', fontSize: '0.92rem' }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
