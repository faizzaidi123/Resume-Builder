import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid'
import Navbar from '../components/Navbar.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { getResumes, upsertResume, deleteResume, emptyResumeData, normalizeResumeData } from '../utils/storage.js'
import TemplateGallery from '../components/resume/TemplateGallery.jsx'
import { getTemplate } from '../data/templateThemes.js'

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [resumes, setResumes] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newTemplate, setNewTemplate] = useState('classic-navy')
  const importInputRef = useRef(null)

  useEffect(() => {
    if (user) setResumes(getResumes(user.email))
  }, [user])

  function createResume() {
    const resume = {
      id: uuidv4(),
      title: newTitle || 'Untitled resume',
      template: newTemplate,
      data: emptyResumeData(),
      updatedAt: new Date().toISOString(),
    }
    const updated = upsertResume(user.email, resume)
    setResumes(updated)
    setShowModal(false)
    setNewTitle('')
    navigate(`/builder/${resume.id}`)
  }

  function handleDelete(id) {
    if (!confirm('Delete this resume? This cannot be undone.')) return
    setResumes(deleteResume(user.email, id))
  }

  function handleDuplicate(resume) {
    const copy = { ...resume, id: uuidv4(), title: `${resume.title} (copy)`, updatedAt: new Date().toISOString() }
    setResumes(upsertResume(user.email, copy))
  }

  function handleExport(resume) {
    const blob = new Blob([JSON.stringify(resume, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${resume.title.replace(/\s+/g, '_') || 'resume'}.json`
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
          title: parsed.title ? `${parsed.title} (imported)` : 'Imported resume',
          template: getTemplate(parsed.template).id,
          data: normalizeResumeData(parsed.data || {}),
          updatedAt: new Date().toISOString(),
        }
        setResumes(upsertResume(user.email, restored))
      } catch {
        alert('This file doesn\'t look like a valid Resume Builder Pro backup.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <>
      <Navbar />
      <div className="container section-tight">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <p className="eyebrow mb-1">Dashboard</p>
            <h1 className="font-display fw-600" style={{ fontSize: '1.9rem' }}>My Resumes</h1>
            <p style={{ color: 'var(--ink-soft)' }} className="mb-0">Welcome back, {user?.name?.split(' ')[0]}.</p>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-ink" onClick={() => importInputRef.current?.click()} title="Restore a resume from a downloaded backup file">Import backup</button>
            <input ref={importInputRef} type="file" accept="application/json" onChange={handleImportFile} style={{ display: 'none' }} />
            <button className="btn btn-emerald" onClick={() => setShowModal(true)}>+ New resume</button>
          </div>
        </div>

        {resumes.length === 0 ? (
          <div className="card-soft p-5 text-center">
            <h5 className="font-display fw-600 mb-2">You don't have any resumes yet</h5>
            <p style={{ color: 'var(--ink-soft)' }} className="mb-3">Create your first resume from any of our 25 free templates — it takes about five minutes.</p>
            <button className="btn btn-emerald mx-auto" style={{ maxWidth: '220px' }} onClick={() => setShowModal(true)}>+ New resume</button>
          </div>
        ) : (
          <div className="row g-4">
            {resumes.map((r) => {
              const theme = getTemplate(r.template)
              return (
                <div className="col-md-6 col-lg-4" key={r.id}>
                  <div className="resume-card h-100">
                    <div className="resume-thumb" style={{ background: theme.colors.sidebarBg || theme.colors.band || theme.colors.primary || theme.colors.accent || 'var(--paper-dim)', color: '#fff' }}>
                      {theme.name} · {theme.category}
                    </div>
                    <div className="p-3">
                      <h6 className="fw-600 mb-1">{r.title}</h6>
                      <p className="font-mono mb-3" style={{ fontSize: '0.7rem', color: 'var(--ink-soft)' }}>
                        Updated {new Date(r.updatedAt).toLocaleDateString()}
                      </p>
                      <div className="d-flex gap-2">
                        <button className="btn btn-outline-ink btn-sm flex-grow-1" onClick={() => navigate(`/builder/${r.id}`)}>Edit</button>
                        <button className="btn btn-outline-ink btn-sm" onClick={() => handleDuplicate(r)} title="Duplicate">⧉</button>
                        <button className="btn btn-outline-ink btn-sm" onClick={() => handleExport(r)} title="Download backup">⭳</button>
                        <button className="btn btn-outline-ink btn-sm" onClick={() => handleDelete(r.id)} title="Delete" style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}>✕</button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {showModal && (
        <TemplateGallery
          selectedId={newTemplate}
          onSelect={setNewTemplate}
          onClose={() => setShowModal(false)}
          headerExtra={
            <div className="mb-1">
              <label className="form-label fw-600" style={{ fontSize: '0.85rem' }}>Resume title</label>
              <input
                type="text" className="form-control" placeholder="e.g. Product Design — TechCo"
                value={newTitle} onChange={(e) => setNewTitle(e.target.value)}
              />
            </div>
          }
          footer={
            <div className="d-flex justify-content-end gap-2 w-100">
              <button className="btn btn-outline-ink" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-emerald" onClick={createResume}>Create & start editing</button>
            </div>
          }
        />
      )}
    </>
  )
}
