import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FileText, ArrowRight, Sparkles } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Signup() {
  const { signup, continueAsGuest } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    const result = signup(form)
    if (result.ok) navigate('/dashboard')
    else setError(result.error)
  }

  return (
    <div className="auth-studio-shell">
      <div className="auth-mobile-banner d-lg-none">
        <span className="eyebrow-studio" style={{ color: '#FCD34D' }}><Sparkles size={12} /> Every Feature Unlocked</span>
        <div className="font-display fw-bold mt-1" style={{ fontSize: '1.1rem', color: '#F8FAFC' }}>
          24 studio templates · Zero watermarks · Free forever.
        </div>
      </div>
      <div className="d-flex align-items-center justify-content-center p-3 p-sm-4 p-lg-5 flex-grow-1">
        <div style={{ width: '100%', maxWidth: 400 }}>
          <Link to="/" className="d-inline-flex align-items-center gap-2 text-dark mb-4 mb-lg-5">
            <span className="brand-mark"><FileText size={16} /></span>
            <span className="font-display fw-bold" style={{ fontSize: '1.15rem' }}>
              Resume<span style={{ color: '#4F46E5' }}>Studio</span> Pro
            </span>
          </Link>
          <h1 className="font-display fw-bold mb-1" style={{ fontSize: '1.9rem', letterSpacing: '-0.025em' }}>Create your account</h1>
          <p className="mb-4" style={{ color: '#64748B', fontSize: '0.92rem' }}>Free forever — unlock all 24 studio templates &amp; exports.</p>

          {error && <div className="alert alert-danger py-2" style={{ fontSize: '0.86rem' }}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="editor-label">Full name</label>
              <input
                type="text" required className="form-control studio-input" placeholder="Aarav Mehta"
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="mb-3">
              <label className="editor-label">Email address</label>
              <input
                type="email" required className="form-control studio-input" placeholder="you@example.com"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="mb-4">
              <label className="editor-label">Password</label>
              <input
                type="password" required className="form-control studio-input" placeholder="At least 6 characters"
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <button type="submit" className="btn-studio-primary w-100 py-2.5">Create free account</button>
          </form>

          <button
            type="button"
            className="btn-studio-outline w-100 py-2.5 mt-2.5"
            onClick={() => { continueAsGuest(); navigate('/builder/new?template=tech-indigo') }}
          >
            Or skip signup &amp; start building <ArrowRight size={14} className="ms-1.5" />
          </button>

          <p className="mt-4 text-center mb-0" style={{ fontSize: '0.88rem', color: '#64748B' }}>
            Already have an account? <Link to="/login" style={{ color: '#4F46E5', fontWeight: 600 }}>Log in</Link>
          </p>
        </div>
      </div>

      <div className="auth-studio-side d-none d-lg-flex">
        <div style={{ maxWidth: 440 }}>
          <span className="eyebrow-studio mb-3" style={{ color: '#FCD34D' }}><Sparkles size={13} /> Every Feature Unlocked</span>
          <h2 className="font-display fw-bold mb-3" style={{ fontSize: '2.2rem', lineHeight: 1.15 }}>
            No watermarks. No paywalls. Just great resumes.
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1rem', lineHeight: 1.65 }}>
            6 print-exact A4 layout engines, 24 curated themes, live ATS scoring, and job description keyword matching — free for everyone.
          </p>
        </div>
      </div>
    </div>
  )
}
