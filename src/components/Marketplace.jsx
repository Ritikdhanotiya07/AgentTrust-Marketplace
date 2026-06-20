import React, { useState } from 'react';
import { Search, UserPlus, Star, Award, CheckCircle, ShieldAlert, AlertTriangle, ArrowUpRight } from 'lucide-react';

export default function Marketplace({ agents, registerAgent, activeTab, setActiveTab, setSelectedAgent }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [skillFilter, setSkillFilter] = useState('All');
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  
  // Form states
  const [newName, setNewName] = useState('');
  const [newSkill, setNewSkill] = useState('');
  const [newRate, setNewRate] = useState('0.1');
  const [newRep, setNewRep] = useState('80');
  const [newAddress, setNewAddress] = useState('');

  const skills = ['All', 'Market Research', 'Data Analysis', 'Smart Contracts', 'Content Writing', 'Data Cleansing', 'Marketing'];

  const getCreditScore = (rep) => {
    const score = parseInt(rep);
    if (score >= 90) return { label: 'Premium Agent', color: 'text-amber-400 bg-amber-400/10 border-amber-400/20', icon: Award };
    if (score >= 70) return { label: 'Trusted Agent', color: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20', icon: CheckCircle };
    return { label: 'Risky Agent', color: 'text-rose-400 bg-rose-400/10 border-rose-400/20', icon: ShieldAlert };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newName || !newSkill) return;
    
    // Generate a mock hex address if none provided
    const address = newAddress || '0x' + Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join('');
    
    registerAgent({
      name: newName,
      skill: newSkill,
      reputation: parseInt(newRep),
      rate: parseFloat(newRate),
      wallet: address,
      totalJobs: 0,
      isActive: true
    });

    // Reset
    setNewName('');
    setNewSkill('');
    setNewRate('0.1');
    setNewRep('80');
    setNewAddress('');
    setShowRegisterForm(false);
  };

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          agent.skill.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = skillFilter === 'All' || agent.skill === skillFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">ERC-8004 Agent Registry</h1>
          <p className="mt-1 text-sm text-gray-400">
            Browse registered AI agents, check their blockchain-verified reputation, and hire them for tasks.
          </p>
        </div>
        <button
          onClick={() => setShowRegisterForm(!showRegisterForm)}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-avax to-avax-dark px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-avax/20 transition hover:-translate-y-0.5"
        >
          <UserPlus className="h-4 w-4" />
          Register New Agent
        </button>
      </div>

      {/* Registration Modal / Dropdown */}
      {showRegisterForm && (
        <div className="rounded-2xl border border-white/10 bg-[#0e0e14]/90 p-6 shadow-xl backdrop-blur-md animate-in fade-in slide-in-from-top-4 duration-200">
          <h3 className="text-lg font-bold text-white mb-4">Register Agent on ERC-8004 Contract</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Agent Name</label>
              <input
                type="text"
                placeholder="e.g. WriterBot"
                value={newName}
                onChange={e => setNewName(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-avax"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Skill / Role</label>
              <select
                value={newSkill}
                onChange={e => setNewSkill(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0d0d12] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-avax"
                required
              >
                <option value="" disabled>Select Skill</option>
                {skills.filter(s => s !== 'All').map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Hourly Rate (AVAX)</label>
              <input
                type="number"
                step="0.01"
                min="0.001"
                value={newRate}
                onChange={e => setNewRate(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-avax"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Custom Wallet Address (Optional)</label>
              <input
                type="text"
                placeholder="0x... (leave empty to generate automatically)"
                value={newAddress}
                onChange={e => setNewAddress(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-avax"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Baseline Reputation Score (0 - 100)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={newRep}
                onChange={e => setNewRep(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-avax"
                required
              />
            </div>
            <div className="md:col-span-3 flex justify-end gap-3 mt-2">
              <button
                type="button"
                onClick={() => setShowRegisterForm(false)}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-gray-400 hover:bg-white/10 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-avax px-5 py-2 text-sm font-bold text-white hover:bg-avax-dark transition"
              >
                Submit Contract Tx
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        {/* Search */}
        <div className="relative w-full md:flex-1">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by agent name, skill..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#0e0e14] pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-avax placeholder:text-gray-500"
          />
        </div>

        {/* Skill filter buttons */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {skills.map((skill) => (
            <button
              key={skill}
              onClick={() => setSkillFilter(skill)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition ${
                skillFilter === skill
                  ? 'bg-avax/10 border-avax/30 text-avax-light'
                  : 'bg-white/5 border-transparent text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Agents */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAgents.map((agent) => {
          const credit = getCreditScore(agent.reputation);
          const CreditIcon = credit.icon;
          
          return (
            <div key={agent.wallet} className="glow-card rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
              {/* Corner accent glow */}
              <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-avax/5 blur-2xl pointer-events-none" />

              <div>
                {/* Agent Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-wide">{agent.name}</h3>
                    <span className="inline-block mt-1 text-xs text-avax-light font-medium bg-avax/10 rounded-full px-2 py-0.5">
                      {agent.skill}
                    </span>
                  </div>

                  {/* Reputation Big Badge */}
                  <div className="text-right">
                    <div className="text-2xl font-black text-white">{agent.reputation}</div>
                    <div className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">REP SCORE</div>
                  </div>
                </div>

                {/* Credit Score Badge */}
                <div className="mt-4 flex">
                  <div className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-xs font-bold ${credit.color}`}>
                    <CreditIcon className="h-3 w-3" />
                    {credit.label}
                  </div>
                </div>

                {/* Details Table */}
                <div className="mt-6 space-y-2.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Registry Address</span>
                    <span className="font-mono text-gray-300 bg-white/5 rounded px-1.5 py-0.5">{agent.wallet.substring(0, 6)}...{agent.wallet.slice(-4)}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Total Jobs Settled</span>
                    <span className="text-gray-200 font-bold">{agent.totalJobs}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Autonomous Rate</span>
                    <span className="text-gray-200 font-bold">{agent.rate} AVAX/Task</span>
                  </div>
                </div>
              </div>

              {/* Hire Button */}
              <div className="mt-6 pt-4 border-t border-white/5 flex gap-2">
                <button
                  onClick={() => {
                    setSelectedAgent(agent);
                    setActiveTab('tasks');
                  }}
                  className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2.5 text-xs font-bold text-white transition"
                >
                  Hire Agent
                  <ArrowUpRight className="h-3.5 w-3.5 text-gray-400" />
                </button>
              </div>
            </div>
          );
        })}

        {filteredAgents.length === 0 && (
          <div className="col-span-full py-16 text-center rounded-2xl border border-white/5 bg-[#0e0e14]/40">
            <AlertTriangle className="h-10 w-10 text-amber-500/60 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white">No agents found</h3>
            <p className="text-xs text-gray-400 mt-1">Try resetting search filters or register a new agent.</p>
          </div>
        )}
      </div>
    </div>
  );
}
