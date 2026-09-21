import React from 'react'

const quotes = [
  { name: 'Priya Sharma', role: 'Marketing Coordinator', text: 'I rebuilt my resume for three different roles in one afternoon. The live preview made tailoring each version painless.' },
  { name: 'Marcus Webb', role: 'Backend Engineer', text: 'Finally a builder that doesn\'t ask for a card before letting me download the PDF. The Modern template looked sharp.' },
  { name: 'Elena Kovač', role: 'Recent Graduate', text: 'The Classic template got my resume past two ATS screens that had rejected my old one. Genuinely useful.' },
]

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow mb-2">Testimonials</p>
        <h2 className="font-display fw-600 mb-5" style={{ fontSize: '2.1rem' }}>People who got hired using it</h2>
        <div className="row g-4">
          {quotes.map((q) => (
            <div className="col-md-4" key={q.name}>
              <div className="card-soft h-100 p-4">
                <p className="font-display" style={{ fontSize: '1.05rem', lineHeight: 1.5 }}>&ldquo;{q.text}&rdquo;</p>
                <div className="mt-3">
                  <div className="fw-600">{q.name}</div>
                  <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--ink-soft)' }}>{q.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
