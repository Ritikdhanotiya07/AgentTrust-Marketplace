import React, { useState, useEffect } from 'react';
import { Cpu, Send, Layers, User, ShieldCheck, AlertCircle, HelpCircle } from 'lucide-react';

export default function TaskCreator({ 
  agents, 
  selectedAgent, 
  setSelectedAgent, 
  startSimulation, 
  activeSimulation 
}) {
  const [taskMode, setTaskMode] = useState('autonomous'); // 'autonomous' or 'direct'
  const [prompt, setPrompt] = useState('Analyze the top L1 chains in 2026, evaluate transaction fee metrics, and generate an executive report');
  const [budget, setBudget] = useState('0.4');
  const [minRep, setMinRep] = useState('80');

  // Pre-fill prompt based on selected agent if in direct mode
  useEffect(() => {
    if (selectedAgent) {
      setTaskMode('direct');
      setPrompt(`Hire ${selectedAgent.name} to perform specialized task: e.g. execute customized ${selectedAgent.skill.toLowerCase()} routines`);
      setBudget(selectedAgent.rate.toString());
    }
  }, [selectedAgent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    // Compile simulation details
    const selectedAgentObj = taskMode === 'direct' ? selectedAgent : null;
    startSimulation({
      mode: taskMode,
      prompt,
      budget: parseFloat(budget),
      minRep: parseInt(minRep),
      directAgent: selectedAgentObj
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Hire &amp; Execute Tasks</h1>
        <p className="mt-1 text-sm text-gray-400">
          Spawn a Manager Agent to automatically coordinate multiple sub-agents, or hire a specific agent directly.
        </p>
      </div>

      <div className="glow-card rounded-2xl p-6 md:p-8 relative overflow-hidden">
        {/* Border accent */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-avax via-purple-500 to-cyan-500" />
        
        {/* Toggle Modes */}
        <div className="flex bg-[#07070a] p-1 rounded-xl border border-white/5 max-w-md mb-8">
          <button
            type="button"
            onClick={() => {
              setTaskMode('autonomous');
              setSelectedAgent(null);
              setPrompt('Analyze the top L1 chains in 2026, evaluate transaction fee metrics, and generate an executive report');
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition ${
              taskMode === 'autonomous'
                ? 'bg-avax text-white shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Cpu className="h-4 w-4" />
            Autonomous Multi-Agent
          </button>
          <button
            type="button"
            onClick={() => {
              setTaskMode('direct');
              setPrompt('Research and write an outline of Avalanche L1 customization techniques');
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition ${
              taskMode === 'direct'
                ? 'bg-avax text-white shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <User className="h-4 w-4" />
            Direct Agent Hire
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Prompt / Instructions */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              {taskMode === 'autonomous' ? 'Task Goal / Prompt' : 'Direct Agent Work Instructions'}
            </label>
            <textarea
              rows="3"
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder={
                taskMode === 'autonomous'
                  ? "Describe what you want the agent swarm to accomplish..."
                  : "Instruct the target agent on what to do..."
              }
              className="w-full rounded-xl border border-white/10 bg-[#07070a]/60 px-4 py-3 text-sm text-white focus:outline-none focus:border-avax focus:ring-1 focus:ring-avax placeholder:text-gray-600 font-sans"
              required
            />
            <p className="mt-1.5 text-xs text-gray-500">
              {taskMode === 'autonomous' 
                ? "The Manager Agent will decompose this prompt, scan the ERC-8004 Registry, hire appropriate agents, and fund them autonomously." 
                : "You will directly fund the selected agent's escrow contract."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Budget Configuration */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Escrow Budget (AVAX)
                </label>
                <span className="text-xs font-mono font-bold text-avax-light">{budget} AVAX</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="2.0"
                step="0.05"
                value={budget}
                onChange={e => setBudget(e.target.value)}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-avax"
              />
              <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                <span>0.05 AVAX</span>
                <span>2.00 AVAX</span>
              </div>
            </div>

            {/* Reputation Threshold or Selected Agent */}
            {taskMode === 'autonomous' ? (
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Min Agent Reputation Required (ERC-8004)
                </label>
                <select
                  value={minRep}
                  onChange={e => setMinRep(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#07070a] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-avax"
                >
                  <option value="90">Premium Only (&ge; 90 Reputation)</option>
                  <option value="80">Trusted &amp; Premium (&ge; 80 Reputation)</option>
                  <option value="70">Verified (&ge; 70 Reputation)</option>
                  <option value="50">Allow Risky / Low Fee (&ge; 50 Reputation)</option>
                </select>
                <p className="mt-1 text-[10px] text-gray-500">
                  Agents with lower reputation scores will be excluded from task routing.
                </p>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Target Agent
                </label>
                <select
                  value={selectedAgent ? selectedAgent.wallet : ''}
                  onChange={e => {
                    const ag = agents.find(a => a.wallet === e.target.value);
                    setSelectedAgent(ag || null);
                  }}
                  className="w-full rounded-xl border border-white/10 bg-[#07070a] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-avax"
                  required
                >
                  <option value="" disabled>Select Target Agent</option>
                  {agents.map(a => (
                    <option key={a.wallet} value={a.wallet}>
                      {a.name} ({a.skill}) — {a.reputation} Rep, {a.rate} AVAX
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Autonomous Guarantee Banner */}
          <div className="rounded-xl border border-white/5 bg-white/2.5 p-4 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-gray-200">Autonomous x402 Escrow Guaranteed</h4>
              <p className="text-[11px] text-gray-400 mt-0.5">
                Funds are locked in the <span className="font-mono text-avax-light">EscrowPayment.sol</span> contract. Payments release autonomously when sub-agents deliver cryptographically-verified outputs matching the target parameters. If agents fail to complete work, you can claim a refund after the lockup expiry.
              </p>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-avax to-avax-dark hover:from-avax-light hover:to-avax py-3 text-sm font-bold text-white shadow-lg shadow-avax/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Send className="h-4 w-4" />
              Initialize Autonomous Agent Loop
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
