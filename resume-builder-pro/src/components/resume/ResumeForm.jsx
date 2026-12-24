import React, { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import {
  User, FileText, Briefcase, GraduationCap, Wrench, FolderGit2,
  Award, Sparkles, Plus, Trash2, ArrowUp, ArrowDown, Upload, X,
} from 'lucide-react'
import { ROLE_LIST, suggestedSkillsFor } from '../../data/skillsDatabase.js'
import CompletenessMeter from './CompletenessMeter.jsx'

const TABS = [
  { id: 'personal', label: 'Profile', icon: User },
  { id: 'summary', label: 'Summary', icon: FileText },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'extras', label: 'More', icon: Award },
  { id: 'ats', label: 'ATS Score', icon: Sparkles },
]

const ACTION_STARTERS = [
  '• Architected ',
  '• Reduced latency by __% through ',
  '• Increased conversion by __% by ',
  '• Led a team of __ engineers to ',
  '• Automated CI/CD pipeline, cutting ',
]

const SUMMARY_TEMPLATES = [
  (role) =>
    `Results-driven ${role || 'Professional'} with 5+ years of experience delivering high-impact digital products, measurable operational efficiency, and clean scalable architectures.`,
  (role) =>
    `Detail-oriented ${role || 'Specialist'} combining analytical rigor with strong cross-functional communication. Track record of accelerating delivery velocity and elevating quality metrics.`,
]

function compressImageToDataUrl(file, maxSize = 260) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    reader.onload = () => {
      const img = new Image()
      img.onerror = reject
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
        const w = Math.max(1, Math.round(img.width * scale))
        const h = Math.max(1, Math.round(img.height * scale))
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, w, h)
        resolve(canvas.toDataURL('image/jpeg', 0.84))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

