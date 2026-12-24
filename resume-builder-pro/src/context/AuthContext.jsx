import React, { createContext, useContext, useEffect, useState } from 'react'
import { findUser, saveUser, setSession, getSession, clearSession, GUEST_EMAIL } from '../utils/storage.js'

const AuthContext = createContext(null)

export const GUEST_USER = {
  name: 'Guest Creator',
  email: GUEST_EMAIL,
  isGuest: true,
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const email = getSession()
    if (email === GUEST_EMAIL) {
      setUser(GUEST_USER)
    } else if (email) {
      const existing = findUser(email)
      if (existing) setUser(existing)
    }
    setLoading(false)
  }, [])

  function signup({ name, email, password }) {
    if (findUser(email)) {
      return { ok: false, error: 'An account with this email already exists.' }
    }
    const newUser = { name, email, password }
    saveUser(newUser)
    setSession(email)
    setUser(newUser)
    return { ok: true }
  }

  function login({ email, password }) {
    const existing = findUser(email)
    if (!existing) return { ok: false, error: 'No account found with this email.' }
    if (existing.password !== password) return { ok: false, error: 'Incorrect password.' }
    setSession(email)
    setUser(existing)
    return { ok: true }
  }

  function continueAsGuest() {
    setSession(GUEST_EMAIL)
    setUser(GUEST_USER)
    return GUEST_USER
  }

  function logout() {
    clearSession()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, continueAsGuest, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
