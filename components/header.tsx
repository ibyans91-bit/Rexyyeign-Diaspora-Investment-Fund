"use client"

import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Building2, User } from "@/components/icons"
import { usePrivy } from '@privy-io/react-auth'
import { useState, useEffect } from 'react'

function ConnectWalletButton() {
  const { login, authenticated, user, logout } = usePrivy()
  const [mounted, setMounted] = useState(false)
  const wallet = user?.wallet

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button variant="outline" size="sm" disabled>
        Connect Wallet
      </Button>
    )
  }

  if (authenticated && wallet) {
    return (
      <Button variant="outline" size="sm" onClick={() => logout()}>
        {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
      </Button>
    )
  }

  return (
    <Button
      size="sm"
      variant="outline"
      onClick={() => login()}
    >
      Connect Wallet
    </Button>
  )
}

export function Header() {
  const { user, logout } = useAuth()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Building2 className="h-6 w-6" />
            <span className="text-xl font-semibold tracking-tight">Rexyyeign</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/education" className="text-sm font-medium hover:text-accent transition-colors">
              Education
            </Link>
            <Link href="/health" className="text-sm font-medium hover:text-accent transition-colors">
              Health
            </Link>
            <Link href="/agriculture" className="text-sm font-medium hover:text-accent transition-colors">
              Agriculture & Tech
            </Link>
            <Link href="/jobs" className="text-sm font-medium hover:text-accent transition-colors">
              Jobs
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <ConnectWalletButton />
            {mounted && user ? (
              <>
                <Link href="/dashboard">
                  <Button variant="ghost" size="sm">
                    Dashboard
                  </Button>
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <User className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem disabled>
                      <div className="flex flex-col">
                        <span className="font-medium">{user.full_name}</span>
                        <span className="text-xs text-muted-foreground">{user.email}</span>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/messages">Messages</Link>
                    </DropdownMenuItem>
                    {user.roles.includes("admin") && (
                      <DropdownMenuItem asChild>
                        <Link href="/admin">Admin Panel</Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : mounted ? (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">Sign Up</Button>
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" disabled>
                  Login
                </Button>
                <Button size="sm" disabled>
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
