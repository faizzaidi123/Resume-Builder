const ACTION_VERBS = [
  'led', 'built', 'architected', 'designed', 'launched', 'reduced', 'increased',
  'improved', 'delivered', 'automated', 'scaled', 'managed', 'mentored', 'drove',
  'created', 'shipped', 'optimized', 'engineered', 'developed', 'implemented',
  'spearheaded', 'established', 'accelerated', 'streamlined', 'directed', 'grew',
  'negotiated', 'transformed', 'resolved', 'cut', 'boosted', 'expanded', 'saved',
]

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'have', 'will', 'your',
  'our', 'are', 'you', 'who', 'can', 'has', 'was', 'were', 'been', 'being',
  'about', 'into', 'over', 'more', 'most', 'such', 'other', 'than', 'then',
  'them', 'they', 'their', 'also', 'work', 'working', 'experience', 'years',
  'year', 'role', 'team', 'company', 'ability', 'strong', 'skills', 'skill',
  'including', 'preferred', 'required', 'requirements', 'responsibilities',
  'qualification', 'qualifications', 'candidate', 'must', 'should', 'would',
  'plus', 'bonus', 'looking', 'seeking', 'join', 'help', 'build', 'using',
  'across', 'within', 'through', 'well', 'high', 'great', 'good', 'new',
])

