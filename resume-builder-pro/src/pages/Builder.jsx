import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useParams, useNavigate, useSearchParams, Link } from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid'
import {
  ArrowLeft, Check, Download, FileJson, Copy, LayoutTemplate, Palette,
  Sparkles, ZoomIn, ZoomOut, Maximize2, X, Wand2, RotateCcw, MoreVertical,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import {
  getResumes, upsertResume, normalizeResumeData, normalizeCustomization,
  DEFAULT_CUSTOMIZATION, emptyResumeData, GUEST_EMAIL,
} from '../utils/storage.js'
import { getTemplate, ACCENT_SWATCHES } from '../data/templateThemes.js'
import { SAMPLE_PRESETS, getSamplePreset } from '../data/sampleResumes.js'
import { analyzeResumeAts, resumeToPlainText } from '../utils/atsAnalyzer.js'
import ResumeForm from '../components/resume/ResumeForm.jsx'
import TemplateRenderer, { A4_WIDTH_PX } from '../components/resume/TemplateRenderer.jsx'
import TemplateGallery from '../components/resume/TemplateGallery.jsx'
import CompletenessMeter from '../components/resume/CompletenessMeter.jsx'

export default function Builder({ isNew = false }) {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { user, continueAsGuest } = useAuth()

  const [resume, setResume] = useState(null)
  const [saveState, setSaveState] = useState('saved') // saving | saved
  const [showGallery, setShowGallery] = useState(false)
  const [showStyle, setShowStyle] = useState(false)
  const [showPresets, setShowPresets] = useState(false)
  const [showExport, setShowExport] = useState(false)
  const [showMore, setShowMore] = useState(false)
  const [formTab, setFormTab] = useState('personal')
  const [mobilePane, setMobilePane] = useState('edit') // edit | preview | ats
  const [copiedText, setCopiedText] = useState(false)

  // Zoom state (null = Auto Fit)
  const canvasRef = useRef(null)
  const paperFrameRef = useRef(null)
  const [zoomMode, setZoomMode] = useState('fit')
  const [autoScale, setAutoScale] = useState(0.75)
  const [paperHeight, setPaperHeight] = useState(1123)

  const activeEmail = user?.email || GUEST_EMAIL

  // Initialize or create resume seamlessly (works for BOTH logged-in users & guests!)
  useEffect(() => {
    const email = user?.email || continueAsGuest().email

    if (isNew || id === 'new') {
      const reqTemplate = searchParams.get('template')
      const reqPreset = searchParams.get('preset') || 'swe'
      const tpl = getTemplate(reqTemplate || 'tech-indigo')
      const starterData = reqPreset === 'blank' ? emptyResumeData() : getSamplePreset(reqPreset)
      const created = {
        id: uuidv4(),
        title: starterData.personal?.fullName
          ? `${starterData.personal.fullName} — Resume`
          : 'Untitled Resume',
        template: tpl.id,
        customization: { ...DEFAULT_CUSTOMIZATION },
        data: starterData,
        updatedAt: new Date().toISOString(),
      }
      upsertResume(email, created)
      setResume(created)
      navigate(`/builder/${created.id}`, { replace: true })
      return
    }

    const found = getResumes(email).find((r) => r.id === id)
    if (found) {
      setResume({
        ...found,
        template: getTemplate(found.template).id,
        customization: normalizeCustomization(found.customization),
        data: normalizeResumeData(found.data),
      })
    } else {
      const guestFallback = getResumes(GUEST_EMAIL).find((r) => r.id === id)
      if (guestFallback) {
        setResume({
          ...guestFallback,
          template: getTemplate(guestFallback.template).id,
          customization: normalizeCustomization(guestFallback.customization),
          data: normalizeResumeData(guestFallback.data),
        })
      } else {
        navigate('/builder/new?template=tech-indigo', { replace: true })
      }
    }
  }, [id, isNew])

  // Auto-save every edit, template switch & style customization (400ms debounce)
  const saveTimerRef = useRef(null)
  const mountedRef = useRef(false)
  useEffect(() => {
    if (!resume) return
    if (!mountedRef.current) {
      mountedRef.current = true
      return
    }
    setSaveState('saving')
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    saveTimerRef.current = setTimeout(() => {
      upsertResume(activeEmail, { ...resume, updatedAt: new Date().toISOString() })
      setSaveState('saved')
    }, 350)
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
    }
  }, [resume, activeEmail])

  // Auto-fit A4 paper inside the right canvas
  useEffect(() => {
    const el = canvasRef.current
    if (!el) return
    const calc = () => {
      const pad = el.clientWidth < 640 ? 20 : 44
      const avail = Math.max(240, el.clientWidth - pad)
      const next = Math.min(1.0, Math.max(0.32, avail / A4_WIDTH_PX))
      setAutoScale(Number(next.toFixed(3)))
    }
    calc()
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(calc)
      ro.observe(el)
      return () => ro.disconnect()
    }
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [mobilePane])

  // Track exact rendered A4 paper height to eliminate empty vertical void under scaled wrapper
  useEffect(() => {
    const frame = paperFrameRef.current
    if (!frame) return
    const measure = () => {
      const h = frame.scrollHeight || frame.offsetHeight || 1123
      if (h > 200) setPaperHeight(h)
    }
    measure()
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure)
      ro.observe(frame)
      return () => ro.disconnect()
    }
  }, [resume?.template, resume?.data, resume?.customization, mobilePane])

  const anyPopoverOpen = showStyle || showPresets || showExport || showMore
  const closeAllPopovers = () => {
    setShowStyle(false)
    setShowPresets(false)
    setShowExport(false)
    setShowMore(false)
  }

  const effectiveScale = zoomMode === 'fit' ? autoScale : zoomMode
  const ats = useMemo(() => (resume ? analyzeResumeAts(resume.data) : null), [resume])

  if (!resume) return null
  const currentTheme = getTemplate(resume.template)
  const custom = resume.customization || DEFAULT_CUSTOMIZATION

  function handleSaveImmediate(next = resume) {
    upsertResume(activeEmail, { ...next, updatedAt: new Date().toISOString() })
    setSaveState('saved')
  }

  function handleTemplateSwitch(templateId) {
    setResume((prev) => {
      const next = { ...prev, template: templateId, customization: { ...prev.customization, accentColor: '' } }
      handleSaveImmediate(next)
      return next
    })
    setShowGallery(false)
  }

  function updateCustom(patch) {
    setResume((prev) => ({
      ...prev,
      customization: { ...normalizeCustomization(prev.customization), ...patch },
    }))
  }

  function loadPreset(presetId) {
    const nextData = presetId === 'blank' ? emptyResumeData() : getSamplePreset(presetId)
    setResume((prev) => ({ ...prev, data: nextData }))
    setShowPresets(false)
    setShowMore(false)
  }

  function handlePrintPdf() {
    closeAllPopovers()
    handleSaveImmediate()
    window.print()
  }

  function handleExportJSON() {
    const blob = new Blob([JSON.stringify(resume, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${(resume.title || 'resume').replace(/[^\w-]+/g, '_')}.json`
    a.click()
    URL.revokeObjectURL(url)
    setShowExport(false)
    setShowMore(false)
  }

  async function handleCopyPlainText() {
    const txt = resumeToPlainText(resume.data)
    try {
      await navigator.clipboard.writeText(txt)
      setCopiedText(true)
      setTimeout(() => setCopiedText(false), 1800)
    } catch {}
    setShowExport(false)
    setShowMore(false)
  }

  return (
    <div className="builder-studio d-flex flex-column">
      {anyPopoverOpen && (
        <div className="studio-popover-backdrop no-print" onClick={closeAllPopovers} />
      )}
      {/* Studio Top Bar */}
      <header className="builder-topbar no-print">
        <div className="d-flex align-items-center gap-1.5 gap-sm-2 gap-md-3 flex-grow-1" style={{ minWidth: 0 }}>
          <Link to="/dashboard" className="builder-back-link flex-shrink-0" title="Back to Dashboard">
            <ArrowLeft size={16} />
            <span className="d-none d-sm-inline">Dashboard</span>
          </Link>
          <span className="builder-divider d-none d-sm-block flex-shrink-0" />
          <input
            className="builder-title-input"
            value={resume.title}
            onChange={(e) => setResume({ ...resume, title: e.target.value })}
            aria-label="Resume title"
          />
          <span className={`save-pill d-none d-lg-inline-flex flex-shrink-0 ${saveState === 'saving' ? 'saving' : ''}`}>
            {saveState === 'saving' ? 'Saving…' : <><Check size={12} /> Saved</>}
          </span>
        </div>

        <div className="d-flex align-items-center gap-1 gap-sm-1.5 gap-md-2 position-relative flex-shrink-0">
          {/* ATS Badge */}
          <button
            type="button"
            className="btn-topbar-ghost d-none d-md-inline-flex"
            onClick={() => { closeAllPopovers(); setFormTab('ats'); setMobilePane('ats') }}
            title="Open ATS Analyzer"
          >
            <Sparkles size={14} color={ats?.color} />
            <span>ATS</span>
            <span className="font-mono fw-bold" style={{ color: ats?.color }}>{ats?.score}</span>
          </button>

          {/* Templates */}
          <button
            type="button"
            className="btn-topbar-ghost"
            onClick={() => { closeAllPopovers(); setShowGallery(true) }}
            title="Switch Template"
            aria-label="Switch template"
          >
            <LayoutTemplate size={14} />
            <span className="d-none d-sm-inline">{currentTheme.name}</span>
          </button>

          {/* Style Customizer */}
          <div className="position-relative">
            <button
              type="button"
              className="btn-topbar-ghost"
              onClick={() => { const next = !showStyle; closeAllPopovers(); setShowStyle(next) }}
              title="Customize Colors, Size & Spacing"
              aria-label="Customize style"
            >
              <Palette size={14} />
              <span className="d-none d-md-inline">Style</span>
            </button>
            {showStyle && (
              <div className="studio-popover">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="fw-bold" style={{ fontSize: '0.82rem' }}>Style Controls</span>
                  <button type="button" className="btn-close-mini" onClick={() => setShowStyle(false)}><X size={14} /></button>
                </div>
                <div className="mb-3">
                  <div className="popover-label">Accent Color</div>
                  <div className="d-flex flex-wrap gap-1.5 align-items-center">
                    {ACCENT_SWATCHES.map((sw) => (
                      <button
                        key={sw.value}
                        type="button"
                        title={sw.label}
                        className={`color-swatch ${custom.accentColor === sw.value ? 'active' : ''}`}
                        style={{ background: sw.value }}
                        onClick={() => updateCustom({ accentColor: sw.value })}
                      />
                    ))}
                    <input
                      type="color"
                      className="color-picker-native"
                      title="Custom color"
                      value={custom.accentColor || currentTheme.colors.accent}
                      onChange={(e) => updateCustom({ accentColor: e.target.value })}
                    />
                    {custom.accentColor && (
                      <button type="button" className="btn btn-link btn-sm p-0 text-decoration-none ms-1" style={{ fontSize: '0.72rem' }} onClick={() => updateCustom({ accentColor: '' })}>
                        <RotateCcw size={12} /> Reset
                      </button>
                    )}
                  </div>
                </div>
                <div className="mb-3">
                  <div className="popover-label">Spacing Density</div>
                  <div className="d-flex gap-1.5">
                    {['compact', 'balanced', 'airy'].map((d) => (
                      <button
                        key={d}
                        type="button"
                        className={`seg-btn flex-fill ${custom.density === d ? 'active' : ''}`}
                        onClick={() => updateCustom({ density: d })}
                      >
                        {d[0].toUpperCase() + d.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="popover-label">Font Size</div>
                  <div className="d-flex gap-1.5">
                    {[['sm', 'Small'], ['md', 'Medium'], ['lg', 'Large']].map(([k, lbl]) => (
                      <button
                        key={k}
                        type="button"
                        className={`seg-btn flex-fill ${custom.fontScale === k ? 'active' : ''}`}
                        onClick={() => updateCustom({ fontScale: k })}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sample Presets */}
          <div className="position-relative d-none d-lg-block">
            <button
              type="button"
              className="btn-topbar-ghost"
              onClick={() => { const next = !showPresets; closeAllPopovers(); setShowPresets(next) }}
            >
              <Wand2 size={14} />
              <span>Samples</span>
            </button>
            {showPresets && (
              <div className="studio-popover" style={{ width: 220 }}>
                <div className="popover-label mb-2">Load Sample Resume</div>
                {SAMPLE_PRESETS.map((p) => (
                  <button key={p.id} type="button" className="popover-menu-item" onClick={() => loadPreset(p.id)}>
                    {p.label}
                  </button>
                ))}
                <hr className="my-1.5" />
                <button type="button" className="popover-menu-item text-danger" onClick={() => loadPreset('blank')}>
                  Clear All Fields
                </button>
              </div>
            )}
          </div>

          {/* Export Menu */}
          <div className="position-relative d-none d-md-block">
            <button
              type="button"
              className="btn-topbar-ghost"
              onClick={() => { const next = !showExport; closeAllPopovers(); setShowExport(next) }}
            >
              <FileJson size={14} />
              <span>{copiedText ? 'Copied!' : 'Export'}</span>
            </button>
            {showExport && (
              <div className="studio-popover" style={{ width: 210 }}>
                <button type="button" className="popover-menu-item" onClick={handlePrintPdf}>
                  <Download size={14} className="me-2" /> Download PDF
                </button>
                <button type="button" className="popover-menu-item" onClick={handleCopyPlainText}>
                  <Copy size={14} className="me-2" /> Copy ATS Plain Text
                </button>
                <button type="button" className="popover-menu-item" onClick={handleExportJSON}>
                  <FileJson size={14} className="me-2" /> Export JSON Backup
                </button>
              </div>
            )}
          </div>

          {/* Mobile / Tablet Overflow Menu (Samples + Export + Save status) */}
          <div className="position-relative d-lg-none">
            <button
              type="button"
              className="btn-topbar-ghost"
              onClick={() => { const next = !showMore; closeAllPopovers(); setShowMore(next) }}
              title="More actions"
              aria-label="More actions"
            >
              <MoreVertical size={15} />
            </button>
            {showMore && (
              <div className="studio-popover" style={{ width: 248 }}>
                <div className="d-flex justify-content-between align-items-center mb-2 pb-2" style={{ borderBottom: '1px solid var(--border)' }}>
                  <span className={`save-pill d-inline-flex ${saveState === 'saving' ? 'saving' : ''}`}>
                    {saveState === 'saving' ? 'Saving…' : <><Check size={12} /> Saved</>}
                  </span>
                  <button type="button" className="btn-close-mini" onClick={() => setShowMore(false)} aria-label="Close menu"><X size={14} /></button>
                </div>
                <div className="popover-label mt-1">Export &amp; Backup</div>
                <button type="button" className="popover-menu-item" onClick={handleCopyPlainText}>
                  <Copy size={14} className="me-2" /> Copy ATS Plain Text
                </button>
                <button type="button" className="popover-menu-item" onClick={handleExportJSON}>
                  <FileJson size={14} className="me-2" /> Export JSON Backup
                </button>
                <hr className="my-2" />
                <div className="popover-label">Load Sample Resume</div>
                {SAMPLE_PRESETS.map((p) => (
                  <button key={p.id} type="button" className="popover-menu-item" onClick={() => loadPreset(p.id)}>
                    <Wand2 size={13} className="me-2" /> {p.label}
                  </button>
                ))}
                <button type="button" className="popover-menu-item text-danger" onClick={() => loadPreset('blank')}>
                  Clear All Fields
                </button>
              </div>
            )}
          </div>

          {/* Primary Download PDF */}
          <button type="button" className="btn-studio-primary btn-sm builder-pdf-btn" onClick={handlePrintPdf}>
            <Download size={14} className="me-sm-1" />
            <span className="d-none d-sm-inline">Download PDF</span>
            <span className="d-sm-none ms-1">PDF</span>
          </button>
        </div>
      </header>

      {/* Mobile Segmented Switcher */}
      <div className="mobile-builder-tabs d-lg-none no-print">
        {[
          ['edit', 'Edit'],
          ['preview', 'Preview'],
          ['ats', `ATS (${ats?.score ?? 0})`],
        ].map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            className={`mobile-tab-btn ${mobilePane === k ? 'active' : ''}`}
            onClick={() => setMobilePane(k)}
          >
            {lbl}
          </button>
        ))}
      </div>

      {/* Main Split Studio Workspace */}
      <div className="builder-body flex-grow-1">
        {/* Left Editor Panel */}
        <aside className={`builder-editor-col no-print ${mobilePane === 'preview' ? 'd-none d-lg-flex' : 'd-flex'} flex-column`}>
          <CompletenessMeter data={resume.data} compact />
          {mobilePane === 'ats' ? (
            <div className="p-3 overflow-auto flex-grow-1 d-lg-none" style={{ background: '#F8FAFC' }}>
              <CompletenessMeter data={resume.data} />
            </div>
          ) : (
            <div className="flex-grow-1 overflow-hidden">
              <ResumeForm
                data={resume.data}
                onChange={(newData) => setResume((prev) => ({ ...prev, data: newData }))}
                activeTab={formTab}
                onTabChange={setFormTab}
              />
            </div>
          )}
        </aside>

        {/* Right Live A4 Canvas */}
        <section
          ref={canvasRef}
          className={`builder-preview-col ${mobilePane === 'preview' ? 'd-flex' : 'd-none d-lg-flex'} flex-column`}
        >
          {/* Floating Zoom Controls */}
          <div className="zoom-toolbar no-print">
            <span className="font-mono" style={{ fontSize: '0.7rem', color: '#475569' }}>
              A4 · {currentTheme.layoutLabel}
            </span>
            <div className="d-flex align-items-center gap-1">
              <button type="button" className="zoom-btn" onClick={() => setZoomMode(Math.max(0.32, Number((effectiveScale - 0.1).toFixed(2))))} title="Zoom out">
                <ZoomOut size={13} />
              </button>
              <span className="font-mono px-1.5" style={{ fontSize: '0.72rem', minWidth: 42, textAlign: 'center' }}>
                {Math.round(effectiveScale * 100)}%
              </span>
              <button type="button" className="zoom-btn" onClick={() => setZoomMode(Math.min(1.15, Number((effectiveScale + 0.1).toFixed(2))))} title="Zoom in">
                <ZoomIn size={13} />
              </button>
              <button type="button" className={`zoom-btn ${zoomMode === 'fit' ? 'active' : ''}`} onClick={() => setZoomMode('fit')} title="Auto fit">
                <Maximize2 size={12} /> Fit
              </button>
            </div>
          </div>

          {/* Scaled Live A4 Document */}
          <div className="preview-stage flex-grow-1">
            <div
              className="a4-scale-wrapper"
              style={{
                width: `${A4_WIDTH_PX * effectiveScale}px`,
                height: `${Math.ceil(paperHeight * effectiveScale)}px`,
              }}
            >
              <div
                ref={paperFrameRef}
                className="a4-paper-frame"
                style={{
                  width: `${A4_WIDTH_PX}px`,
                  transform: `scale(${effectiveScale})`,
                  transformOrigin: 'top left',
                }}
              >
                <TemplateRenderer
                  templateId={resume.template}
                  data={resume.data}
                  customization={resume.customization}
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Live Template Switcher Modal */}
      {showGallery && (
        <div className="studio-modal-backdrop no-print" onClick={() => setShowGallery(false)}>
          <div className="studio-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="studio-modal-header d-flex justify-content-between align-items-start align-items-sm-center gap-2">
              <div>
                <h4 className="fw-bold mb-0" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.1rem, 3vw, 1.35rem)' }}>
                  Switch Resume Template
                </h4>
                <p className="mb-0" style={{ fontSize: '0.82rem', color: '#64748B' }}>
                  24 studio templates across 6 distinct A4 layouts — rendered live with your content.
                </p>
              </div>
              <button type="button" className="icon-btn-sm flex-shrink-0" onClick={() => setShowGallery(false)} aria-label="Close gallery">
                <X size={18} />
              </button>
            </div>
            <div className="pt-3">
              <TemplateGallery selectedId={resume.template} onSelect={handleTemplateSwitch} data={resume.data} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
