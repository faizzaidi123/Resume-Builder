import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--ink)', color: '#EDEBE4' }} className="pt-5 pb-4">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="font-display fw-600 mb-2" style={{ fontSize: '1.2rem' }}>
              Resume<span style={{ color: 'var(--gold)' }}>Builder</span> Pro
            </div>
            <p style={{ color: '#B9B6AC', fontSize: '0.9rem', maxWidth: '320px' }}>
              A free, ATS-friendly resume builder. No paywalls, no watermarks, ever.
            </p>
          </div>
          <div className="col-6 col-lg-2">
            <div className="eyebrow mb-3" style={{ color: '#B9B6AC' }}>Product</div>
            <ul className="list-unstyled" style={{ fontSize: '0.9rem' }}>
              <li className="mb-2"><a href="#templates" style={{ color: '#EDEBE4' }}>Templates</a></li>
              <li className="mb-2"><Link to="/signup" style={{ color: '#EDEBE4' }}>Get started</Link></li>
              <li className="mb-2"><Link to="/login" style={{ color: '#EDEBE4' }}>Log in</Link></li>
            </ul>
          </div>
          <div className="col-6 col-lg-2">
            <div className="eyebrow mb-3" style={{ color: '#B9B6AC' }}>Company</div>
            <ul className="list-unstyled" style={{ fontSize: '0.9rem' }}>
              <li className="mb-2"><a href="#" style={{ color: '#EDEBE4' }}>About</a></li>
              <li className="mb-2"><a href="#" style={{ color: '#EDEBE4' }}>Contact</a></li>
              <li className="mb-2"><a href="#" style={{ color: '#EDEBE4' }}>Privacy</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-4 mt-4 d-flex justify-content-between flex-wrap gap-2" style={{ borderTop: '1px solid #33405c', color: '#8C8A80', fontSize: '0.8rem' }}>
          <span>© {new Date().getFullYear()} Resume Builder Pro. All templates free, always.</span>
        </div>
      </div>
    </footer>
  )
}
