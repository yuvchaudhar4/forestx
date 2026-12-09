import React, { useState } from 'react';
import { 
  GitCompare, 
  Calendar, 
  Download, 
  AlertTriangle, 
  Layers, 
  ShieldAlert, 
  Sliders, 
  Sparkles,
  ArrowRight,
  Filter,
  Check
} from 'lucide-react';
import { ForestApi } from '../services/api';

export default function ChangeDetection({ currentRegion, onNavigate }) {
  const [t1Date, setT1Date] = useState('2025-11-15');
  const [t2Date, setT2Date] = useState('2026-11-20');
  const [sliderPos, setSliderPos] = useState(50);
  const [viewMode, setViewMode] = useState('slider'); // slider | side-by-side | difference-only
  const [minAreaFilter, setMinAreaFilter] = useState(0.5); // hectares
  const [confidenceFilter, setConfidenceFilter] = useState(0.80);
  const [changeResult, setChangeResult] = useState({
    potential_loss_ha: 32.4,
    potential_loss_km2: 0.324,
    clusters_detected: 6,
    avg_confidence: 0.924,
    seasonal_phenology_rejection_pct: 14.2,
    cloud_masked_pct: 0.0,
    status: 'Verified Disturbance Front',
    geojson_features_count: 6
  });

  const handleExportGeoJson = () => {
    const geojson = {
      type: "FeatureCollection",
      metadata: {
        platform: "FORESTWATCH AI",
        region: currentRegion?.name || "Western Ghats",
        baseline_observation: t1Date,
        target_observation: t2Date,
        algorithm: "U-Net Multi-Temporal Differencing",
        total_loss_ha: changeResult.potential_loss_ha,
        confidence: changeResult.avg_confidence
      },
      features: [
        {
          type: "Feature",
          properties: {
            alert_id: "ALT-WG-2026-081",
            loss_ha: 14.8,
            confidence: 0.94,
            transition: "Dense Forest -> Cleared Soil",
            detected_at: t2Date
          },
          geometry: {
            type: "Polygon",
            coordinates: [[[75.38, 12.80], [75.42, 12.80], [75.43, 12.84], [75.39, 12.85], [75.38, 12.80]]]
          }
        },
        {
          type: "Feature",
          properties: {
            alert_id: "ALT-WG-2026-082",
            loss_ha: 17.6,
            confidence: 0.91,
            transition: "Secondary Forest -> Disturbed",
            detected_at: t2Date
          },
          geometry: {
            type: "Polygon",
            coordinates: [[[75.48, 12.90], [75.52, 12.91], [75.51, 12.93], [75.47, 12.92], [75.48, 12.90]]]
          }
        }
      ]
    };

    const blob = new Blob([JSON.stringify(geojson, null, 2)], { type: 'application/geo+json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `forestwatch_change_detection_${t1Date}_to_${t2Date}.geojson`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#F1F5F2] flex items-center space-x-2">
            <span>Multi-Temporal Forest Change Detection</span>
            <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-[#FF6464]/20 text-[#FF6464] border border-[#FF6464]/30">
              Δ DEFORESTATION DETECTOR
            </span>
          </h1>
          <p className="text-xs text-[#91A39A] font-mono mt-0.5">
            SECTOR: {currentRegion?.name || 'Western Ghats'} • TEMPORAL DELTA: 12 MONTHS
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleExportGeoJson}
            className="px-3.5 py-2 rounded-lg bg-[#101F18] border border-[#8BDBA5]/30 hover:border-[#8BDBA5] text-xs font-mono text-[#8BDBA5] flex items-center space-x-2 transition-colors shadow-glow-green"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Disturbance GeoJSON</span>
          </button>
        </div>
      </div>

      {/* Control Strip: Observation Pickers & View Modes */}
      <div className="glass-panel p-4 rounded-xl border border-[#1B2E24] flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
        {/* Date T1 & T2 selection */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <span className="text-[#8BDBA5] font-semibold">T₁ (BASELINE):</span>
            <select
              value={t1Date}
              onChange={(e) => setT1Date(e.target.value)}
              className="p-1.5 rounded bg-[#07110D] border border-[#1B2E24] text-[#F1F5F2]"
            >
              <option value="2025-11-15">2025-11-15 • Sentinel-2A</option>
              <option value="2024-11-10">2024-11-10 • Sentinel-2B</option>
              <option value="2023-11-12">2023-11-12 • Sentinel-2A</option>
            </select>
          </div>

          <ArrowRight className="w-4 h-4 text-[#5A6F64] hidden sm:block" />

          <div className="flex items-center space-x-2">
            <span className="text-[#FF6464] font-semibold">T₂ (CURRENT):</span>
            <select
              value={t2Date}
              onChange={(e) => setT2Date(e.target.value)}
              className="p-1.5 rounded bg-[#07110D] border border-[#1B2E24] text-[#F1F5F2]"
            >
              <option value="2026-11-20">2026-11-20 • Sentinel-2B (Newest)</option>
              <option value="2026-08-15">2026-08-15 • Sentinel-2A</option>
            </select>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center space-x-2 bg-[#07110D] p-1 rounded-lg border border-[#1B2E24]">
          <button
            onClick={() => setViewMode('slider')}
            className={`px-3 py-1 rounded text-[11px] transition-colors ${
              viewMode === 'slider' ? 'bg-[#101F18] text-[#8BDBA5] font-bold' : 'text-[#91A39A]'
            }`}
          >
            Comparison Slider
          </button>
          <button
            onClick={() => setViewMode('side-by-side')}
            className={`px-3 py-1 rounded text-[11px] transition-colors ${
              viewMode === 'side-by-side' ? 'bg-[#101F18] text-[#8BDBA5] font-bold' : 'text-[#91A39A]'
            }`}
          >
            Side-by-Side
          </button>
          <button
            onClick={() => setViewMode('difference-only')}
            className={`px-3 py-1 rounded text-[11px] transition-colors ${
              viewMode === 'difference-only' ? 'bg-[#101F18] text-[#FF6464] font-bold' : 'text-[#91A39A]'
            }`}
          >
            Loss Overlay Only
          </button>
        </div>
      </div>

      {/* Main Visual Comparison Canvas & Metrics Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Canvas (8 cols) */}
        <div className="lg:col-span-8 glass-panel-elevated p-4 rounded-2xl border border-[#1B2E24] space-y-3">
          <div className="flex justify-between items-center text-xs font-mono text-[#91A39A]">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#FF6464] animate-ping" />
              <span className="text-[#F1F5F2] font-semibold">DETECTION DELTA CANVAS</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-[#8BDBA5]">T₁: {t1Date}</span>
              <span className="text-[#FF6464]">T₂: {t2Date}</span>
            </div>
          </div>

          {/* Interactive Screen Viewport */}
          <div className="relative h-96 sm:h-[460px] rounded-xl overflow-hidden bg-[#07110D] border border-[#1B2E24] select-none">
            {/* T1 Baseline Image Layer */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ 
                backgroundImage: `url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80')`,
                filter: 'contrast(1.15) brightness(0.85)'
              }}
            >
              <div className="absolute top-4 left-4 px-2 py-1 rounded bg-[#07110D]/80 text-[11px] font-mono text-[#8BDBA5] border border-[#1B2E24]">
                T₁ BASELINE ({t1Date}) • DENSE CANOPY
              </div>
            </div>

            {/* T2 New Image Layer clipped by slider in slider mode */}
            {viewMode === 'slider' && (
              <div 
                className="absolute inset-0 bg-cover bg-center overflow-hidden"
                style={{ 
                  clipPath: `polygon(${sliderPos}% 0, 100% 0, 100% 100%, ${sliderPos}% 100%)`,
                  backgroundImage: `url('https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=1600&q=80')`,
                  filter: 'contrast(1.15) brightness(0.9)'
                }}
              >
                <div className="absolute top-4 right-4 px-2 py-1 rounded bg-[#07110D]/80 text-[11px] font-mono text-[#FF6464] border border-[#1B2E24]">
                  T₂ RECENT ({t2Date})
                </div>

                {/* Deforestation Loss Polygons Highlight Overlay */}
                <div className="absolute top-1/3 right-1/4 w-36 h-28 border-2 border-[#FF6464] bg-[#FF6464]/30 rounded-lg flex flex-col justify-between p-2">
                  <div className="text-[10px] font-mono text-[#FF6464] font-bold bg-[#07110D]/80 px-1 py-0.5 rounded w-fit">
                    LOSS: -14.8 HA
                  </div>
                  <div className="text-[9px] font-mono text-white bg-[#FF6464]/80 px-1 py-0.5 rounded self-end">
                    CONF: 94%
                  </div>
                </div>
              </div>
            )}

            {/* Difference Only Mode */}
            {viewMode === 'difference-only' && (
              <div className="absolute inset-0 bg-[#07110D]/60 backdrop-blur-xs flex items-center justify-center">
                <div className="border-2 border-dashed border-[#FF6464] bg-[#FF6464]/20 p-6 rounded-2xl text-center space-y-2">
                  <AlertTriangle className="w-8 h-8 text-[#FF6464] mx-auto animate-bounce" />
                  <div className="text-sm font-bold font-mono text-[#FF6464]">
                    POTENTIAL DEFORESTATION DETECTED: -32.4 HECTARES
                  </div>
                  <div className="text-xs font-mono text-[#91A39A]">
                    6 Disjoint Clusters • High Spatial Cohesion • Low Phenological Risk
                  </div>
                </div>
              </div>
            )}

            {/* Draggable Divider */}
            {viewMode === 'slider' && (
              <>
                <div 
                  className="absolute top-0 bottom-0 w-1 bg-[#C7F36B] shadow-[0_0_15px_#C7F36B] cursor-ew-resize flex items-center justify-center z-10"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="w-7 h-7 rounded-full bg-[#07110D] border-2 border-[#C7F36B] flex items-center justify-center text-xs text-[#C7F36B] font-bold">
                    ↔
                  </div>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-20"
                />
              </>
            )}

            {/* Bottom Floating Legend */}
            <div className="absolute bottom-4 left-4 z-10 flex items-center space-x-3 px-3 py-1.5 rounded-lg bg-[#07110D]/90 border border-[#1B2E24] text-[11px] font-mono">
              <span className="flex items-center space-x-1.5 text-[#8BDBA5]">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#8BDBA5]" />
                <span>Persistent Canopy</span>
              </span>
              <span className="flex items-center space-x-1.5 text-[#FF6464]">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#FF6464]" />
                <span>Potential Loss (Cleared)</span>
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center text-xs font-mono text-[#91A39A]">
            <span>SLIDER POSITION: {sliderPos}%</span>
            <span className="text-[#C7F36B]">SPATIAL REGISTRATION: SUB-PIXEL ALIGNED</span>
          </div>
        </div>

        {/* Intelligence & Loss Metrics Panel (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="glass-panel p-4 rounded-xl border border-[#FF6464]/30 bg-[#161214]/60 space-y-4 font-mono text-xs">
            <div className="flex justify-between items-center pb-2 border-b border-[#1B2E24]">
              <span className="font-bold text-[#FF6464] uppercase tracking-wider">
                Disturbance Analysis
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-[#FF6464]/20 text-[#FF6464] font-bold">
                ELEVATED
              </span>
            </div>

            {/* Total Loss Number */}
            <div className="p-4 rounded-xl bg-[#07110D] border border-[#FF6464]/30 text-center">
              <div className="text-[10px] text-[#91A39A] mb-1">CALCULATED POTENTIAL LOSS</div>
              <div className="text-3xl font-extrabold text-[#FF6464]">
                -{changeResult.potential_loss_ha} <span className="text-sm font-normal">HA</span>
              </div>
              <div className="text-[11px] text-[#91A39A] mt-1">
                ≈ {changeResult.potential_loss_km2} km² affected area
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between p-2 rounded bg-[#07110D] border border-[#1B2E24]">
                <span className="text-[#91A39A]">CLUSTERS DETECTED:</span>
                <span className="text-[#F1F5F2] font-bold">{changeResult.clusters_detected}</span>
              </div>

              <div className="flex justify-between p-2 rounded bg-[#07110D] border border-[#1B2E24]">
                <span className="text-[#91A39A]">AVG CONFIDENCE:</span>
                <span className="text-[#8BDBA5] font-bold">{(changeResult.avg_confidence * 100).toFixed(1)}%</span>
              </div>

              <div className="flex justify-between p-2 rounded bg-[#07110D] border border-[#1B2E24]">
                <span className="text-[#91A39A]">SEASONAL FILTERING:</span>
                <span className="text-[#C7F36B] font-bold">Passed (14.2% rejected)</span>
              </div>

              <div className="flex justify-between p-2 rounded bg-[#07110D] border border-[#1B2E24]">
                <span className="text-[#91A39A]">CLOUD ARTIFACTS:</span>
                <span className="text-[#8BDBA5] font-bold">0.0% (Clean)</span>
              </div>
            </div>

            {/* Area filter slider */}
            <div className="pt-2 border-t border-[#1B2E24]">
              <div className="flex justify-between text-[#91A39A] mb-1 text-[11px]">
                <span>MIN CLUSTER AREA</span>
                <span className="text-[#F1F5F2] font-bold">{minAreaFilter} HA</span>
              </div>
              <input 
                type="range" 
                min="0.1" 
                max="5.0" 
                step="0.1"
                value={minAreaFilter}
                onChange={(e) => setMinAreaFilter(Number(e.target.value))}
                className="w-full accent-[#FF6464]"
              />
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('alerts')}
                className="w-full py-2.5 rounded-lg bg-[#FF6464]/20 hover:bg-[#FF6464]/30 text-[#FF6464] border border-[#FF6464]/40 font-bold flex items-center justify-center space-x-1.5 transition-colors"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Elevate to Official Alert</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
