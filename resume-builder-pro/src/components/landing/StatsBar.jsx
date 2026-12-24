import React from 'react'

const STATS = [
  { value: '24', label: 'Studio A4 Templates' },
  { value: '6', label: 'Unique Layout Skeletons' },
  { value: '0–100', label: 'Live ATS Readiness Score' },
  { value: '₹0', label: 'Forever Free · Zero Watermark' },
]

export default function StatsBar() {
  return (
    <section className="stats-ribbon">
      <div className="container">
        <div className="row g-3 text-center">
          {STATS.map((s) => (
            <div className="col-6 col-md-3" key={s.label}>
              <div className="font-display fw-bold" style={{ fontSize: '1.7rem', color: '#0F172A', letterSpacing: '-0.02em' }}>
                {s.value}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