export function analyzeResumeAts(data, jobDescription = '') {
  const p = data?.personal || {}
  const exp = data?.experience || []
  const edu = data?.education || []
  const skills = data?.skills || []
  const projects = data?.projects || []
  const certs = data?.certifications || []
  const langs = data?.languages || []
  const summary = String(data?.summary || '').trim()

  const expText = exp.map((e) => `${e.role || ''} ${e.company || ''} ${e.description || ''}`).join(' ')
  const allText = `${p.fullName || ''} ${p.role || ''} ${summary} ${expText} ${skills.join(' ')} ${projects.map((pr) => `${pr.name || ''} ${pr.description || ''}`).join(' ')}`
  const allLower = allText.toLowerCase()

  const hasMetrics = /(\d+%|\$[\d,.]+|\b\d{1,3}(?:,\d{3})+\+?|\b\d+\+?\s*(?:users|clients|engineers|months|days|hours|minutes|×|x\b|projects|screens|arr|mau|qps|ms\b))/i.test(expText + ' ' + summary)
  const metricCount = ((expText + ' ' + summary).match(/\d+(?:[.,]\d+)?%|\$[\d,.]+[MBK]?|\b\d+\+/gi) || []).length
  const usedVerbs = ACTION_VERBS.filter((v) => new RegExp(`\\b${v}\\b`, 'i').test(expText))

  const checks = [
    {
      id: 'contact',
      label: 'Complete Contact Header',
      points: 15,
      earned: (p.fullName ? 5 : 0) + (p.role ? 3 : 0) + (p.email ? 4 : 0) + (p.phone ? 3 : 0),
      tip: 'Add full name, target role, email, and phone number so recruiters & ATS can reach you.',
    },
    {
      id: 'summary',
      label: 'Strong Professional Summary',
      points: 15,
      earned: summary.length >= 120 ? 15 : summary.length >= 50 ? 10 : summary.length > 0 ? 5 : 0,
      tip: 'Aim for 2–3 crisp sentences (120–320 characters) summarizing scope, stack, and measurable impact.',
    },
    {
      id: 'experience',
      label: 'Experience Structure & Detail',
      points: 20,
      earned: exp.length >= 2 && exp.every((e) => (e.description || '').length >= 40)
        ? 20
        : exp.length >= 1 && exp.some((e) => (e.description || '').length >= 30)
          ? 14
          : exp.length >= 1
            ? 8
            : 0,
      tip: 'Include at least 1–2 roles with clear bullet points describing your outcomes.',
    },
    {
      id: 'metrics',
      label: 'Quantified Impact (Numbers / %)',
      points: 20,
      earned: metricCount >= 4 ? 20 : metricCount >= 2 ? 14 : hasMetrics ? 9 : 0,
      tip: 'Add real numbers like "cut latency by 40%", "$2M revenue", or "mentored 5 engineers".',
    },
    {
      id: 'verbs',
      label: 'Strong Action Verbs',
      points: 10,
      earned: usedVerbs.length >= 5 ? 10 : usedVerbs.length >= 3 ? 7 : usedVerbs.length >= 1 ? 4 : 0,
      tip: 'Start bullet points with strong verbs like Led, Architected, Built, Reduced, Scaled.',
    },
    {
      id: 'skills',
      label: 'Relevant Skills Coverage',
      points: 12,
      earned: skills.length >= 8 ? 12 : skills.length >= 5 ? 9 : skills.length >= 2 ? 5 : 0,
      tip: 'List 8–14 focused technical and domain skills matching your target role.',
    },
    {
      id: 'education_extras',
      label: 'Education & Supporting Sections',
      points: 8,
      earned: (edu.length > 0 ? 5 : 0) + (projects.length + certs.length + langs.length > 0 ? 3 : 0),
      tip: 'Add Education plus at least one Project, Certification, or Language entry.',
    },
  ]

  const score = Math.min(100, checks.reduce((sum, c) => sum + c.earned, 0))
  const tier = score >= 85 ? 'ATS Ready' : score >= 65 ? 'Strong Draft' : score >= 45 ? 'Needs Polish' : 'Getting Started'
  const color = score >= 85 ? '#10B981' : score >= 65 ? '#4F46E5' : score >= 45 ? '#D4A853' : '#EF4444'

  // Optional Job Description keyword matcher
  let jdMatch = null
  const cleanJd = String(jobDescription || '').trim()
  if (cleanJd.length >= 25) {
    const words = cleanJd.toLowerCase().match(/[a-z][a-z0-9+#.-]{2,}/g) || []
    const freq = new Map()
    for (const w of words) {
      const norm = w.replace(/[.,]+$/, '')
      if (norm.length < 3 || STOP_WORDS.has(norm)) continue
      freq.set(norm, (freq.get(norm) || 0) + 1)
    }
    const topKeywords = Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 16)
      .map(([w]) => w)
    const matched = topKeywords.filter((kw) => allLower.includes(kw))
    const missing = topKeywords.filter((kw) => !allLower.includes(kw))
    jdMatch = {
      total: topKeywords.length,
      percent: topKeywords.length > 0 ? Math.round((matched.length / topKeywords.length) * 100) : 0,
      matched,
      missing,
    }
  }

  return { score, tier, color, checks, usedVerbs, metricCount, jdMatch }
}

export function resumeToPlainText(data) {
  const p = data?.personal || {}
  const lines = []
  if (p.fullName) lines.push(p.fullName.toUpperCase())
  if (p.role) lines.push(p.role)
  const contact = [p.email, p.phone, p.location, p.website, p.linkedin].filter(Boolean)
  if (contact.length) lines.push(contact.join(' | '))
  lines.push('')

  if (data?.summary) {
    lines.push('SUMMARY')
    lines.push(data.summary)
    lines.push('')
  }
  if (data?.experience?.length) {
    lines.push('EXPERIENCE')
    for (const e of data.experience) {
      lines.push(`${e.role || 'Role'} — ${e.company || 'Company'} (${e.start || ''} – ${e.end || ''})`)
      if (e.description) lines.push(e.description)
      lines.push('')
    }
  }
  if (data?.education?.length) {
    lines.push('EDUCATION')
    for (const ed of data.education) {
      lines.push(`${ed.degree || ''} — ${ed.school || ''}${ed.year ? ` (${ed.year})` : ''}`)
    }
    lines.push('')
  }
  if (data?.skills?.length) {
    lines.push('SKILLS')
    lines.push(data.skills.join(', '))
    lines.push('')
  }
  if (data?.projects?.length) {
    lines.push('PROJECTS')
    for (const pr of data.projects) {
      lines.push(`${pr.name || ''}${pr.link ? ` (${pr.link})` : ''}`)
      if (pr.description) lines.push(pr.description)
    }
    lines.push('')
  }
  if (data?.certifications?.length) {
    lines.push('CERTIFICATIONS')
    for (const c of data.certifications) {
      lines.push(`• ${c.name || ''}${c.year ? ` (${c.year})` : ''}`)
    }
    lines.push('')
  }
  if (data?.languages?.length) {
    lines.push('LANGUAGES')
    lines.push(data.languages.map((l) => `${l.name}${l.level ? ` (${l.level})` : ''}`).join(', '))
  }
  return lines.join('\n').trim()
}
