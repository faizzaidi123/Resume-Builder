import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const result = login(form)
    if (result.ok) navigate('/dashboard')
    else setError(result.error)
  }

  return (
    <div className="auth-shell">
      <div className="d-flex align-items-center justify-content-center p-4 p-lg-5">
        <div style={{ width: '100%', maxWidth: '380px' }}>
          <Link to="/" className="font-display fw-600 d-inline-block mb-5" style={{ fontSize: '1.2rem', color: 'var(--ink)' }}>
            Resume<span style={{ color: 'var(--emerald)' }}>Builder</span> Pro
          </Link>
          <h1 className="font-display fw-600 mb-2" style={{ fontSize: '1.8rem' }}>Welcome back</h1>
          <p style={{ color: 'var(--ink-soft)' }} className="mb-4">Log in to keep working on your resumes.</p>

          {error && <div className="alert alert-danger py-2" style={{ fontSize: '0.9rem' }}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-600" style={{ fontSize: '0.85rem' }}>Email</label>
              <input
                type="email" required className="form-control" placeholder="you@example.com"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="mb-4">
              <label className="form-label fw-600" style={{ fontSize: '0.85rem' }}>Password</label>
              <input
                type="password" required className="form-control" placeholder="••••••••"
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-emerald w-100">Log in</button>
          </form>

          <p className="mt-4 text-center" style={{ fontSize: '0.9rem', color: 'var(--ink-soft)' }}>
            New here? <Link to="/signup" style={{ color: 'var(--emerald)', fontWeight: 600 }}>Create a free account</Link>
          </p>
        </div>
      </div>
      <div className="auth-side d-none d-lg-flex">
        <div>
          <p className="eyebrow mb-3" style={{ color: 'var(--gold)' }}>Resume Builder Pro</p>
          <h2 className="font-display fw-600 mb-3" style={{ fontSize: '2rem' }}>
            Your drafts are saved right where you left them.
          </h2>
          <p style={{ color: '#C7C4BA' }}>
            Everything lives in your browser's local storage — log back in on this device and your resumes are exactly as you left them.
          </p>
        </div>
      </div>
    </div>
  )
}
