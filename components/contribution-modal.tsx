"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart } from "@/components/icons"

interface ContributionModalProps {
  entrepreneur: {
    id: string
    businessName: string
    entrepreneurName: string
    fundingGoal: number
    fundingRaised: number
  }
  trigger?: React.ReactNode
}

export function ContributionModal({ entrepreneur, trigger }: ContributionModalProps) {
  const [amount, setAmount] = useState("")
  const [message, setMessage] = useState("")
  const [isOpen, setIsOpen] = useState(false)

  const handleContribute = () => {
    // In a real app, this would submit to an API
    alert(`Thank you for contributing $${amount} to ${entrepreneur.businessName}!`)
    setIsOpen(false)
    setAmount("")
    setMessage("")
  }

  const suggestedAmounts = [25, 50, 100, 250]

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="w-full" size="lg">
            <Heart className="h-4 w-4 mr-2" />
            Contribute Now
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Support {entrepreneur.businessName}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Entrepreneur Info */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold">{entrepreneur.businessName}</h3>
                <Badge variant="outline">{entrepreneur.entrepreneurName}</Badge>
              </div>
              <div className="text-sm text-muted-foreground">
                ${entrepreneur.fundingRaised} of ${entrepreneur.fundingGoal} raised
              </div>
            </CardContent>
          </Card>

          {/* Amount Selection */}
          <div>
            <Label htmlFor="amount" className="text-base font-medium">
              Contribution Amount (USD)
            </Label>
            <div className="grid grid-cols-2 gap-2 mt-2 mb-4">
              {suggestedAmounts.map((amt) => (
                <Button
                  key={amt}
                  variant={amount === amt.toString() ? "default" : "outline"}
                  onClick={() => setAmount(amt.toString())}
                  className="h-12"
                >
                  ${amt}
                </Button>
              ))}
            </div>
            <Input
              id="amount"
              type="number"
              placeholder="Enter custom amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
            />
          </div>

          {/* Message */}
          <div>
            <Label htmlFor="message" className="text-base font-medium">
              Message (Optional)
            </Label>
            <Textarea
              id="message"
              placeholder="Leave an encouraging message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2"
              rows={3}
            />
          </div>

          {/* Submit */}
          <Button
            onClick={handleContribute}
            className="w-full"
            disabled={!amount || parseFloat(amount) <= 0}
          >
            Contribute ${amount || "0"}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Your contribution helps {entrepreneur.entrepreneurName} achieve their business goals.
            All transactions are secure and transparent.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}