export default function ResumeForm({ data, onChange, activeTab, onTabChange }) {
  const [internalTab, setInternalTab] = useState('personal')
  const tab = activeTab || internalTab
  const setTab = onTabChange || setInternalTab

  const [customSkill, setCustomSkill] = useState('')

  function setField(section, value) {
    onChange({ ...data, [section]: value })
  }

  function setPersonal(field, value) {
    onChange({ ...data, personal: { ...data.personal, [field]: value } })
  }

  async function handlePhotoUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const compressed = await compressImageToDataUrl(file, 260)
      setPersonal('photo', compressed)
    } catch {
      const reader = new FileReader()
      reader.onload = () => setPersonal('photo', reader.result)
      reader.readAsDataURL(file)
    }
    e.target.value = ''
  }

  function addItem(section, item) {
    setField(section, [...(data[section] || []), { id: uuidv4(), ...item }])
  }

  function updateItem(section, id, field, value) {
    setField(section, (data[section] || []).map((it) => (it.id === id ? { ...it, [field]: value } : it)))
  }

  function removeItem(section, id) {
    setField(section, (data[section] || []).filter((it) => it.id !== id))
  }

  function moveItem(section, index, dir) {
    const arr = [...(data[section] || [])]
    const target = index + dir
    if (target < 0 || target >= arr.length) return
    ;[arr[index], arr[target]] = [arr[target], arr[index]]
    setField(section, arr)
  }

  function toggleSkill(skill) {
    const has = (data.skills || []).includes(skill)
    setField('skills', has ? data.skills.filter((s) => s !== skill) : [...(data.skills || []), skill])
  }

  function addCustomSkill(e) {
    e.preventDefault()
    const trimmed = customSkill.trim()
    if (!trimmed) return
    if (!(data.skills || []).includes(trimmed)) {
      setField('skills', [...(data.skills || []), trimmed])
    }
    setCustomSkill('')
  }

  function isComplete(id) {
    if (id === 'personal') return Boolean(data.personal?.fullName && data.personal?.email)
    if (id === 'summary') return (data.summary || '').length > 40
    if (id === 'experience') return (data.experience || []).length > 0
    if (id === 'education') return (data.education || []).length > 0
    if (id === 'skills') return (data.skills || []).length >= 5
    if (id === 'projects') return (data.projects || []).length > 0
    if (id === 'extras') return (data.certifications || []).length + (data.languages || []).length > 0
    return false
  }

  const suggestions = suggestedSkillsFor(data.targetTechnology)

  return (
    <div className="d-flex flex-column h-100">
      {/* Studio Pill Tabs */}
      <div className="px-3 py-2.5 d-flex gap-1.5 overflow-auto studio-tabs-bar" style={{ borderBottom: '1px solid var(--border)', background: '#FFFFFF' }}>
        {TABS.map((t) => {
          const Icon = t.icon
          const active = tab === t.id
          const done = isComplete(t.id)
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`editor-tab-btn ${active ? 'active' : ''}`}
            >
              <Icon size={13} />
              <span>{t.label}</span>
              {done && !active && <span className="editor-tab-dot" aria-hidden="true" />}
            </button>
          )
        })}
      </div>

      {/* Form Panel Body */}
      <div className="p-3 p-md-4 flex-grow-1 overflow-auto" style={{ background: '#F8FAFC' }}>
        {tab === 'personal' && (
          <div className="editor-card">
            <h5 className="editor-heading">Personal Details</h5>
            <p className="editor-sub mb-3">Header details recruiters &amp; ATS parsers scan first.</p>

            {/* Photo Upload */}
            <div className="d-flex align-items-center gap-3 mb-4 p-2.5 rounded-3" style={{ background: '#F8FAFC', border: '1px dashed var(--border-strong)' }}>
              {data.personal.photo ? (
                <img
                  src={data.personal.photo}
                  alt="Profile"
                  style={{ width: 58, height: 58, objectFit: 'cover', borderRadius: 12, border: '2px solid #E2E8F0' }}
                />
              ) : (
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{ width: 58, height: 58, borderRadius: 12, background: '#EEF2FF', color: '#4F46E5' }}
                >
                  <User size={22} />
                </div>
              )}
              <div className="flex-grow-1">
                <div className="d-flex align-items-center gap-2 flex-wrap">
                  <label className="btn btn-sm btn-studio-outline mb-0" style={{ cursor: 'pointer' }}>
                    <Upload size={13} className="me-1" />
                    {data.personal.photo ? 'Change Photo' : 'Upload Photo'}
                    <input type="file" accept="image/*" hidden onChange={handlePhotoUpload} />
                  </label>
                  {data.personal.photo && (
                    <button type="button" className="btn btn-sm btn-link text-danger p-0 text-decoration-none" onClick={() => setPersonal('photo', '')}>
                      Remove
                    </button>
                  )}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#64748B', marginTop: 4 }}>
                  Optional — auto-compressed &amp; stored locally. Shown on sidebar/band/tech layouts.
                </div>
              </div>
            </div>

            <div className="row g-3">
              <div className="col-sm-6">
                <label className="editor-label">Full Name</label>
                <input className="form-control studio-input" placeholder="e.g. Aarav Mehta" value={data.personal.fullName} onChange={(e) => setPersonal('fullName', e.target.value)} />
              </div>
              <div className="col-sm-6">
                <label className="editor-label">Target Role / Headline</label>
                <input className="form-control studio-input" placeholder="e.g. Senior Full-Stack Engineer" value={data.personal.role} onChange={(e) => setPersonal('role', e.target.value)} />
              </div>
              <div className="col-sm-6">
                <label className="editor-label">Email Address</label>
                <input type="email" className="form-control studio-input" placeholder="you@example.com" value={data.personal.email} onChange={(e) => setPersonal('email', e.target.value)} />
              </div>
              <div className="col-sm-6">
                <label className="editor-label">Phone Number</label>
                <input className="form-control studio-input" placeholder="+91 98201 44520" value={data.personal.phone} onChange={(e) => setPersonal('phone', e.target.value)} />
              </div>
              <div className="col-sm-6">
                <label className="editor-label">Location</label>
                <input className="form-control studio-input" placeholder="City, Country" value={data.personal.location} onChange={(e) => setPersonal('location', e.target.value)} />
              </div>
              <div className="col-sm-6">
                <label className="editor-label">Portfolio / GitHub</label>
                <input className="form-control studio-input" placeholder="yourname.dev" value={data.personal.website} onChange={(e) => setPersonal('website', e.target.value)} />
              </div>
              <div className="col-12">
                <label className="editor-label">LinkedIn Profile</label>
                <input className="form-control studio-input" placeholder="linkedin.com/in/yourname" value={data.personal.linkedin || ''} onChange={(e) => setPersonal('linkedin', e.target.value)} />
              </div>
            </div>
          </div>
        )}

        {tab === 'summary' && (
          <div className="editor-card">
            <h5 className="editor-heading">Professional Summary</h5>
            <p className="editor-sub mb-3">2–3 sharp sentences highlighting scope, skills, and quantified outcomes.</p>
            <textarea
              rows={6}
              className="form-control studio-input"
              placeholder="Write a concise executive summary..."
              value={data.summary}
              onChange={(e) => setField('summary', e.target.value)}
            />
            <div className="d-flex justify-content-between align-items-center mt-2">
              <span style={{ fontSize: '0.73rem', color: '#64748B' }}>Recommended: 120–320 characters</span>
              <span className="font-mono" style={{ fontSize: '0.72rem', color: (data.summary || '').length >= 120 ? '#10B981' : '#64748B' }}>
                {(data.summary || '').length} chars
              </span>
            </div>
            <div className="mt-3 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
              <div className="fw-semibold mb-2" style={{ fontSize: '0.76rem', color: '#475569' }}>Quick Starters</div>
              <div className="d-flex flex-column gap-2">
                {SUMMARY_TEMPLATES.map((tpl, i) => {
                  const text = tpl(data.personal.role)
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setField('summary', text)}
                      className="text-start p-2.5 rounded-3 starter-chip-btn"
                    >
                      {text}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {tab === 'experience' && (
          <div className="d-flex flex-column gap-3">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <div style={{ minWidth: 0 }}>
                <h5 className="editor-heading mb-0">Work Experience</h5>
                <p className="editor-sub mb-0">Reverse chronological order works best for ATS.</p>
              </div>
              <button
                type="button"
                className="btn btn-studio-primary btn-sm flex-shrink-0"
                onClick={() => addItem('experience', { role: '', company: '', start: '', end: 'Present', description: '' })}
              >
                <Plus size={14} className="me-1" /> Add Role
              </button>
            </div>

            {data.experience.length === 0 && (
              <div className="editor-empty">
                No roles yet. Click <strong>Add Role</strong> to add your latest position.
              </div>
            )}

            {data.experience.map((exp, idx) => (
              <div key={exp.id} className="editor-card">
                <div className="d-flex justify-content-between align-items-center gap-2 mb-3">
                  <span className="fw-bold text-truncate" style={{ fontSize: '0.84rem', color: '#0F172A', minWidth: 0 }}>
                    {exp.role || exp.company ? `${exp.role || 'Role'}${exp.company ? ` @ ${exp.company}` : ''}` : `Experience #${idx + 1}`}
                  </span>
                  <div className="d-flex align-items-center gap-1 flex-shrink-0">
                    <button type="button" className="icon-btn-sm" disabled={idx === 0} onClick={() => moveItem('experience', idx, -1)} title="Move up"><ArrowUp size={13} /></button>
                    <button type="button" className="icon-btn-sm" disabled={idx === data.experience.length - 1} onClick={() => moveItem('experience', idx, 1)} title="Move down"><ArrowDown size={13} /></button>
                    <button type="button" className="icon-btn-sm danger" onClick={() => removeItem('experience', exp.id)} title="Remove"><Trash2 size={13} /></button>
                  </div>
                </div>
                <div className="row g-2.5">
                  <div className="col-sm-6">
                    <label className="editor-label">Job Title</label>
                    <input className="form-control studio-input" placeholder="Senior Engineer" value={exp.role} onChange={(e) => updateItem('experience', exp.id, 'role', e.target.value)} />
                  </div>
                  <div className="col-sm-6">
                    <label className="editor-label">Company</label>
                    <input className="form-control studio-input" placeholder="Company Name" value={exp.company} onChange={(e) => updateItem('experience', exp.id, 'company', e.target.value)} />
                  </div>
                  <div className="col-6">
                    <label className="editor-label">Start Date</label>
                    <input className="form-control studio-input" placeholder="Mar 2022" value={exp.start} onChange={(e) => updateItem('experience', exp.id, 'start', e.target.value)} />
                  </div>
                  <div className="col-6">
                    <label className="editor-label">End Date</label>
                    <input className="form-control studio-input" placeholder="Present" value={exp.end} onChange={(e) => updateItem('experience', exp.id, 'end', e.target.value)} />
                  </div>
                  <div className="col-12">
                    <label className="editor-label">Key Achievements &amp; Metrics</label>
                    <textarea
                      rows={4}
                      className="form-control studio-input"
                      placeholder="• Led migration serving 100K+ users, reducing latency by 42%."
                      value={exp.description}
                      onChange={(e) => updateItem('experience', exp.id, 'description', e.target.value)}
                    />
                    <div className="d-flex flex-wrap gap-1.5 mt-2">
                      {ACTION_STARTERS.map((st, si) => (
                        <button
                          key={si}
                          type="button"
                          className="prompt-chip"
                          onClick={() => updateItem('experience', exp.id, 'description', exp.description ? `${exp.description}\n${st}` : st)}
                        >
                          + {st.replace('• ', '').trim()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'education' && (
          <div className="d-flex flex-column gap-3">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <div style={{ minWidth: 0 }}>
                <h5 className="editor-heading mb-0">Education</h5>
                <p className="editor-sub mb-0">Degrees, universities, bootcamps, and honors.</p>
              </div>
              <button type="button" className="btn btn-studio-primary btn-sm flex-shrink-0" onClick={() => addItem('education', { school: '', degree: '', year: '' })}>
                <Plus size={14} className="me-1" /> Add Education
              </button>
            </div>
            {data.education.length === 0 && (
              <div className="editor-empty">No education entries yet.</div>
            )}
            {data.education.map((ed, idx) => (
              <div key={ed.id} className="editor-card">
                <div className="d-flex justify-content-between align-items-center gap-2 mb-2.5">
                  <span className="fw-bold text-truncate" style={{ fontSize: '0.84rem', minWidth: 0 }}>{ed.school || `Education #${idx + 1}`}</span>
                  <div className="d-flex gap-1 flex-shrink-0">
                    <button type="button" className="icon-btn-sm" disabled={idx === 0} onClick={() => moveItem('education', idx, -1)}><ArrowUp size={13} /></button>
                    <button type="button" className="icon-btn-sm" disabled={idx === data.education.length - 1} onClick={() => moveItem('education', idx, 1)}><ArrowDown size={13} /></button>
                    <button type="button" className="icon-btn-sm danger" onClick={() => removeItem('education', ed.id)}><Trash2 size={13} /></button>
                  </div>
                </div>
                <div className="row g-2.5">
                  <div className="col-12">
                    <label className="editor-label">School / University</label>
                    <input className="form-control studio-input" placeholder="University Name" value={ed.school} onChange={(e) => updateItem('education', ed.id, 'school', e.target.value)} />
                  </div>
                  <div className="col-12 col-sm-8">
                    <label className="editor-label">Degree &amp; GPA</label>
                    <input className="form-control studio-input" placeholder="B.Tech in Computer Science · 8.8 CGPA" value={ed.degree} onChange={(e) => updateItem('education', ed.id, 'degree', e.target.value)} />
                  </div>
                  <div className="col-12 col-sm-4">
                    <label className="editor-label">Year</label>
                    <input className="form-control studio-input" placeholder="2025" value={ed.year} onChange={(e) => updateItem('education', ed.id, 'year', e.target.value)} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'skills' && (
          <div className="editor-card">
            <h5 className="editor-heading">Skills &amp; Keywords</h5>
            <p className="editor-sub mb-3">Pick a target role for one-click suggestions, or add your own.</p>

            <label className="editor-label">Suggest skills for role</label>
            <select
              className="form-select studio-input mb-3"
              value={data.targetTechnology}
              onChange={(e) => setField('targetTechnology', e.target.value)}
            >
              <option value="">Choose a role...</option>
              {ROLE_LIST.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>

            {suggestions.length > 0 && (
              <div className="mb-3">
                <div className="fw-semibold mb-2" style={{ fontSize: '0.75rem', color: '#475569' }}>Click to add / remove</div>
                <div className="d-flex flex-wrap gap-1.5">
                  {suggestions.map((skill) => {
                    const active = (data.skills || []).includes(skill)
                    return (
                      <button
                        type="button"
                        key={skill}
                        onClick={() => toggleSkill(skill)}
                        className={`skill-chip-btn ${active ? 'active' : ''}`}
                      >
                        {active ? '✓ ' : '+ '}{skill}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            <form onSubmit={addCustomSkill} className="d-flex gap-2 mb-3">
              <input
                className="form-control studio-input"
                placeholder="Type a custom skill and press Enter"
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
              />
              <button type="submit" className="btn btn-studio-primary btn-sm px-3">Add</button>
            </form>

            {data.skills.length > 0 && (
              <div className="pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                <div className="fw-semibold mb-2" style={{ fontSize: '0.76rem', color: '#475569' }}>
                  Selected ({data.skills.length})
                </div>
                <div className="d-flex flex-wrap gap-1.5">
                  {data.skills.map((s) => (
                    <span key={s} className="selected-skill-pill">
                      {s}
                      <button type="button" onClick={() => toggleSkill(s)} aria-label={`Remove ${s}`}>
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'projects' && (
          <div className="d-flex flex-column gap-3">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <div style={{ minWidth: 0 }}>
                <h5 className="editor-heading mb-0">Featured Projects</h5>
                <p className="editor-sub mb-0">Showcase products, open-source work, or case studies.</p>
              </div>
              <button type="button" className="btn btn-studio-primary btn-sm flex-shrink-0" onClick={() => addItem('projects', { name: '', link: '', description: '' })}>
                <Plus size={14} className="me-1" /> Add Project
              </button>
            </div>
            {data.projects.length === 0 && <div className="editor-empty">No projects added yet.</div>}
            {data.projects.map((pr, idx) => (
              <div key={pr.id} className="editor-card">
                <div className="d-flex justify-content-between align-items-center gap-2 mb-2.5">
                  <span className="fw-bold text-truncate" style={{ fontSize: '0.84rem', minWidth: 0 }}>{pr.name || `Project #${idx + 1}`}</span>
                  <div className="d-flex gap-1 flex-shrink-0">
                    <button type="button" className="icon-btn-sm" disabled={idx === 0} onClick={() => moveItem('projects', idx, -1)}><ArrowUp size={13} /></button>
                    <button type="button" className="icon-btn-sm" disabled={idx === data.projects.length - 1} onClick={() => moveItem('projects', idx, 1)}><ArrowDown size={13} /></button>
                    <button type="button" className="icon-btn-sm danger" onClick={() => removeItem('projects', pr.id)}><Trash2 size={13} /></button>
                  </div>
                </div>
                <div className="row g-2.5">
                  <div className="col-sm-6">
                    <label className="editor-label">Project Name</label>
                    <input className="form-control studio-input" placeholder="PulseMetrics APM" value={pr.name} onChange={(e) => updateItem('projects', pr.id, 'name', e.target.value)} />
                  </div>
                  <div className="col-sm-6">
                    <label className="editor-label">Live URL / GitHub</label>
                    <input className="form-control studio-input" placeholder="github.com/you/project" value={pr.link} onChange={(e) => updateItem('projects', pr.id, 'link', e.target.value)} />
                  </div>
                  <div className="col-12">
                    <label className="editor-label">Impact &amp; Tech Used</label>
                    <textarea rows={3} className="form-control studio-input" placeholder="Built with React & Node.js..." value={pr.description} onChange={(e) => updateItem('projects', pr.id, 'description', e.target.value)} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'extras' && (
          <div className="d-flex flex-column gap-3">
            <div className="editor-card">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="editor-heading mb-0">Certifications</h5>
                <button type="button" className="btn btn-studio-outline btn-sm" onClick={() => addItem('certifications', { name: '', year: '' })}>
                  <Plus size={13} className="me-1" /> Add
                </button>
              </div>
              {data.certifications.map((c) => (
                <div key={c.id} className="d-flex align-items-center gap-2 mb-2">
                  <input className="form-control studio-input flex-grow-1" style={{ minWidth: 0 }} placeholder="AWS Solutions Architect" value={c.name} onChange={(e) => updateItem('certifications', c.id, 'name', e.target.value)} />
                  <input className="form-control studio-input flex-shrink-0" style={{ width: 'clamp(68px, 22vw, 96px)' }} placeholder="2025" value={c.year} onChange={(e) => updateItem('certifications', c.id, 'year', e.target.value)} />
                  <button type="button" className="icon-btn-sm danger flex-shrink-0" onClick={() => removeItem('certifications', c.id)}><Trash2 size={13} /></button>
                </div>
              ))}
              {data.certifications.length === 0 && <div style={{ fontSize: '0.8rem', color: '#64748B' }}>No certifications added yet.</div>}
            </div>

            <div className="editor-card">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="editor-heading mb-0">Languages</h5>
                <button type="button" className="btn btn-studio-outline btn-sm" onClick={() => addItem('languages', { name: '', level: 'Fluent' })}>
                  <Plus size={13} className="me-1" /> Add
                </button>
              </div>
              {data.languages.map((l) => (
                <div key={l.id} className="d-flex align-items-center gap-2 mb-2">
                  <input className="form-control studio-input flex-grow-1" style={{ minWidth: 0 }} placeholder="English" value={l.name} onChange={(e) => updateItem('languages', l.id, 'name', e.target.value)} />
                  <select className="form-select studio-input flex-shrink-0" style={{ width: 'clamp(108px, 34vw, 148px)' }} value={l.level} onChange={(e) => updateItem('languages', l.id, 'level', e.target.value)}>
                    <option>Native</option>
                    <option>Fluent</option>
                    <option>Professional</option>
                    <option>Conversational</option>
                    <option>Basic</option>
                  </select>
                  <button type="button" className="icon-btn-sm danger flex-shrink-0" onClick={() => removeItem('languages', l.id)}><Trash2 size={13} /></button>
                </div>
              ))}
              {data.languages.length === 0 && <div style={{ fontSize: '0.8rem', color: '#64748B' }}>No languages added yet.</div>}
            </div>
          </div>
        )}

        {tab === 'ats' && <CompletenessMeter data={data} />}
      </div>
    </div>
  )
}
