// 25 free templates = 5 structural layouts x 5 curated palette/font themes each.
// This keeps the rendering code maintainable while giving genuinely distinct results:
// every template differs in layout skeleton, color palette, font pairing and photo treatment.

export const CATEGORIES = ['All', 'Professional', 'Executive', 'Creative', 'Modern', 'Minimal', 'Academic', 'Tech']

export const TEMPLATES = [
  // ---------- Classic (single column, most ATS-safe) ----------
  { id: 'classic-navy', name: 'Ashford', category: 'Professional', layout: 'classic', photoShape: 'square',
    colors: { primary: '#16213A', accent: '#C9A15A', text: '#1c1c1c', muted: '#5B6472', line: '#E4DFD3' },
    fonts: { display: '"Source Serif 4", serif', body: 'Inter, sans-serif' } },
  { id: 'classic-charcoal', name: 'Whitfield', category: 'Executive', layout: 'classic', photoShape: 'square',
    colors: { primary: '#2B2B2B', accent: '#3E5C76', text: '#1c1c1c', muted: '#6b6b6b', line: '#DDDAD3' },
    fonts: { display: '"Playfair Display", serif', body: 'Inter, sans-serif' } },
  { id: 'classic-emerald', name: 'Sterling', category: 'Professional', layout: 'classic', photoShape: 'none',
    colors: { primary: '#1F4B3F', accent: '#2E7D6B', text: '#1c1c1c', muted: '#5B6472', line: '#E1E6E1' },
    fonts: { display: 'Fraunces, serif', body: 'Inter, sans-serif' } },
  { id: 'classic-maroon', name: 'Hawthorne', category: 'Academic', layout: 'classic', photoShape: 'none',
    colors: { primary: '#5C1F2E', accent: '#8C6E4B', text: '#1c1c1c', muted: '#6b6058', line: '#E8DFD7' },
    fonts: { display: '"DM Serif Display", serif', body: 'Inter, sans-serif' } },
  { id: 'classic-slate', name: 'Kingsley', category: 'Academic', layout: 'classic', photoShape: 'square',
    colors: { primary: '#334155', accent: '#0F766E', text: '#1c1c1c', muted: '#64748B', line: '#E2E8F0' },
    fonts: { display: '"Source Serif 4", serif', body: 'Manrope, sans-serif' } },

  // ---------- Sidebar left ----------
  { id: 'sidebar-ocean', name: 'Marina', category: 'Modern', layout: 'sidebar', side: 'left', photoShape: 'circle',
    colors: { sidebarBg: '#0E2A4A', sidebarText: '#E8EEF6', accent: '#63B3ED', text: '#1c1c1c', muted: '#5B6472', line: '#E4DFD3' },
    fonts: { display: 'Poppins, sans-serif', body: 'Inter, sans-serif' } },
  { id: 'sidebar-forest', name: 'Redwood', category: 'Professional', layout: 'sidebar', side: 'left', photoShape: 'circle',
    colors: { sidebarBg: '#1B3A2B', sidebarText: '#E9F2EC', accent: '#7FB88F', text: '#1c1c1c', muted: '#5B6472', line: '#E4DFD3' },
    fonts: { display: 'Manrope, sans-serif', body: 'Inter, sans-serif' } },
  { id: 'sidebar-plum', name: 'Belmont', category: 'Creative', layout: 'sidebar', side: 'left', photoShape: 'circle',
    colors: { sidebarBg: '#3B1F3E', sidebarText: '#F3E9F4', accent: '#D89FDC', text: '#1c1c1c', muted: '#5B6472', line: '#EDE2ED' },
    fonts: { display: 'Poppins, sans-serif', body: 'Inter, sans-serif' } },
  { id: 'sidebar-graphite', name: 'Foundry', category: 'Tech', layout: 'sidebar', side: 'left', photoShape: 'square',
    colors: { sidebarBg: '#1A1A1D', sidebarText: '#ECECEC', accent: '#5EEAD4', text: '#1c1c1c', muted: '#5B6472', line: '#E2E2E2' },
    fonts: { display: '"Space Grotesk", sans-serif', body: 'Inter, sans-serif' } },
  { id: 'sidebar-rosegold', name: 'Camille', category: 'Creative', layout: 'sidebar', side: 'left', photoShape: 'circle',
    colors: { sidebarBg: '#4A2E2E', sidebarText: '#F7ECE6', accent: '#D9A679', text: '#1c1c1c', muted: '#5B6472', line: '#EFE3D9' },
    fonts: { display: '"Playfair Display", serif', body: 'Inter, sans-serif' } },

  // ---------- Sidebar right ----------
  { id: 'sidebar-teal-r', name: 'Harbor', category: 'Modern', layout: 'sidebar', side: 'right', photoShape: 'circle',
    colors: { sidebarBg: '#0F3D3E', sidebarText: '#E4F3F1', accent: '#4FD1C5', text: '#1c1c1c', muted: '#5B6472', line: '#DDEAE8' },
    fonts: { display: 'Manrope, sans-serif', body: 'Inter, sans-serif' } },
  { id: 'sidebar-amber-r', name: 'Copperline', category: 'Creative', layout: 'sidebar', side: 'right', photoShape: 'circle',
    colors: { sidebarBg: '#3A2A12', sidebarText: '#FBF0DF', accent: '#E3A857', text: '#1c1c1c', muted: '#5B6472', line: '#EFE4CF' },
    fonts: { display: 'Poppins, sans-serif', body: 'Inter, sans-serif' } },
  { id: 'sidebar-midnight-r', name: 'Nocturne', category: 'Tech', layout: 'sidebar', side: 'right', photoShape: 'square',
    colors: { sidebarBg: '#161B33', sidebarText: '#E6E8F5', accent: '#8B93F8', text: '#1c1c1c', muted: '#5B6472', line: '#E4E4F0' },
    fonts: { display: '"Space Grotesk", sans-serif', body: 'Inter, sans-serif' } },
  { id: 'sidebar-coral-r', name: 'Sundial', category: 'Creative', layout: 'sidebar', side: 'right', photoShape: 'circle',
    colors: { sidebarBg: '#5C2A24', sidebarText: '#FCEAE6', accent: '#F08A6C', text: '#1c1c1c', muted: '#5B6472', line: '#F2DFD8' },
    fonts: { display: 'Poppins, sans-serif', body: 'Inter, sans-serif' } },
  { id: 'sidebar-sage-r', name: 'Meadow', category: 'Professional', layout: 'sidebar', side: 'right', photoShape: 'circle',
    colors: { sidebarBg: '#3F4A3A', sidebarText: '#EEF2EA', accent: '#A8C090', text: '#1c1c1c', muted: '#5B6472', line: '#E6EAE1' },
    fonts: { display: 'Manrope, sans-serif', body: 'Inter, sans-serif' } },

  // ---------- Header band (full-width color band at top) ----------
  { id: 'band-crimson', name: 'Vanguard', category: 'Executive', layout: 'band', photoShape: 'circle',
    colors: { band: '#7A1F2B', bandText: '#FBEAEA', accent: '#7A1F2B', text: '#1c1c1c', muted: '#5B6472', line: '#EFE1E1' },
    fonts: { display: '"Playfair Display", serif', body: 'Inter, sans-serif' } },
  { id: 'band-cobalt', name: 'Axiom', category: 'Tech', layout: 'band', photoShape: 'square',
    colors: { band: '#1E3A8A', bandText: '#E8EDFB', accent: '#1E3A8A', text: '#1c1c1c', muted: '#5B6472', line: '#E1E6F5' },
    fonts: { display: '"Space Grotesk", sans-serif', body: 'Inter, sans-serif' } },
  { id: 'band-gold', name: 'Regalia', category: 'Executive', layout: 'band', photoShape: 'circle',
    colors: { band: '#1A1A1A', bandText: '#F1D9A0', accent: '#B8892F', text: '#1c1c1c', muted: '#5B6472', line: '#ECE7DC' },
    fonts: { display: '"DM Serif Display", serif', body: 'Inter, sans-serif' } },
  { id: 'band-mint', name: 'Fernwood', category: 'Modern', layout: 'band', photoShape: 'circle',
    colors: { band: '#0F5132', bandText: '#E6F5EC', accent: '#0F5132', text: '#1c1c1c', muted: '#5B6472', line: '#E1EFE6' },
    fonts: { display: 'Poppins, sans-serif', body: 'Inter, sans-serif' } },
  { id: 'band-violet', name: 'Aurelia', category: 'Creative', layout: 'band', photoShape: 'circle',
    colors: { band: '#3E2A5C', bandText: '#EEE7F7', accent: '#3E2A5C', text: '#1c1c1c', muted: '#5B6472', line: '#E9E2F2' },
    fonts: { display: 'Manrope, sans-serif', body: 'Inter, sans-serif' } },

  // ---------- Minimal (max whitespace, quiet rules) ----------
  { id: 'minimal-ink', name: 'Linen', category: 'Minimal', layout: 'minimal', photoShape: 'circle',
    colors: { accent: '#16213A', text: '#222', muted: '#777', line: '#E7E4DC' },
    fonts: { display: 'Fraunces, serif', body: 'Inter, sans-serif' } },
  { id: 'minimal-sand', name: 'Quarry', category: 'Minimal', layout: 'minimal', photoShape: 'none',
    colors: { accent: '#B8892F', text: '#222', muted: '#7a7268', line: '#EDE7D9' },
    fonts: { display: '"Source Serif 4", serif', body: 'Inter, sans-serif' } },
  { id: 'minimal-mono', name: 'Circuit', category: 'Tech', layout: 'minimal', photoShape: 'square',
    colors: { accent: '#111', text: '#111', muted: '#666', line: '#DDD' },
    fonts: { display: '"Space Grotesk", sans-serif', body: '"IBM Plex Mono", monospace' } },
  { id: 'minimal-blush', name: 'Petale', category: 'Creative', layout: 'minimal', photoShape: 'circle',
    colors: { accent: '#B5697A', text: '#2a2222', muted: '#7d6d6d', line: '#F1E4E6' },
    fonts: { display: '"Playfair Display", serif', body: 'Inter, sans-serif' } },
  { id: 'minimal-moss', name: 'Thicket', category: 'Professional', layout: 'minimal', photoShape: 'none',
    colors: { accent: '#3F5D45', text: '#1f241f', muted: '#5f6b60', line: '#E4EAE2' },
    fonts: { display: 'Manrope, sans-serif', body: 'Inter, sans-serif' } },
]

export function getTemplate(id) {
  return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0]
}
