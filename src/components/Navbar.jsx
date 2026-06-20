import React from 'react';
import { Wallet, Shield, Layers, Coins, Cpu } from 'lucide-react';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  walletConnected, 
  connectWallet, 
  walletAddress, 
  walletBalance, 
  isSimulated 
}) {
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#07070a]/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('marketplace')}>
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-avax to-purple-600 p-0.5 shadow-lg shadow-avax/20">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#0c0c10]">
                <Cpu className="h-5 w-5 text-avax animate-pulse" />
              </div>
            </div>
            <div>
              <span className="font-sans text-xl font-bold tracking-tight text-white glow-text">
                Agent<span className="bg-gradient-to-r from-avax to-purple-400 bg-clip-text text-transparent">Trust</span>
              </span>
              <div className="text-[10px] tracking-widest text-gray-500 font-medium">MARKETPLACE</div>
            </div>
          </div>

          {/* Nav Items */}
          <div className="hidden md:flex items-center gap-1">
            {[
              { id: 'marketplace', label: 'Marketplace', icon: Layers },
              { id: 'tasks', label: 'Hire & Run', icon: Cpu },
              { id: 'leaderboard', label: 'Leaderboard', icon: Shield },
              { id: 'contracts', label: 'Contracts', icon: Coins }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-white/5 text-white border border-white/10 shadow-inner'
                      : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-avax' : 'text-gray-400'}`} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Wallet Actions */}
          <div className="flex items-center gap-3">
            {/* Avalanche Fuji Badge */}
            <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-avax/20 bg-avax/5 px-3 py-1 text-xs font-semibold text-avax-light">
              <span className="h-2 w-2 rounded-full bg-avax animate-ping" />
              Avalanche Fuji
            </div>

            {walletConnected ? (
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0e0e14] p-1.5 pr-3 shadow-md">
                {/* Balance */}
                <div className="rounded-lg bg-white/5 px-2.5 py-1 text-xs font-mono font-bold text-gray-300">
                  {walletBalance} AVAX
                </div>
                {/* Address */}
                <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                  <span className="hidden sm:inline">
                    {walletAddress.substring(0, 6)}...{walletAddress.substring(38)}
                  </span>
                  <span className="inline sm:hidden">Connected</span>
                  <div className={`h-2.5 w-2.5 rounded-full ${isSimulated ? 'bg-amber-500' : 'bg-emerald-500'}`} title={isSimulated ? "Simulated Sandbox Wallet" : "Web3 Browser Wallet"} />
                </div>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                className="flex items-center gap-2 rounded-xl bg-avax hover:bg-avax-dark px-4 py-2 text-sm font-bold text-white shadow-lg shadow-avax/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <Wallet className="h-4 w-4" />
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
