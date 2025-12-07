// Development mode auth bypass
import { DEMO_USERS } from './demo-auth'

export const isDevelopmentMode = () => {
  return process.env.NODE_ENV === 'development' &&
    typeof window !== 'undefined' &&
    window.location.hostname === 'localhost'
}

export const devAuthBypass = {
  async signIn(email: string, password: string) {
    if (!isDevelopmentMode()) return null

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
    return null
  },

  async signUp(email: string, password: string, options: any) {
    if (!isDevelopmentMode()) return null

    // For demo, allow any registration with .com domain
    if (email.endsWith('.com')) {
      return {
        user: {
          id: `demo-${email}`,
          email,
          user_metadata: options.data
        },
        session: {
          access_token: 'demo-token',
          user: {
            id: `demo-${email}`,
            email,
            user_metadata: options.data
          }
        }
      }
    }
    return null
  }
}