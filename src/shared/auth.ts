import type { User } from './types'
import { AUTH_STORAGE_KEY, USERS_STORAGE_KEY } from './constants'

const ADMIN_EMAILS = ['admin@example.com', 'admin@gmail.com']
const ADMIN_PASSWORD = 'admin123'

export interface StoredUser extends User {
  password: string
}

function getStoredUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function setStoredUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
}

export function getStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function setStoredUser(user: User | null) {
  if (user) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(AUTH_STORAGE_KEY)
  }
}

export function loginAuth(email: string, password: string): User | null {
  const emailNorm = email.trim().toLowerCase()
  if (ADMIN_EMAILS.includes(emailNorm) && password === ADMIN_PASSWORD) {
    return {
      id: 'admin-1',
      email: emailNorm,
      name: 'Admin',
      role: 'admin',
    }
  }
  const users = getStoredUsers()
  const match = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
  if (!match) return null
  return { id: match.id, email: match.email, name: match.name, role: match.role }
}

export function registerAuth(name: string, email: string, password: string): User | null {
  const users = getStoredUsers()
  const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
  if (existing) return null
  if (ADMIN_EMAILS.includes(email.trim().toLowerCase())) return null
  const newUser: StoredUser = {
    id: `user-${Date.now()}`,
    email: email.trim(),
    name: name.trim(),
    role: 'user',
    password,
  }
  setStoredUsers([...users, newUser])
  return { id: newUser.id, email: newUser.email, name: newUser.name, role: newUser.role }
}
