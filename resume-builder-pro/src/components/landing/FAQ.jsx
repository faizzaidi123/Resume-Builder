import React, { useState } from 'react'

const faqs = [
  { q: 'Is Resume Builder Pro really free?', a: 'Yes. Every template, every section, and PDF export are free with no hidden paywall or watermark.' },
  { q: 'Do I need to install anything?', a: 'No. It runs entirely in your browser. Your data is stored locally on your device.' },
  { q: 'Will my resume pass ATS screening?', a: 'Templates use single-flow section ordering and standard headings that most applicant tracking systems parse correctly.' },
  { q: 'Where is my data stored?', a: 'In your browser\'s local storage on this device. Nothing is sent to a server.' },
  { q: 'Can I make more than one resume?', a: 'Yes, your dashboard supports multiple saved resumes so you can tailor one per application.' },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)
  return (
    <section className="section" style={{ background: 'var(--paper-dim)' }}>
      <div className="container">
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <p className="eyebrow mb-2 text-center">FAQ</p>
            <h2 className="font-display fw-600 mb-5 text-center" style={{ fontSize: '2.1rem' }}>Questions, answered</h2>
            {faqs.map((f, i) => (
              <div className={`faq-item ${openIdx === i ? 'open' : ''}`} key={f.q}>
                <div className="faq-q" onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
                  {f.q}
                  <span className="font-mono">{openIdx === i ? '−' : '+'}</span>
                </div>
                <div className="faq-a">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
