import React from 'react'
import { Sparkles, Palette, ShieldCheck, Layers, Target, Printer } from 'lucide-react'

const FEATURES = [
  { icon: Layers, title: '6 Genuine Layout Engines', desc: 'Executive Split, Modern Tech, Left/Right Sidebar, Header Band, Classic ATS & Swiss Minimal — not just color swaps.' },
  { icon: Sparkles, title: 'Real-Time ATS Scoring', desc: 'Instant 0–100 score analyzing quantified metrics, action verbs, summary depth, contact completeness, and skills.' },
  { icon: Target, title: 'Job Description Matcher', desc: 'Paste any job post to surface matched and missing keywords right beside your live resume editor.' },
  { icon: Palette, title: 'Custom Accent, Font & Density', desc: 'Personalize brand color, spacing density (Compact / Balanced / Airy), and font scale with auto-save.' },
  { icon: Printer, title: 'Exact A4 Print PDF Export', desc: 'True vector text PDF export via print CSS — crisp typography, accurate colors, and zero watermark.' },
  { icon: ShieldCheck, title: 'Privacy-First Local Storage', desc: 'Your personal resume stays in your browser. Use Guest Mode immediately or save multiple versions locally.' },
]

export default function Features() {
  return (
    <section className="studio-section" id="features">
      <div className="container">
        <div className="row mb-5 align-items-end">
          <div className="col-lg-7">
            <span className="eyebrow-studio mb-2">Studio Features</span>
            <h2 className="font-display fw-bold mb-0" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', letterSpacing: '-0.025em' }}>
              Everything a modern job search needs — built without clutter.
            </h2>
          </div>
        </div>
        <div className="row g-4">
          {FEATURES.map((f) => {
            const Icon = f.icon
            return (
              <div className="col-md-6 col-lg-4" key={f.title}>
                <div className="feature-studio-card">
                  <span className="feature-icon-box"><Icon size={20} /></span>
                  <h5 className="font-display fw-bold mb-2" style={{ fontSize: '1.05rem' }}>{f.title}</h5>
                  <p className="mb-0" style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.6 }}>{f.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
