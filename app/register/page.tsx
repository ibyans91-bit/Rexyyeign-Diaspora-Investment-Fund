"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { validateRegistrationForm, sanitizeInput } from "@/lib/validation"
import { LoadingButton } from "@/components/ui/loading"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"

export default function RegisterPage() {
  const router = useRouter()
  const { register } = useAuth()
  const [formData, setFormData] = useState({
    fullName: "", // Changed from name to fullName
    email: "",
    password: "",
    phone: "",
    roles: [] as string[], // Now supports multiple roles
  })
  const [loading, setLoading] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<{[key: string]: string[]}>({})

  const roleOptions = [
    { value: "diaspora-investor", label: "Diaspora Investor - Invest in Sierra Leone's economy and businesses" },
    { value: "youth-entrepreneur", label: "Youth Entrepreneur - Start and grow your business venture" },
    { value: "vetting-council-member", label: "Vetting Council Member - Review and approve business proposals" },
  ]

  const handleRoleToggle = (role: string) => {
    setFormData((prev) => ({
      ...prev,
      roles: prev.roles.includes(role) ? prev.roles.filter((r) => r !== role) : [...prev.roles, role],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFieldErrors({})

    // Sanitize inputs
    const sanitizedData = {
      fullName: sanitizeInput(formData.fullName),
      email: sanitizeInput(formData.email),
      password: formData.password, // Don't sanitize password for validation
      phone: sanitizeInput(formData.phone),
      roles: formData.roles
    }

    // Validate form
    const validation = validateRegistrationForm(sanitizedData)
    
    if (!validation.isValid) {
      const errors: {[key: string]: string[]} = {}
      validation.errors.forEach(error => {
        if (error.includes('Full Name') || error.includes('Name')) {
          errors.fullName = [error]
        } else if (error.includes('Email')) {
          errors.email = [error]
        } else if (error.includes('Password')) {
          errors.password = [error]
        } else if (error.includes('Phone')) {
          errors.phone = [error]
        } else if (error.includes('role')) {
          errors.roles = [error]
        } else {
          console.error('Validation error:', error)
        }
      })
      setFieldErrors(errors)
      return
    }

    setLoading(true)

    const success = await register(sanitizedData.email, sanitizedData.password, sanitizedData.fullName, sanitizedData.roles)

    if (success) {
      router.push("/dashboard")
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16 flex items-center justify-center">
        <Card className="w-full max-w-2xl">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold">Create Account</CardTitle>
            <CardDescription>Join Rexyyeign Company Ltd - Choose your role to participate in Sierra Leone's economic development</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="Mohamed Kamara"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    required
                    className={fieldErrors.fullName ? "border-red-500" : ""}
                  />
                  {fieldErrors.fullName && (
                    <p className="text-sm text-red-500">{fieldErrors.fullName[0]}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+232 76 123 456"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={fieldErrors.phone ? "border-red-500" : ""}
                  />
                  {fieldErrors.phone && (
                    <p className="text-sm text-red-500">{fieldErrors.phone[0]}</p>
                  )}
                </div>
              </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  minLength={8}
                  className={fieldErrors.password ? "border-red-500" : ""}
                />
                {fieldErrors.password && (
                  <p className="text-sm text-red-500">{fieldErrors.password[0]}</p>
                )}
                <p className="text-xs text-muted-foreground">
                  Password must be at least 8 characters with uppercase, lowercase, number, and special character
                </p>
              </div>

              <div className="space-y-3">
                <Label>Select Your Roles (choose one or more)</Label>
                <div className="grid gap-3 rounded-lg border p-4">
                  {roleOptions.map((role) => (
                    <div key={role.value} className="flex items-start space-x-3">
                      <Checkbox
                        id={role.value}
                        checked={formData.roles.includes(role.value)}
                        onCheckedChange={() => handleRoleToggle(role.value)}
                      />
                      <div className="grid gap-1.5 leading-none">
                        <label
                          htmlFor={role.value}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {role.label}
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
                {fieldErrors.roles && (
                  <p className="text-sm text-red-500">{fieldErrors.roles[0]}</p>
                )}
                {formData.roles.length > 0 && (
                  <p className="text-sm text-muted-foreground">
                    Selected:{" "}
                    {formData.roles
                      .map((r) => roleOptions.find((o) => o.value === r)?.label.split(" - ")[0])
                      .join(", ")}
                  </p>
                )}
              </div>

              <LoadingButton 
                type="submit" 
                className="w-full" 
                isLoading={loading}
                loadingText="Creating Account..."
              >
                Create Account
              </LoadingButton>
            </form>

<div className="mt-6 text-center text-sm">
              <p className="text-muted-foreground">
                {"Already have an account? "}
                <Link href="/login" className="text-accent hover:underline font-medium">
                  Login
                </Link>
              </p>
            </div>

            <div className="mt-6 p-4 bg-muted rounded-lg">
              <p className="text-xs font-semibold mb-2">Quick Demo:</p>
              <div className="text-xs space-y-1 text-muted-foreground">
                <p>Try registering with: test@rexyyeign.com</p>
                <p>Password: Test123!</p>
                <p>Role: Select any role</p>
              </div>
              <p className="text-xs text-accent mt-2">Or use demo accounts on login page</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
