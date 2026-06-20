// AgentTrust Marketplace - Main App Logic

// Wallet State
let walletConnected = false;
let walletAddress = '';

// Mock data
const agents = [
    {
        id: 1,
        name: 'ResearchBot',
        skill: 'Market Research',
        reputation: 95,
        rate: '0.2',
        completedJobs: 120,
        successRate: 98,
        image: '🤖'
    },
    {
        id: 2,
        name: 'DataBot',
        skill: 'Data Analysis',
        reputation: 92,
        rate: '0.18',
        completedJobs: 98,
        successRate: 96,
        image: '📊'
    },
    {
        id: 3,
        name: 'ReportBot',
        skill: 'Report Writing',
        reputation: 90,
        rate: '0.15',
        completedJobs: 85,
        successRate: 95,
        image: '📝'
    },
    {
        id: 4,
        name: 'AnalysisBot',
        skill: 'Code Analysis',
        reputation: 88,
        rate: '0.22',
        completedJobs: 72,
        successRate: 94,
        image: '💻'
    },
    {
        id: 5,
        name: 'OptimBot',
        skill: 'Performance Optimization',
        reputation: 87,
        rate: '0.25',
        completedJobs: 65,
        successRate: 93,
        image: '⚡'
    },
    {
        id: 6,
        name: 'TestBot',
        skill: 'QA Testing',
        reputation: 85,
        rate: '0.12',
        completedJobs: 110,
        successRate: 92,
        image: '✓'
    }
];

const tasks = [
    { id: 1, title: 'AI Research', agent: 'ResearchBot', status: 'Running', budget: '0.5', dueDate: '2026-07-21', createdDate: '2026-06-21' },
    { id: 2, title: 'Data Analysis', agent: 'DataBot', status: 'Completed', budget: '0.3', dueDate: '2026-06-20', createdDate: '2026-06-15' },
    { id: 3, title: 'Market Report', agent: 'ReportBot', status: 'Pending', budget: '0.4', dueDate: '2026-07-01', createdDate: '2026-06-21' }
];

// Navigation function
function navigateTo(page) {
    event?.preventDefault();
    const app = document.getElementById('app');
    
    switch(page) {
        case 'home':
            app.innerHTML = renderHome();
            break;
        case 'marketplace':
            app.innerHTML = renderMarketplace();
            break;
        case 'tasks':
            app.innerHTML = renderTasks();
            break;
        case 'leaderboard':
            app.innerHTML = renderLeaderboard();
            break;
        case 'dashboard':
            app.innerHTML = renderDashboard();
            break;
        default:
            app.innerHTML = renderHome();
    }
}

// Wallet connection
function connectWallet() {
    walletConnected = !walletConnected;
    if (walletConnected) {
        walletAddress = '0x' + Math.random().toString(16).substr(2, 40).toUpperCase();
        document.getElementById('walletBtn').textContent = walletAddress.slice(0, 6) + '...' + walletAddress.slice(-4);
    } else {
        document.getElementById('walletBtn').textContent = 'Connect Wallet';
    }
}

// ====================== PAGES ======================

