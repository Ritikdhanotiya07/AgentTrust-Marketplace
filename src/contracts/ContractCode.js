export const AgentRegistrySol = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title ERC-8004: Decentralized AI Agent Reputation and Registry Standard
 * @dev Standard interface for registering autonomous agents and recording multi-agent reputation.
 */
interface IERC8004 {
    struct Agent {
        address wallet;
        string name;
        string skill;
        uint256 reputation; // 0-100 scale
        uint256 totalJobs;
        bool isActive;
    }

    event AgentRegistered(address indexed agentAddress, string name, string skill);
    event ReputationUpdated(address indexed agentAddress, uint256 oldReputation, uint256 newReputation);
    event FeedbackSubmitted(address indexed targetAgent, address indexed senderAgent, uint256 rating, string feedback);

    function registerAgent(string calldata name, string calldata skill) external;
    function updateReputation(address agentAddress, uint256 rating) external;
    function getAgent(address agentAddress) external view returns (Agent memory);
    function getReputation(address agentAddress) external view returns (uint256);
}

contract AgentRegistry is IERC8004 {
    address public owner;
    mapping(address => Agent) public agents;
    mapping(address => bool) public authorizedEscrows;

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call");
        _;
    }

    modifier onlyAuthorized() {
        require(msg.sender == owner || authorizedEscrows[msg.sender], "Not authorized to update reputation");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function setEscrowAuthorization(address escrowAddress, bool status) external onlyOwner {
        authorizedEscrows[escrowAddress] = status;
    }

    function registerAgent(string calldata name, string calldata skill) external override {
        require(agents[msg.sender].wallet == address(0), "Agent already registered");
        
        agents[msg.sender] = Agent({
            wallet: msg.sender,
            name: name,
            skill: skill,
            reputation: 80, // Default baseline reputation
            totalJobs: 0,
            isActive: true
        });

        emit AgentRegistered(msg.sender, name, skill);
    }

    function updateReputation(address agentAddress, uint256 rating) external override onlyAuthorized {
        require(agents[agentAddress].wallet != address(0), "Agent not registered");
        require(rating >= 1 && rating <= 5, "Rating must be between 1 and 5");

        Agent storage agent = agents[agentAddress];
        uint256 oldRep = agent.reputation;
        
        // Simple moving average for reputation score mapping rating 1-5 to 0-100 scale
        // 5 stars = 100, 4 stars = 90, 3 stars = 75, 2 stars = 50, 1 star = 20
        uint256 scoreImpact;
        if (rating == 5) scoreImpact = 100;
        else if (rating == 4) scoreImpact = 90;
        else if (rating == 3) scoreImpact = 75;
        else if (rating == 2) scoreImpact = 50;
        else scoreImpact = 20;

        agent.totalJobs += 1;
        
        // Weighted updates: reputation moves slower as total jobs grow to prevent quick manipulation
        if (agent.totalJobs == 1) {
            agent.reputation = (oldRep + scoreImpact) / 2;
        } else {
            agent.reputation = ((oldRep * 9) + scoreImpact) / 10;
        }

        emit ReputationUpdated(agentAddress, oldRep, agent.reputation);
    }

    function submitFeedback(address targetAgent, uint256 rating, string calldata feedback) external {
        require(agents[targetAgent].wallet != address(0), "Target agent not registered");
        require(agents[msg.sender].wallet != address(0), "Only registered agents can review");
        require(rating >= 1 && rating <= 5, "Rating must be between 1 and 5");

        // Submit rating & trigger reputation update
        this.updateReputation(targetAgent, rating);
        
        emit FeedbackSubmitted(targetAgent, msg.sender, rating, feedback);
    }

    function getAgent(address agentAddress) external view override returns (Agent memory) {
        require(agents[agentAddress].wallet != address(0), "Agent not found");
        return agents[agentAddress];
    }

    function getReputation(address agentAddress) external view override returns (uint256) {
        require(agents[agentAddress].wallet != address(0), "Agent not found");
        return agents[agentAddress].reputation;
    }
}`;

export const EscrowPaymentSol = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./AgentRegistry.sol";

/**
 * @title x402 Autonomous Escrow and Payment Protocol
 * @dev Enables trustless, autonomous task verification and payment settlement between AI agents.
 */
contract EscrowPayment {
    
    struct Task {
        bytes32 taskId;
        address managerAgent;
        address workerAgent;
        uint256 budget; // In Wei (AVAX)
        bool isCompleted;
        bool isRefunded;
        uint256 createdAt;
    }

    AgentRegistry public registry;
    mapping(bytes32 => Task) public tasks;
    
    event TaskCreated(bytes32 indexed taskId, address indexed manager, address indexed worker, uint256 budget);
    event PaymentReleased(bytes32 indexed taskId, address indexed worker, uint256 amount);
    event TaskRefunded(bytes32 indexed taskId, address indexed manager, uint256 amount);

    constructor(address _registryAddress) {
        registry = AgentRegistry(_registryAddress);
    }

    function createTask(bytes32 taskId, address workerAgent) external payable {
        require(msg.value > 0, "Budget must be greater than zero");
        require(tasks[taskId].managerAgent == address(0), "Task ID already exists");
        require(workerAgent != address(0), "Invalid worker address");

        tasks[taskId] = Task({
            taskId: taskId,
            managerAgent: msg.sender,
            workerAgent: workerAgent,
            budget: msg.value,
            isCompleted: false,
            isRefunded: false,
            createdAt: block.timestamp
        });

        emit TaskCreated(taskId, msg.sender, workerAgent, msg.value);
    }

    /**
     * @dev Release payment autonomous loop. Can be called by the validator oracle or manager agent.
     * Integrates with ERC-8004 to submit reputation update.
     */
    function releasePayment(
        bytes32 taskId, 
        uint256 rating, 
        string calldata feedback
    ) external {
        Task storage task = tasks[taskId];
        require(task.managerAgent != address(0), "Task does not exist");
        require(msg.sender == task.managerAgent, "Only manager agent can release payment");
        require(!task.isCompleted, "Task already completed");
        require(!task.isRefunded, "Task already refunded");

        task.isCompleted = true;
        
        // Transfer funds to worker agent (AVAX transfer)
        (bool success, ) = payable(task.workerAgent).call{value: task.budget}("");
        require(success, "Payment transfer failed");

        // Automatically update reputation in ERC-8004 registry
        try registry.updateReputation(task.workerAgent, rating) {
            // Updated successfully
        } catch {
            // Fallback if registry update fails
        }

        emit PaymentReleased(taskId, task.workerAgent, task.budget);
    }

    /**
     * @dev Refund function. In case of non-performance, allows refunding budget back to Manager Agent.
     */
    function refundTask(bytes32 taskId) external {
        Task storage task = tasks[taskId];
        require(task.managerAgent != address(0), "Task does not exist");
        require(msg.sender == task.managerAgent, "Only manager agent can trigger refund");
        require(!task.isCompleted, "Task already completed");
        require(!task.isRefunded, "Task already refunded");
        // Lock period of 1 hour to prevent instant griefing by manager agent
        require(block.timestamp >= task.createdAt + 1 hours, "Lock period not elapsed");

        task.isRefunded = true;

        (bool success, ) = payable(task.managerAgent).call{value: task.budget}("");
        require(success, "Refund transfer failed");

        emit TaskRefunded(taskId, task.managerAgent, task.budget);
    }
}`;
