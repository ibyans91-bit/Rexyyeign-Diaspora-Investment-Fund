"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DollarSign } from "@/components/icons"

interface PaymentModalProps {
  open: boolean
  onClose: () => void
  listingId: string
  listingTitle: string
  amount: number
}

export function PaymentModal({ open, onClose, listingId, listingTitle, amount }: PaymentModalProps) {
  const [processing, setProcessing] = useState(false)

  const handlePayment = async () => {
    setProcessing(true)

    // Mock payment processing - in production this would integrate with Stripe or MTN Mobile Money
    // await supabase.from('payments').insert({
    //   user_id: user.id,
    //   listing_id: listingId,
    //   amount_usd: amount,
    //   payment_type: 'featured_listing',
    //   status: 'pending'
    // })

    setTimeout(() => {
      setProcessing(false)
      alert("Payment successful! Your listing is now featured.")
      onClose()
    }, 2000)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Feature Your Listing</DialogTitle>
          <DialogDescription>Make your listing stand out with premium visibility</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground mb-2">Listing</p>
            <p className="font-medium">{listingTitle}</p>
          </div>

          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground mb-2">Benefits</p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Badge variant="default" className="h-5 w-5 p-0 justify-center">
                  ✓
                </Badge>
                Top placement in search results
              </li>
              <li className="flex items-center gap-2">
                <Badge variant="default" className="h-5 w-5 p-0 justify-center">
                  ✓
                </Badge>
                Featured badge on your listing
              </li>
              <li className="flex items-center gap-2">
                <Badge variant="default" className="h-5 w-5 p-0 justify-center">
                  ✓
                </Badge>
                30 days of premium visibility
              </li>
              <li className="flex items-center gap-2">
                <Badge variant="default" className="h-5 w-5 p-0 justify-center">
                  ✓
                </Badge>
                Priority support
              </li>
            </ul>
          </div>

          <div className="rounded-lg bg-accent/10 p-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">Total Amount</span>
              <div className="flex items-center gap-1">
                <DollarSign className="h-5 w-5" />
                <span className="text-2xl font-bold">{amount}</span>
                <span className="text-muted-foreground">USD</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Approximately SLL {(amount * 21000).toLocaleString()}</p>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={onClose} disabled={processing}>
            Cancel
          </Button>
          <Button onClick={handlePayment} disabled={processing}>
            {processing ? "Processing..." : "Complete Payment"}
          </Button>
        </DialogFooter>

        <p className="text-xs text-center text-muted-foreground mt-2">
          Payment integration ready for Stripe or MTN Mobile Money
        </p>
      </DialogContent>
    </Dialog>
  )
}
