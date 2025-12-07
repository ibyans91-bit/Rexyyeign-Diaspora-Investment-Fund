"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trash2, Check, AlertCircle } from "lucide-react"
import { useDiasporaContract } from "@/hooks/use-diaspora-contract"
import { parseUnits } from "viem"
import { usePrivy } from "@privy-io/react-auth"
// import { useAccount } from "wagmi"

interface CreateProjectModalProps {
    isOpen: boolean
    onClose: () => void
}

interface Milestone {
    title: string
    description: string
    amount: string
    jobTarget: string
    verificationMethods: string
}

export function CreateProjectModal({ isOpen, onClose }: CreateProjectModalProps) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return null
    }

    return <CreateProjectModalContent isOpen={isOpen} onClose={onClose} />
}

function CreateProjectModalContent({ isOpen, onClose }: CreateProjectModalProps) {
    const { ready, authenticated, login } = usePrivy()
    const isConnected = ready && authenticated
    const { createProject, hash, isPending, error } = useDiasporaContract()

    const [step, setStep] = useState(1) // 1: Basic Info, 2: Milestones, 3: Review

    // Project Data
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [sector, setSector] = useState("")
    const [fundingGoal, setFundingGoal] = useState("")

    // Milestones Data
    const [milestones, setMilestones] = useState<Milestone[]>([
        { title: "Initial Phase", description: "Setup and procurement", amount: "", jobTarget: "2", verificationMethods: "receipts" }
    ])

    const totalMilestoneAmount = milestones.reduce((sum, m) => sum + (parseFloat(m.amount) || 0), 0)
    const goalAmount = parseFloat(fundingGoal) || 0
    const isMilestoneTotalValid = Math.abs(totalMilestoneAmount - goalAmount) < 0.01

    const addMilestone = () => {
        setMilestones([...milestones, { title: "", description: "", amount: "", jobTarget: "", verificationMethods: "photos" }])
    }

    const removeMilestone = (index: number) => {
        const newMilestones = [...milestones]
        newMilestones.splice(index, 1)
        setMilestones(newMilestones)
    }

    const updateMilestone = (index: number, field: keyof Milestone, value: string) => {
        const newMilestones = [...milestones]
        newMilestones[index] = { ...newMilestones[index], [field]: value } as Milestone
        setMilestones(newMilestones)
    }

    const handleSubmit = () => {
        if (!isConnected) {
            login()
            return
        }

        try {
            const parsedFunding = parseUnits(fundingGoal, 6) // USDC has 6 decimals
            const formattedMilestones = milestones.map(m => ({
                title: m.title,
                description: m.description,
                amount: parseUnits(m.amount, 6),
                jobTarget: BigInt(m.jobTarget),
                completed: false,
                completedAt: BigInt(0),
                verificationMethods: [m.verificationMethods] // Array of strings
            }))

            createProject(title, parsedFunding, formattedMilestones)
        } catch (e) {
            console.error("Error creating project:", e)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose} suppressHydrationWarning>
            <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Create New Project</DialogTitle>
                    <DialogDescription>
                        Launched your venture on the Sierra Leone Diaspora Investment Platform.
                    </DialogDescription>
                </DialogHeader>

                {/* Step 1: Basic Info */}
                {step === 1 && (
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="title">Project Title</Label>
                            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Freetown Solar Farm" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="sector">Sector</Label>
                            <Select value={sector} onValueChange={setSector}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a sector" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="agriculture">Agriculture</SelectItem>
                                    <SelectItem value="technology">Technology</SelectItem>
                                    <SelectItem value="infrastructure">Infrastructure</SelectItem>
                                    <SelectItem value="real-estate">Real Estate</SelectItem>
                                    <SelectItem value="health">Healthcare</SelectItem>
                                    <SelectItem value="education">Education</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="funding">Funding Goal (USDC)</Label>
                            <div className="relative">
                                <Input
                                    id="funding"
                                    type="number"
                                    value={fundingGoal}
                                    onChange={(e) => setFundingGoal(e.target.value)}
                                    placeholder="5000"
                                    className="pl-8"
                                />
                                <span className="absolute left-3 top-2.5 text-gray-400">$</span>
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe your project..." />
                        </div>
                    </div>
                )}

                {/* Step 2: Milestones */}
                {step === 2 && (
                    <div className="grid gap-4 py-4">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="text-sm font-medium">Project Milestones</h3>
                            <div className={`text-sm ${isMilestoneTotalValid ? 'text-green-600' : 'text-red-500'}`}>
                                Total: ${totalMilestoneAmount} / ${fundingGoal}
                            </div>
                        </div>

                        {milestones.map((milestone, index) => (
                            <div key={index} className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-900/50 space-y-3 relative">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="absolute top-2 right-2 hover:text-red-500"
                                    onClick={() => removeMilestone(index)}
                                    disabled={milestones.length === 1}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <Label className="text-xs">Milestone Title</Label>
                                        <Input
                                            value={milestone.title}
                                            onChange={(e) => updateMilestone(index, 'title', e.target.value)}
                                            placeholder="e.g. Buy Equipment"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <Label className="text-xs">Amount (USDC)</Label>
                                        <Input
                                            type="number"
                                            value={milestone.amount}
                                            onChange={(e) => updateMilestone(index, 'amount', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <Label className="text-xs">Description</Label>
                                    <Textarea
                                        value={milestone.description}
                                        onChange={(e) => updateMilestone(index, 'description', e.target.value)}
                                        className="h-16 resize-none"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <Label className="text-xs">Jobs Created</Label>
                                        <Input
                                            type="number"
                                            value={milestone.jobTarget}
                                            onChange={(e) => updateMilestone(index, 'jobTarget', e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <Label className="text-xs">Verification</Label>
                                        <Select value={milestone.verificationMethods} onValueChange={(val) => updateMilestone(index, 'verificationMethods', val)}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="photos">Photos/Video</SelectItem>
                                                <SelectItem value="receipts">Receipts/Invoices</SelectItem>
                                                <SelectItem value="gps">GPS Location</SelectItem>
                                                <SelectItem value="documents">Official Documents</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </div>
                        ))}

                        <Button variant="outline" onClick={addMilestone} className="w-full">
                            <Plus className="h-4 w-4 mr-2" /> Add Milestone
                        </Button>
                    </div>
                )}

                {/* Step 3: Success/Loading */}
                {step === 3 && (
                    <div className="py-8 text-center">
                        {isPending ? (
                            <div className="flex flex-col items-center">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
                                <h3 className="text-lg font-medium">Creating Project on Blockchain...</h3>
                                <p className="text-sm text-muted-foreground mt-2">Please confirm the transaction in your wallet.</p>
                            </div>
                        ) : hash ? (
                            <div className="flex flex-col items-center">
                                <div className="bg-green-100 text-green-600 rounded-full p-3 mb-4">
                                    <Check className="h-8 w-8" />
                                </div>
                                <h3 className="text-lg font-medium">Project Created Successfully!</h3>
                                <p className="text-sm text-muted-foreground mt-2 mb-4">Your project is now live on the Diaspora Investment Platform.</p>
                                <p className="text-xs text-muted-foreground break-all px-8">Tx: {hash}</p>
                            </div>
                        ) : error ? (
                            <div className="flex flex-col items-center">
                                <div className="bg-red-100 text-red-600 rounded-full p-3 mb-4">
                                    <AlertCircle className="h-8 w-8" />
                                </div>
                                <h3 className="text-lg font-medium">Failed to Create Project</h3>
                                <p className="text-sm text-red-500 mt-2">{error.message}</p>
                            </div>
                        ) : (
                            <div className="text-center">
                                <h3 className="text-lg font-medium mb-4">Ready to Submit?</h3>
                                <div className="bg-muted p-4 rounded-lg text-left text-sm space-y-2 mb-4">
                                    <p><strong>Title:</strong> {title}</p>
                                    <p><strong>Funding Goal:</strong> {fundingGoal} USDC</p>
                                    <p><strong>Milestones:</strong> {milestones.length}</p>
                                </div>
                                <p className="text-sm text-muted-foreground">This will create a smart contract entry for your project. Gas fees apply.</p>
                            </div>
                        )}
                    </div>
                )}

                <DialogFooter className="sm:justify-between">
                    {step > 1 && step < 3 && (
                        <Button variant="outline" onClick={() => setStep(step - 1)}>Back</Button>
                    )}

                    <div className="flex gap-2 justify-end w-full">
                        {step === 1 && (
                            <Button onClick={() => setStep(2)} disabled={!title || !fundingGoal || !description}>
                                Next: Milestones
                            </Button>
                        )}
                        {step === 2 && (
                            <Button
                                onClick={() => setStep(3)}
                                disabled={!isMilestoneTotalValid}
                            >
                                Review & Submit
                            </Button>
                        )}
                        {step === 3 && !hash && !isPending && (
                            <Button onClick={handleSubmit} disabled={!isConnected} className="w-full sm:w-auto">
                                {isConnected ? "Confirm & Create" : "Connect Wallet to Create"}
                            </Button>
                        )}
                        {hash && (
                            <Button onClick={onClose} className="w-full sm:w-auto">
                                Close
                            </Button>
                        )}
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
