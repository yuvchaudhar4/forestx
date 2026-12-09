import React, { useState } from 'react';
import { 
  AreaChart, Area, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend 
} from 'recharts';
import { 
  History, 
  Calendar, 
  TrendingDown, 
  Trees, 
  Download, 
  Info,
  Clock,
  Sparkles
} from 'lucide-react';

export default function HistoricalAnalytics({ currentRegion }) {
  const [selectedRange, setSelectedRange] = useState('4Y');

  // Multi-date historical series clearly distinguishing measured satellite passes vs interpolated
  const historicalData = [
    { date: '2023-Q1', measuredCoverage: 82.8, interpolatedCoverage: 82.8, type: 'MEASURED (S2A)' },
    { date: '2023-Q2', measuredCoverage: 82.5, interpolatedCoverage: 82.5, type: 'MEASURED (S2B)' },
    { date: '2023-Q3', measuredCoverage: null, interpolatedCoverage: 82.1, type: 'INTERPOLATED (Monsoon Cloud)' },
    { date: '2023-Q4', measuredCoverage: 81.8, interpolatedCoverage: 81.8, type: 'MEASURED (S2A)' },
    { date: '2024-Q1', measuredCoverage: 81.4, interpolatedCoverage: 81.4, type: 'MEASURED (S2B)' },
    { date: '2024-Q2', measuredCoverage: 80.9, interpolatedCoverage: 80.9, type: 'MEASURED (S2A)' },
    { date: '2024-Q3', measuredCoverage: null, interpolatedCoverage: 80.4, type: 'INTERPOLATED (Monsoon Cloud)' },
    { date: '2024-Q4', measuredCoverage: 80.0, interpolatedCoverage: 80.0, type: 'MEASURED (S2B)' },
    { date: '2025-Q1', measuredCoverage: 79.5, interpolatedCoverage: 79.5, type: 'MEASURED (S2A)' },
    { date: '2025-Q2', measuredCoverage: 79.1, interpolatedCoverage: 79.1, type: 'MEASURED (S2B)' },
    { date: '2025-Q3', measuredCoverage: null, interpolatedCoverage: 78.8, type: 'INTERPOLATED (Monsoon Cloud)' },
    { date: '2025-Q4', measuredCoverage: 78.4, interpolatedCoverage: 78.4, type: 'MEASURED (S2A)' },
    { date: '2026-Q1', measuredCoverage: 78.1, interpolatedCoverage: 78.1, type: 'MEASURED (S2B)' },
    { date: '2026-Q2', measuredCoverage: 77.8, interpolatedCoverage: 77.8, type: 'MEASURED (S2A)' },
    { date: '2026-Q3', measuredCoverage: null, interpolatedCoverage: 77.4, type: 'INTERPOLATED (Monsoon Cloud)' },
    { date: '2026-Q4', measuredCoverage: 77.1, interpolatedCoverage: 77.1, type: 'MEASURED (S2B)' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#F1F5F2] flex items-center space-x-2">
            <span>Historical Canopy Analytics & Trends</span>
            <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-[#101F18] text-[#8BDBA5] border border-[#8BDBA5]/30">
              2023 - 2026 TIMELINE
            </span>
          </h1>
          <p className="text-xs text-[#91A39A] font-mono mt-0.5">
            SECTOR: {currentRegion?.name || 'Western Ghats'} • MULTI-YEAR SENTINEL-2 CANOPY TIME-SERIES
          </p>
        </div>

        <div className="flex items-center space-x-2 font-mono text-xs">
          {['1Y', '2Y', '4Y', 'ALL'].map((r) => (
            <button
              key={r}
              onClick={() => setSelectedRange(r)}
              className={`px-3 py-1.5 rounded-lg border transition-colors ${
                selectedRange === r 
                  ? 'bg-[#101F18] text-[#8BDBA5] border-[#8BDBA5]/30 font-bold' 
                  : 'bg-[#07110D] text-[#91A39A] border-[#1B2E24]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Observation Integrity Callout */}
      <div className="glass-panel p-4 rounded-xl border border-[#8BDBA5]/20 flex items-start space-x-3 text-xs font-mono">
        <Info className="w-4 h-4 text-[#8BDBA5] shrink-0 mt-0.5" />
        <div className="text-[#91A39A] leading-relaxed">
          <strong className="text-[#F1F5F2]">OBSERVATION DATA HONESTY:</strong> Solid points represent measured Sentinel-2 Level-2A observations passed through U-Net segmentation. Dashed line intervals denote cubic-spline seasonal interpolations during periods of severe monsoon cloud cover (&gt;70% tile cloud mask).
        </div>
      </div>

      {/* Main Historical Chart */}
      <div className="glass-panel p-5 rounded-2xl border border-[#1B2E24] space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-sm font-bold font-display text-[#F1F5F2]">
              Historical Forest Canopy Closure (%)
            </h3>
            <p className="text-xs text-[#91A39A] font-mono">
              Temporal decline from 82.8% (2023) to 77.1% (2026) [-5.7% Net Loss]
            </p>
          </div>

          <div className="flex items-center space-x-4 text-xs font-mono">
            <span className="flex items-center space-x-1.5 text-[#8BDBA5]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#8BDBA5]" />
              <span>Direct Satellite Observation</span>
            </span>
            <span className="flex items-center space-x-1.5 text-[#91A39A]">
              <span className="w-2.5 h-0.5 bg-[#91A39A]" />
              <span>Cloud Interpolation</span>
            </span>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={historicalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1B2E24" />
              <XAxis dataKey="date" stroke="#5A6F64" fontSize={11} tickLine={false} />
              <YAxis domain={[75, 85]} stroke="#5A6F64" fontSize={11} tickLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#101F18', 
                  borderColor: '#264234', 
                  borderRadius: '8px', 
                  color: '#F1F5F2', 
                  fontFamily: 'monospace' 
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="interpolatedCoverage" 
                stroke="#5A6F64" 
                strokeWidth={1.5} 
                strokeDasharray="4 4" 
                dot={false}
                name="Interpolated %" 
              />
              <Line 
                type="monotone" 
                dataKey="measuredCoverage" 
                stroke="#8BDBA5" 
                strokeWidth={2.5} 
                dot={{ r: 4, fill: '#8BDBA5', stroke: '#07110D', strokeWidth: 2 }}
                connectNulls={false}
                name="Measured %" 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Observation Timeline Cards */}
      <div className="glass-panel p-5 rounded-2xl border border-[#1B2E24]">
        <h3 className="text-sm font-bold font-display text-[#F1F5F2] mb-3">
          Chronological Satellite Passes & Inference Log
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
          {historicalData.slice(-4).reverse().map((item, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-[#07110D] border border-[#1B2E24]">
              <div className="flex justify-between text-[#91A39A] mb-1">
                <span>{item.date}</span>
                <span className={item.measuredCoverage ? 'text-[#8BDBA5]' : 'text-[#E5A93C]'}>
                  {item.measuredCoverage ? 'L2A PASS' : 'SPLINE'}
                </span>
              </div>
              <div className="text-lg font-bold text-[#F1F5F2]">
                {item.measuredCoverage ? `${item.measuredCoverage}%` : `${item.interpolatedCoverage}%*`}
              </div>
              <div className="text-[10px] text-[#5A6F64] mt-1 truncate">
                {item.type}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
