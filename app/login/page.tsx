"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { validateLoginForm, sanitizeInput } from "@/lib/validation"
import { LoadingButton, LoadingState } from "@/components/ui/loading"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [fieldErrors, setFieldErrors] = useState<{[key: string]: string[]}>({})
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setFieldErrors({})
    
    // Sanitize inputs
    const sanitizedEmail = sanitizeInput(email)
    const sanitizedPassword = password // Don't sanitize password for validation
    
    // Validate form
    const validation = validateLoginForm(sanitizedEmail, sanitizedPassword)
    
    if (!validation.isValid) {
      const errors: {[key: string]: string[]} = {}
      validation.errors.forEach(error => {
        if (error.includes('Email')) {
          errors.email = [error]
        } else if (error.includes('Password')) {
          errors.password = [error]
        } else {
          setError(error)
        }
      })
      setFieldErrors(errors)
      return
    }
    
    setLoading(true)

    const success = await login(sanitizedEmail, sanitizedPassword)

    if (success) {
      router.push("/dashboard")
    } else {
      setError("Invalid email or password")
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold">Login</CardTitle>
            <CardDescription>{"Enter your credentials to access your account"}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={fieldErrors.email ? "border-red-500" : ""}
                />
                {fieldErrors.email && (
                  <p className="text-sm text-red-500">{fieldErrors.email[0]}</p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Note: If you have issues with .sl domains, try using .com or .org
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className={fieldErrors.password ? "border-red-500" : ""}
                />
                {fieldErrors.password && (
                  <p className="text-sm text-red-500">{fieldErrors.password[0]}</p>
                )}
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <LoadingButton 
                type="submit" 
                className="w-full" 
                isLoading={loading}
                loadingText="Logging in..."
              >
                Login
              </LoadingButton>
            </form>

            <div className="mt-6 text-center text-sm">
              <p className="text-muted-foreground">
                {"Don't have an account? "}
                <Link href="/register" className="text-accent hover:underline font-medium">
                  Sign up
                </Link>
              </p>
            </div>

            <div className="mt-6 p-4 bg-muted rounded-lg">
              <p className="text-xs font-semibold mb-2">Demo Accounts:</p>
              <div className="text-xs space-y-1 text-muted-foreground">
                <p>Admin: admin@rexyyeign.com : admin123</p>
                <p>Investor: investor@rexyyeign.com : investor123</p>
                <p>Entrepreneur: entrepreneur@rexyyeign.com : entrepreneur123</p>
                <p>Council: council@rexyyeign.com : council123</p>
              </div>
              <p className="text-xs text-accent mt-2">Use .com domains to avoid Supabase validation issues</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
