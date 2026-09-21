import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { getResumes, upsertResume, normalizeResumeData } from '../utils/storage.js'
import ResumeForm from '../components/resume/ResumeForm.jsx'
import TemplateRenderer from '../components/resume/TemplateRenderer.jsx'
import TemplateGallery from '../components/resume/TemplateGallery.jsx'
import CompletenessMeter from '../components/resume/CompletenessMeter.jsx'
import { getTemplate } from '../data/templateThemes.js'

export default function Builder() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [resume, setResume] = useState(null)
  const [savedAt, setSavedAt] = useState(null)
  const [showGallery, setShowGallery] = useState(false)

  useEffect(() => {
    if (!user) return
    const found = getResumes(user.email).find((r) => r.id === id)
    if (!found) {
      navigate('/dashboard')
      return
    }
    setResume({ ...found, data: normalizeResumeData(found.data) })
  }, [user, id])

  function handleDataChange(newData) {
    setResume((prev) => ({ ...prev, data: newData }))
  }

  function handleSave() {
    const updated = { ...resume, updatedAt: new Date().toISOString() }
    upsertResume(user.email, updated)
    setResume(updated)
    setSavedAt(new Date())
  }

  function handleTemplateSwitch(templateId) {
    setResume((prev) => ({ ...prev, template: templateId }))
    setShowGallery(false)
  }

  function handleDownload() {
    handleSave()
    window.print()
  }

  function handleExportJSON() {
    const blob = new Blob([JSON.stringify(resume, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${resume.title.replace(/\s+/g, '_') || 'resume'}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (!resume) return null

  const currentTheme = getTemplate(resume.template)

  return (
    <div className="builder-shell d-flex flex-column">
      <div className="d-flex justify-content-between align-items-center px-3 py-2 gap-2" style={{ background: '#fff', borderBottom: '1px solid var(--line)' }}>
        <div className="d-flex align-items-center gap-2 gap-md-3" style={{ minWidth: 0 }}>
          <Link to="/dashboard" style={{ color: 'var(--ink-soft)', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>← Dashboard</Link>
          <input
            className="form-control form-control-sm fw-600 border-0"
            style={{ width: '220px' }}
            value={resume.title}
            onChange={(e) => setResume({ ...resume, title: e.target.value })}
          />
        </div>
        <div className="d-flex align-items-center gap-2 flex-wrap justify-content-end">
          {savedAt && <span className="font-mono d-none d-md-inline" style={{ fontSize: '0.7rem', color: 'var(--ink-soft)' }}>Saved {savedAt.toLocaleTimeString()}</span>}
          <button className="btn btn-outline-ink btn-sm" onClick={() => setShowGallery(true)}>
            Template: {currentTheme.name}
          </button>
          <button className="btn btn-outline-ink btn-sm d-none d-md-inline-block" onClick={handleExportJSON} title="Download a JSON backup of this resume">Backup</button>
          <button className="btn btn-outline-ink btn-sm" onClick={handleSave}>Save</button>
          <button className="btn btn-emerald btn-sm" onClick={handleDownload}>Download PDF</button>
        </div>
      </div>

      <div className="flex-grow-1 d-flex" style={{ minHeight: 0 }}>
        <div className="builder-panel d-flex flex-column" style={{ width: '46%', overflowY: 'auto' }}>
          <CompletenessMeter data={resume.data} />
          <ResumeForm data={resume.data} onChange={handleDataChange} />
        </div>
        <div className="preview-stage flex-grow-1">
          <TemplateRenderer templateId={resume.template} data={resume.data} />
        </div>
      </div>

      {showGallery && (
        <TemplateGallery
          selectedId={resume.template}
          onSelect={handleTemplateSwitch}
          onClose={() => setShowGallery(false)}
        />
      )}
    </div>
  )
}
