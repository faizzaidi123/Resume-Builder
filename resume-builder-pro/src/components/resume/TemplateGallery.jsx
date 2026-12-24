import React, { useMemo, useState } from 'react'
import { Check, Search, Sparkles } from 'lucide-react'
import { TEMPLATES, CATEGORIES } from '../../data/templateThemes.js'
import { ScaledResumeThumb } from './TemplateRenderer.jsx'

export function MiniPreview({ theme, data }) {
  return <ScaledResumeThumb templateId={theme.id} data={data} />
}

export default function TemplateGallery({ selectedId, onSelect, data, compact = false }) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return TEMPLATES.filter((t) => {
      const catOk = category === 'All' || t.category === category
      const qOk =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        (t.layoutLabel || '').toLowerCase().includes(q) ||
        (t.desc || '').toLowerCase().includes(q)
      return catOk && qOk
    })
  }, [category, query])

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center justify-content-between gap-3 mb-4">
        <div className="studio-pills-scroll d-flex gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`studio-pill flex-shrink-0 ${category === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="position-relative studio-search-wrap">
          <Search
            size={15}
            style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748B' }}
          />
          <input
            type="text"
            className="form-control form-control-sm studio-input ps-5 w-100"
            placeholder="Search templates..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Live Scaled A4 Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-5 text-muted">
          No templates matched &ldquo;{query}&rdquo;. Try clearing your filter.
        </div>
      ) : (
        <div className="row g-3 g-md-4">
          {filtered.map((t) => {
            const active = selectedId === t.id
            return (
              <div className={compact ? 'col-6 col-md-4 col-lg-3' : 'col-6 col-md-4 col-lg-3'} key={t.id}>
                <button
                  type="button"
                  onClick={() => onSelect(t.id)}
                  className={`template-studio-card w-100 text-start p-0 border-0 ${active ? 'active' : ''}`}
                >
                  <div className="template-studio-preview">
                    <ScaledResumeThumb templateId={t.id} data={data} />
                    {t.atsFriendly && (
                      <span className="template-ats-badge">
                        <Sparkles size={10} /> ATS
                      </span>
                    )}
                    {active && (
                      <span className="template-selected-badge">
                        <Check size={12} strokeWidth={3} /> Active
                      </span>
                    )}
                    <div className="template-studio-hover">
                      <span>{active ? 'Currently Selected' : 'Use Template'}</span>
                    </div>
                  </div>
                  <div className="p-2 p-sm-3">
                    <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-1">
                      <span className="fw-bold text-truncate w-100" style={{ fontSize: '0.88rem', color: '#0F172A', minWidth: 0 }}>{t.name}</span>
                      <span
                        className="text-uppercase fw-semibold flex-shrink-0"
                        style={{ fontSize: '0.58rem', letterSpacing: '0.08em', color: '#64748B' }}
                      >
                        {t.layoutLabel}
                      </span>
                    </div>
                    <div className="d-flex align-items-center justify-content-between mt-1">
                      <span style={{ fontSize: '0.72rem', color: '#64748B' }}>{t.category}</span>
                      <span className="d-inline-flex align-items-center gap-1">
                        <span
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            background: t.colors.primary || t.colors.sidebarBg || t.colors.headerBg || t.colors.accent,
                            display: 'inline-block',
                          }}
                        />
                        <span
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            background: t.colors.accent,
                            display: 'inline-block',
                          }}
                        />
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
