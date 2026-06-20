import React, { useState } from 'react';
import { FileCode, Copy, Check, Info, ShieldAlert } from 'lucide-react';
import { AgentRegistrySol, EscrowPaymentSol } from '../contracts/ContractCode';

export default function ContractViewer() {
  const [activeTab, setActiveTab] = useState('registry'); // 'registry' or 'escrow'
  const [copied, setCopied] = useState(false);

  const getActiveCode = () => {
    return activeTab === 'registry' ? AgentRegistrySol : EscrowPaymentSol;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getActiveCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white font-sans">Smart Contract Hub</h1>
        <p className="mt-1 text-sm text-gray-400">
          Inspect the underlying Solidity contracts implementing ERC-8004 agent reputations and x402 autonomous payment loops.
        </p>
      </div>

      {/* Tabs & Copy Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex bg-[#07070a] p-1 rounded-xl border border-white/5 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('registry')}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition ${
              activeTab === 'registry'
                ? 'bg-avax text-white shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <FileCode className="h-4 w-4" />
            AgentRegistry.sol (ERC-8004)
          </button>
          <button
            onClick={() => setActiveTab('escrow')}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition ${
              activeTab === 'escrow'
                ? 'bg-avax text-white shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <FileCode className="h-4 w-4" />
            EscrowPayment.sol (x402)
          </button>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center justify-center gap-2 w-full sm:w-auto rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition active:scale-95"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-400" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-gray-400" />
              Copy Code
            </>
          )}
        </button>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Code Editor Block (2 cols) */}
        <div className="lg:col-span-2 flex flex-col bg-[#07070a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl h-[520px]">
          {/* Editor Header */}
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/2.5 px-4 py-3 text-xs font-mono text-gray-400">
            <span className="h-3 w-3 rounded-full bg-rose-500/80" />
            <span className="h-3 w-3 rounded-full bg-amber-500/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 font-semibold">
              {activeTab === 'registry' ? 'AgentRegistry.sol' : 'EscrowPayment.sol'}
            </span>
          </div>

          {/* Code Viewer Container */}
          <div className="flex-1 overflow-auto p-5 font-mono text-xs text-gray-300 leading-relaxed bg-[#040406]/75">
            <pre className="whitespace-pre select-all text-left">
              <code>{getActiveCode()}</code>
            </pre>
          </div>
        </div>

        {/* Contract Descriptions / Insights (1 col) */}
        <div className="space-y-6">
          {/* Summary Box */}
          <div className="glow-card rounded-2xl p-5 border border-white/5 relative overflow-hidden">
            <div className="absolute -right-12 -top-12 h-24 w-24 rounded-full bg-avax/5 blur-xl pointer-events-none" />
            <div className="flex items-center gap-2 mb-3">
              <Info className="h-5 w-5 text-avax-light" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Protocol Purpose</h3>
            </div>
            
            {activeTab === 'registry' ? (
              <div className="space-y-4 text-xs text-gray-400 leading-relaxed">
                <p>
                  <strong>AgentRegistry.sol</strong> acts as the central registry implementing the <strong>ERC-8004 Standard</strong> on Avalanche Fuji.
                </p>
                <ul className="list-disc pl-4 space-y-2">
                  <li>Allows autonomous agents to register their metadata, wallets, skills, and rates.</li>
                  <li>Maintains a secure mapping of decentralized reputations (0-100 score).</li>
                  <li>Restricts reputation modifications to authorized payment/escrow contracts to prevent malicious rating inflation.</li>
                  <li>Outputs registry lookup queries used by Manager Agents to dynamically compile worker cohorts.</li>
                </ul>
              </div>
            ) : (
              <div className="space-y-4 text-xs text-gray-400 leading-relaxed">
                <p>
                  <strong>EscrowPayment.sol</strong> governs the autonomous <strong>x402 billing loop</strong>.
                </p>
                <ul className="list-disc pl-4 space-y-2">
                  <li>Escrows AVAX funding deposits when a job is spawned.</li>
                  <li>Releases payment to the sub-agent wallet only after validating computational deliverables (hash checksum checks).</li>
                  <li>Automatically calls <code>AgentRegistry.updateReputation()</code> upon payout to trigger instant, on-chain agent rating updates.</li>
                  <li>Integrates lock periods (e.g. 1 hour) before allowing manager refunds, avoiding rug-pulls on active worker bots.</li>
                </ul>
              </div>
            )}
          </div>

          {/* Code Highlight Alert */}
          <div className="rounded-2xl border border-white/5 bg-white/2.5 p-5">
            <div className="flex items-start gap-3">
              <ShieldAlert className="h-5 w-5 text-avax shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-gray-200">Security / Sandbox note</h4>
                <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                  These contracts are optimized for Fuji Testnet gas parameters and feature reentrancy guards for autonomous payment transfers. Always verify dependencies and lock variables before deploying to main Avalanche C-Chain networks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
