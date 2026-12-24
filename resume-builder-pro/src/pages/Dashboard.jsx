import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid'
import { Plus, Upload, Search, Copy, Download, Trash2, Edit3, Sparkles, X } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import {
  getResumes, upsertResume, deleteResume, emptyResumeData,
  normalizeResumeData, normalizeCustomization, DEFAULT_CUSTOMIZATION, GUEST_EMAIL,
} from '../utils/storage.js'
import { getTemplate } from '../data/templateThemes.js'
import { SAMPLE_PRESETS, getSamplePreset } from '../data/sampleResumes.js'
import { analyzeResumeAts } from '../utils/atsAnalyzer.js'
import { ScaledResumeThumb } from '../components/resume/TemplateRenderer.jsx'
import TemplateGallery from '../components/resume/TemplateGallery.jsx'

export default function Dashboard() {
  const { user, continueAsGuest } = useAuth()
  const navigate = useNavigate()
  const [resumes, setResumes] = useState([])
  const [query, setQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newTemplate, setNewTemplate] = useState('tech-indigo')
  const [newPreset, setNewPreset] = useState('swe')
  const importInputRef = useRef(null)

  const activeEmail = user?.email || GUEST_EMAIL

  useEffect(() => {
    const email = user?.email || continueAsGuest().email
    setResumes(getResumes(email))
  }, [user?.email])

  function createResume() {
    const starterData = newPreset === 'blank' ? emptyResumeData() : getSamplePreset(newPreset)
    const resume = {
      id: uuidv4(),
      title: newTitle.trim() || (starterData.personal?.fullName ? `${starterData.personal.fullName} — Resume` : 'Untitled Resume'),
      template: newTemplate,
      customization: { ...DEFAULT_CUSTOMIZATION },
      data: starterData,
      updatedAt: new Date().toISOString(),
    }
    setResumes(upsertResume(activeEmail, resume))
    setShowModal(false)
    setNewTitle('')
    navigate(`/builder/${resume.id}`)
  }

  function handleDelete(id) {
    if (!confirm('Delete this resume? This cannot be undone.')) return
    setResumes(deleteResume(activeEmail, id))
  }

  function handleDuplicate(resume) {
    const copy = { ...resume, id: uuidv4(), title: `${resume.title} (Copy)`, updatedAt: new Date().toISOString() }
    setResumes(upsertResume(activeEmail, copy))
  }

  function handleExport(resume) {
    const blob = new Blob([JSON.stringify(resume, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${(resume.title || 'resume').replace(/[^\w-]+/g, '_')}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  function handleImportFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result)
        const restored = {
          id: uuidv4(),
          title: parsed.title ? `${parsed.title} (Imported)` : 'Imported Resume',
          template: getTemplate(parsed.template).id,
          customization: normalizeCustomization(parsed.customization),
          data: normalizeResumeData(parsed.data || {}),
          updatedAt: new Date().toISOString(),
        }
        setResumes(upsertResume(activeEmail, restored))
      } catch {
        alert('This file does not look like a valid ResumeStudio Pro JSON backup.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const filtered = resumes.filter((r) =>
    !query.trim() || (r.title || '').toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <div className="min-vh-100 d-flex flex-column" style={{ background: '#F8FAFC' }}>
      <Navbar variant="light" />
      <main className="container py-4 py-md-5 flex-grow-1">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-stretch align-items-md-center gap-3 mb-4">
          <div>
            <span className="eyebrow-studio mb-1">Workspace</span>
            <h1 className="font-display fw-bold mb-1" style={{ fontSize: 'clamp(1.65rem, 4vw, 2rem)', letterSpacing: '-0.025em' }}>
              My Resumes
            </h1>
            <p className="mb-0" style={{ color: '#64748B', fontSize: '0.9rem' }}>
              {user?.isGuest ? 'Guest Mode — saved locally in this browser.' : `Welcome back, ${user?.name?.split(' ')[0] || 'Creator'}.`}
            </p>
          </div>
          <div className="d-flex flex-wrap gap-2 dashboard-header-actions">
            <input ref={importInputRef} type="file" accept="application/json" hidden onChange={handleImportFile} />
            <button type="button" className="btn-studio-outline btn-sm" onClick={() => importInputRef.current?.click()}>
              <Upload size={14} className="me-1.5" /> Import JSON
            </button>
            <button type="button" className="btn-studio-primary btn-sm" onClick={() => setShowModal(true)}>
              <Plus size={15} className="me-1" /> New Resume
            </button>
          </div>
        </div>

        {/* Search */}
        {resumes.length > 0 && (
          <div className="position-relative mb-4 dashboard-search-wrap">
            <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748B' }} />
            <input
              type="text"
              className="form-control studio-input ps-5 w-100"
              placeholder="Search your resumes..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        )}

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="text-center p-5 rounded-4" style={{ background: '#FFFFFF', border: '1.5px dashed var(--border-strong)' }}>
            <Sparkles size={28} color="#4F46E5" className="mb-3" />
            <h4 className="font-display fw-bold mb-2">
              {resumes.length === 0 ? 'Create your first studio resume' : 'No matching resumes'}
            </h4>
            <p className="mb-4" style={{ color: '#64748B', maxWidth: 420, margin: '0 auto' }}>
              Start from a curated ATS-ready role preset or a clean slate across 24 live A4 templates.
            </p>
            <button type="button" className="btn-studio-primary" onClick={() => setShowModal(true)}>
              <Plus size={15} className="me-1" /> Create New Resume
            </button>
          </div>
        ) : (
          <div className="row g-3 g-md-4">
            {filtered.map((r) => {
              const tpl = getTemplate(r.template)
              const ats = analyzeResumeAts(r.data)
              return (
                <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={r.id}>
                  <div className="template-studio-card h-100 d-flex flex-column" style={{ cursor: 'default' }}>
                    <Link to={`/builder/${r.id}`} className="template-studio-preview d-block">
                      <ScaledResumeThumb templateId={r.template} data={r.data} customization={r.customization} />
                      <span className="template-ats-badge" style={{ color: ats.color }}>
                        ATS {ats.score}
                      </span>
                      <div className="template-studio-hover">
                        <span>Open Editor →</span>
                      </div>
                    </Link>
                    <div className="p-3 d-flex flex-column flex-grow-1 justify-content-between">
                      <div>
                        <div className="fw-bold text-truncate" style={{ fontSize: '0.94rem', color: '#0F172A' }}>{r.title}</div>
                        <div style={{ fontSize: '0.73rem', color: '#64748B', marginTop: 2 }}>
                          {tpl.name} · {new Date(r.updatedAt).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-between gap-1 mt-3 pt-2.5" style={{ borderTop: '1px solid var(--border)' }}>
                        <Link to={`/builder/${r.id}`} className="btn-studio-primary btn-sm py-1 px-2.5" style={{ fontSize: '0.74rem' }}>
                          <Edit3 size={12} className="me-1" /> Edit
                        </Link>
                        <div className="d-flex gap-1">
                          <button type="button" className="icon-btn-sm" title="Duplicate" onClick={() => handleDuplicate(r)}><Copy size={13} /></button>
                          <button type="button" className="icon-btn-sm" title="Export JSON" onClick={() => handleExport(r)}><Download size={13} /></button>
                          <button type="button" className="icon-btn-sm danger" title="Delete" onClick={() => handleDelete(r.id)}><Trash2 size={13} /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>

      {/* New Resume Modal */}
      {showModal && (
        <div className="studio-modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="studio-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="studio-modal-header d-flex justify-content-between align-items-start align-items-sm-center gap-2">
              <div>
                <h4 className="font-display fw-bold mb-0" style={{ fontSize: 'clamp(1.1rem, 3vw, 1.35rem)' }}>Create New Resume</h4>
                <p className="mb-0" style={{ fontSize: '0.82rem', color: '#64748B' }}>Give it a name, optionally load a role preset, and pick a live template.</p>
              </div>
              <button type="button" className="icon-btn-sm flex-shrink-0" onClick={() => setShowModal(false)} aria-label="Close modal"><X size={18} /></button>
            </div>

            <div className="row g-3 mb-4 pt-3">
              <div className="col-12 col-md-6">
                <label className="editor-label">Resume Title</label>
                <input
                  className="form-control studio-input"
                  placeholder="e.g. Senior Frontend Engineer 2026"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
              </div>
              <div className="col-12 col-md-6">
                <label className="editor-label">Starter Content</label>
                <select className="form-select studio-input" value={newPreset} onChange={(e) => setNewPreset(e.target.value)}>
                  {SAMPLE_PRESETS.map((p) => (
                    <option key={p.id} value={p.id}>Sample: {p.label}</option>
                  ))}
                  <option value="blank">Start Completely Blank</option>
                </select>
              </div>
            </div>

            <TemplateGallery selectedId={newTemplate} onSelect={setNewTemplate} compact />

            <div className="studio-modal-footer d-flex flex-column-reverse flex-sm-row justify-content-end gap-2">
              <button type="button" className="btn-studio-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button type="button" className="btn-studio-primary" onClick={createResume}>
                Launch Builder →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