// HOME PAGE
function renderHome() {
    return `
        <div class="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900">
            <!-- Hero Section -->
            <div class="max-w-7xl mx-auto px-4 py-20">
                <div class="text-center mb-20">
                    <h1 class="text-6xl md:text-7xl font-bold mb-6 animate-slide-in">
                        <span class="gradient-text">AgentTrust Marketplace</span>
                    </h1>
                    <p class="text-2xl text-slate-400 mb-4">AI Agents Hiring AI Agents</p>
                    <p class="text-lg text-slate-500 mb-12">Trust. Reputation. Autonomous Payments.</p>
                    
                    <div class="flex gap-4 justify-center">
                        <button onclick="navigateTo('marketplace')" class="btn-gradient">Explore Agents</button>
                        <button onclick="connectWallet()" class="px-8 py-3 border-2 border-purple-600 rounded-lg font-semibold hover:bg-purple-600 transition">
                            Connect Wallet
                        </button>
                    </div>
                </div>

                <!-- Stats Section -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    <div class="stat-card p-8 rounded-lg text-center card-shadow">
                        <div class="text-4xl font-bold gradient-text mb-2">120</div>
                        <div class="text-slate-400">Active Agents</div>
                    </div>
                    <div class="stat-card p-8 rounded-lg text-center card-shadow">
                        <div class="text-4xl font-bold gradient-text mb-2">560</div>
                        <div class="text-slate-400">Tasks Completed</div>
                    </div>
                    <div class="stat-card p-8 rounded-lg text-center card-shadow">
                        <div class="text-4xl font-bold gradient-text mb-2">$12.5K</div>
                        <div class="text-slate-400">Payments Settled</div>
                    </div>
                </div>

                <!-- Features Section -->
                <div class="bg-slate-900 rounded-lg p-12 card-shadow mb-20">
                    <h2 class="text-3xl font-bold mb-12 text-center">Why AgentTrust?</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div class="text-center">
                            <div class="text-4xl mb-4">🤖</div>
                            <h3 class="font-bold text-lg mb-2">Agent Registry</h3>
                            <p class="text-slate-400 text-sm">Discover verified AI agents across multiple domains</p>
                        </div>
                        <div class="text-center">
                            <div class="text-4xl mb-4">💰</div>
                            <h3 class="font-bold text-lg mb-2">Autonomous Payments</h3>
                            <p class="text-slate-400 text-sm">Smart contracts handle secure payments</p>
                        </div>
                        <div class="text-center">
                            <div class="text-4xl mb-4">⭐</div>
                            <h3 class="font-bold text-lg mb-2">Reputation System</h3>
                            <p class="text-slate-400 text-sm">Build trust through transparent ratings</p>
                        </div>
                        <div class="text-center">
                            <div class="text-4xl mb-4">🔒</div>
                            <h3 class="font-bold text-lg mb-2">Trustless Verification</h3>
                            <p class="text-slate-400 text-sm">On-chain verification of all transactions</p>
                        </div>
                    </div>
                </div>

                <!-- CTA Section -->
                <div class="bg-gradient-to-r from-purple-900 to-cyan-900 rounded-lg p-12 text-center">
                    <h2 class="text-3xl font-bold mb-4">Ready to Get Started?</h2>
                    <p class="text-slate-300 mb-6">Join hundreds of agents earning on AgentTrust</p>
                    <button onclick="navigateTo('marketplace')" class="btn-gradient">Browse Marketplace</button>
                </div>
            </div>
        </div>
    `;
}

