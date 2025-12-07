"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Upload, CheckCircle, AlertCircle } from "lucide-react"
import type { JobCategory, PaymentTrackingMethod } from '@/types'

interface JobTrackingFormProps {
  onSuccess?: () => void
}

export function JobTrackingForm({ onSuccess }: JobTrackingFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    projectName: '',
    category: '' as JobCategory,
    totalInvestmentUSD: '',
    fullTimeJobsCreated: '',
    partTimeJobsCreated: '',
    youthJobsCreated: '',
    femaleJobsCreated: '',
    trackingMethod: '' as PaymentTrackingMethod,
    payrollFiles: [] as File[],
    orangeMoneyProof: [] as File[],
    africellMoneyProof: [] as File[],
    verifiedOnChain: false,
    monthlyPayroll: '',
    employeeCount: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate API call to submit job tracking data
      const response = await fetch('/api/job-tracking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          totalInvestmentUSD: parseFloat(formData.totalInvestmentUSD),
          fullTimeJobsCreated: parseInt(formData.fullTimeJobsCreated),
          partTimeJobsCreated: parseInt(formData.partTimeJobsCreated),
          youthJobsCreated: parseInt(formData.youthJobsCreated),
          femaleJobsCreated: parseInt(formData.femaleJobsCreated),
          employeeCount: parseInt(formData.employeeCount)
        })
      })

      if (response.ok) {
        onSuccess?.()
        // Reset form
        setFormData({
          projectName: '',
          category: '' as JobCategory,
          totalInvestmentUSD: '',
          fullTimeJobsCreated: '',
          partTimeJobsCreated: '',
          youthJobsCreated: '',
          femaleJobsCreated: '',
          trackingMethod: '' as PaymentTrackingMethod,
          payrollFiles: [],
          orangeMoneyProof: [],
          africellMoneyProof: [],
          verifiedOnChain: false,
          monthlyPayroll: '',
          employeeCount: ''
        })
      }
    } catch (error) {
      console.error('Error submitting job tracking:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleFileUpload = (field: string, files: FileList | null) => {
    if (files) {
      setFormData(prev => ({ 
        ...prev, 
        [field]: Array.from(files) 
      }))
    }
  }

  const jobCategories: JobCategory[] = [
    'education', 'health', 'agriculture', 'technology', 'real_estate',
    'automobile', 'telecommunications', 'manufacturing', 'retail',
    'services', 'finance', 'construction', 'transportation',
    'hospitality', 'energy', 'mining'
  ]

  const trackingMethods: PaymentTrackingMethod[] = [
    'on_chain_payroll', 'orange_money', 'africell_money', 'bank_transfer', 'cash'
  ]

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5" />
            Job Creation & Investment Tracking
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Project Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Project Information</h3>
              
              <div>
                <Label htmlFor="projectName">Project Name</Label>
                <Input
                  id="projectName"
                  value={formData.projectName}
                  onChange={(e) => handleInputChange('projectName', e.target.value)}
                  placeholder="Enter project name"
                  required
                />
              </div>

              <div>
                <Label htmlFor="category">Job Category</Label>
                <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select job category" />
                  </SelectTrigger>
                  <SelectContent>
                    {jobCategories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="totalInvestmentUSD">Total Investment (USD)</Label>
                <Input
                  id="totalInvestmentUSD"
                  type="number"
                  value={formData.totalInvestmentUSD}
                  onChange={(e) => handleInputChange('totalInvestmentUSD', e.target.value)}
                  placeholder="Enter total investment amount"
                  required
                />
              </div>
            </div>

            {/* Job Creation Metrics */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Job Creation Metrics</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullTimeJobsCreated">Full-time Jobs Created</Label>
                  <Input
                    id="fullTimeJobsCreated"
                    type="number"
                    value={formData.fullTimeJobsCreated}
                    onChange={(e) => handleInputChange('fullTimeJobsCreated', e.target.value)}
                    placeholder="Number of full-time positions"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="partTimeJobsCreated">Part-time Jobs Created</Label>
                  <Input
                    id="partTimeJobsCreated"
                    type="number"
                    value={formData.partTimeJobsCreated}
                    onChange={(e) => handleInputChange('partTimeJobsCreated', e.target.value)}
                    placeholder="Number of part-time positions"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="youthJobsCreated">Youth Jobs Created (Ages 18-35)</Label>
                  <Input
                    id="youthJobsCreated"
                    type="number"
                    value={formData.youthJobsCreated}
                    onChange={(e) => handleInputChange('youthJobsCreated', e.target.value)}
                    placeholder="Number of youth employed"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="femaleJobsCreated">Female Jobs Created</Label>
                  <Input
                    id="femaleJobsCreated"
                    type="number"
                    value={formData.femaleJobsCreated}
                    onChange={(e) => handleInputChange('femaleJobsCreated', e.target.value)}
                    placeholder="Number of women employed"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Payment Tracking Method */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Payment Tracking Method</h3>
              
              <div>
                <Label htmlFor="trackingMethod">How do you track payroll/salaries?</Label>
                <Select value={formData.trackingMethod} onValueChange={(value) => handleInputChange('trackingMethod', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select tracking method" />
                  </SelectTrigger>
                  <SelectContent>
                    {trackingMethods.map((method) => (
                      <SelectItem key={method} value={method}>
                        <div className="flex items-center gap-2">
                          {method === 'on_chain_payroll' && <CheckCircle className="h-4 w-4 text-green-600" />}
                          {method.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.trackingMethod === 'on_chain_payroll' && (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="verifiedOnChain"
                    checked={formData.verifiedOnChain}
                    onCheckedChange={(checked) => handleInputChange('verifiedOnChain', checked as boolean)}
                  />
                  <Label htmlFor="verifiedOnChain" className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Verified on blockchain
                  </Label>
                </div>
              )}

              {/* File Uploads Based on Tracking Method */}
              {formData.trackingMethod === 'on_chain_payroll' && (
                <div>
                  <Label htmlFor="payrollFiles">Upload Payroll Documents</Label>
                  <Input
                    id="payrollFiles"
                    type="file"
                    multiple
                    accept=".pdf,.csv,.xlsx"
                    onChange={(e) => handleFileUpload('payrollFiles', e.target.files)}
                    className="mt-1"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Upload payroll files showing salary payments
                  </p>
                </div>
              )}

              {formData.trackingMethod === 'orange_money' && (
                <div>
                  <Label htmlFor="orangeMoneyProof">Upload Orange Money Payment Proof</Label>
                  <Input
                    id="orangeMoneyProof"
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileUpload('orangeMoneyProof', e.target.files)}
                    className="mt-1"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Upload screenshots or receipts of Orange Money salary transfers
                  </p>
                </div>
              )}

              {formData.trackingMethod === 'africell_money' && (
                <div>
                  <Label htmlFor="africellMoneyProof">Upload Africell Money Payment Proof</Label>
                  <Input
                    id="africellMoneyProof"
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileUpload('africellMoneyProof', e.target.files)}
                    className="mt-1"
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Upload screenshots or receipts of Africell Money salary transfers
                  </p>
                </div>
              )}
            </div>

            {/* Monthly Payroll Data */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Monthly Payroll Data</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="monthlyPayroll">Monthly Payroll Total (USD)</Label>
                  <Input
                    id="monthlyPayroll"
                    type="number"
                    value={formData.monthlyPayroll}
                    onChange={(e) => handleInputChange('monthlyPayroll', e.target.value)}
                    placeholder="Total monthly payroll amount"
                  />
                </div>

                <div>
                  <Label htmlFor="employeeCount">Current Employee Count</Label>
                  <Input
                    id="employeeCount"
                    type="number"
                    value={formData.employeeCount}
                    onChange={(e) => handleInputChange('employeeCount', e.target.value)}
                    placeholder="Number of current employees"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end gap-4">
              <Button type="button" variant="outline">
                Save as Draft
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Job Tracking Data'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Information Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Tracking Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-sm">
            <div>
              <h4 className="font-semibold mb-2">Why Track Job Creation?</h4>
              <p className="text-muted-foreground">
                Tracking job creation and investment helps measure the real impact of diaspora investments 
                on Sierra Leone's economy and youth employment.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Payment Tracking Methods</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li><strong>On-chain Payroll:</strong> Blockchain-verified salary payments (most secure)</li>
                <li><strong>Orange Money:</strong> Mobile money transfers via Orange Sierra Leone</li>
                <li><strong>Africell Money:</strong> Mobile money transfers via Africell</li>
                <li><strong>Bank Transfer:</strong> Traditional bank salary transfers</li>
                <li><strong>Cash:</strong> Physical cash payments (requires additional verification)</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Data Privacy</h4>
              <p className="text-muted-foreground">
                All personal employee data is encrypted and anonymized. Only aggregate metrics 
                are displayed on the public impact dashboard.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
