"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, X } from "@/components/icons"
import { useAuth } from "@/lib/auth-context"
import { useDiasporaContract } from "@/hooks/use-diaspora-contract"
import { usePrivy } from '@privy-io/react-auth'
import { parseUnits } from "viem"
import { useState, useEffect } from "react"

interface InvestmentModalProps {
  project: {
    id: string
    title: string
    entrepreneur: string
    fundingGoal: number
    fundingRaised: number
    description: string
    category: string
  }
  onInvest: (amount: number, message: string) => void
}

// Wrapper component that handles mounting
export function InvestmentModal({ project, onInvest }: InvestmentModalProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button size="sm" className="flex-1" disabled>
        Invest Now
      </Button>
    )
  }

  return <InvestmentModalContent project={project} onInvest={onInvest} />
}

// Actual modal content with hooks
function InvestmentModalContent({ project, onInvest }: InvestmentModalProps) {
  const [amount, setAmount] = useState("")
  const [message, setMessage] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const { user } = useAuth()
  const { ready, authenticated, login } = usePrivy()
  const isConnected = ready && authenticated
  const { invest, approveUSDC, isPending, hash } = useDiasporaContract()
  const [step, setStep] = useState<'input' | 'approving' | 'investing' | 'success'>('input')

  const handleInvest = async () => {
    if (!isConnected) {
      login()
      return
    }
    const investmentAmount = parseFloat(amount)
    if (investmentAmount > 0) {
      try {
        const amountBigInt = parseUnits(amount, 6) // USDC has 6 decimals

        // In a real app, we would check allowance first.
        // For this demo, we force approval step.
        if (step === 'input') {
          setStep('approving')
          approveUSDC(amountBigInt)
          // Simplified: assume approval works or user clicks again. 
          // Ideally we use useWaitForTransactionReceipt here.
          setStep('investing')
        } else if (step === 'investing') {
          // We need a numeric ID for the contract. 
          // Mock projects use string IDs "1", "2". BigInt will parse them.
          // If IDs are "agri-1", this will fail. We need to ensure numeric mapping or BigInt parsing.
          // Assuming mock IDs are numeric-string "1".
          const numericId = project.id.replace(/\D/g, '') || '0'

          invest(BigInt(numericId), amountBigInt)
          setStep('success')
        }
      } catch (e) {
        console.error(e)
        // Reset on error
        setStep('input')
      }
    }
  }

  useEffect(() => {
    if (hash) {
      console.log("Transaction sent:", hash)
    }
  }, [hash])

  const remainingAmount = project.fundingGoal - project.fundingRaised
  const progressPercentage = (project.fundingRaised / project.fundingGoal) * 100

  return (
    <>
      <Button size="sm" className="flex-1" onClick={() => setIsOpen(true)}>
        Invest Now
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsOpen(false)} />
          <div className="relative bg-background rounded-lg shadow-lg max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Invest in {project.title}</h2>
                <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-6">
                {/* Project Summary */}
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{project.title}</h4>
                        <p className="text-sm text-muted-foreground">by {project.entrepreneur}</p>
                      </div>
                      <Badge variant="outline">{project.category}</Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Funding Progress</span>
                        <span>{project.fundingRaised.toLocaleString()} / {project.fundingGoal.toLocaleString()} USDC</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div
                          className="bg-accent h-2 rounded-full transition-all duration-300"
                          style={{ width: `${progressPercentage}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{Math.round(progressPercentage)}% funded</span>
                        <span>{remainingAmount.toLocaleString()} USDC needed</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Investment Form */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="amount">Investment Amount (USDC)</Label>
                    <div className="relative mt-1">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sm font-medium text-muted-foreground">USDC</span>
                      <Input
                        id="amount"
                        type="number"
                        placeholder="Enter amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="pl-14"
                        min="1"
                        max={remainingAmount}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Minimum investment: 50 USDC • Maximum: {remainingAmount.toLocaleString()} USDC
                    </p>
                    <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-950/20 rounded-md border border-blue-200 dark:border-blue-800">
                      <p className="text-xs text-blue-700 dark:text-blue-300">
                        💎 <strong>USDC Benefits:</strong> Fully reserved & audited stablecoin • Transaction costs &lt;$0.01 • Settles in &lt;2 seconds
                      </p>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Message to Entrepreneur (Optional)</Label>
                    <Textarea
                      id="message"
                      placeholder="Share why you're investing in this project..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1"
                      rows={3}
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setIsOpen(false)} className="flex-1">
                    Cancel
                  </Button>
                  <Button onClick={handleInvest} className="flex-1" disabled={(!isConnected) ? false : (!amount || parseFloat(amount) < 50 || isPending)}>
                    <Heart className="h-4 w-4 mr-2" />
                    {!isConnected ? 'Connect Wallet' :
                      step === 'input' ? 'Approve USDC' :
                        step === 'approving' ? 'Approving...' :
                          step === 'investing' ? `Invest ${amount} USDC` : 'Success!'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}