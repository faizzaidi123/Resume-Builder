import React from 'react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="section pb-4">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <p className="eyebrow mb-3">Free · ATS-friendly · No watermarks</p>
            <h1 className="font-display fw-600 mb-4" style={{ fontSize: 'clamp(2.4rem, 4vw, 3.4rem)', lineHeight: 1.08 }}>
              Build a resume that gets past the bots<br />and into a human's hands.
            </h1>
            <p className="fs-5" style={{ color: 'var(--ink-soft)', maxWidth: '520px' }}>
              Pick a template, fill in your experience, and export a polished, applicant-tracking-system-ready
              resume in minutes. Every template is completely free — no premium tier, no export paywall.
            </p>
            <div className="d-flex gap-3 mt-4">
              <Link to="/signup" className="btn btn-emerald btn-lg">Create my resume</Link>
              <a href="#templates" className="btn btn-outline-ink btn-lg">Browse templates</a>
            </div>
            <div className="d-flex gap-4 mt-5 font-mono" style={{ fontSize: '0.75rem', color: 'var(--ink-soft)' }}>
              <span>25 templates</span>
              <span>·</span>
              <span>0 dollars</span>
              <span>·</span>
              <span>Photo & auto-skills</span>
            </div>
          </div>
          <div className="col-lg-6 d-flex justify-content-center">
            <div className="doc-mock">
              <div className="doc-badge">ATS score 96</div>
              <div className="d-flex align-items-center gap-2 mb-1">
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, var(--emerald), var(--gold))', opacity: 0, animation: 'rb-fade-in 0.5s ease forwards', animationDelay: '0.1s' }} />
                <div>
                  <div className="doc-name">Amara Okafor</div>
                  <div className="doc-role">Product Designer</div>
                </div>
              </div>
              <div className="mb-2" />
              <div className="doc-line accent" style={{ width: '40%', animationDelay: '0.6s' }} />
              <div className="doc-line" style={{ width: '92%', animationDelay: '0.75s' }} />
              <div className="doc-line" style={{ width: '85%', animationDelay: '0.9s' }} />
              <div className="doc-line" style={{ width: '70%', animationDelay: '1.05s' }} />
              <div className="doc-line accent mt-3" style={{ width: '30%', animationDelay: '1.2s' }} />
              <div className="doc-line" style={{ width: '95%', animationDelay: '1.35s' }} />
              <div className="doc-line" style={{ width: '60%', animationDelay: '1.5s' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
