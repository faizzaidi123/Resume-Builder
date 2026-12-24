import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/landing/Footer.jsx'
import TemplateGallery from '../components/resume/TemplateGallery.jsx'

export default function TemplatesPage() {
  const navigate = useNavigate()

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar variant="light" />
      <main className="container py-5 flex-grow-1">
        <div className="mb-5">
          <span className="eyebrow-studio mb-2"><Sparkles size={13} /> 24 Studio Templates</span>
          <h1 className="font-display fw-bold mb-2" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.7rem)', letterSpacing: '-0.025em' }}>
            Choose a layout that fits your story
          </h1>
          <p className="mb-0" style={{ color: '#475569', maxWidth: 620 }}>
            Every thumbnail is a real live render of our A4 engine. Click any design to launch the editor immediately — no signup required.
          </p>
        </div>
        <TemplateGallery
          selectedId=""
          onSelect={(tplId) => navigate(`/builder/new?template=${tplId}`)}
        />
      </main>
      <Footer />
    </div>
  )
}
