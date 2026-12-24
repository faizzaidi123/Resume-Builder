import React from 'react'
import { Link } from 'react-router-dom'
import { FileText } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ background: '#0B101B', color: '#94A3B8', padding: '3.2rem 0 2.4rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-4 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div>
            <Link to="/" className="d-inline-flex align-items-center gap-2 text-white mb-2">
              <span className="brand-mark"><FileText size={16} /></span>
              <span className="font-display fw-bold" style={{ fontSize: '1.1rem' }}>
                Resume<span style={{ color: '#6EE7B7' }}>Studio</span> Pro
              </span>
            </Link>
            <p className="mb-0" style={{ fontSize: '0.84rem', maxWidth: 360 }}>
              Free, privacy-first ATS resume builder with 24 live A4 templates and instant PDF export.
            </p>
          </div>
          <div className="d-flex flex-wrap gap-4" style={{ fontSize: '0.86rem' }}>
            <Link to="/templates" className="text-light opacity-75">Templates</Link>
            <Link to="/builder/new?template=tech-indigo" className="text-light opacity-75">Live Studio</Link>
            <Link to="/dashboard" className="text-light opacity-75">My Resumes</Link>
            <Link to="/login" className="text-light opacity-75">Log in</Link>
          </div>
        </div>
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 pt-4" style={{ fontSize: '0.78rem' }}>
          <span>© {new Date().getFullYear()} ResumeStudio Pro · Crafted by Sayyed Faiz Zaidi</span>
          <span>100% client-side · Zero watermarks · Open career utility</span>
        </div>
      </div>
    </footer>
  )
}
