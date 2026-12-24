import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FileText, ArrowRight, LogOut, LayoutDashboard } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar({ variant = 'dark' }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const isDark = variant === 'dark'

  return (
    <nav className={`navbar studio-navbar sticky-top py-2.5 ${isDark ? '' : 'light'}`}>
      <div className="container d-flex align-items-center justify-content-between gap-2">
        <Link to="/" className="d-inline-flex align-items-center gap-2" style={{ color: isDark ? '#F8FAFC' : '#0F172A' }}>
          <span className="brand-mark">
            <FileText size={17} strokeWidth={2.4} />
          </span>
          <span className="font-display fw-bold" style={{ fontSize: '1.14rem', letterSpacing: '-0.02em' }}>
            Resume<span style={{ color: isDark ? '#6EE7B7' : '#4F46E5' }}>Studio</span>
            <span className="ms-1.5 badge rounded-pill d-none d-sm-inline-block" style={{ fontSize: '0.58rem', background: isDark ? 'rgba(255,255,255,0.1)' : '#EEF2FF', color: isDark ? '#CBD5E1' : '#4F46E5', fontWeight: 700, verticalAlign: 'middle' }}>
              PRO
            </span>
          </span>
        </Link>

        <div className="d-none d-md-flex align-items-center gap-4">
          <Link to="/templates" className="nav-link-studio">Templates</Link>
          <a href="/#features" className="nav-link-studio">Features</a>
          <a href="/#faq" className="nav-link-studio">FAQ</a>
        </div>

        <div className="d-flex align-items-center gap-2">
          {user && !user.isGuest ? (
            <>
              <Link to="/dashboard" className={isDark ? 'btn-studio-glass btn-sm py-1.5 px-3' : 'btn-studio-outline btn-sm py-1.5 px-3'}>
                <LayoutDashboard size={14} className="me-1" />
                <span className="d-none d-sm-inline">Dashboard</span>
              </Link>
              <button
                type="button"
                className="btn-studio-primary btn-sm py-1.5 px-3"
                onClick={() => { logout(); navigate('/') }}
              >
                <LogOut size={14} className="me-1" /> Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={isDark ? 'nav-link-studio px-2 d-none d-sm-inline' : 'btn-studio-outline btn-sm py-1.5 px-3 d-none d-sm-inline-flex'}>
                Log in
              </Link>
              <Link to="/builder/new?template=tech-indigo" className="btn-studio-primary btn-sm py-1.5 px-3">
                Build Free <ArrowRight size={14} className="ms-1" />
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
