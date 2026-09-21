import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <nav className="navbar navbar-expand-lg navbar-rb sticky-top py-3">
      <div className="container">
        <Link className="navbar-brand font-display fw-600" to="/" style={{ fontSize: '1.3rem', color: 'var(--ink)' }}>
          Resume<span style={{ color: 'var(--emerald)' }}>Builder</span> Pro
        </Link>
        <div className="d-flex align-items-center gap-2">
          {user ? (
            <>
              <Link to="/dashboard" className="btn btn-outline-ink btn-sm">My Resumes</Link>
              <button
                className="btn btn-emerald btn-sm"
                onClick={() => { logout(); navigate('/') }}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline-ink btn-sm">Log in</Link>
              <Link to="/signup" className="btn btn-emerald btn-sm">Get started free</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
