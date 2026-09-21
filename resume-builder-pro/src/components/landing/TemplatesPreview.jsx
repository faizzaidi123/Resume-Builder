import React from 'react'
import { Link } from 'react-router-dom'
import { TEMPLATES } from '../../data/templateThemes.js'
import { MiniPreview } from '../resume/TemplateGallery.jsx'

const showcase = TEMPLATES.filter((t) =>
  ['classic-navy', 'sidebar-ocean', 'band-crimson', 'minimal-ink', 'sidebar-plum', 'band-mint', 'classic-slate', 'sidebar-graphite'].includes(t.id)
)

export default function TemplatesPreview() {
  return (
    <section className="section" id="templates">
      <div className="container">
        <div className="row mb-5 align-items-end">
          <div className="col-lg-7">
            <p className="eyebrow mb-2">Templates</p>
            <h2 className="font-display fw-600" style={{ fontSize: '2.1rem' }}>25 layouts. All free. All ATS-tested.</h2>
            <p style={{ color: 'var(--ink-soft)' }} className="mb-0">
              Five structural layouts — Classic, Sidebar, Header Band, and Minimal — each offered in five curated color
              and typography pairings, so your resume looks designed, not templated.
            </p>
          </div>
          <div className="col-lg-5 text-lg-end mt-3 mt-lg-0">
            <Link to="/signup" className="btn btn-emerald">Browse all 25 templates</Link>
          </div>
        </div>
        <div className="row g-4">
          {showcase.map((t) => (
            <div className="col-6 col-md-3" key={t.id}>
              <div className="card-soft hover-lift h-100 overflow-hidden">
                <div className="template-gallery-thumb" style={{ height: '110px' }}><MiniPreview theme={t} /></div>
                <div className="p-3">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="fw-600" style={{ fontSize: '0.88rem' }}>{t.name}</span>
                  </div>
                  <span className="template-tag">{t.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-4" style={{ color: 'var(--ink-soft)', fontSize: '0.9rem' }}>
          + 17 more layouts, all unlocked from your first resume — no premium tier.
        </p>
      </div>
    </section>
  )
}
