import { computed, ref } from 'vue'

// Mock user data for testing
const mockUsers = [
  {
    id: '1',
    email: 'cremecotta@gmail.com',
    password: '1234',
    name: 'คุณสมชาย ใจดี',
    profile_image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: '2', 
    email: 'test@example.com',
    password: '1234',
    name: 'คุณทดสอบ นักพัฒนา',
    profile_image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  }
]

type User = {
  id: string
  email: string
  name: string
  profile_image: string
  role: string
  phone: string | null
  created_at: string
  updated_at: string
}

const user = ref<User | null>(null)
const isLoggedIn = computed(() => !!user.value)

async function login(email: string, password: string) {
  // Mock login - find user in mock data
  const mockUser = mockUsers.find(u => u.email === email && u.password === password)
  
  if (!mockUser) {
    throw new Error('อีเมลหรือรหัสผ่านไม่ถูกต้อง')
  }
  
  // Set user data
  user.value = {
    id: mockUser.id,
    email: mockUser.email,
    name: mockUser.name,
    profile_image: mockUser.profile_image,
    role: 'user',
    phone: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
  
  // Set login cookie
  const loggedIn = useCookie('citysync_logged_in', {
    default: () => null,
    secure: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7 // 7 days
  })
  loggedIn.value = '1' as any
}

async function logout() {
  user.value = null
  const loggedIn = useCookie('citysync_logged_in')
  loggedIn.value = null
  await navigateTo('/')
}

async function refresh() {
  // Check if we have a login cookie
  const loggedIn = useCookie('citysync_logged_in')
  if (loggedIn.value === '1') {
    // Set default mock user if not logged in
    if (!user.value) {
      const defaultUser = mockUsers[0]
      user.value = {
        id: defaultUser.id,
        email: defaultUser.email,
        name: defaultUser.name,
        profile_image: defaultUser.profile_image,
        role: 'user',
        phone: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    }
  } else {
    user.value = null
  }
}

async function register(email: string, password: string, name: string, phone?: string) {
  // Check if user already exists
  const existingUser = mockUsers.find(u => u.email === email)
  if (existingUser) {
    throw new Error('อีเมลนี้ถูกใช้งานแล้ว')
  }
  
  // Create new user
  const newUser: User = {
    id: Date.now().toString(),
    email,
    name,
    profile_image: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
    role: 'user',
    phone: phone || null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
  
  user.value = newUser
  
  // Set login cookie
  const loggedIn = useCookie('citysync_logged_in', {
    default: () => null,
    secure: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7 // 7 days
  })
  loggedIn.value = '1' as any
}

// Initialize auth state on client side
onMounted(async () => {
  await refresh().catch(() => {})
})

export function useAuth() {
  return {
    user,
    isLoggedIn,
    login,
    logout,
    refresh,
    register
  }
}
