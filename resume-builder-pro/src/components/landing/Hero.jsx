import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Sparkles, ShieldCheck, Zap } from 'lucide-react'
import { ScaledResumeThumb } from '../resume/TemplateRenderer.jsx'
import { getSamplePreset } from '../../data/sampleResumes.js'

const HERO_SHOWCASE = [
  { id: 'tech-indigo', label: 'Linear Tech', preset: 'swe' },
  { id: 'exec-obsidian', label: 'Kensington Exec', preset: 'executive' },
  { id: 'sidebar-ocean', label: 'Marina Sidebar', preset: 'pm' },
  { id: 'band-indigo', label: 'Meridian Band', preset: 'designer' },
  { id: 'minimal-ink', label: 'Zurich Minimal', preset: 'fresher' },
]

export default function Hero() {
  const [activeIdx, setActiveIdx] = useState(0)
  const current = HERO_SHOWCASE[activeIdx]
  const sampleData = getSamplePreset(current.preset)

  return (
    <section className="hero-obsidian">
      <div className="hero-grid-pattern" />
      <div className="container position-relative">
        <div className="row align-items-center g-4 g-lg-5">
          {/* Left Copy Column */}
          <div className="col-lg-6">
            <div className="hero-pill mb-3 mb-md-4">
              <Sparkles size={13} color="#6EE7B7" className="flex-shrink-0" />
              <span>24 Studio Templates · 6 A4 Layouts · Live ATS Scoring</span>
            </div>

            <h1 className="hero-headline mb-3 mb-md-4">
              Craft resumes that look{' '}
              <span className="hero-gradient-text">designed to get hired.</span>
            </h1>

            <p className="hero-lead mb-4">
              Build an ATS-ready, print-perfect A4 resume in minutes. Switch instantly between 6 distinct
              editorial layouts, get real-time keyword scoring, and export crisp PDFs with zero watermarks.
            </p>

            <div className="hero-cta-group mb-4">
              <Link to={`/builder/new?template=${current.id}&preset=${current.preset}`} className="btn-studio-emerald">
                Build My Resume Free <ArrowRight size={16} className="ms-2" />
              </Link>
              <Link to="/templates" className="btn-studio-glass">
                Explore 24 Templates
              </Link>
            </div>

            <div className="hero-trust-row">
              <span className="hero-trust-item"><CheckCircle2 size={15} color="#10B981" /> No signup required</span>
              <span className="hero-trust-item"><ShieldCheck size={15} color="#6366F1" /> 100% private (local browser)</span>
              <span className="hero-trust-item"><Zap size={15} color="#D4A853" /> Instant A4 PDF export</span>
            </div>
          </div>

          {/* Right Interactive Live A4 Stage */}
          <div className="col-lg-6">
            <div className="hero-stage-card mx-auto" style={{ maxWidth: 460 }}>
              {/* Live Template Switcher Pills */}
              <div className="hero-switcher-bar mb-3">
                {HERO_SHOWCASE.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`hero-switcher-pill flex-shrink-0 ${activeIdx === idx ? 'active' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="hero-stage-paper">
                <ScaledResumeThumb templateId={current.id} data={sampleData} />
              </div>

              <div className="hero-floating-badge">
                <div
                  className="d-flex align-items-center justify-content-center fw-bold font-mono"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: '#ECFDF5',
                    color: '#059669',
                    border: '2px solid #10B981',
                    fontSize: '0.8rem',
                  }}
                >
                  96
                </div>
                <div style={{ lineHeight: 1.25 }}>
                  <div className="fw-bold" style={{ fontSize: '0.8rem' }}>ATS Ready Score</div>
                  <div style={{ fontSize: '0.68rem', color: '#64748B' }}>Click tabs above to preview live</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
