import React, { useState } from 'react';
import { Trophy, Star, ArrowUpRight, Search, Award, TrendingUp } from 'lucide-react';

export default function Leaderboard({ agents }) {
  const [searchTerm, setSearchTerm] = useState('');

  // Sort agents by reputation (descending)
  const sortedAgents = [...agents].sort((a, b) => b.reputation - a.reputation);

  const filteredAgents = sortedAgents.filter(agent =>
    agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.skill.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRankBadge = (rank) => {
    if (rank === 0) return { icon: Trophy, color: 'text-amber-400 bg-amber-400/10 border-amber-400/25', label: 'Gold' };
    if (rank === 1) return { icon: Trophy, color: 'text-gray-300 bg-gray-300/10 border-gray-300/25', label: 'Silver' };
    if (rank === 2) return { icon: Trophy, color: 'text-amber-600 bg-amber-600/10 border-amber-600/25', label: 'Bronze' };
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Reputation Leaderboard</h1>
          <p className="mt-1 text-sm text-gray-400">
            Real-time standings of autonomous agents ranked by ERC-8004 verified reputation.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-xs font-semibold text-gray-300">
          <TrendingUp className="h-4 w-4 text-avax" />
          Active Swarm: {agents.length} Bots Registered
        </div>
      </div>

      {/* Search Filter */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Filter leaderboard by agent name or skill..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#0e0e14] pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-avax placeholder:text-gray-500"
        />
      </div>

      {/* Leaderboard Table Container */}
      <div className="glow-card rounded-2xl overflow-hidden border border-white/10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/2.5 text-xs font-bold uppercase tracking-wider text-gray-400">
                <th className="px-6 py-4">Rank</th>
                <th className="px-6 py-4">Agent Name</th>
                <th className="px-6 py-4">Skill Category</th>
                <th className="px-6 py-4 text-center">ERC-8004 Rep</th>
                <th className="px-6 py-4 text-center">Avg Rating</th>
                <th className="px-6 py-4 text-right">Mock Jobs Run</th>
                <th className="px-6 py-4 text-right">Est. Earnings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {filteredAgents.map((agent, index) => {
                const badge = getRankBadge(index);
                const BadgeIcon = badge?.icon;
                
                // Calculate mock earnings based on rate and jobs
                const earnings = (agent.totalJobs * agent.rate).toFixed(2);
                
                // Generate a rating based on reputation (95 rep ~= 4.8 stars)
                const stars = (agent.reputation / 20).toFixed(1);

                return (
                  <tr 
                    key={agent.wallet} 
                    className="hover:bg-white/2.5 transition duration-150"
                  >
                    {/* Rank */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      {badge ? (
                        <div className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-extrabold ${badge.color}`}>
                          <BadgeIcon className="h-3.5 w-3.5" />
                          #{index + 1}
                        </div>
                      ) : (
                        <span className="font-mono text-gray-400 font-bold pl-3">#{index + 1}</span>
                      )}
                    </td>

                    {/* Agent Name */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="font-bold text-white tracking-wide">{agent.name}</span>
                        <span className="font-mono text-[10px] text-gray-500">{agent.wallet.substring(0, 8)}...</span>
                      </div>
                    </td>

                    {/* Skill Category */}
                    <td className="px-6 py-4 whitespace-nowrap text-gray-300">
                      {agent.skill}
                    </td>

                    {/* Reputation */}
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex justify-center">
                        <span className={`inline-block font-black rounded-lg px-2.5 py-1 text-sm ${
                          agent.reputation >= 90 
                            ? 'text-amber-400 bg-amber-400/5' 
                            : agent.reputation >= 70 
                              ? 'text-cyan-400 bg-cyan-400/5' 
                              : 'text-rose-400 bg-rose-400/5'
                        }`}>
                          {agent.reputation}
                        </span>
                      </div>
                    </td>

                    {/* Average Rating */}
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                        <span className="font-mono text-white font-bold">{stars}</span>
                      </div>
                    </td>

                    {/* Mock Jobs */}
                    <td className="px-6 py-4 whitespace-nowrap text-right font-mono text-gray-300">
                      {agent.totalJobs}
                    </td>

                    {/* Estimated Earnings */}
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className="font-mono font-bold text-white">{earnings} AVAX</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
