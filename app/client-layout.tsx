// app/client-layout.tsx
"use client"

import type React from "react"
import dynamic from "next/dynamic"
import { AuthProvider } from "@/lib/auth-context"
import ErrorBoundary from "@/components/error-boundary"
import "@/lib/suppress-hydration-warnings"

// Disable SSR for Header to prevent hydration issues with Privy
const Header = dynamic(
  () => import("@/components/header").then((mod) => ({ default: mod.Header })),
  {
    ssr: false,
    loading: () => (
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-xl font-semibold tracking-tight">Rexyyeign</span>
            </div>
          </div>
        </div>
      </header>
    ),
  }
)

// Disable SSR for Web3Providers to prevent hydration issues with Privy/Wagmi
const Web3Providers = dynamic(
  () => import("./providers").then((mod) => ({ default: mod.Web3Providers })),
  {
    ssr: false,
    loading: () => (
      <div suppressHydrationWarning>
        <div className="min-h-screen bg-background">
          <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-semibold tracking-tight">Rexyyeign</span>
                </div>
              </div>
            </div>
          </header>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center justify-center min-h-[50vh]">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
                <p className="text-muted-foreground">Loading Web3 providers...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
  }
)

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundary>
      <Web3Providers>
        <AuthProvider>
          <Header />
          {children}
        </AuthProvider>
      </Web3Providers>
    </ErrorBoundary>
  )
}

export default ClientLayout