import React from 'react'
import { LayoutTemplate, SlidersHorizontal, Download } from 'lucide-react'

const STEPS = [
  {
    num: '01',
    icon: LayoutTemplate,
    title: 'Pick a studio A4 layout',
    desc: 'Choose from 24 curated themes across 6 genuinely distinct layouts — Executive, Tech, Sidebar, Band, Classic, and Swiss Minimal.',
  },
  {
    num: '02',
    icon: SlidersHorizontal,
    title: 'Customize & boost your ATS score',
    desc: 'Add experience with metric prompts, pick one-click role skills, tweak accent colors, and paste any job description to match keywords.',
  },
  {
    num: '03',
    icon: Download,
    title: 'Export print-exact A4 PDF',
    desc: 'Download a crisp, selectable-text PDF or copy ATS plain text instantly — zero watermarks, zero paywalls, zero surprise fees.',
  },
]

export default function HowItWorks() {
  return (
    <section className="studio-section-alt">
      <div className="container">
        <div className="text-center mb-5">
          <span className="eyebrow-studio mb-2">How it works</span>
          <h2 className="font-display fw-bold" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)', letterSpacing: '-0.025em' }}>
            From blank page to hired in three steps
          </h2>
        </div>
        <div className="row g-4">
          {STEPS.map((s) => {
            const Icon = s.icon
            return (
              <div className="col-md-4" key={s.num}>
                <div className="feature-studio-card">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="feature-icon-box mb-0"><Icon size={20} /></span>
                    <span className="font-mono fw-bold" style={{ fontSize: '0.85rem', color: '#94A3B8' }}>{s.num}</span>
                  </div>
                  <h5 className="font-display fw-bold mb-2" style={{ fontSize: '1.1rem' }}>{s.title}</h5>
                  <p className="mb-0" style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>{s.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
