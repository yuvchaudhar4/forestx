import React, { useState, useEffect } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid 
} from 'recharts';
import { 
  ShieldAlert, 
  Trees, 
  TrendingDown, 
  Satellite, 
  MapPin, 
  Clock, 
  ArrowUpRight, 
  AlertTriangle,
  ChevronRight,
  Info,
  CheckCircle2
} from 'lucide-react';
import { ForestApi } from '../services/api';

export default function DashboardOverview({ currentRegion, onNavigate, onSelectRegion }) {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDemoData, setIsDemoData] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function loadMetrics() {
      setLoading(true);
      try {
        const data = await ForestApi.getDashboardMetrics();
        if (mounted) {
          setMetrics(data);
          setIsDemoData(Boolean(data.is_demo));
        }
      } catch (err) {
        console.warn("Using fallback demo metrics due to API connection:", err);
        if (mounted) {
          setIsDemoData(true);
          setMetrics({
            is_demo: true,
            total_monitored_area_ha: 428000,
            estimated_forest_coverage_pct: 78.4,
            potential_forest_loss_ha: 412.5,
            detection_events_count: 38,
            regions_requiring_investigation: 3,
            historical_coverage_trend: [
              { date: '2023-Q1', coverage: 81.2, loss: 45.2 },
              { date: '2023-Q2', coverage: 80.8, loss: 52.1 },
              { date: '2023-Q3', coverage: 80.5, loss: 38.0 },
              { date: '2023-Q4', coverage: 80.1, loss: 61.4 },
              { date: '2024-Q1', coverage: 79.6, loss: 74.8 },
              { date: '2024-Q2', coverage: 79.2, loss: 58.2 },
              { date: '2024-Q3', coverage: 78.9, loss: 42.0 },
              { date: '2024-Q4', coverage: 78.4, loss: 82.5 },
            ],
            recent_detection_events: [
              { id: 'ALT-WG-01', location: 'Western Ghats - Agumbe Corridor', date: '2026-11-20', area_ha: 14.2, confidence: 0.94, status: 'Under Review' },
              { id: 'ALT-NE-04', location: 'Northeast India - Namdapha Buffer', date: '2026-11-18', area_ha: 28.6, confidence: 0.91, status: 'New' },
              { id: 'ALT-CI-02', location: 'Central India - Kanha-Pench Corridor', date: '2026-11-14', area_ha: 8.5, confidence: 0.88, status: 'Verified' },
              { id: 'ALT-SB-01', location: 'Sundarbans - Tidal Mangrove Edge', date: '2026-11-10', area_ha: 5.1, confidence: 0.82, status: 'Dismissed' },
            ],
            regional_summary: [
              { region: 'Western Ghats', coverage: 82.4, loss_rate: 'Low-Med' },
              { region: 'Northeast India', coverage: 74.1, loss_rate: 'High' },
              { region: 'Central India', coverage: 62.8, loss_rate: 'Moderate' },
              { region: 'Sundarbans', coverage: 91.5, loss_rate: 'Low' },
            ]
          });
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadMetrics();
    return () => { mounted = false; };
  }, [currentRegion]);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header bar with DEMO DATA banner if applicable */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center space-x-3">
            <h1 className="text-2xl font-bold font-display text-[#F1F5F2]">
              Environmental Intelligence Overview
            </h1>
            {isDemoData && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#E5A93C]/10 text-[#E5A93C] border border-[#E5A93C]/30 flex items-center space-x-1">
                <Info className="w-3 h-3" />
                <span>DEMO DATA - LIVE BACKEND SYNCHRONIZING</span>
              </span>
            )}
          </div>
          <p className="text-xs text-[#91A39A] font-mono mt-0.5">
            SECTOR: {currentRegion?.name || 'All Monitored Regions'} • REFRESH CADENCE: 5-DAY SENTINEL-2 ORBIT
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => onNavigate('map')}
            className="px-3.5 py-2 rounded-lg bg-[#101F18] border border-[#1B2E24] hover:border-[#8BDBA5]/40 text-xs font-mono text-[#F1F5F2] flex items-center space-x-2 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-[#8BDBA5]" />
            <span>Open Interactive Map</span>
          </button>
          <button
            onClick={() => onNavigate('ai-analysis')}
            className="px-3.5 py-2 rounded-lg bg-[#8BDBA5] hover:bg-[#C7F36B] text-[#07110D] text-xs font-mono font-bold flex items-center space-x-2 transition-colors"
          >
            <Satellite className="w-3.5 h-3.5" />
            <span>Run U-Net Analysis</span>
          </button>
        </div>
      </div>

      {/* 5 Core Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Area */}
        <div className="glass-panel p-4 rounded-xl border border-[#1B2E24]">
          <div className="flex justify-between items-start text-xs font-mono text-[#91A39A] mb-2">
            <span>TOTAL MONITORED</span>
            <Trees className="w-4 h-4 text-[#8BDBA5]" />
          </div>
          <div className="text-2xl font-bold font-mono text-[#F1F5F2]">
            {metrics?.total_monitored_area_ha?.toLocaleString() || '428,000'} <span className="text-xs font-normal text-[#91A39A]">HA</span>
          </div>
          <div className="text-[11px] text-[#8BDBA5] mt-1 font-mono">
            ~4,280 km² Ingestion Area
          </div>
        </div>

        {/* Forest Coverage */}
        <div className="glass-panel p-4 rounded-xl border border-[#1B2E24]">
          <div className="flex justify-between items-start text-xs font-mono text-[#91A39A] mb-2">
            <span>EST. FOREST COVER</span>
            <span className="w-2 h-2 rounded-full bg-[#8BDBA5]" />
          </div>
          <div className="text-2xl font-bold font-mono text-[#8BDBA5]">
            {metrics?.estimated_forest_coverage_pct || 78.4}%
          </div>
          <div className="text-[11px] text-[#91A39A] mt-1 font-mono">
            Canopy Closure &gt; 30%
          </div>
        </div>

        {/* Potential Loss */}
        <div className="glass-panel p-4 rounded-xl border border-[#FF6464]/30 bg-[#161214]/50">
          <div className="flex justify-between items-start text-xs font-mono text-[#FF6464] mb-2">
            <span>POTENTIAL LOSS</span>
            <TrendingDown className="w-4 h-4 text-[#FF6464]" />
          </div>
          <div className="text-2xl font-bold font-mono text-[#FF6464]">
            {metrics?.potential_forest_loss_ha || 412.5} <span className="text-xs font-normal text-[#FF6464]/80">HA</span>
          </div>
          <div className="text-[11px] text-[#FF6464]/80 mt-1 font-mono">
            Last 12-Month Delta
          </div>
        </div>

        {/* Detection Events */}
        <div className="glass-panel p-4 rounded-xl border border-[#1B2E24]">
          <div className="flex justify-between items-start text-xs font-mono text-[#91A39A] mb-2">
            <span>DETECTION EVENTS</span>
            <AlertTriangle className="w-4 h-4 text-[#E5A93C]" />
          </div>
          <div className="text-2xl font-bold font-mono text-[#F1F5F2]">
            {metrics?.detection_events_count || 38}
          </div>
          <div className="text-[11px] text-[#E5A93C] mt-1 font-mono">
            Requires Ground Check
          </div>
        </div>

        {/* Critical Hotspots */}
        <div className="glass-panel p-4 rounded-xl border border-[#1B2E24]">
          <div className="flex justify-between items-start text-xs font-mono text-[#91A39A] mb-2">
            <span>PRIORITY ZONES</span>
            <ShieldAlert className="w-4 h-4 text-[#C7F36B]" />
          </div>
          <div className="text-2xl font-bold font-mono text-[#C7F36B]">
            {metrics?.regions_requiring_investigation || 3}
          </div>
          <div className="text-[11px] text-[#91A39A] mt-1 font-mono">
            Active Deforestation Fronts
          </div>
        </div>
      </div>

      {/* Main Analytical Visualizations (Recharts) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Coverage & Loss Trend Chart */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl border border-[#1B2E24]">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-sm font-bold font-display text-[#F1F5F2]">
                Historical Forest Canopy & Deforestation Loss (ha)
              </h3>
              <p className="text-xs text-[#91A39A] font-mono">
                Quarterly U-Net Segmentation Series (2023 - 2026)
              </p>
            </div>
            <div className="flex items-center space-x-3 text-xs font-mono">
              <span className="flex items-center space-x-1.5 text-[#8BDBA5]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8BDBA5]" />
                <span>Canopy %</span>
              </span>
              <span className="flex items-center space-x-1.5 text-[#FF6464]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6464]" />
                <span>Loss (ha)</span>
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metrics?.historical_coverage_trend || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="coverageGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8BDBA5" stopOpacity={0.35}/>
                    <stop offset="95%" stopColor="#8BDBA5" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="lossGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6464" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#FF6464" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1B2E24" />
                <XAxis dataKey="date" stroke="#5A6F64" fontSize={11} tickLine={false} />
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
                <Area type="monotone" dataKey="coverage" stroke="#8BDBA5" strokeWidth={2} fillOpacity={1} fill="url(#coverageGradient)" name="Canopy %" />
                <Area type="monotone" dataKey="loss" stroke="#FF6464" strokeWidth={2} fillOpacity={1} fill="url(#lossGradient)" name="Loss (ha)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Regional Monitoring Distribution */}
        <div className="glass-panel p-5 rounded-2xl border border-[#1B2E24] flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold font-display text-[#F1F5F2] mb-1">
              Biophilic Integrity by Region
            </h3>
            <p className="text-xs text-[#91A39A] font-mono mb-4">
              Current Monitored Sectors
            </p>

            <div className="space-y-3 font-mono text-xs">
              {(metrics?.regional_summary || []).map((r, i) => (
                <div key={i} className="p-3 rounded-xl bg-[#07110D] border border-[#1B2E24]">
                  <div className="flex justify-between text-[#F1F5F2] mb-1">
                    <span className="font-semibold">{r.region}</span>
                    <span className="text-[#8BDBA5] font-bold">{r.coverage}%</span>
                  </div>
                  <div className="w-full bg-[#101F18] h-1.5 rounded-full overflow-hidden mb-1.5">
                    <div 
                      className="bg-gradient-to-r from-[#3DA66B] to-[#8BDBA5] h-full rounded-full"
                      style={{ width: `${r.coverage}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-[#91A39A]">
                    <span>Deforestation Risk</span>
                    <span className={r.loss_rate === 'High' ? 'text-[#FF6464] font-bold' : 'text-[#8BDBA5]'}>
                      {r.loss_rate}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigate('forest-intelligence')}
            className="w-full mt-4 py-2 px-3 rounded-lg bg-[#101F18] hover:bg-[#162820] text-xs font-mono text-[#8BDBA5] border border-[#8BDBA5]/30 flex items-center justify-center space-x-1 transition-colors"
          >
            <span>Deep Geospatial Analytics</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Recent Alerts & Observations Row */}
      <div className="glass-panel p-5 rounded-2xl border border-[#1B2E24]">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-sm font-bold font-display text-[#F1F5F2]">
              Recent Forest Disturbance Events & Alerts
            </h3>
            <p className="text-xs text-[#91A39A] font-mono">
              Auto-flagged via U-Net Multi-Temporal Differencing
            </p>
          </div>
          <button
            onClick={() => onNavigate('alerts')}
            className="text-xs font-mono text-[#8BDBA5] hover:text-[#C7F36B] flex items-center space-x-1"
          >
            <span>View All in Alert Center</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className="border-b border-[#1B2E24] text-[#91A39A]">
                <th className="pb-2">ALERT ID</th>
                <th className="pb-2">GEOGRAPHICAL SECTOR</th>
                <th className="pb-2">DETECTION DATE</th>
                <th className="pb-2">AFFECTED AREA</th>
                <th className="pb-2">MODEL CONFIDENCE</th>
                <th className="pb-2">STATUS</th>
                <th className="pb-2 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B2E24]/60">
              {(metrics?.recent_detection_events || []).map((ev) => (
                <tr key={ev.id} className="hover:bg-[#101F18]/50">
                  <td className="py-3 text-[#C7F36B] font-semibold">{ev.id}</td>
                  <td className="py-3 text-[#F1F5F2]">{ev.location}</td>
                  <td className="py-3 text-[#91A39A]">{ev.date}</td>
                  <td className="py-3 text-[#FF6464] font-bold">{ev.area_ha} HA</td>
                  <td className="py-3 text-[#8BDBA5]">{(ev.confidence * 100).toFixed(1)}%</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      ev.status === 'Verified' ? 'bg-[#FF6464]/20 text-[#FF6464]' :
                      ev.status === 'Under Review' ? 'bg-[#E5A93C]/20 text-[#E5A93C]' :
                      ev.status === 'New' ? 'bg-[#C7F36B]/20 text-[#C7F36B]' :
                      'bg-[#101F18] text-[#91A39A]'
                    }`}>
                      {ev.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => onNavigate('change-detection')}
                      className="px-2 py-1 rounded bg-[#101F18] hover:bg-[#162820] text-[#8BDBA5] border border-[#1B2E24] text-[11px]"
                    >
                      Inspect Δ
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
