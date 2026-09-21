import React from 'react'

const steps = [
  { n: '01', title: 'Pick a template', desc: 'Choose from 25 free layouts across Classic, Sidebar, Header Band, and Minimal styles.' },
  { n: '02', title: 'Fill in your details', desc: 'Add your experience, education, and a photo. Skills suggest themselves based on your role.' },
  { n: '03', title: 'Download your PDF', desc: 'Export a polished, ATS-ready PDF in one click — no watermark, no paywall.' },
]

export default function HowItWorks() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow mb-2 text-center">How it works</p>
        <h2 className="font-display fw-600 mb-5 text-center" style={{ fontSize: '2.1rem' }}>Three steps to a finished resume</h2>
        <div className="row g-4">
          {steps.map((s, i) => (
            <div className="col-md-4" key={s.n}>
              <div className="position-relative">
                <span className="font-display" style={{ fontSize: '3rem', color: 'var(--paper-dim)', fontWeight: 700, WebkitTextStroke: '1px var(--line)' }}>{s.n}</span>
                <h5 className="font-display fw-600 mt-2 mb-2">{s.title}</h5>
                <p style={{ color: 'var(--ink-soft)', fontSize: '0.92rem' }}>{s.desc}</p>
                {i < steps.length - 1 && (
                  <div className="d-none d-md-block" style={{ position: 'absolute', top: '1.6rem', left: '105%', width: '30%', borderTop: '2px dashed var(--line)' }} />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
