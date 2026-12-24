import React, { useMemo, useState } from 'react'
import { CheckCircle2, AlertCircle, Target, Sparkles } from 'lucide-react'
import { analyzeResumeAts } from '../../utils/atsAnalyzer.js'

export default function CompletenessMeter({ data, compact = false }) {
  const [jdText, setJdText] = useState('')
  const analysis = useMemo(() => analyzeResumeAts(data, jdText), [data, jdText])

  if (compact) {
    return (
      <div className="px-3 py-2.5 d-flex align-items-center gap-3" style={{ borderBottom: '1px solid var(--border)', background: '#FFFFFF' }}>
        <div
          className="d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: `${analysis.color}18`,
            color: analysis.color,
            border: `2px solid ${analysis.color}`,
            fontSize: '0.82rem',
            fontFamily: 'var(--font-mono)',
          }}
        >
          {analysis.score}
        </div>
        <div className="flex-grow-1" style={{ minWidth: 0 }}>
          <div className="d-flex justify-content-between align-items-center">
            <span className="fw-semibold" style={{ fontSize: '0.8rem', color: '#0F172A' }}>
              ATS Readiness · <span style={{ color: analysis.color }}>{analysis.tier}</span>
            </span>
            <span className="font-mono" style={{ fontSize: '0.68rem', color: '#64748B' }}>
              {analysis.metricCount} metrics
            </span>
          </div>
          <div className="mt-1" style={{ height: 5, background: '#E2E8F0', borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${analysis.score}%`, background: analysis.color, transition: 'width 0.35s ease' }} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="d-flex flex-column gap-3">
      {/* Score Header Card */}
      <div className="p-3 rounded-3" style={{ background: '#0F172A', color: '#F8FAFC' }}>
        <div className="d-flex align-items-center gap-3">
          <div
            className="d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
            style={{
              width: 58,
              height: 58,
              borderRadius: '50%',
              background: `${analysis.color}22`,
              border: `3px solid ${analysis.color}`,
              color: analysis.color,
              fontSize: '1.15rem',
              fontFamily: 'var(--font-mono)',
            }}
          >
            {analysis.score}
          </div>
          <div>
            <div className="d-flex align-items-center gap-1.5" style={{ fontSize: '0.7rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              <Sparkles size={12} color={analysis.color} /> Live ATS Analyzer
            </div>
            <div className="fw-bold" style={{ fontSize: '1.12rem' }}>{analysis.tier}</div>
            <div style={{ fontSize: '0.76rem', color: '#CBD5E1' }}>
              {analysis.usedVerbs.length} action verbs · {analysis.metricCount} quantified metrics
            </div>
          </div>
        </div>
      </div>

      {/* Checklist Breakdown */}
      <div className="d-flex flex-column gap-2">
        {analysis.checks.map((ck) => {
          const full = ck.earned === ck.points
          return (
            <div
              key={ck.id}
              className="p-2.5 rounded-3 d-flex align-items-start gap-2"
              style={{ border: '1px solid var(--border)', background: full ? '#F0FDF4' : '#FFFFFF' }}
            >
              {full ? (
                <CheckCircle2 size={16} color="#10B981" className="flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle size={16} color="#D4A853" className="flex-shrink-0 mt-0.5" />
              )}
              <div className="flex-grow-1" style={{ minWidth: 0 }}>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-semibold" style={{ fontSize: '0.82rem', color: '#0F172A' }}>{ck.label}</span>
                  <span className="font-mono" style={{ fontSize: '0.72rem', color: full ? '#047857' : '#64748B' }}>
                    {ck.earned}/{ck.points}
                  </span>
                </div>
                {!full && <p className="mb-0 mt-1" style={{ fontSize: '0.74rem', color: '#64748B', lineHeight: 1.4 }}>{ck.tip}</p>}
              </div>
            </div>
          )
        })}
      </div>

      {/* Job Description Keyword Matcher */}
      <div className="p-3 rounded-3" style={{ border: '1px solid var(--border)', background: '#F8FAFC' }}>
        <label className="fw-bold d-flex align-items-center gap-1.5 mb-1.5" style={{ fontSize: '0.84rem', color: '#0F172A' }}>
          <Target size={15} color="#4F46E5" /> Job Description Keyword Matcher
        </label>
        <p className="mb-2" style={{ fontSize: '0.74rem', color: '#64748B' }}>
          Paste a job post below to spot missing keywords before you apply.
        </p>
        <textarea
          rows={4}
          className="form-control form-control-sm studio-input"
          placeholder="Paste job description requirements here (e.g. React, TypeScript, AWS, CI/CD, leadership...)"
          value={jdText}
          onChange={(e) => setJdText(e.target.value)}
        />
        {analysis.jdMatch && (
          <div className="mt-3">
            <div className="d-flex justify-content-between align-items-center mb-1.5">
              <span className="fw-semibold" style={{ fontSize: '0.8rem' }}>Keyword Match</span>
              <span className="font-mono fw-bold" style={{ fontSize: '0.8rem', color: analysis.jdMatch.percent >= 70 ? '#10B981' : '#D97706' }}>
                {analysis.jdMatch.percent}% ({analysis.jdMatch.matched.length}/{analysis.jdMatch.total})
              </span>
            </div>
            <div className="d-flex flex-wrap gap-1.5">
              {analysis.jdMatch.matched.map((kw) => (
                <span key={`m-${kw}`} className="badge rounded-pill" style={{ background: '#DCFCE7', color: '#166534', fontWeight: 600, fontSize: '0.7rem' }}>
                  ✓ {kw}
                </span>
              ))}
              {analysis.jdMatch.missing.map((kw) => (
                <span key={`x-${kw}`} className="badge rounded-pill" style={{ background: '#FEF3C7', color: '#92400E', fontWeight: 600, fontSize: '0.7rem' }}>
                  + {kw}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
