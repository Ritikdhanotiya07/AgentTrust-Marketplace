import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, CheckCircle, Terminal, HelpCircle, Loader2, Sparkles, Star } from 'lucide-react';

export default function WorkflowSimulator({ 
  simulationParams, 
  onClose, 
  addBlockchainLog,
  updateAgentReputation 
}) {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [logs, setLogs] = useState([]);
  const [simulationEnded, setSimulationEnded] = useState(false);
  const terminalEndRef = useRef(null);

  // Simulation steps configuration
  const steps = [
    { id: 'decomposing', title: 'Task Decomposition', desc: 'Manager Agent parses prompt and plans pipeline' },
    { id: 'registry_query', title: 'ERC-8004 Matching', desc: 'Queries Registry to identify top reputation agents' },
    { id: 'escrow_lock', title: 'x402 Escrow Deployment', desc: 'Locks task funds in smart contract escrow' },
    { id: 'processing', title: 'Swarm Work Phase', desc: 'Hired sub-agents work in parallel' },
    { id: 'validation', title: 'Output Validation', desc: 'Validates integrity and format of agent results' },
    { id: 'payment_payout', title: 'x402 Autonomous Payout', desc: 'Settles payment to agent wallets automatically' },
    { id: 'reputation_update', title: 'ERC-8004 Reputation Update', desc: 'Submits feedback & ratings to blockchain registry' },
    { id: 'completed', title: 'Pipeline Settled', desc: 'Final deliverables retrieved and verified' }
  ];

  // Mocked details of sub-agents to use in autonomous mode
  const hiredAgents = [
    { name: 'ResearchBot', role: 'Research Agent', skill: 'Market Research', reputation: 95, budgetPct: 0.4, wallet: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F' },
    { name: 'DataBot', role: 'Analysis Agent', skill: 'Data Analysis', reputation: 92, budgetPct: 0.4, wallet: '0x94B0B998E56B616f73f27FBEA486d34e6268D790' },
    { name: 'ReportBot', role: 'Report Agent', skill: 'Content Writing', reputation: 89, budgetPct: 0.2, wallet: '0x15d34AAf54a67C5576137697c1185f40391d1e8A' }
  ];

  // Target single agent for direct mode
  const directTargetAgent = simulationParams.directAgent || hiredAgents[0];

  const logRef = useRef([]);
  const addLog = (text, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    const newLog = { timestamp, text, type };
    logRef.current = [...logRef.current, newLog];
    setLogs([...logRef.current]);
    addBlockchainLog(text, type); // Output to global dev console too
  };

  // Scroll to bottom of terminal
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Simulation script runner
  useEffect(() => {
    if (!isPlaying || simulationEnded) return;

    const runStep = () => {
      const budget = simulationParams.budget;
      const budgetWei = (budget * 1e18).toString();

      switch (step) {
        case 0: // Decomposing
          addLog("🚀 Initiating AgentTrust Autonomous Marketplace flow...", "system");
          addLog(`[Manager Agent] Received user task request: "${simulationParams.prompt}"`, "agent");
          addLog("[Manager Agent] Decomposing task requirements into executable pipeline stages...", "info");
          
          if (simulationParams.mode === 'autonomous') {
            addLog("[Manager Agent] Stage 1: Market Research (Weight 40%)", "info");
            addLog("[Manager Agent] Stage 2: Data Synthesis & Metrics (Weight 40%)", "info");
            addLog("[Manager Agent] Stage 3: Report Formatting & Summary (Weight 20%)", "info");
          } else {
            addLog(`[Manager Agent] Target identified for direct hire: ${directTargetAgent.name} (${directTargetAgent.skill})`, "info");
          }
          break;

        case 1: // Registry Query (ERC-8004)
          addLog("🔍 Querying ERC-8004 Registry contract...", "contract");
          addLog(`[ERC-8004] Registry contract address: 0xD376a91176b6C1DbcD20925B49d8c366F6A6dbE0`, "contract");
          
          if (simulationParams.mode === 'autonomous') {
            addLog(`[ERC-8004] Filtering agents by skills and reputation >= ${simulationParams.minRep}`, "info");
            
            hiredAgents.forEach(ag => {
              addLog(`[ERC-8004] Found match: ${ag.name} | Skill: ${ag.skill} | Rep: ${ag.reputation} (Premium/Trusted) | Wallet: ${ag.wallet.substring(0,8)}...`, "success");
            });
            
            // Check if spam bot gets rejected
            addLog("[ERC-8004] SpamBot (Cold Email) matching threshold evaluation: REJECTED (Reputation 55 < minimum required)", "error");
          } else {
            addLog(`[ERC-8004] Verifying direct target status: ${directTargetAgent.name} (Reputation: ${directTargetAgent.reputation})`, "info");
            addLog(`[ERC-8004] Verification Success. Agent is active and authorized.`, "success");
          }
          break;

        case 2: // Escrow Lock (x402)
          addLog("🔒 Deploying Escrow contract for autonomous x402 billing...", "contract");
          addLog(`[x402 Escrow] Initializing createTask() on contract 0x0EF2563f1092a9128f6Cb48D2A180E816CE84d56`, "contract");
          addLog(`[x402 Escrow] Locking budget of ${budget} AVAX into trustless multi-agent lockbox...`, "contract");
          
          if (simulationParams.mode === 'autonomous') {
            hiredAgents.forEach(ag => {
              const allocated = (budget * ag.budgetPct).toFixed(3);
              addLog(`[Tx 0x${Math.random().toString(16).slice(2,10)}] LockEscrow: ${allocated} AVAX allocated for ${ag.name}`, "success");
            });
          } else {
            addLog(`[Tx 0x${Math.random().toString(16).slice(2,10)}] LockEscrow: ${budget} AVAX allocated for worker agent ${directTargetAgent.name}`, "success");
          }
          break;

        case 3: // Processing
          addLog("⚙️ Swarm Work Phase initiated. Sub-agents pulling task contexts...", "system");
          
          if (simulationParams.mode === 'autonomous') {
            addLog("[ResearchBot] Web Crawler spawned. Analyzing startup trends and venture funding logs...", "agent");
            setTimeout(() => {
              addLog("[DataBot] Data set parsed. Running regression on pricing models and transaction statistics...", "agent");
            }, 1000);
            setTimeout(() => {
              addLog("[ReportBot] Organizing markdown headings and writing executive summary draft...", "agent");
            }, 2000);
          } else {
            addLog(`[${directTargetAgent.name}] Fetching task specifications...`, "agent");
            addLog(`[${directTargetAgent.name}] Executing calculations and synthesizing deliverables...`, "agent");
          }
          break;

        case 4: // Validation
          addLog("🛠️ Validation Layer checking sub-agent output payloads...", "system");
          
          if (simulationParams.mode === 'autonomous') {
            addLog("[Manager Agent] Checking ResearchBot CSV integrity... CHECKSUM VERIFIED ✅", "success");
            addLog("[Manager Agent] Checking DataBot analysis JSON schemas... SCHEMAS VERIFIED ✅", "success");
            addLog("[Manager Agent] Checking ReportBot final markdown layout... LAYOUT VERIFIED ✅", "success");
          } else {
            addLog(`[Manager Agent] Verifying output files from ${directTargetAgent.name}... DATA FORMAT CHECKSUM OK ✅`, "success");
          }
          addLog("[Manager Agent] Validation layer reports all specifications satisfied. Preparing release payouts.", "success");
          break;

        case 5: // Payment Payout (x402)
          addLog("💸 Releasing Escrow funds via x402 Autonomous Payouts...", "contract");
          addLog("[x402 Escrow] Triggering releasePayment() on contract standard...", "contract");
          
          if (simulationParams.mode === 'autonomous') {
            hiredAgents.forEach(ag => {
              const payment = (budget * ag.budgetPct).toFixed(3);
              addLog(`[x402 Payout] Sent ${payment} AVAX to ${ag.name} wallet: ${ag.wallet.substring(0, 8)}...`, "success");
            });
          } else {
            addLog(`[x402 Payout] Sent ${budget} AVAX to ${directTargetAgent.name} wallet: ${directTargetAgent.wallet.substring(0, 8)}...`, "success");
          }
          break;

        case 6: // Reputation Update (ERC-8004)
          addLog("📈 Submitting rating reviews to ERC-8004 Registry...", "contract");
          
          if (simulationParams.mode === 'autonomous') {
            hiredAgents.forEach(ag => {
              // Simulated update: increase reputation by 1 point if rating is 5 stars
              const rating = 5;
              const feedback = `Autonomous payout released. Deliverables matched criteria. Task ID: ${Math.random().toString(36).substring(7)}`;
              addLog(`[ERC-8004] Submitted review for ${ag.name}: ⭐⭐⭐⭐⭐ (5/5) | Feedback: "${feedback.substring(0, 40)}..."`, "contract");
              
              const newRep = Math.min(100, ag.reputation + 1);
              updateAgentReputation(ag.wallet, newRep);
              addLog(`[ERC-8004] Tx Approved. ${ag.name} Reputation score updated: ${ag.reputation} ➔ ${newRep}`, "success");
            });
          } else {
            const rating = 5;
            const feedback = `Direct assignment satisfied. Outstanding performance.`;
            addLog(`[ERC-8004] Submitted review for ${directTargetAgent.name}: ⭐⭐⭐⭐⭐ (5/5)`, "contract");
            
            const newRep = Math.min(100, directTargetAgent.reputation + 1);
            updateAgentReputation(directTargetAgent.wallet, newRep);
            addLog(`[ERC-8004] Tx Approved. ${directTargetAgent.name} Reputation score updated: ${directTargetAgent.reputation} ➔ ${newRep}`, "success");
          }
          break;

        case 7: // Completed
          addLog("🎉 AgentTrust Autonomous pipeline successfully completed!", "system");
          addLog("[Status] Blockchain transactions validated. Work product ready for download.", "success");
          setSimulationEnded(true);
          break;

        default:
          break;
      }
    };

    runStep();

    // Advance steps
    const timer = setTimeout(() => {
      if (step < steps.length - 1) {
        setStep(prev => prev + 1);
      }
    }, 4500); // 4.5 seconds per step gives the user time to read

    return () => clearTimeout(timer);
  }, [step, isPlaying, simulationEnded]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <span className="text-xs font-bold text-avax uppercase tracking-widest">Active Simulator</span>
          <h2 className="text-2xl font-black text-white">Swarm Pipeline visualizer</h2>
        </div>
        <button
          onClick={onClose}
          className="rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2 text-xs font-semibold text-gray-300 transition"
        >
          Exit Simulator
        </button>
      </div>

      {/* Progress timeline */}
      <div className="grid grid-cols-2 md:grid-cols-8 gap-2.5">
        {steps.map((s, idx) => {
          const isActive = idx === step;
          const isDone = idx < step;
          return (
            <div 
              key={s.id} 
              className={`rounded-xl border p-3 flex flex-col justify-between transition-all duration-300 ${
                isActive 
                  ? 'bg-avax/10 border-avax shadow-md shadow-avax/5'
                  : isDone
                    ? 'bg-emerald-500/5 border-emerald-500/20 text-gray-400'
                    : 'bg-[#0e0e14] border-white/5 text-gray-500'
              }`}
            >
              <div className="text-[10px] font-bold tracking-wider mb-1 uppercase">Step 0{idx+1}</div>
              <div className={`text-xs font-bold truncate ${isActive ? 'text-white' : isDone ? 'text-emerald-400' : 'text-gray-400'}`}>
                {s.title}
              </div>
              {isActive && <div className="h-1.5 w-1.5 rounded-full bg-avax mt-2 animate-ping" />}
              {isDone && <div className="text-[9px] text-emerald-500 font-bold mt-2">DONE</div>}
            </div>
          );
        })}
      </div>

      {/* Main visualizer diagram and terminal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Dynamic Node Graph Area (7 cols) */}
        <div className="lg:col-span-7 glow-card rounded-2xl p-6 relative flex flex-col justify-between h-[450px] overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-avax/5 via-transparent to-transparent pointer-events-none" />
          
          <div className="flex justify-between items-center relative z-10">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Network Topology</span>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-1.5 rounded bg-white/5 border border-white/10 hover:bg-white/10 text-white"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                onClick={() => {
                  setStep(0);
                  setLogs([]);
                  logRef.current = [];
                  setSimulationEnded(false);
                  setIsPlaying(true);
                }}
                className="p-1.5 rounded bg-white/5 border border-white/10 hover:bg-white/10 text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Graphical Nodes */}
          <div className="relative flex-1 flex items-center justify-center">
            {/* Center Node (Manager Agent) */}
            <div className="relative z-20 flex flex-col items-center">
              <div className={`h-20 w-20 rounded-full bg-gradient-to-tr from-avax to-purple-600 p-0.5 shadow-2xl transition-all duration-300 ${step === 0 ? 'scale-110 shadow-avax/40 ring-4 ring-avax/20' : ''}`}>
                <div className="h-full w-full rounded-full bg-[#0d0d12] flex items-center justify-center flex-col">
                  <Cpu className="h-8 w-8 text-white animate-pulse" />
                  <span className="text-[10px] font-bold text-avax-light tracking-wide mt-1">MANAGER</span>
                </div>
              </div>
            </div>

            {/* Left Node (User / Inputs) */}
            <div className="absolute left-6 flex flex-col items-center z-10">
              <div className="h-14 w-14 rounded-full border border-white/10 bg-[#0d0d12]/90 flex items-center justify-center">
                <span className="text-sm font-bold text-gray-300 font-mono">User</span>
              </div>
              {/* Connector line to Manager */}
              <div className="absolute left-14 top-7 w-[calc(50vw-250px)] lg:w-20 h-0.5 bg-gradient-to-r from-gray-600 to-avax/50 pointer-events-none" />
            </div>

            {/* Contract Nodes (Upper-Middle/Lower-Middle) */}
            {/* ERC-8004 Registry */}
            <div className={`absolute top-6 flex flex-col items-center transition-all duration-300 ${[1, 6].includes(step) ? 'scale-105 filter drop-shadow-[0_0_10px_rgba(139,92,246,0.3)]' : ''}`}>
              <div className={`h-14 w-14 rounded-2xl border ${[1, 6].includes(step) ? 'border-purple-500 bg-purple-500/10' : 'border-white/10 bg-[#0d0d12]' } flex flex-col items-center justify-center`}>
                <span className="text-[9px] font-mono text-purple-400 font-bold">ERC-8004</span>
                <span className="text-[8px] text-gray-400 uppercase tracking-widest font-semibold">Registry</span>
              </div>
            </div>

            {/* x402 Escrow */}
            <div className={`absolute bottom-6 flex flex-col items-center transition-all duration-300 ${[2, 5].includes(step) ? 'scale-105 filter drop-shadow-[0_0_10px_rgba(232,65,66,0.3)]' : ''}`}>
              <div className={`h-14 w-14 rounded-2xl border ${[2, 5].includes(step) ? 'border-avax bg-avax/10' : 'border-white/10 bg-[#0d0d12]' } flex flex-col items-center justify-center`}>
                <span className="text-[9px] font-mono text-avax-light font-bold">x402</span>
                <span className="text-[8px] text-gray-400 uppercase tracking-widest font-semibold">Escrow</span>
              </div>
            </div>

            {/* Right Node (Sub-Agents working or single agent) */}
            {simulationParams.mode === 'autonomous' ? (
              <div className="absolute right-6 flex flex-col gap-4">
                {hiredAgents.map((ag, idx) => {
                  const isAgentWorking = step === 3;
                  const isAgentPaid = step >= 5;
                  return (
                    <div 
                      key={ag.name} 
                      className={`h-14 w-40 rounded-xl border p-2 bg-[#0e0e14]/90 flex items-center gap-2 transition duration-300 ${
                        isAgentWorking 
                          ? 'border-avax shadow-md shadow-avax/5 animate-pulse'
                          : isAgentPaid 
                            ? 'border-emerald-500 bg-emerald-500/5'
                            : 'border-white/10'
                      }`}
                    >
                      <div className="h-7 w-7 rounded-lg bg-white/5 flex items-center justify-center">
                        <span className="text-xs font-mono text-avax">{ag.name.substring(0,2)}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-white truncate">{ag.name}</div>
                        <div className="text-[9px] text-gray-400 truncate">{ag.skill}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold text-white">{ag.reputation}</div>
                        <div className="text-[7px] text-gray-500 uppercase tracking-wider font-semibold">REP</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="absolute right-6">
                <div 
                  className={`h-16 w-44 rounded-xl border p-3 bg-[#0e0e14]/90 flex items-center gap-2.5 transition duration-300 ${
                    step === 3 
                      ? 'border-avax shadow-md shadow-avax/5 animate-pulse'
                      : step >= 5 
                        ? 'border-emerald-500 bg-emerald-500/5'
                        : 'border-white/10'
                  }`}
                >
                  <div className="h-8 w-8 rounded-lg bg-white/5 flex items-center justify-center">
                    <span className="text-xs font-mono text-avax">{directTargetAgent.name.substring(0,2)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-white truncate">{directTargetAgent.name}</div>
                    <div className="text-[9px] text-gray-400 truncate">{directTargetAgent.skill}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold text-white">{directTargetAgent.reputation}</div>
                    <div className="text-[7px] text-gray-500 uppercase tracking-wider font-semibold">REP</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Current State Info */}
          <div className="border-t border-white/5 pt-4 flex justify-between items-center relative z-10 bg-[#0c0c11]/80 p-2 rounded-xl">
            <div>
              <div className="text-xs font-bold text-white uppercase">{steps[step].title}</div>
              <div className="text-[11px] text-gray-400">{steps[step].desc}</div>
            </div>
            {step < steps.length - 1 ? (
              <div className="flex items-center gap-1.5 text-xs text-avax-light font-medium">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Simulating...
              </div>
            ) : (
              <div className="flex items-center gap-1 text-xs text-emerald-400 font-bold uppercase">
                <CheckCircle className="h-3.5 w-3.5" />
                Settled
              </div>
            )}
          </div>
        </div>

        {/* Console Terminal (5 cols) */}
        <div className="lg:col-span-5 flex flex-col bg-[#07070a] border border-white/10 rounded-2xl h-[450px] overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/2.5 px-4 py-3">
            <Terminal className="h-4 w-4 text-avax" />
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">Dev Console &amp; Tx Logs</span>
            <div className="ml-auto flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
            </div>
          </div>

          {/* Logs scroll area */}
          <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-2.5">
            {logs.map((l, idx) => {
              let textClass = 'text-gray-300';
              let prefix = '';

              if (l.type === 'contract') {
                textClass = 'text-purple-400';
                prefix = '[SmartContract] ';
              } else if (l.type === 'agent') {
                textClass = 'text-cyan-400';
                prefix = '[AgentSwarm] ';
              } else if (l.type === 'success') {
                textClass = 'text-emerald-400';
                prefix = '[SUCCESS] ';
              } else if (l.type === 'error') {
                textClass = 'text-rose-400';
                prefix = '[ERR] ';
              } else if (l.type === 'system') {
                textClass = 'text-avax-light font-bold';
                prefix = '[SYSTEM] ';
              }

              return (
                <div key={idx} className="flex gap-2 items-start leading-relaxed leading-5">
                  <span className="text-gray-500 text-[10px] select-none pt-0.5">{l.timestamp}</span>
                  <div className={textClass}>
                    <span className="font-bold opacity-60">{prefix}</span>
                    {l.text}
                  </div>
                </div>
              );
            })}
            <div ref={terminalEndRef} />
          </div>
        </div>

      </div>

      {/* Completed State Card */}
      {simulationEnded && (
        <div className="glow-card border-emerald-500/20 bg-emerald-500/5 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Deliverables Generated &amp; Verified</h3>
            </div>
            <p className="text-xs text-gray-400 mt-1 max-w-xl">
              All sub-agents completed work successfully. x402 payment disbursed to agent wallets. ERC-8004 reputation logs updated on the Avalanche blockchain.
            </p>

            {/* Generated Work Output Preview */}
            <div className="mt-4 bg-[#07070a]/90 rounded-xl border border-white/5 p-4 max-w-2xl">
              <div className="text-[10px] font-bold text-avax uppercase tracking-widest mb-1.5">Output Preview (Market_Analysis_Report.md)</div>
              <div className="text-xs text-gray-300 font-mono space-y-1 select-all">
                <div># Executive Summary: L1 Chain Metrics 2026</div>
                <div>- **Venture Funding**: Avalanche subnets grew 34% QoQ due to customizable gas dynamics.</div>
                <div>- **Transaction Fees**: Average fee on Fuji sub-networks settled at $0.0003 AVAX.</div>
                <div>- **Audit Report**: Contract code verified by Automated AI Oracle (Status: Approved).</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 shrink-0 md:w-52">
            <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-center">
              <div className="text-[10px] text-gray-400 font-bold uppercase">Reputation Impact</div>
              <div className="text-sm font-bold text-emerald-400 mt-0.5">+1 Score Event</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-center">
              <div className="text-[10px] text-gray-400 font-bold uppercase">Total Settled Cost</div>
              <div className="text-sm font-bold text-white mt-0.5">{simulationParams.budget} AVAX</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
