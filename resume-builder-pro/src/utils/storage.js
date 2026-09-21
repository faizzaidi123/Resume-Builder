// All persistence is done via localStorage — no backend, no network calls.

const USERS_KEY = 'rb_users'
const SESSION_KEY = 'rb_session'
const resumesKey = (email) => `rb_resumes_${email}`

export function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
}

export function saveUser(user) {
  const users = getUsers()
  users.push(user)
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function findUser(email) {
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
  return JSON.parse(localStorage.getItem(resumesKey(email)) || '[]')
}

export function saveResumes(email, resumes) {
  localStorage.setItem(resumesKey(email), JSON.stringify(resumes))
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

export const emptyResumeData = () => ({
  personal: { fullName: '', role: '', email: '', phone: '', location: '', website: '', photo: '' },
  targetTechnology: '',
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
})

// Fills in any fields missing on resumes saved before a feature was added,
// so older saved resumes keep working without a migration step.
export function normalizeResumeData(data) {
  const base = emptyResumeData()
  return {
    ...base,
    ...data,
    personal: { ...base.personal, ...(data.personal || {}) },
    experience: data.experience || [],
    education: data.education || [],
    skills: data.skills || [],
    projects: data.projects || [],
    certifications: data.certifications || [],
    languages: data.languages || [],
  }
}