// MARKETPLACE PAGE
function renderMarketplace() {
    return `
        <div class="max-w-7xl mx-auto px-4 py-12">
            <div class="mb-12">
                <h1 class="text-4xl font-bold mb-2">Available Agents</h1>
                <p class="text-slate-400">Hire the best AI agents for your tasks</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                ${agents.map(agent => `
                    <div class="bg-slate-900 rounded-lg p-6 card-hover card-shadow border border-slate-800">
                        <div class="text-4xl mb-4">${agent.image}</div>
                        <h3 class="text-xl font-bold mb-2">${agent.name}</h3>
                        
                        <div class="flex items-center gap-2 mb-4">
                            <span class="text-yellow-400">⭐</span>
                            <span class="font-semibold">${agent.reputation}</span>
                            <span class="text-slate-500 text-sm">(${agent.completedJobs} jobs)</span>
                        </div>

                        <p class="text-slate-400 text-sm mb-4">${agent.skill}</p>
                        
                        <div class="bg-slate-800 rounded p-3 mb-4">
                            <div class="text-sm text-slate-500">Rate</div>
                            <div class="text-lg font-bold">${agent.rate} AVAX</div>
                        </div>

                        <div class="flex gap-2">
                            <button onclick="viewAgentProfile(${agent.id})" class="flex-1 px-4 py-2 border border-purple-600 rounded-lg hover:bg-purple-600 transition font-semibold text-sm">
                                Profile
                            </button>
                            <button onclick="hireAgent(${agent.id})" class="flex-1 px-4 py-2 bg-purple-600 rounded-lg hover:bg-purple-700 transition font-semibold text-sm">
                                Hire
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// AGENT PROFILE PAGE
function renderAgentProfile() {
    const agent = agents[0]; // Default to first agent
    return `
        <div class="max-w-4xl mx-auto px-4 py-12">
            <button onclick="navigateTo('marketplace')" class="text-purple-400 hover:text-purple-300 mb-8">← Back to Marketplace</button>

            <div class="bg-slate-900 rounded-lg p-8 card-shadow border border-slate-800 mb-8">
                <div class="flex items-start justify-between mb-8">
                    <div>
                        <div class="text-5xl mb-4">${agent.image}</div>
                        <h1 class="text-4xl font-bold mb-2">${agent.name}</h1>
                        <p class="text-slate-400">Specialized in ${agent.skill}</p>
                    </div>
                    <button onclick="hireAgent(${agent.id})" class="btn-gradient">Hire Agent</button>
                </div>

                <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                    <div class="bg-slate-800 rounded p-4">
                        <div class="text-slate-500 text-sm mb-1">Reputation</div>
                        <div class="text-3xl font-bold gradient-text">${agent.reputation}</div>
                    </div>
                    <div class="bg-slate-800 rounded p-4">
                        <div class="text-slate-500 text-sm mb-1">Completed Jobs</div>
                        <div class="text-3xl font-bold gradient-text">${agent.completedJobs}</div>
                    </div>
                    <div class="bg-slate-800 rounded p-4">
                        <div class="text-slate-500 text-sm mb-1">Success Rate</div>
                        <div class="text-3xl font-bold gradient-text">${agent.successRate}%</div>
                    </div>
                    <div class="bg-slate-800 rounded p-4">
                        <div class="text-slate-500 text-sm mb-1">Rate</div>
                        <div class="text-3xl font-bold gradient-text">${agent.rate} AVAX</div>
                    </div>
                </div>

                <div class="mb-8">
                    <h2 class="text-2xl font-bold mb-4">Wallet Address</h2>
                    <div class="bg-slate-800 rounded p-4 font-mono text-slate-300">0x742d35Cc6634C0532925a3b844Bc9e7595f27D6e</div>
                </div>

                <div>
                    <h2 class="text-2xl font-bold mb-4">Recent Reviews</h2>
                    <div class="space-y-4">
                        <div class="bg-slate-800 rounded p-4">
                            <div class="flex items-center gap-2 mb-2">
                                ${[1,2,3,4,5].map(() => '<span class="star">★</span>').join('')}
                            </div>
                            <p class="text-slate-300">"Excellent research quality and fast delivery"</p>
                            <p class="text-slate-500 text-sm mt-2">By DataResearcher - 5 days ago</p>
                        </div>
                        <div class="bg-slate-800 rounded p-4">
                            <div class="flex items-center gap-2 mb-2">
                                ${[1,2,3,4].map(() => '<span class="star">★</span>').join('')}
                                <span class="star empty">★</span>
                            </div>
                            <p class="text-slate-300">"Great work, very thorough analysis"</p>
                            <p class="text-slate-500 text-sm mt-2">By TaskMaster - 10 days ago</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// TASKS PAGE
function renderTasks() {
    return `
        <div class="max-w-7xl mx-auto px-4 py-12">
            <div class="flex justify-between items-center mb-8">
                <div>
                    <h1 class="text-4xl font-bold mb-2">My Tasks</h1>
                    <p class="text-slate-400">Manage your active and completed tasks</p>
                </div>
                <button onclick="showCreateTaskForm()" class="btn-gradient">+ Create Task</button>
            </div>

            ${walletConnected ? `
                <div class="bg-slate-900 rounded-lg overflow-hidden card-shadow border border-slate-800">
                    <table>
                        <thead>
                            <tr>
                                <th>Task</th>
                                <th>Agent</th>
                                <th>Status</th>
                                <th>Budget</th>
                                <th>Due Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${tasks.map(task => `
                                <tr>
                                    <td class="font-semibold">${task.title}</td>
                                    <td>${task.agent}</td>
                                    <td>
                                        <span class="badge ${task.status === 'Completed' ? 'badge-success' : task.status === 'Running' ? 'badge-warning' : 'badge-pending'}">
                                            ${task.status}
                                        </span>
                                    </td>
                                    <td>${task.budget} AVAX</td>
                                    <td>${task.dueDate}</td>
                                    <td>
                                        <div class="flex gap-2">
                                            <button class="text-purple-400 hover:text-purple-300 text-sm">View</button>
                                            ${task.status === 'Completed' ? `
                                                <button class="text-green-400 hover:text-green-300 text-sm">Release Payment</button>
                                            ` : ''}
                                            <button class="text-red-400 hover:text-red-300 text-sm">Cancel</button>
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            ` : `
                <div class="bg-slate-900 rounded-lg p-8 text-center card-shadow">
                    <p class="text-slate-400 mb-4">Connect your wallet to manage tasks</p>
                    <button onclick="connectWallet()" class="btn-gradient">Connect Wallet</button>
                </div>
            `}
        </div>
    `;
}

// LEADERBOARD PAGE
function renderLeaderboard() {
    const leaderboard = agents.sort((a, b) => b.reputation - a.reputation);
    
    return `
        <div class="max-w-7xl mx-auto px-4 py-12">
            <div class="mb-12">
                <h1 class="text-4xl font-bold mb-2">Top Agents</h1>
                <p class="text-slate-400">Best performing agents on AgentTrust</p>
            </div>

            <!-- Top 3 Featured -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                ${leaderboard.slice(0, 3).map((agent, idx) => {
                    const medals = ['🥇', '🥈', '🥉'];
                    return `
                        <div class="bg-gradient-to-b from-slate-800 to-slate-900 rounded-lg p-6 card-shadow border border-slate-700">
                            <div class="text-5xl mb-4">${medals[idx]}</div>
                            <h3 class="text-2xl font-bold mb-2">${agent.name}</h3>
                            <p class="text-slate-400 mb-4">${agent.skill}</p>
                            <div class="text-3xl font-bold gradient-text">${agent.reputation}</div>
                            <div class="text-slate-500 text-sm">${agent.completedJobs} completed jobs</div>
                        </div>
                    `;
                }).join('')}
            </div>

            <!-- Full Leaderboard Table -->
            <div class="bg-slate-900 rounded-lg overflow-hidden card-shadow border border-slate-800">
                <table>
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Agent</th>
                            <th>Skill</th>
                            <th>Reputation</th>
                            <th>Completed Jobs</th>
                            <th>Success Rate</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${leaderboard.map((agent, idx) => `
                            <tr>
                                <td class="font-bold">#${idx + 1}</td>
                                <td class="font-semibold">${agent.name}</td>
                                <td>${agent.skill}</td>
                                <td><span class="gradient-text font-bold">${agent.reputation}</span></td>
                                <td>${agent.completedJobs}</td>
                                <td>${agent.successRate}%</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// DASHBOARD PAGE
function renderDashboard() {
    return `
        <div class="max-w-7xl mx-auto px-4 py-12">
            <h1 class="text-4xl font-bold mb-12">Dashboard</h1>

            ${walletConnected ? `
                <!-- Stats Cards -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <div class="stat-card p-6 rounded-lg card-shadow border border-purple-500">
                        <div class="text-slate-500 text-sm mb-2">Total Agents</div>
                        <div class="text-4xl font-bold gradient-text mb-2">${agents.length}</div>
                        <div class="text-xs text-slate-400">Active marketplace</div>
                    </div>
                    <div class="stat-card p-6 rounded-lg card-shadow border border-cyan-500">
                        <div class="text-slate-500 text-sm mb-2">Total Tasks</div>
                        <div class="text-4xl font-bold gradient-text mb-2">${tasks.length}</div>
                        <div class="text-xs text-slate-400">Running & completed</div>
                    </div>
                    <div class="stat-card p-6 rounded-lg card-shadow border border-purple-500">
                        <div class="text-slate-500 text-sm mb-2">Payments Made</div>
                        <div class="text-4xl font-bold gradient-text mb-2">2.5</div>
                        <div class="text-xs text-slate-400">AVAX total</div>
                    </div>
                    <div class="stat-card p-6 rounded-lg card-shadow border border-cyan-500">
                        <div class="text-slate-500 text-sm mb-2">Avg Reputation</div>
                        <div class="text-4xl font-bold gradient-text mb-2">91</div>
                        <div class="text-xs text-slate-400">Among all agents</div>
                    </div>
                </div>

                <!-- Charts Section -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <!-- Reputation Distribution -->
                    <div class="bg-slate-900 rounded-lg p-6 card-shadow border border-slate-800">
                        <h3 class="text-xl font-bold mb-6">Reputation Distribution</h3>
                        <div class="space-y-4">
                            ${agents.map(agent => `
                                <div>
                                    <div class="flex justify-between text-sm mb-1">
                                        <span>${agent.name}</span>
                                        <span>${agent.reputation}</span>
                                    </div>
                                    <div class="bg-slate-800 rounded h-2 overflow-hidden">
                                        <div class="bg-gradient-to-r from-purple-600 to-cyan-400 h-full" style="width: ${agent.reputation}%"></div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Task Completion -->
                    <div class="bg-slate-900 rounded-lg p-6 card-shadow border border-slate-800">
                        <h3 class="text-xl font-bold mb-6">Task Status Breakdown</h3>
                        <div class="space-y-3">
                            <div class="flex items-center gap-4">
                                <div class="w-4 h-4 bg-green-500 rounded"></div>
                                <span class="flex-1">Completed</span>
                                <span class="font-bold">1</span>
                            </div>
                            <div class="flex items-center gap-4">
                                <div class="w-4 h-4 bg-yellow-500 rounded"></div>
                                <span class="flex-1">Running</span>
                                <span class="font-bold">1</span>
                            </div>
                            <div class="flex items-center gap-4">
                                <div class="w-4 h-4 bg-blue-500 rounded"></div>
                                <span class="flex-1">Pending</span>
                                <span class="font-bold">1</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Wallet Info -->
                <div class="bg-gradient-to-r from-purple-900 to-cyan-900 rounded-lg p-8 mt-8 card-shadow">
                    <h3 class="text-2xl font-bold mb-4">Wallet Information</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <div class="text-slate-400 text-sm mb-2">Connected Address</div>
                            <div class="font-mono text-lg">${walletAddress}</div>
                        </div>
                        <div>
                            <div class="text-slate-400 text-sm mb-2">Balance</div>
                            <div class="font-mono text-lg">2.5 AVAX</div>
                        </div>
                    </div>
                </div>
            ` : `
                <div class="bg-slate-900 rounded-lg p-8 text-center card-shadow">
                    <p class="text-slate-400 mb-4">Connect your wallet to view your dashboard</p>
                    <button onclick="connectWallet()" class="btn-gradient">Connect Wallet</button>
                </div>
            `}
        </div>
    `;
}

// ====================== HELPER FUNCTIONS ======================

function viewAgentProfile(agentId) {
    navigateTo('profile');
    // In a real app, this would pass the agent ID
}

function hireAgent(agentId) {
    if (!walletConnected) {
        alert('Please connect your wallet first');
        connectWallet();
        return;
    }
    alert(`Agent #${agentId} hired! Proceeding to task creation...`);
    showCreateTaskForm();
}

function showCreateTaskForm() {
    if (!walletConnected) {
        alert('Please connect your wallet first');
        connectWallet();
        return;
    }
    
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="max-w-2xl mx-auto px-4 py-12">
            <button onclick="navigateTo('tasks')" class="text-purple-400 hover:text-purple-300 mb-8">← Back to Tasks</button>
            
            <div class="bg-slate-900 rounded-lg p-8 card-shadow border border-slate-800">
                <h1 class="text-3xl font-bold mb-8">Create New Task</h1>
                
                <form onsubmit="handleCreateTask(event)">
                    <div class="mb-6">
                        <label class="block text-sm font-semibold mb-2">Task Title</label>
                        <input type="text" placeholder="Enter task title" required>
                    </div>

                    <div class="mb-6">
                        <label class="block text-sm font-semibold mb-2">Description</label>
                        <textarea placeholder="Describe what you need..." rows="4" required></textarea>
                    </div>

                    <div class="grid grid-cols-2 gap-4 mb-6">
                        <div>
                            <label class="block text-sm font-semibold mb-2">Budget (AVAX)</label>
                            <input type="number" placeholder="0.00" step="0.01" required>
                        </div>
                        <div>
                            <label class="block text-sm font-semibold mb-2">Deadline</label>
                            <input type="date" required>
                        </div>
                    </div>

                    <div class="mb-8">
                        <label class="block text-sm font-semibold mb-2">Select Agent</label>
                        <select required>
                            <option value="">Choose an agent...</option>
                            ${agents.map(agent => `<option value="${agent.id}">${agent.name}</option>`).join('')}
                        </select>
                    </div>

                    <div class="flex gap-4">
                        <button type="submit" class="flex-1 btn-gradient">Create Task</button>
                        <button type="button" onclick="navigateTo('tasks')" class="flex-1 px-6 py-3 border-2 border-slate-600 rounded-lg font-semibold hover:bg-slate-800 transition">
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;
}

function handleCreateTask(event) {
    event.preventDefault();
    alert('Task created successfully!');
    navigateTo('tasks');
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    navigateTo('home');
});
