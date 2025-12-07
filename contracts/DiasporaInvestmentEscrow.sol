// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title DiasporaInvestmentEscrow
 * @dev Smart contract escrow for milestone-based investments in Sierra Leone youth projects
 * @notice Ensures transparent, traceable funding from diaspora investors to entrepreneurs
 */
contract DiasporaInvestmentEscrow {
    struct Milestone {
        string title;
        string description;
        uint256 amount; // Amount in USDC (6 decimals)
        uint256 jobTarget; // Number of jobs to be created
        bool completed;
        uint256 completedAt;
        string[] verificationMethods; // ["photos", "gps", "receipts", etc.]
    }

    struct Project {
        address entrepreneur;
        string title;
        uint256 totalFunding;
        uint256 fundedAmount;
        Milestone[] milestones;
        bool active;
        mapping(address => uint256) investorContributions;
        address[] investors;
    }

    struct Verification {
        string method; // "photos", "gps", "receipts", "certificates", etc.
        string ipfsHash; // IPFS hash of verification document
        uint256 timestamp;
        address verifier;
        bool approved;
    }

    // State variables
    mapping(uint256 => Project) public projects;
    mapping(uint256 => mapping(uint256 => Verification[])) public milestoneVerifications;
    mapping(address => bool) public verifiers; // Authorized verification entities

    address public admin;
    address public usdcToken; // USDC contract address
    uint256 public projectCount;

    // Events
    event ProjectCreated(uint256 indexed projectId, address indexed entrepreneur, string title);
    event InvestmentMade(uint256 indexed projectId, address indexed investor, uint256 amount);
    event MilestoneCompleted(uint256 indexed projectId, uint256 indexed milestoneId);
    event FundsReleased(uint256 indexed projectId, uint256 indexed milestoneId, uint256 amount);
    event VerificationSubmitted(uint256 indexed projectId, uint256 indexed milestoneId, string method, string ipfsHash);

    constructor(address _usdcToken) {
        admin = msg.sender;
        usdcToken = _usdcToken;
    }

    /**
     * @dev Create a new investment project with milestones
     */
    function createProject(
        string memory _title,
        uint256 _totalFunding,
        Milestone[] memory _milestones
    ) external returns (uint256) {
        require(_milestones.length > 0, "At least one milestone required");

        uint256 totalMilestoneAmount = 0;
        for (uint256 i = 0; i < _milestones.length; i++) {
            totalMilestoneAmount += _milestones[i].amount;
        }
        require(totalMilestoneAmount == _totalFunding, "Milestone amounts must equal total funding");

        projectCount++;
        Project storage project = projects[projectCount];
        project.entrepreneur = msg.sender;
        project.title = _title;
        project.totalFunding = _totalFunding;
        project.active = true;

        for (uint256 i = 0; i < _milestones.length; i++) {
            project.milestones.push(_milestones[i]);
        }

        emit ProjectCreated(projectCount, msg.sender, _title);
        return projectCount;
    }

    /**
     * @dev Invest in a project (transfer USDC to escrow)
     */
    function invest(uint256 _projectId, uint256 _amount) external {
        Project storage project = projects[_projectId];
        require(project.active, "Project not active");
        require(project.fundedAmount + _amount <= project.totalFunding, "Exceeds funding goal");

        // Transfer USDC from investor to contract
        require(IERC20(usdcToken).transferFrom(msg.sender, address(this), _amount), "USDC transfer failed");

        if (project.investorContributions[msg.sender] == 0) {
            project.investors.push(msg.sender);
        }
        project.investorContributions[msg.sender] += _amount;
        project.fundedAmount += _amount;

        emit InvestmentMade(_projectId, msg.sender, _amount);
    }

    /**
     * @dev Submit verification for milestone completion
     */
    function submitVerification(
        uint256 _projectId,
        uint256 _milestoneId,
        string memory _method,
        string memory _ipfsHash
    ) external {
        require(verifiers[msg.sender] || msg.sender == admin, "Not authorized to verify");

        milestoneVerifications[_projectId][_milestoneId].push(Verification({
            method: _method,
            ipfsHash: _ipfsHash,
            timestamp: block.timestamp,
            verifier: msg.sender,
            approved: false
        }));

        emit VerificationSubmitted(_projectId, _milestoneId, _method, _ipfsHash);
    }

    /**
     * @dev Approve milestone completion and release funds
     */
    function approveMilestone(uint256 _projectId, uint256 _milestoneId) external {
        require(msg.sender == admin, "Only admin can approve milestones");

        Project storage project = projects[_projectId];
        require(_milestoneId < project.milestones.length, "Invalid milestone");
        require(!project.milestones[_milestoneId].completed, "Milestone already completed");

        // Check if sufficient verifications exist
        Verification[] storage verifications = milestoneVerifications[_projectId][_milestoneId];
        uint256 approvedCount = 0;
        for (uint256 i = 0; i < verifications.length; i++) {
            if (verifications[i].approved) {
                approvedCount++;
            }
        }
        require(approvedCount >= 2, "Need at least 2 approved verifications");

        // Mark milestone as completed
        project.milestones[_milestoneId].completed = true;
        project.milestones[_milestoneId].completedAt = block.timestamp;

        // Release funds to entrepreneur
        uint256 amount = project.milestones[_milestoneId].amount;
        require(IERC20(usdcToken).transfer(project.entrepreneur, amount), "Fund release failed");

        emit MilestoneCompleted(_projectId, _milestoneId);
        emit FundsReleased(_projectId, _milestoneId, amount);
    }

    /**
     * @dev Get project details
     */
    function getProject(uint256 _projectId) external view returns (
        address entrepreneur,
        string memory title,
        uint256 totalFunding,
        uint256 fundedAmount,
        bool active,
        uint256 milestoneCount
    ) {
        Project storage project = projects[_projectId];
        return (
            project.entrepreneur,
            project.title,
            project.totalFunding,
            project.fundedAmount,
            project.active,
            project.milestones.length
        );
    }

    /**
     * @dev Get milestone details
     */
    function getMilestone(uint256 _projectId, uint256 _milestoneId) external view returns (
        string memory title,
        string memory description,
        uint256 amount,
        uint256 jobTarget,
        bool completed,
        uint256 completedAt,
        string[] memory verificationMethods
    ) {
        Milestone storage milestone = projects[_projectId].milestones[_milestoneId];
        return (
            milestone.title,
            milestone.description,
            milestone.amount,
            milestone.jobTarget,
            milestone.completed,
            milestone.completedAt,
            milestone.verificationMethods
        );
    }

    /**
     * @dev Add authorized verifier
     */
    function addVerifier(address _verifier) external {
        require(msg.sender == admin, "Only admin can add verifiers");
        verifiers[_verifier] = true;
    }
}

// ERC20 interface for USDC
interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
}