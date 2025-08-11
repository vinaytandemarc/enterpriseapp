// Backend-ready authentication client
// Replace the mock implementation with real HTTP calls when backend is ready.

// Example integration (future):
// import axios from 'axios'
// const BASE_URL = import.meta.env.VITE_API_BASE_URL || ''
// export async function loginWithCredentials({ email, password }) {
//   const { data } = await axios.post(`${BASE_URL}/auth/login`, { email, password })
//   return {
//     success: true,
//     user: data.user,           // { id, email, name, roles: [] }
//     token: data.accessToken,
//     refreshToken: data.refreshToken,
//   }
// }

// --- MOCK USER DIRECTORY (replace with backend later) ---
// Two ready-to-use test accounts:
// 1) Viewer role
//    email: viewer@gga.demo   password: test@123
// 2) Editor role
//    email: editor@gga.demo   password: test@123

const MOCK_USERS = [
  {
    email: 'viewer@gga.demo',
    password: 'test@123',
    name: 'Viewer User',
    roles: ['Viewer'],
  },
  {
    email: 'editor@gga.demo',
    password: 'test@123',
    name: 'Editor User',
    roles: ['Editor'],
  },
]

export async function loginWithCredentials({ email, password }) {
  // Mock network delay
  await new Promise((r) => setTimeout(r, 600))

  if (!email || !email.includes('@')) {
    return { success: false, error: 'INVALID_EMAIL' }
  }

  const found = MOCK_USERS.find(
    (u) => u.email.toLowerCase() === String(email).toLowerCase()
  )

  if (!found) {
    return { success: false, error: 'USER_NOT_FOUND' }
  }

  if (found.password !== password) {
    return { success: false, error: 'INVALID_CREDENTIALS' }
  }

  const user = {
    id: Date.now(),
    email: found.email,
    name: found.name,
    role: found.roles[0],
    roles: found.roles,
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
      found.name
    )}&background=3b82f6&color=fff`,
  }

  const token = 'mock-token-' + Date.now()

  return { success: true, user, token }
}


