export const DIASPORA_ESCROW_ADDRESS = '0x1234567890123456789012345678901234567890' // Placeholders
export const USDC_ADDRESS = '0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238' // Sepolia USDC

export const DIASPORA_ABI = [
    {
        "inputs": [
            { "internalType": "uint256", "name": "_projectId", "type": "uint256" },
            { "internalType": "uint256", "name": "_amount", "type": "uint256" }
        ],
        "name": "invest",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            { "internalType": "string", "name": "_title", "type": "string" },
            { "internalType": "uint256", "name": "_totalFunding", "type": "uint256" },
            {
                "components": [
                    { "internalType": "string", "name": "title", "type": "string" },
                    { "internalType": "string", "name": "description", "type": "string" },
                    { "internalType": "uint256", "name": "amount", "type": "uint256" },
                    { "internalType": "uint256", "name": "jobTarget", "type": "uint256" },
                    { "internalType": "bool", "name": "completed", "type": "bool" },
                    { "internalType": "uint256", "name": "completedAt", "type": "uint256" },
                    { "internalType": "string[]", "name": "verificationMethods", "type": "string[]" }
                ],
                "internalType": "struct DiasporaInvestmentEscrow.Milestone[]",
                "name": "_milestones",
                "type": "tuple[]"
            }
        ],
        "name": "createProject",
        "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            { "internalType": "uint256", "name": "_projectId", "type": "uint256" }
        ],
        "name": "getProject",
        "outputs": [
            { "internalType": "address", "name": "entrepreneur", "type": "address" },
            { "internalType": "string", "name": "title", "type": "string" },
            { "internalType": "uint256", "name": "totalFunding", "type": "uint256" },
            { "internalType": "uint256", "name": "fundedAmount", "type": "uint256" },
            { "internalType": "bool", "name": "active", "type": "bool" },
            { "internalType": "uint256", "name": "milestoneCount", "type": "uint256" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            { "internalType": "address", "name": "investor", "type": "address" }
        ],
        "name": "getInvestmentsByInvestor",
        "outputs": [],
        "stateMutability": "view",
        "type": "function"
    }
] as const

export const ERC20_ABI = [
    {
        "inputs": [
            { "internalType": "address", "name": "spender", "type": "address" },
            { "internalType": "uint256", "name": "amount", "type": "uint256" }
        ],
        "name": "approve",
        "outputs": [{ "internalType": "bool", "name": "", "type": "bool" }],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "address", "name": "account", "type": "address" }],
        "name": "balanceOf",
        "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
        "stateMutability": "view",
        "type": "function"
    }
] as const
