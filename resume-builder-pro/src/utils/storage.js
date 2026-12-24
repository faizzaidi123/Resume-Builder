const USERS_KEY = 'rbp_users'
const SESSION_KEY = 'rbp_session'
export const GUEST_EMAIL = 'guest@resumestudio.local'

const resumesKey = (email) => `rbp_resumes_${(email || GUEST_EMAIL).toLowerCase()}`

function safeJsonParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function getUsers() {
  return safeJsonParse(localStorage.getItem(USERS_KEY), [])
}

export function saveUser(user) {
  const users = getUsers()
  users.push(user)
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function findUser(email) {
  if (!email) return null
  return getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase())
}

export function setSession(email) {
  localStorage.setItem(SESSION_KEY, email)
}

export function getSession() {
  return localStorage.getItem(SESSION_KEY)
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}

export function getResumes(email) {
  return safeJsonParse(localStorage.getItem(resumesKey(email)), [])
}

export function saveResumes(email, resumes) {
  try {
    localStorage.setItem(resumesKey(email), JSON.stringify(resumes))
    return true
  } catch {
    return false
  }
}

export function upsertResume(email, resume) {
  const resumes = getResumes(email)
  const idx = resumes.findIndex((r) => r.id === resume.id)
  if (idx >= 0) resumes[idx] = resume
  else resumes.unshift(resume)
  saveResumes(email, resumes)
  return resumes
}

export function deleteResume(email, id) {
  const resumes = getResumes(email).filter((r) => r.id !== id)
  saveResumes(email, resumes)
  return resumes
}

export const DEFAULT_CUSTOMIZATION = {
  accentColor: '',
  fontScale: 'md', // sm | md | lg
  density: 'balanced', // compact | balanced | airy
  showPhoto: true,
}

export const emptyResumeData = () => ({
  personal: {
    fullName: '',
    role: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    photo: '',
  },
  targetTechnology: '',
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
})

export function normalizeResumeData(data) {
  const base = emptyResumeData()
  const d = data || {}
  return {
    ...base,
    ...d,
    personal: { ...base.personal, ...(d.personal || {}) },
    experience: Array.isArray(d.experience) ? d.experience : [],
    education: Array.isArray(d.education) ? d.education : [],
    skills: Array.isArray(d.skills) ? d.skills : [],
    projects: Array.isArray(d.projects) ? d.projects : [],
    certifications: Array.isArray(d.certifications) ? d.certifications : [],
    languages: Array.isArray(d.languages) ? d.languages : [],
  }
}

export function normalizeCustomization(c) {
  return {
    ...DEFAULT_CUSTOMIZATION,
    ...(c || {}),
  }
}
