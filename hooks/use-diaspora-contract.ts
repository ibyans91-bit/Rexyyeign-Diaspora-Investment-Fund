import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { DIASPORA_ABI, DIASPORA_ESCROW_ADDRESS, ERC20_ABI, USDC_ADDRESS } from '@/lib/contracts'

export function useDiasporaContract() {
    const { writeContract, data: hash, isPending, error } = useWriteContract()

    const invest = async (projectId: bigint, amount: bigint) => {
        writeContract({
            address: DIASPORA_ESCROW_ADDRESS,
            abi: DIASPORA_ABI,
            functionName: 'invest',
            args: [projectId, amount],
        })
    }

    const approveUSDC = (amount: bigint) => {
        writeContract({
            address: USDC_ADDRESS,
            abi: ERC20_ABI,
            functionName: 'approve',
            args: [DIASPORA_ESCROW_ADDRESS, amount],
        })
    }

    const createProject = (title: string, totalFunding: bigint, milestones: any[]) => {
        writeContract({
            address: DIASPORA_ESCROW_ADDRESS,
            abi: DIASPORA_ABI,
            functionName: 'createProject',
            args: [title, totalFunding, milestones],
        })
    }

    return { invest, approveUSDC, createProject, hash, isPending, error }
}

export function useProjectData(projectId: bigint) {
    return useReadContract({
        address: DIASPORA_ESCROW_ADDRESS,
        abi: DIASPORA_ABI,
        functionName: 'getProject',
        args: [projectId],
    })
}
