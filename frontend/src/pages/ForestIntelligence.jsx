import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell
} from 'recharts';
import { 
  Trees, 
  TrendingDown, 
  MapPin, 
  AlertTriangle, 
  ShieldCheck, 
  ArrowUpRight, 
  Sliders,
  Filter,
  Flame,
  Award
} from 'lucide-react';

export default function ForestIntelligence({ onNavigate }) {
  const [selectedState, setSelectedState] = useState('All');
  const [minConfidence, setMinConfidence] = useState(0.75);

  const hotspotRankings = [
    { rank: 1, name: "Northeast Tropical Corridor", state: "Arunachal Pradesh / Assam", coverage: 74.1, annualLossHa: 1240, riskLevel: "Critical", score: 94 },
    { rank: 2, name: "Western Ghats - Agumbe Sector", state: "Karnataka", coverage: 82.4, annualLossHa: 680, riskLevel: "High", score: 87 },
    { rank: 3, name: "Kanha-Pench Wildlife Corridor", state: "Madhya Pradesh", coverage: 62.8, annualLossHa: 410, riskLevel: "Moderate", score: 76 },
    { rank: 4, name: "Sundarbans Coastal Edge", state: "West Bengal", coverage: 91.5, annualLossHa: 180, riskLevel: "Low-Tidal", score: 62 },
    { rank: 5, name: "Similipal Biosphere Fringe", state: "Odisha", coverage: 70.3, annualLossHa: 340, riskLevel: "Moderate", score: 69 },
    { rank: 6, name: "Nilgiri Biosphere Core", state: "Tamil Nadu / Kerala", coverage: 86.8, annualLossHa: 120, riskLevel: "Preserved", score: 45 },
  ];

  const chartData = hotspotRankings.map(h => ({
    name: h.name.split(' - ')[0],
    loss: h.annualLossHa,
    coverage: h.coverage
  }));

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#F1F5F2] flex items-center space-x-2">
            <span>Forest Intelligence & Disturbance Hotspots</span>
            <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-[#101F18] text-[#8BDBA5] border border-[#8BDBA5]/30">
              NATIONAL BIOME RANKING
            </span>
          </h1>
          <p className="text-xs text-[#91A39A] font-mono mt-0.5">
            GEOGRAPHICAL RISK INDEX DERIVED FROM MULTI-TEMPORAL SENTINEL-2 CANOPY DELTAS
          </p>
        </div>
      </div>

      {/* Top Level Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
        <div className="glass-panel p-4 rounded-xl border border-[#FF6464]/30 bg-[#161214]/60">
          <div className="flex justify-between items-center text-[#FF6464] mb-1">
            <span>PRIMARY DEFORESTATION FRONT</span>
            <Flame className="w-4 h-4 text-[#FF6464]" />
          </div>
          <div className="text-lg font-bold text-[#F1F5F2]">Northeast Tropical Corridor</div>
          <div className="text-[11px] text-[#FF6464] mt-1">1,240 Ha detected disturbance / yr</div>
        </div>

        <div className="glass-panel p-4 rounded-xl border border-[#8BDBA5]/30">
          <div className="flex justify-between items-center text-[#8BDBA5] mb-1">
            <span>HIGHEST CANOPY DENSITY</span>
            <ShieldCheck className="w-4 h-4 text-[#8BDBA5]" />
          </div>
          <div className="text-lg font-bold text-[#F1F5F2]">Sundarbans Mangrove Complex</div>
          <div className="text-[11px] text-[#8BDBA5] mt-1">91.5% average canopy closure</div>
        </div>

        <div className="glass-panel p-4 rounded-xl border border-[#1B2E24]">
          <div className="flex justify-between items-center text-[#C7F36B] mb-1">
            <span>MONITORING PRIORITY RANK</span>
            <Award className="w-4 h-4 text-[#C7F36B]" />
          </div>
          <div className="text-lg font-bold text-[#F1F5F2]">6 Key Biomes Tracked</div>
          <div className="text-[11px] text-[#91A39A] mt-1">Updated weekly from Copernicus L2A</div>
        </div>
      </div>

      {/* Loss by Sector Bar Chart */}
      <div className="glass-panel p-5 rounded-2xl border border-[#1B2E24]">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-bold font-display text-[#F1F5F2]">
              Annual Forest Disturbance (Hectares) by Monitored Sector
            </h3>
            <p className="text-xs text-[#91A39A] font-mono">
              Observed Canopy Cleared / Degraded (2025-2026 Cycle)
            </p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1B2E24" />
              <XAxis dataKey="name" stroke="#5A6F64" fontSize={11} tickLine={false} />
              <YAxis stroke="#5A6F64" fontSize={11} tickLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#101F18', 
                  borderColor: '#264234', 
                  borderRadius: '8px', 
                  color: '#F1F5F2', 
                  fontFamily: 'monospace' 
                }} 
              />
              <Bar dataKey="loss" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.loss > 800 ? '#FF6464' : entry.loss > 400 ? '#E5A93C' : '#8BDBA5'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Hotspot Ranking Table */}
      <div className="glass-panel p-5 rounded-2xl border border-[#1B2E24]">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-bold font-display text-[#F1F5F2]">
              Geographical Vulnerability Ranking Index
            </h3>
            <p className="text-xs text-[#91A39A] font-mono">
              Composite index combining U-Net loss detection, canopy fragmentation and road encroachment
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className="border-b border-[#1B2E24] text-[#91A39A]">
                <th className="pb-2">PRIORITY</th>
                <th className="pb-2">BIOME SECTOR</th>
                <th className="pb-2">STATE / JURISDICTION</th>
                <th className="pb-2">CANOPY COVER</th>
                <th className="pb-2">ANNUAL LOSS</th>
                <th className="pb-2">RISK TIER</th>
                <th className="pb-2 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B2E24]/60">
              {hotspotRankings.map((h) => (
                <tr key={h.rank} className="hover:bg-[#101F18]/50">
                  <td className="py-3 text-[#C7F36B] font-bold">#{h.rank}</td>
                  <td className="py-3 text-[#F1F5F2] font-semibold">{h.name}</td>
                  <td className="py-3 text-[#91A39A]">{h.state}</td>
                  <td className="py-3 text-[#8BDBA5]">{h.coverage}%</td>
                  <td className="py-3 text-[#FF6464] font-bold">-{h.annualLossHa} HA</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      h.riskLevel === 'Critical' ? 'bg-[#FF6464]/20 text-[#FF6464]' :
                      h.riskLevel === 'High' ? 'bg-[#FF6464]/15 text-[#FF6464]' :
                      h.riskLevel === 'Moderate' ? 'bg-[#E5A93C]/20 text-[#E5A93C]' :
                      'bg-[#8BDBA5]/20 text-[#8BDBA5]'
                    }`}>
                      {h.riskLevel}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => onNavigate('map')}
                      className="px-2.5 py-1 rounded bg-[#101F18] hover:bg-[#162820] text-[#8BDBA5] border border-[#1B2E24] text-[11px]"
                    >
                      Locate on GIS
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
