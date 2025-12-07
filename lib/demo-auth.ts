// Demo users for development - bypass Supabase email validation
export const DEMO_USERS = [
  {
    email: 'admin@rexyyeign.com',
    password: 'admin123',
    full_name: 'Admin User',
    roles: ['admin'],
    phone: '+232 76 123 456'
  },
  {
    email: 'investor@rexyyeign.com',
    password: 'investor123',
    full_name: 'Samuel Johnson',
    roles: ['diaspora-investor'],
    phone: '+1 555 123 4567'
  },
  {
    email: 'entrepreneur@rexyyeign.com',
    password: 'Entrepreneur123@',
    full_name: 'Mariama Conteh',
    roles: ['youth-entrepreneur'],
    phone: '+232 77 987 654'
  },
  {
    email: 'council@rexyyeign.com',
    password: 'council123',
    full_name: 'Dr. Joseph Koroma',
    roles: ['vetting-council-member'],
    phone: '+232 76 555 777'
  }
]

// Mock authentication for development
export const mockAuth = {
  async signIn(email: string, password: string) {
    const user = DEMO_USERS.find(u => u.email === email && u.password === password)
    if (user) {
      return {
        user: {
          id: `demo-${email}`,
          email: user.email,
          user_metadata: {
            full_name: user.full_name,
            roles: user.roles
          }
        },
        session: {
          access_token: 'demo-token',
          user: {
            id: `demo-${email}`,
            email: user.email,
            user_metadata: {
              full_name: user.full_name,
              roles: user.roles
            }
          }
        }
      }
    }
    throw new Error('Invalid credentials')
  },

  async signUp(email: string, password: string, options: any) {
    const existingUser = DEMO_USERS.find(u => u.email === email)
    if (existingUser) {
      throw new Error('User already exists')
    }

    // Create new demo user
    const newUser = {
      id: `demo-${email}`,
      email,
      user_metadata: options.data
    }

    return {
      user: newUser,
      session: {
        access_token: 'demo-token',
        user: newUser
      }
    }
  }
}

console.log('🔧 Demo Users Ready:')
DEMO_USERS.forEach((user, index) => {
  console.log(`${index + 1}. ${user.email} : ${user.password}`)
})
console.log('💡 Use these credentials to login at http://localhost:3001/login')