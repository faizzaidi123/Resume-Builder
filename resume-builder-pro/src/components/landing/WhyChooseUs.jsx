import React from 'react'
import { Link } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'

const POINTS = [
  'Zero paywalls, zero subscriptions, zero hidden export fees',
  'All 24 templates render live with your real content before you choose',
  'Auto-saves every edit, reorder, color tweak, and template switch',
  'Built-in 5 role starter presets (Software Engineer, PM, Designer, Executive, Graduate)',
  'Full mobile & desktop studio editing with native print-exact A4 PDF output',
]

export default function WhyChooseUs() {
  return (
    <section className="studio-section-alt">
      <div className="container">
        <div
          className="p-4 p-md-5 rounded-4 position-relative overflow-hidden"
          style={{
            background: 'radial-gradient(65% 80% at 88% 20%, rgba(79,70,229,0.34), transparent 65%), #0B101B',
            color: '#F8FAFC',
          }}
        >
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="eyebrow-studio mb-2" style={{ color: '#6EE7B7' }}>Why ResumeStudio Pro</span>
              <h2 className="font-display fw-bold mb-3" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)', letterSpacing: '-0.025em' }}>
                Stop paying ₹999 just to download your own PDF.
              </h2>
              <ul className="list-unstyled d-flex flex-column gap-2.5 mb-0">
                {POINTS.map((p) => (
                  <li key={p} className="d-flex align-items-start gap-2.5" style={{ fontSize: '0.93rem', color: '#CBD5E1' }}>
                    <span className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0 mt-0.5" style={{ width: 20, height: 20, background: 'rgba(16,185,129,0.2)', color: '#6EE7B7' }}>
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-5 text-center text-lg-end">
              <Link to="/builder/new?template=exec-obsidian&preset=swe" className="btn-studio-emerald why-cta-btn">
                Open Live Studio Now <ArrowRight size={16} className="ms-2" />
              </Link>
              <div className="mt-2.5" style={{ fontSize: '0.78rem', color: '#94A3B8' }}>
                No credit card · No login required
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
