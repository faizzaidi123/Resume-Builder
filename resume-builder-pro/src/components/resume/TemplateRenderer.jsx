import React from 'react'
import { getTemplate } from '../../data/templateThemes.js'
import ClassicLayout from './layouts/ClassicLayout.jsx'
import SidebarLayout from './layouts/SidebarLayout.jsx'
import HeaderBandLayout from './layouts/HeaderBandLayout.jsx'
import MinimalLayout from './layouts/MinimalLayout.jsx'

const LAYOUTS = {
  classic: ClassicLayout,
  sidebar: SidebarLayout,
  band: HeaderBandLayout,
  minimal: MinimalLayout,
}

export default function TemplateRenderer({ templateId, data }) {
  const theme = getTemplate(templateId)
  const LayoutComponent = LAYOUTS[theme.layout] || ClassicLayout
  return <LayoutComponent data={data} theme={theme} />
}
