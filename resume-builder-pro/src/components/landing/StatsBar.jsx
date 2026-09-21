import React from 'react'

const stats = [
  { value: '25', label: 'Free templates' },
  { value: '0', label: 'Cost, ever' },
  { value: '5', label: 'Minutes to finish' },
  { value: '100%', label: 'ATS-friendly structure' },
]

export default function StatsBar() {
  return (
    <div style={{ background: 'var(--ink)', color: '#fff' }}>
      <div className="container py-4">
        <div className="row text-center g-3">
          {stats.map((s) => (
            <div className="col-6 col-md-3" key={s.label}>
              <div className="font-display fw-600" style={{ fontSize: '1.8rem', color: 'var(--gold)' }}>{s.value}</div>
              <div className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.06em', color: '#C7C4BA', textTransform: 'uppercase' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
