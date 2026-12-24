import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FileText, ArrowRight, LogOut, LayoutDashboard, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar({ variant = 'dark' }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const isDark = variant === 'dark'
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  const closeAndGo = () => setMenuOpen(false)

  return (
    <nav className={`navbar studio-navbar sticky-top py-2 py-md-2.5 ${isDark ? '' : 'light'}`}>
      <div className="container d-flex align-items-center justify-content-between gap-2">
        <Link to="/" className="d-inline-flex align-items-center gap-2 flex-shrink-0" style={{ color: isDark ? '#F8FAFC' : '#0F172A' }}>
          <span className="brand-mark flex-shrink-0">
            <FileText size={17} strokeWidth={2.4} />
          </span>
          <span className="font-display fw-bold navbar-brand-text" style={{ fontSize: '1.1rem', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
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

        <div className="d-flex align-items-center gap-1.5 gap-sm-2 flex-shrink-0">
          {user && !user.isGuest ? (
            <>
              <Link to="/dashboard" className={isDark ? 'btn-studio-glass btn-sm py-1.5 px-2.5 px-sm-3 d-none d-md-inline-flex' : 'btn-studio-outline btn-sm py-1.5 px-2.5 px-sm-3 d-none d-md-inline-flex'}>
                <LayoutDashboard size={14} className="me-1" />
                <span>Dashboard</span>
              </Link>
              <button
                type="button"
                className="btn-studio-primary btn-sm py-1.5 px-2.5 px-sm-3 d-none d-md-inline-flex"
                onClick={() => { logout(); navigate('/') }}
              >
                <LogOut size={14} className="me-1" /> Log out
              </button>
              <Link to="/dashboard" className="btn-studio-primary btn-sm py-1.5 px-2.5 d-md-none" style={{ fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                <LayoutDashboard size={14} className="me-1" /> App
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className={isDark ? 'nav-link-studio px-2 d-none d-md-inline' : 'btn-studio-outline btn-sm py-1.5 px-3 d-none d-md-inline-flex'}>
                Log in
              </Link>
              <Link to="/builder/new?template=tech-indigo" className="btn-studio-primary btn-sm py-1.5 px-2.5 px-sm-3" style={{ fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
                <span>Build Free</span>
                <ArrowRight size={14} className="ms-1 d-none d-sm-inline" />
              </Link>
            </>
          )}

          <button
            type="button"
            className={`navbar-hamburger-btn d-md-none ${isDark ? '' : 'light'}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {menuOpen && (
        <div className={`mobile-nav-drawer d-md-none w-100 ${isDark ? '' : 'light'}`}>
          <div className="container py-2 d-flex flex-column">
            <Link to="/templates" className="mobile-nav-link" onClick={closeAndGo}>Templates</Link>
            <a href="/#features" className="mobile-nav-link" onClick={closeAndGo}>Features</a>
            <a href="/#faq" className="mobile-nav-link" onClick={closeAndGo}>FAQ</a>
            <Link to="/dashboard" className="mobile-nav-link" onClick={closeAndGo}>My Resumes</Link>
            <div className="mobile-nav-divider" />
            {user && !user.isGuest ? (
              <button
                type="button"
                className="mobile-nav-link text-start border-0 bg-transparent w-100"
                onClick={() => { setMenuOpen(false); logout(); navigate('/') }}
              >
                <LogOut size={15} className="me-2" /> Log out
              </button>
            ) : (
              <Link to="/login" className="mobile-nav-link" onClick={closeAndGo}>Log in</Link>
            )}
            <Link
              to="/builder/new?template=tech-indigo"
              className="btn-studio-emerald w-100 mt-2 mb-1"
              style={{ minHeight: 44 }}
              onClick={closeAndGo}
            >
              Build Free <ArrowRight size={15} className="ms-1.5" />
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
