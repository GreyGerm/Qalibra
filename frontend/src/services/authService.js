import { mockCredentials, mockUser } from '../data/mockUser'

const SESSION_KEY = 'qalibra_session'

export function login(email, password) {
  // Mock: reemplazar por llamada real al backend (POST /auth/login)
  if (email === mockCredentials.email && password === mockCredentials.password) {
    const session = { token: 'mock-token', user: mockUser }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    return { ok: true, ...session }
  }
  return { ok: false, error: 'Correo o contraseña incorrectos.' }
}

export function register(payload) {
  // Mock: reemplazar por POST /auth/register
  const user = {
    ...mockUser,
    name: payload.name,
    email: payload.email,
    company: payload.company || mockUser.company
  }
  const session = { token: 'mock-token', user }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return { ok: true, ...session }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
}

export function getSession() {
  const raw = localStorage.getItem(SESSION_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function isAuthenticated() {
  return !!getSession()?.token
}
