import React, { useRef, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { ROLE_LIST, suggestedSkillsFor } from '../../data/skillsDatabase.js'

function move(list, index, dir) {
  const target = index + dir
  if (target < 0 || target >= list.length) return list
  const copy = [...list]
  const [item] = copy.splice(index, 1)
  copy.splice(target, 0, item)
  return copy
}

function ReorderButtons({ index, length, onMove }) {
  return (
    <div className="d-flex flex-column gap-1">
      <button type="button" className="btn btn-sm btn-outline-ink px-2 py-0" disabled={index === 0} onClick={() => onMove(index, -1)} title="Move up">↑</button>
      <button type="button" className="btn btn-sm btn-outline-ink px-2 py-0" disabled={index === length - 1} onClick={() => onMove(index, 1)} title="Move down">↓</button>
    </div>
  )
}

export default function ResumeForm({ data, onChange }) {
  const fileInputRef = useRef(null)
  const [customSkill, setCustomSkill] = useState('')

  function updatePersonal(field, value) {
    onChange({ ...data, personal: { ...data.personal, [field]: value } })
  }

  function updateSummary(value) {
    onChange({ ...data, summary: value })
  }

  function handlePhotoSelect(e) {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      alert('Please choose an image under 2MB.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => updatePersonal('photo', reader.result)
    reader.readAsDataURL(file)
  }

  function removePhoto() {
    updatePersonal('photo', '')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  // ---- Experience ----
  function addExperience() {
    onChange({ ...data, experience: [...data.experience, { id: uuidv4(), role: '', company: '', start: '', end: '', description: '' }] })
  }
  function updateExperience(id, field, value) {
    onChange({ ...data, experience: data.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)) })
  }
  function removeExperience(id) {
    onChange({ ...data, experience: data.experience.filter((e) => e.id !== id) })
  }
  function moveExperience(index, dir) {
    onChange({ ...data, experience: move(data.experience, index, dir) })
  }

  // ---- Education ----
  function addEducation() {
    onChange({ ...data, education: [...data.education, { id: uuidv4(), school: '', degree: '', year: '' }] })
  }
  function updateEducation(id, field, value) {
    onChange({ ...data, education: data.education.map((e) => (e.id === id ? { ...e, [field]: value } : e)) })
  }
  function removeEducation(id) {
    onChange({ ...data, education: data.education.filter((e) => e.id !== id) })
  }
  function moveEducation(index, dir) {
    onChange({ ...data, education: move(data.education, index, dir) })
  }

  // ---- Projects ----
  function addProject() {
    onChange({ ...data, projects: [...data.projects, { id: uuidv4(), name: '', link: '', description: '' }] })
  }
  function updateProject(id, field, value) {
    onChange({ ...data, projects: data.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)) })
  }
  function removeProject(id) {
    onChange({ ...data, projects: data.projects.filter((p) => p.id !== id) })
  }

  // ---- Certifications ----
  function addCertification() {
    onChange({ ...data, certifications: [...data.certifications, { id: uuidv4(), name: '', issuer: '', year: '' }] })
  }
  function updateCertification(id, field, value) {
    onChange({ ...data, certifications: data.certifications.map((c) => (c.id === id ? { ...c, [field]: value } : c)) })
  }
  function removeCertification(id) {
    onChange({ ...data, certifications: data.certifications.filter((c) => c.id !== id) })
  }

  // ---- Languages ----
  function addLanguage() {
    onChange({ ...data, languages: [...data.languages, { id: uuidv4(), name: '', level: 'Conversational' }] })
  }
  function updateLanguage(id, field, value) {
    onChange({ ...data, languages: data.languages.map((l) => (l.id === id ? { ...l, [field]: value } : l)) })
  }
  function removeLanguage(id) {
    onChange({ ...data, languages: data.languages.filter((l) => l.id !== id) })
  }

  // ---- Skills ----
  function toggleSkill(skill) {
    const has = data.skills.includes(skill)
    onChange({ ...data, skills: has ? data.skills.filter((s) => s !== skill) : [...data.skills, skill] })
  }
  function addCustomSkill(e) {
    e.preventDefault()
    const value = customSkill.trim()
    if (!value || data.skills.includes(value)) { setCustomSkill(''); return }
    onChange({ ...data, skills: [...data.skills, value] })
    setCustomSkill('')
  }
  function setTechnology(value) {
    onChange({ ...data, targetTechnology: value })
  }

  const inputStyle = 'form-control form-control-sm'
  const labelStyle = { fontSize: '0.78rem', fontWeight: 600, color: 'var(--ink-soft)' }
  const suggested = suggestedSkillsFor(data.targetTechnology)

  return (
    <div className="p-4">
      <section className="mb-4">
        <h6 className="font-display fw-600 mb-3">Personal details</h6>
        <div className="d-flex gap-3 mb-3 align-items-center">
          <label className="photo-upload m-0">
            {data.personal.photo ? (
              <>
                <img src={data.personal.photo} alt="Profile" />
                <button type="button" className="remove-photo" onClick={(e) => { e.preventDefault(); removePhoto() }}>✕</button>
              </>
            ) : (
              <span className="font-mono text-center" style={{ fontSize: '0.6rem', color: 'var(--ink-soft)', padding: '0 6px' }}>Add photo</span>
            )}
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhotoSelect} style={{ display: 'none' }} />
          </label>
          <p className="mb-0" style={{ fontSize: '0.8rem', color: 'var(--ink-soft)' }}>
            Optional — a clear, professional headshot. Square images work best. Max 2MB.
          </p>
        </div>
        <div className="row g-2">
          <div className="col-6">
            <label className="form-label" style={labelStyle}>Full name</label>
            <input className={inputStyle} value={data.personal.fullName} onChange={(e) => updatePersonal('fullName', e.target.value)} />
          </div>
          <div className="col-6">
            <label className="form-label" style={labelStyle}>Target role (shown on resume)</label>
            <input className={inputStyle} value={data.personal.role} onChange={(e) => updatePersonal('role', e.target.value)} />
          </div>
          <div className="col-6">
            <label className="form-label" style={labelStyle}>Email</label>
            <input className={inputStyle} value={data.personal.email} onChange={(e) => updatePersonal('email', e.target.value)} />
          </div>
          <div className="col-6">
            <label className="form-label" style={labelStyle}>Phone</label>
            <input className={inputStyle} value={data.personal.phone} onChange={(e) => updatePersonal('phone', e.target.value)} />
          </div>
          <div className="col-6">
            <label className="form-label" style={labelStyle}>Location</label>
            <input className={inputStyle} value={data.personal.location} onChange={(e) => updatePersonal('location', e.target.value)} />
          </div>
          <div className="col-6">
            <label className="form-label" style={labelStyle}>Website / LinkedIn</label>
            <input className={inputStyle} value={data.personal.website} onChange={(e) => updatePersonal('website', e.target.value)} />
          </div>
        </div>
      </section>

      <section className="mb-4">
        <h6 className="font-display fw-600 mb-2">Summary</h6>
        <textarea
          className="form-control form-control-sm" rows={3}
          placeholder="A two to three sentence pitch for who you are and what you do."
          value={data.summary} onChange={(e) => updateSummary(e.target.value)}
        />
      </section>

      <section className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h6 className="font-display fw-600 mb-0">Experience</h6>
          <button className="btn btn-outline-ink btn-sm" onClick={addExperience}>+ Add</button>
        </div>
        {data.experience.map((exp, i) => (
          <div key={exp.id} className="card-soft p-3 mb-2 d-flex flex-row gap-2">
            <ReorderButtons index={i} length={data.experience.length} onMove={moveExperience} />
            <div className="flex-grow-1">
              <div className="row g-2">
                <div className="col-6">
                  <label className="form-label" style={labelStyle}>Role</label>
                  <input className={inputStyle} value={exp.role} onChange={(e) => updateExperience(exp.id, 'role', e.target.value)} />
                </div>
                <div className="col-6">
                  <label className="form-label" style={labelStyle}>Company</label>
                  <input className={inputStyle} value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} />
                </div>
                <div className="col-6">
                  <label className="form-label" style={labelStyle}>Start</label>
                  <input className={inputStyle} placeholder="Jan 2022" value={exp.start} onChange={(e) => updateExperience(exp.id, 'start', e.target.value)} />
                </div>
                <div className="col-6">
                  <label className="form-label" style={labelStyle}>End</label>
                  <input className={inputStyle} placeholder="Present" value={exp.end} onChange={(e) => updateExperience(exp.id, 'end', e.target.value)} />
                </div>
                <div className="col-12">
                  <label className="form-label" style={labelStyle}>Description</label>
                  <textarea className="form-control form-control-sm" rows={3} value={exp.description} onChange={(e) => updateExperience(exp.id, 'description', e.target.value)} />
                </div>
              </div>
              <button className="btn btn-sm mt-2" style={{ color: 'var(--danger)' }} onClick={() => removeExperience(exp.id)}>Remove</button>
            </div>
          </div>
        ))}
      </section>

      <section className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h6 className="font-display fw-600 mb-0">Education</h6>
          <button className="btn btn-outline-ink btn-sm" onClick={addEducation}>+ Add</button>
        </div>
        {data.education.map((ed, i) => (
          <div key={ed.id} className="card-soft p-3 mb-2 d-flex flex-row gap-2">
            <ReorderButtons index={i} length={data.education.length} onMove={moveEducation} />
            <div className="flex-grow-1">
              <div className="row g-2">
                <div className="col-6">
                  <label className="form-label" style={labelStyle}>School</label>
                  <input className={inputStyle} value={ed.school} onChange={(e) => updateEducation(ed.id, 'school', e.target.value)} />
                </div>
                <div className="col-6">
                  <label className="form-label" style={labelStyle}>Degree</label>
                  <input className={inputStyle} value={ed.degree} onChange={(e) => updateEducation(ed.id, 'degree', e.target.value)} />
                </div>
                <div className="col-6">
                  <label className="form-label" style={labelStyle}>Year</label>
                  <input className={inputStyle} value={ed.year} onChange={(e) => updateEducation(ed.id, 'year', e.target.value)} />
                </div>
              </div>
              <button className="btn btn-sm mt-2" style={{ color: 'var(--danger)' }} onClick={() => removeEducation(ed.id)}>Remove</button>
            </div>
          </div>
        ))}
      </section>

      <section className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h6 className="font-display fw-600 mb-0">Projects <span className="template-tag ms-1">optional</span></h6>
          <button className="btn btn-outline-ink btn-sm" onClick={addProject}>+ Add</button>
        </div>
        {data.projects.map((p) => (
          <div key={p.id} className="card-soft p-3 mb-2">
            <div className="row g-2">
              <div className="col-8">
                <label className="form-label" style={labelStyle}>Project name</label>
                <input className={inputStyle} value={p.name} onChange={(e) => updateProject(p.id, 'name', e.target.value)} />
              </div>
              <div className="col-4">
                <label className="form-label" style={labelStyle}>Link</label>
                <input className={inputStyle} placeholder="optional" value={p.link} onChange={(e) => updateProject(p.id, 'link', e.target.value)} />
              </div>
              <div className="col-12">
                <label className="form-label" style={labelStyle}>Description</label>
                <textarea className="form-control form-control-sm" rows={2} value={p.description} onChange={(e) => updateProject(p.id, 'description', e.target.value)} />
              </div>
            </div>
            <button className="btn btn-sm mt-2" style={{ color: 'var(--danger)' }} onClick={() => removeProject(p.id)}>Remove</button>
          </div>
        ))}
      </section>

      <section className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h6 className="font-display fw-600 mb-0">Certifications <span className="template-tag ms-1">optional</span></h6>
          <button className="btn btn-outline-ink btn-sm" onClick={addCertification}>+ Add</button>
        </div>
        {data.certifications.map((c) => (
          <div key={c.id} className="card-soft p-3 mb-2">
            <div className="row g-2">
              <div className="col-6">
                <label className="form-label" style={labelStyle}>Certification</label>
                <input className={inputStyle} value={c.name} onChange={(e) => updateCertification(c.id, 'name', e.target.value)} />
              </div>
              <div className="col-4">
                <label className="form-label" style={labelStyle}>Issuer</label>
                <input className={inputStyle} value={c.issuer} onChange={(e) => updateCertification(c.id, 'issuer', e.target.value)} />
              </div>
              <div className="col-2">
                <label className="form-label" style={labelStyle}>Year</label>
                <input className={inputStyle} value={c.year} onChange={(e) => updateCertification(c.id, 'year', e.target.value)} />
              </div>
            </div>
            <button className="btn btn-sm mt-2" style={{ color: 'var(--danger)' }} onClick={() => removeCertification(c.id)}>Remove</button>
          </div>
        ))}
      </section>

      <section className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h6 className="font-display fw-600 mb-0">Languages <span className="template-tag ms-1">optional</span></h6>
          <button className="btn btn-outline-ink btn-sm" onClick={addLanguage}>+ Add</button>
        </div>
        {data.languages.map((l) => (
          <div key={l.id} className="d-flex gap-2 mb-2 align-items-center">
            <input className={inputStyle} placeholder="e.g. Spanish" value={l.name} onChange={(e) => updateLanguage(l.id, 'name', e.target.value)} />
            <select className={inputStyle} style={{ maxWidth: '160px' }} value={l.level} onChange={(e) => updateLanguage(l.id, 'level', e.target.value)}>
              <option>Basic</option>
              <option>Conversational</option>
              <option>Fluent</option>
              <option>Native</option>
            </select>
            <button className="btn btn-sm" style={{ color: 'var(--danger)' }} onClick={() => removeLanguage(l.id)}>✕</button>
          </div>
        ))}
      </section>

      <section>
        <h6 className="font-display fw-600 mb-2">Skills</h6>
        <label className="form-label" style={labelStyle}>Select your technology / role — skills appear automatically</label>
        <select className={inputStyle} value={data.targetTechnology} onChange={(e) => setTechnology(e.target.value)}>
          <option value="">Choose a technology or role…</option>
          {ROLE_LIST.map((role) => <option key={role} value={role}>{role}</option>)}
        </select>

        {suggested.length > 0 && (
          <div className="mt-3">
            <p style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }} className="mb-2">
              Tap the skills that apply — no typing needed:
            </p>
            <div className="d-flex flex-wrap gap-2">
              {suggested.map((skill) => (
                <button
                  key={skill} type="button"
                  className={`skill-chip ${data.skills.includes(skill) ? 'active' : ''}`}
                  onClick={() => toggleSkill(skill)}
                >
                  {data.skills.includes(skill) ? '✓ ' : '+ '}{skill}
                </button>
              ))}
            </div>
          </div>
        )}

        {data.skills.length > 0 && (
          <div className="mt-3">
            <p style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }} className="mb-2">Selected skills:</p>
            <div className="d-flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span key={skill} className="skill-chip active" onClick={() => toggleSkill(skill)} style={{ cursor: 'pointer' }}>
                  {skill} ✕
                </span>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={addCustomSkill} className="d-flex gap-2 mt-3">
          <input
            className={inputStyle} placeholder="Not listed? Add a custom skill and press Enter"
            value={customSkill} onChange={(e) => setCustomSkill(e.target.value)}
          />
          <button type="submit" className="btn btn-outline-ink btn-sm">Add</button>
        </form>
      </section>
    </div>
  )
}
