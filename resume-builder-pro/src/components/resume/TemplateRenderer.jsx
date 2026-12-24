import React, { useEffect, useRef, useState } from 'react'
import { getResolvedTheme } from '../../data/templateThemes.js'
import { getSamplePreset } from '../../data/sampleResumes.js'
import ClassicLayout from './layouts/ClassicLayout.jsx'
import SidebarLayout from './layouts/SidebarLayout.jsx'
import HeaderBandLayout from './layouts/HeaderBandLayout.jsx'
import MinimalLayout from './layouts/MinimalLayout.jsx'
import ExecutiveSplitLayout from './layouts/ExecutiveSplitLayout.jsx'
import ModernTechLayout from './layouts/ModernTechLayout.jsx'

export const A4_WIDTH_PX = 794
export const A4_HEIGHT_PX = 1123

const LAYOUTS = {
  classic: ClassicLayout,
  sidebar: SidebarLayout,
  band: HeaderBandLayout,
  minimal: MinimalLayout,
  executive: ExecutiveSplitLayout,
  tech: ModernTechLayout,
}

export default function TemplateRenderer({ templateId, data, customization }) {
  const theme = getResolvedTheme(templateId, customization)
  const LayoutComponent = LAYOUTS[theme.layout] || ClassicLayout
  return <LayoutComponent data={data} theme={theme} />
}

const DEFAULT_THUMB_DATA = getSamplePreset('swe')

/**
 * Renders the ACTUAL TemplateRenderer at exact A4 width (794px) and dynamically
 * scales it to fit any thumbnail container cleanly via ResizeObserver.
 */
export function ScaledResumeThumb({ templateId, data, customization, className = '' }) {
  const containerRef = useRef(null)
  const [scale, setScale] = useState(0.3)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => {
      const w = el.clientWidth
      if (w > 0) setScale(w / A4_WIDTH_PX)
    }
    update()
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(update)
      ro.observe(el)
      return () => ro.disconnect()
    }
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const renderData = data && (data.personal?.fullName || data.experience?.length > 0)
    ? data
    : DEFAULT_THUMB_DATA

  return (
    <div
      ref={containerRef}
      className={`scaled-thumb-shell ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '210 / 297',
        overflow: 'hidden',
        background: '#FFFFFF',
      }}
    >
      <div
        style={{
          width: `${A4_WIDTH_PX}px`,
          minHeight: `${A4_HEIGHT_PX}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        <TemplateRenderer templateId={templateId} data={renderData} customization={customization} />
      </div>
    </div>
  )
}
