import React from 'react'
import { Star } from 'lucide-react'

const QUOTES = [
  {
    name: 'Rohan Kulkarni',
    role: 'Frontend Engineer · Bengaluru',
    text: 'The Linear Tech layout and live ATS matcher helped me spot 5 missing keywords right before applying. Cleanest free builder I have used.',
  },
  {
    name: 'Ananya Verma',
    role: 'Product Manager · Gurugram',
    text: 'Being able to switch between real A4 previews — without fake grey bars or a surprise PDF paywall — saved me an entire evening.',
  },
  {
    name: 'Karan Malhotra',
    role: 'UI/UX Designer · Mumbai',
    text: 'The typography, spacing density control, and custom accent swatches actually feel like a design tool, not an outdated form.',
  },
]

export default function Testimonials() {
  return (
    <section className="studio-section">
      <div className="container">
        <div className="text-center mb-5">
          <span className="eyebrow-studio mb-2">Community Feedback</span>
          <h2 className="font-display fw-bold" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.2rem)', letterSpacing: '-0.025em' }}>
            Designed for clarity, built for results
          </h2>
        </div>
        <div className="row g-4">
          {QUOTES.map((q) => (
            <div className="col-md-4" key={q.name}>
              <div className="feature-studio-card d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="#D4A853" color="#D4A853" />)}
                  </div>
                  <p style={{ fontSize: '0.92rem', color: '#334155', lineHeight: 1.65 }}>
                    &ldquo;{q.text}&rdquo;
                  </p>
                </div>
                <div className="mt-3 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                  <div className="fw-bold" style={{ fontSize: '0.88rem', color: '#0F172A' }}>{q.name}</div>
                  <div style={{ fontSize: '0.76rem', color: '#64748B' }}>{q.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
