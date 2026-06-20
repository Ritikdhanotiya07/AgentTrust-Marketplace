import React, { useState, useEffect } from 'react';
import { Terminal, ChevronUp, ChevronDown, Trash2, Cpu, Activity, Radio } from 'lucide-react';

export default function DevConsole({ logs, clearLogs }) {
  const [isOpen, setIsOpen] = useState(false);
  const [blockHeight, setBlockHeight] = useState(12849502);
  const [gasPrice, setGasPrice] = useState(25.4); // Gwei

  // Periodically increment mock block height and fluctuate gas price
  useEffect(() => {
    const interval = setInterval(() => {
      setBlockHeight(prev => prev + 1);
      setGasPrice(prev => +(prev + (Math.random() - 0.5) * 1.5).toFixed(1));
    }, 12000); // 12 seconds per Avalanche block average

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`fixed bottom-0 left-0 w-full bg-[#07070a] border-t border-white/10 z-50 transition-all duration-300 ${
      isOpen ? 'h-64' : 'h-11'
    }`}>
      {/* Header bar (Toggles drawer) */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between px-6 py-2.5 cursor-pointer bg-white/2.5 hover:bg-white/5 transition"
      >
        <div className="flex items-center gap-2">
          <Terminal className={`h-4 w-4 ${logs.length > 0 ? 'text-avax animate-pulse' : 'text-gray-400'}`} />
          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            Avalanche Fuji Dev Logs
          </span>
          <span className="inline-flex items-center rounded-full bg-avax/10 px-2 py-0.5 text-[10px] font-mono font-bold text-avax-light">
            {logs.length} Tx Events
          </span>
        </div>

        {/* Info stats */}
        <div className="hidden md:flex items-center gap-6 text-[10px] font-mono text-gray-500">
          <div className="flex items-center gap-1.5">
            <Radio className="h-3 w-3 text-emerald-500 animate-pulse" />
            <span>RPC: OK</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Cpu className="h-3 w-3" />
            <span>Block: #{blockHeight}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Activity className="h-3 w-3" />
            <span>Gas: {gasPrice} nAVAX</span>
          </div>
        </div>

        {/* Toggle and Clear buttons */}
        <div className="flex items-center gap-3">
          {isOpen && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                clearLogs();
              }}
              className="p-1 rounded text-gray-400 hover:text-white hover:bg-white/5 transition"
              title="Clear Logs"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
          {isOpen ? (
            <ChevronDown className="h-4 w-4 text-gray-400" />
          ) : (
            <ChevronUp className="h-4 w-4 text-gray-400" />
          )}
        </div>
      </div>

      {/* Drawer logs terminal body */}
      {isOpen && (
        <div className="h-[calc(100%-44px)] overflow-y-auto p-4 font-mono text-xs text-gray-300 bg-[#040406] space-y-2 select-text">
          {logs.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-600">
              <Terminal className="h-8 w-8 mb-2 opacity-30" />
              <span>No transactions executed. Trigger a registry register or run a task simulation.</span>
            </div>
          ) : (
            logs.map((l, idx) => {
              let color = 'text-gray-400';
              if (l.type === 'contract') color = 'text-purple-400';
              if (l.type === 'success') color = 'text-emerald-400';
              if (l.type === 'error') color = 'text-rose-400';
              if (l.type === 'system') color = 'text-avax-light font-bold';

              return (
                <div key={idx} className="flex gap-3 leading-relaxed">
                  <span className="text-gray-600 text-[10px] select-none">[{l.timestamp}]</span>
                  <span className={color}>{l.text}</span>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
