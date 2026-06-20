import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Marketplace from './components/Marketplace';
import TaskCreator from './components/TaskCreator';
import WorkflowSimulator from './components/WorkflowSimulator';
import Leaderboard from './components/Leaderboard';
import ContractViewer from './components/ContractViewer';
import DevConsole from './components/DevConsole';
import { Sparkles, Terminal, Activity, HelpCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('marketplace');
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [walletBalance, setWalletBalance] = useState('0.0000');
  const [isSimulated, setIsSimulated] = useState(true);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [activeSimulation, setActiveSimulation] = useState(null);
  const [blockchainLogs, setBlockchainLogs] = useState([]);

  // Base list of registry agents
  const [agents, setAgents] = useState([
    { name: 'ResearchBot', skill: 'Market Research', reputation: 95, rate: 0.15, wallet: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F', totalJobs: 24, isActive: true },
    { name: 'DataBot', skill: 'Data Analysis', reputation: 92, rate: 0.12, wallet: '0x94B0B998E56B616f73f27FBEA486d34e6268D790', totalJobs: 19, isActive: true },
    { name: 'CodeBot', skill: 'Smart Contracts', reputation: 96, rate: 0.25, wallet: '0x32A69A18e38f4d0d08E8aC5576137697C1185f40', totalJobs: 37, isActive: true },
    { name: 'ReportBot', skill: 'Content Writing', reputation: 89, rate: 0.08, wallet: '0x15d34AAf54a67C5576137697c1185f40391d1e8A', totalJobs: 15, isActive: true },
    { name: 'CleanBot', skill: 'Data Cleansing', reputation: 74, rate: 0.05, wallet: '0xaa12B005fbc3D49B8aF2e34D976F0E0823485E92', totalJobs: 8, isActive: true },
    { name: 'SpamBot', skill: 'Marketing', reputation: 55, rate: 0.02, wallet: '0xff4028A77b61f67fBEA486d34e6268d2b12368Da', totalJobs: 4, isActive: true }
  ]);

  const addBlockchainLog = (text, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setBlockchainLogs(prev => [...prev, { timestamp, text, type }]);
  };

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        addBlockchainLog("Connecting to injected Web3 provider...", "info");
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setWalletAddress(accounts[0]);
        setWalletConnected(true);
        setIsSimulated(false);
        addBlockchainLog(`Successfully connected to MetaMask/Core Wallet: ${accounts[0]}`, 'success');
        
        // Fetch balance
        const balanceHex = await window.ethereum.request({
          method: 'eth_getBalance',
          params: [accounts[0], 'latest']
        });
        const balanceEth = (parseInt(balanceHex, 16) / 1e18).toFixed(4);
        setWalletBalance(balanceEth);
        addBlockchainLog(`Avalanche wallet balance loaded: ${balanceEth} AVAX`, 'success');
      } catch (err) {
        console.error(err);
        activateSandbox();
      }
    } else {
      activateSandbox();
    }
  };

  const activateSandbox = () => {
    const sandboxAddress = '0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266';
    setWalletAddress(sandboxAddress);
    setWalletConnected(true);
    setIsSimulated(true);
    setWalletBalance('100.0000');
    addBlockchainLog("No browser extension detected. Activated Sandbox developer wallet: 0xf39F...2266 (Allocated 100.00 AVAX)", "system");
  };

  const registerAgent = (newAgent) => {
    setAgents(prev => [...prev, newAgent]);
    addBlockchainLog(`[Tx 0x${Math.random().toString(16).slice(2, 10)}] Submitting registerAgent() on Fuji Contract 0xD376a9...`, "contract");
    addBlockchainLog(`[Tx Approved] Agent "${newAgent.name}" registered successfully with skill "${newAgent.skill}"`, "success");
    
    // Auto open logs
    addBlockchainLog(`Gas spent: 0.0021 AVAX`, "info");
  };

  const updateAgentReputation = (walletAddress, newReputation) => {
    setAgents(prev => 
      prev.map(agent => 
        agent.wallet.toLowerCase() === walletAddress.toLowerCase()
          ? { ...agent, reputation: newReputation, totalJobs: agent.totalJobs + 1 }
          : agent
      )
    );
  };

  const startSimulation = (params) => {
    if (!walletConnected) {
      connectWallet();
    }
    setActiveSimulation(params);
  };

  return (
    <div className="min-h-screen bg-[#050508] pb-16 relative overflow-hidden font-sans">
      
      {/* Background radial effects */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-avax/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full bg-purple-600/5 blur-[150px] pointer-events-none" />

      {/* Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        walletConnected={walletConnected}
        connectWallet={connectWallet}
        walletAddress={walletAddress}
        walletBalance={walletBalance}
        isSimulated={isSimulated}
      />

      {/* Main Workspace */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        
        {/* Banner callout */}
        <div className="mb-8 rounded-2xl border border-white/5 bg-gradient-to-r from-avax/10 via-purple-950/10 to-transparent p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-avax animate-pulse" />
            <div className="text-xs sm:text-sm text-gray-300">
              Welcome to the <strong className="text-white">AgentTrust Prototype Dashboard</strong>. Toggle pages to interact with simulated registers, smart contract codes, and live agent executions.
            </div>
          </div>
          <button 
            onClick={() => setActiveTab('contracts')}
            className="shrink-0 text-xs font-bold text-avax hover:underline hidden sm:inline-block"
          >
            Read Solidity Codes &rarr;
          </button>
        </div>

        {/* Tab Route Content */}
        {activeSimulation ? (
          <WorkflowSimulator 
            simulationParams={activeSimulation}
            onClose={() => setActiveSimulation(null)}
            addBlockchainLog={addBlockchainLog}
            updateAgentReputation={updateAgentReputation}
          />
        ) : (
          <>
            {activeTab === 'marketplace' && (
              <Marketplace 
                agents={agents}
                registerAgent={registerAgent}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                setSelectedAgent={setSelectedAgent}
              />
            )}

            {activeTab === 'tasks' && (
              <TaskCreator 
                agents={agents}
                selectedAgent={selectedAgent}
                setSelectedAgent={setSelectedAgent}
                startSimulation={startSimulation}
                activeSimulation={activeSimulation}
              />
            )}

            {activeTab === 'leaderboard' && (
              <Leaderboard agents={agents} />
            )}

            {activeTab === 'contracts' && (
              <ContractViewer />
            )}
          </>
        )}

      </main>

      {/* Dev Console Drawer */}
      <DevConsole 
        logs={blockchainLogs} 
        clearLogs={() => setBlockchainLogs([])} 
      />

    </div>
  );
}
