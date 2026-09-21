import React, { useState } from 'react'
import { TEMPLATES, CATEGORIES } from '../../data/templateThemes.js'

export function MiniPreview({ theme }) {
  const c = theme.colors
  if (theme.layout === 'sidebar') {
    const bar = <div style={{ width: '34%', background: c.sidebarBg, height: '100%' }} />
    const lines = (
      <div style={{ width: '66%', padding: '10px' }}>
        <div style={{ height: 6, width: '70%', background: c.accent, opacity: 0.6, borderRadius: 3, marginBottom: 6 }} />
        <div style={{ height: 4, width: '90%', background: '#D8D3C6', borderRadius: 3, marginBottom: 4 }} />
        <div style={{ height: 4, width: '80%', background: '#D8D3C6', borderRadius: 3 }} />
      </div>
    )
    return <div style={{ display: 'flex', height: '100%' }}>{theme.side === 'right' ? <>{lines}{bar}</> : <>{bar}{lines}</>}</div>
  }
  if (theme.layout === 'band') {
    return (
      <div style={{ height: '100%' }}>
        <div style={{ height: '32%', background: c.band }} />
        <div style={{ padding: '10px' }}>
          <div style={{ height: 5, width: '60%', background: c.accent, opacity: 0.6, borderRadius: 3, marginBottom: 6 }} />
          <div style={{ height: 4, width: '85%', background: '#D8D3C6', borderRadius: 3, marginBottom: 4 }} />
          <div style={{ height: 4, width: '70%', background: '#D8D3C6', borderRadius: 3 }} />
        </div>
      </div>
    )
  }
  if (theme.layout === 'minimal') {
    return (
      <div style={{ padding: '14px' }}>
        <div style={{ height: 6, width: '45%', background: c.accent, borderRadius: 3, marginBottom: 10 }} />
        <div style={{ height: 4, width: '90%', background: '#E4E0D5', borderRadius: 3, marginBottom: 4 }} />
        <div style={{ height: 4, width: '75%', background: '#E4E0D5', borderRadius: 3, marginBottom: 4 }} />
        <div style={{ height: 4, width: '60%', background: '#E4E0D5', borderRadius: 3 }} />
      </div>
    )
  }
  // classic
  return (
    <div style={{ padding: '12px' }}>
      <div style={{ height: '2px', background: c.primary, marginBottom: 8 }} />
      <div style={{ height: 6, width: '50%', background: c.primary, opacity: 0.8, borderRadius: 3, marginBottom: 8 }} />
      <div style={{ height: 4, width: '90%', background: '#E4E0D5', borderRadius: 3, marginBottom: 4 }} />
      <div style={{ height: 4, width: '75%', background: '#E4E0D5', borderRadius: 3 }} />
    </div>
  )
}

export default function TemplateGallery({ selectedId, onSelect, onClose, headerExtra, footer }) {
  const [category, setCategory] = useState('All')
  const visible = category === 'All' ? TEMPLATES : TEMPLATES.filter((t) => t.category === category)

  return (
    <div className="modal d-block" style={{ background: 'rgba(22,33,58,0.55)' }} tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered modal-xl">
        <div className="modal-content" style={{ borderRadius: '16px', maxHeight: '88vh' }}>
          <div className="modal-header border-0 pb-0">
            <div>
              <h5 className="font-display fw-600 mb-1">Choose a template</h5>
              <p className="mb-0" style={{ fontSize: '0.82rem', color: 'var(--ink-soft)' }}>25 free templates — every one exports without a watermark.</p>
            </div>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>
          {headerExtra && <div className="px-4 pt-2">{headerExtra}</div>}
          <div className="px-4 pt-3 d-flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`btn btn-sm ${category === cat ? 'btn-emerald' : 'btn-outline-ink'}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="modal-body" style={{ overflowY: 'auto' }}>
            <div className="row g-3">
              {visible.map((t) => (
                <div className="col-6 col-md-4 col-lg-3" key={t.id}>
                  <div
                    className={`template-gallery-card hover-lift ${selectedId === t.id ? 'selected' : ''}`}
                    onClick={() => onSelect(t.id)}
                  >
                    <div className="template-gallery-thumb"><MiniPreview theme={t} /></div>
                    <div className="p-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="fw-600" style={{ fontSize: '0.85rem' }}>{t.name}</span>
                        {selectedId === t.id && <span style={{ color: 'var(--emerald)', fontSize: '0.9rem' }}>✓</span>}
                      </div>
                      <span className="template-tag">{t.category}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {footer && <div className="modal-footer border-0 pt-0">{footer}</div>}
        </div>
      </div>
    </div>
  )
}
