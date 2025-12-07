"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { toast } from "@/components/ui/use-toast"

interface ProjectFormData {
  title: string
  description: string
  fundingGoal: string
  category: string
  contactEmail: string
  website?: string
  whitepaper?: string
  teamMembers: { name: string; role: string }[]
}

export function ProjectSubmissionForm() {
  const { user } = useAuth()
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<ProjectFormData>({
    title: "",
    description: "",
    fundingGoal: "",
    category: "",
    contactEmail: user?.email || "",
    teamMembers: [{ name: "", role: "" }]
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleTeamMemberChange = (index: number, field: 'name' | 'role', value: string) => {
    const updatedMembers = [...formData.teamMembers]
    updatedMembers[index] = { ...updatedMembers[index], [field]: value }
    setFormData(prev => ({ ...prev, teamMembers: updatedMembers }))
  }

  const addTeamMember = () => {
    setFormData(prev => ({
      ...prev,
      teamMembers: [...prev.teamMembers, { name: "", role: "" }]
    }))
  }

  const removeTeamMember = (index: number) => {
    const updatedMembers = formData.teamMembers.filter((_, i) => i !== index)
    setFormData(prev => ({ ...prev, teamMembers: updatedMembers }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // TODO: Connect to your backend API
      const response = await fetch('/api/projects/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          submittedBy: user?.id,
          status: 'pending_review'
        })
      })

      if (!response.ok) throw new Error('Failed to submit project')

      toast({
        title: "Project Submitted!",
        description: "Your project is under review. We'll contact you soon.",
      })

      router.push('/dashboard')
    } catch (error) {
      console.error('Submission error:', error)
      toast({
        title: "Error",
        description: "Failed to submit project. Please try again.",
        variant: "destructive"
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl mx-auto">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Submit Your Project</h2>
        <p className="text-muted-foreground">
          Fill out the form below to submit your project for vetting and potential listing on our platform.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="title">Project Title *</Label>
          <Input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            required
            placeholder="e.g., Green Energy Initiative"
          />
        </div>

        <div>
          <Label htmlFor="description">Project Description *</Label>
          <Textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            required
            rows={5}
            placeholder="Describe your project in detail..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="fundingGoal">Funding Goal (USD) *</Label>
            <Input
              id="fundingGoal"
              name="fundingGoal"
              type="number"
              value={formData.fundingGoal}
              onChange={handleInputChange}
              required
              placeholder="e.g., 50000"
            />
          </div>

          <div>
            <Label htmlFor="category">Category *</Label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              required
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">Select a category</option>
              <option value="technology">Technology</option>
              <option value="real-estate">Real Estate</option>
              <option value="agriculture">Agriculture</option>
              <option value="renewable-energy">Renewable Energy</option>
              <option value="manufacturing">Manufacturing</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="contactEmail">Contact Email *</Label>
            <Input
              id="contactEmail"
              name="contactEmail"
              type="email"
              value={formData.contactEmail}
              onChange={handleInputChange}
              required
              placeholder="your@email.com"
            />
          </div>

          <div>
            <Label htmlFor="website">Website (Optional)</Label>
            <Input
              id="website"
              name="website"
              type="url"
              value={formData.website || ''}
              onChange={handleInputChange}
              placeholder="https://yourproject.com"
            />
          </div>
        </div>

        <div>
          <Label>Team Members *</Label>
          <div className="space-y-4 mt-2">
            {formData.teamMembers.map((member, index) => (
              <div key={index} className="flex gap-2 items-end">
                <div className="flex-1">
                  <Label className="text-xs">Name</Label>
                  <Input
                    value={member.name}
                    onChange={(e) => handleTeamMemberChange(index, 'name', e.target.value)}
                    placeholder="Full Name"
                    required
                  />
                </div>
                <div className="flex-1">
                  <Label className="text-xs">Role</Label>
                  <Input
                    value={member.role}
                    onChange={(e) => handleTeamMemberChange(index, 'role', e.target.value)}
                    placeholder="e.g., CEO, Developer"
                    required
                  />
                </div>
                {formData.teamMembers.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeTeamMember(index)}
                    className="text-destructive"
                  >
                    Remove
                  </Button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addTeamMember}
              className="mt-2"
            >
              + Add Team Member
            </Button>
          </div>
        </div>

        <div>
          <Label htmlFor="whitepaper">Whitepaper or Business Plan (URL, Optional)</Label>
          <Input
            id="whitepaper"
            name="whitepaper"
            type="url"
            value={formData.whitepaper || ''}
            onChange={handleInputChange}
            placeholder="https://yourproject.com/whitepaper.pdf"
          />
        </div>
      </div>

      <div className="flex justify-end gap-4 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit for Review"}
        </Button>
      </div>
    </form>
  )
}
