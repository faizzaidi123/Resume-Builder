import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { TEMPLATES, CATEGORIES } from '../../data/templateThemes.js'
import { ScaledResumeThumb } from '../resume/TemplateRenderer.jsx'

export default function TemplatesPreview() {
  const navigate = useNavigate()
  const [cat, setCat] = useState('All')

  const shown = TEMPLATES.filter((t) => cat === 'All' || t.category === cat).slice(0, 8)

  return (
    <section className="studio-section" id="templates">
      <div className="container">
        <div className="row mb-4 align-items-end g-3">
          <div className="col-lg-7">
            <span className="eyebrow-studio mb-2"><Sparkles size={13} /> Live Template Gallery</span>
            <h2 className="font-display fw-bold mb-2" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', letterSpacing: '-0.025em' }}>
              Real A4 designs. Zero fake mockups.
            </h2>
            <p className="mb-0" style={{ color: '#475569', maxWidth: 600 }}>
              Every card below is a real miniature render of the actual template engine. Click any design to open it instantly in the editor.
            </p>
          </div>
          <div className="col-lg-5 text-lg-end">
            <Link to="/templates" className="btn-studio-outline">
              Browse all 24 templates <ArrowRight size={15} className="ms-1.5" />
            </Link>
          </div>
        </div>

        <div className="studio-pills-scroll d-flex gap-2 mb-4">
          {CATEGORIES.slice(0, 7).map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} className={`studio-pill flex-shrink-0 ${cat === c ? 'active' : ''}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="row g-3 g-md-4">
          {shown.map((t) => (
            <div className="col-6 col-md-4 col-lg-3" key={t.id}>
              <button
                type="button"
                onClick={() => navigate(`/builder/new?template=${t.id}`)}
                className="template-studio-card w-100 text-start p-0 border-0 h-100"
              >
                <div className="template-studio-preview">
                  <ScaledResumeThumb templateId={t.id} />
                  {t.atsFriendly && (
                    <span className="template-ats-badge"><Sparkles size={10} /> ATS</span>
                  )}
                  <div className="template-studio-hover">
                    <span>Use {t.name} →</span>
                  </div>
                </div>
                <div className="p-2 p-sm-3">
                  <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-1">
                    <span className="fw-bold text-truncate w-100" style={{ fontSize: '0.88rem', color: '#0F172A', minWidth: 0 }}>{t.name}</span>
                    <span className="text-uppercase fw-semibold flex-shrink-0" style={{ fontSize: '0.58rem', letterSpacing: '0.08em', color: '#64748B' }}>
                      {t.layoutLabel}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#64748B', marginTop: 2 }}>{t.category}</div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
