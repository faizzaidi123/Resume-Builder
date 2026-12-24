import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const ITEMS = [
  {
    q: 'Is ResumeStudio Pro really free with zero watermarks?',
    a: 'Yes. All 24 templates, live ATS scoring, job description keyword matching, custom colors, JSON backups, and A4 PDF downloads are completely free with no watermark.',
  },
  {
    q: 'Do I need to create an account to build and download my resume?',
    a: 'No! Click "Build My Resume Free" or any template to launch the editor immediately in Guest Mode. Your drafts auto-save right inside your browser.',
  },
  {
    q: 'Which templates are best for Applicant Tracking Systems (ATS)?',
    a: 'Our Classic ATS, Executive Split, Modern Tech, Header Band, and Swiss Minimal layouts are single-flow and ATS-friendly. Sidebar layouts are marked for creative or direct-email applications.',
  },
  {
    q: 'How do I get the cleanest PDF when downloading?',
    a: 'Click "Download PDF" in the builder top bar, choose "Save as PDF" as the destination, set Paper size to A4, Margins to None, and check "Background graphics" so colored bands & sidebars render crisply.',
  },
  {
    q: 'Where is my personal resume data stored?',
    a: 'Everything is stored locally in your browser’s localStorage — nothing is uploaded to any third-party server. You can export a JSON backup anytime to move between devices.',
  },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section className="studio-section-alt" id="faq">
      <div className="container" style={{ maxWidth: 820 }}>
        <div className="text-center mb-5">
          <span className="eyebrow-studio mb-2">FAQ</span>
          <h2 className="font-display fw-bold" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.2rem)', letterSpacing: '-0.025em' }}>
            Common questions
          </h2>
        </div>
        <div className="d-flex flex-column gap-3">
          {ITEMS.map((item, i) => {
            const open = openIdx === i
            return (
              <div className="faq-item" key={item.q}>
                <button type="button" className="faq-trigger" onClick={() => setOpenIdx(open ? -1 : i)}>
                  <span>{item.q}</span>
                  <ChevronDown size={18} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease', color: '#64748B', flexShrink: 0 }} />
                </button>
                {open && (
                  <div className="px-4 pb-3" style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.65 }}>
                    {item.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
