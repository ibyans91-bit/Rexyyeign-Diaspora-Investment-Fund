"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { usePrivy, useWallets } from "@privy-io/react-auth"
import type { User, UserRole, AuthContextType } from "@/types"
import { AuthenticationError, logError } from "./error-handling"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const { user: privyUser, login: privyLogin, logout: privyLogout, ready, authenticated } = usePrivy()
  const { wallets } = useWallets()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Sync Privy user state to our app's User type
  useEffect(() => {
    if (ready) {
      if (authenticated && privyUser) {
        // In a real app, you would fetch the user profile from your backend here
        // using the privyUser.id or wallet address.
        // For now, we map basic details and mock the rest.

        const primaryWallet = privyUser.wallet?.address

        setUser({
          id: privyUser.id,
          // Use email if available, otherwise fallback to wallet or placeholder
          email: privyUser.email?.address || `wallet-${primaryWallet?.slice(0, 6)}@diaspora.app`,
          full_name: privyUser.google?.name || privyUser.twitter?.name || `User ${primaryWallet?.slice(0, 4)}`,
          roles: ["diaspora-investor"], // Default role
          // phone: privyUser.phone?.number,
          is_active: true,
          created_at: new Date().toISOString(), // Mock
        })
      } else {
        setUser(null)
      }
      setLoading(false)
    }
  }, [ready, authenticated, privyUser])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Legacy support for email/pass login call - redirect to Privy login
    // We ignore generic email/pass args since Privy handles the flow
    try {
      privyLogin()
      return true
    } catch (error) {
      console.error("Privy login error:", error)
      return false
    }
  }

  const logout = async () => {
    await privyLogout()
    setUser(null)
  }

  const register = async (email: string, password: string, fullName: string, roles: UserRole[]): Promise<boolean> => {
    // Map register to login for now, as Privy handles sign up dynamically
    privyLogin()
    return true
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
