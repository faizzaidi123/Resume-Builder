import React from 'react'

const rows = [
  { label: '25 templates, all free', us: true, others: false },
  { label: 'Unlimited PDF downloads', us: true, others: false },
  { label: 'No watermark', us: true, others: false },
  { label: 'Photo + auto-suggested skills', us: true, others: false },
  { label: 'ATS-friendly formatting', us: true, others: true },
  { label: 'No credit card required', us: true, others: false },
]

export default function WhyChooseUs() {
  return (
    <section className="section">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <p className="eyebrow mb-2">Why choose us</p>
            <h2 className="font-display fw-600 mb-3" style={{ fontSize: '2.1rem' }}>
              Other builders charge you to download your own resume. We don't.
            </h2>
            <p style={{ color: 'var(--ink-soft)' }}>
              Tools like Canva, Novoresume, Zety, and Resume.io lock finished resumes behind a subscription.
              Resume Builder Pro keeps every template, every section, and every export free — permanently.
            </p>
          </div>
          <div className="col-lg-7">
            <div className="card-soft p-4">
              <div className="d-flex fw-600 pb-2 mb-2" style={{ borderBottom: '1px solid var(--line)' }}>
                <div className="flex-grow-1">Capability</div>
                <div style={{ width: '90px' }} className="text-center">Us</div>
                <div style={{ width: '90px' }} className="text-center">Others</div>
              </div>
              {rows.map((r) => (
                <div className="d-flex align-items-center py-2" key={r.label} style={{ borderBottom: '1px solid var(--line)' }}>
                  <div className="flex-grow-1" style={{ fontSize: '0.92rem' }}>{r.label}</div>
                  <div style={{ width: '90px' }} className="text-center">
                    <span style={{ color: 'var(--emerald)', fontWeight: 700 }}>{r.us ? '✓' : '—'}</span>
                  </div>
                  <div style={{ width: '90px' }} className="text-center">
                    <span style={{ color: r.others ? 'var(--ink-soft)' : 'var(--danger)' }}>{r.others ? '✓' : '✕'}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
