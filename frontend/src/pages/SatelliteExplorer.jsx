import React, { useState } from 'react';
import { 
  Satellite, 
  Search, 
  Calendar, 
  Cloud, 
  Layers, 
  ExternalLink, 
  Download, 
  Eye, 
  CheckCircle,
  Clock,
  Filter,
  Sparkles
} from 'lucide-react';
import { ForestApi } from '../services/api';

export default function SatelliteExplorer({ currentRegion, onNavigate }) {
  const [lat, setLat] = useState(12.824);
  const [lng, setLng] = useState(75.391);
  const [startDate, setStartDate] = useState('2026-10-01');
  const [endDate, setEndDate] = useState('2026-11-28');
  const [maxCloud, setMaxCloud] = useState(10);
  const [activeBandView, setActiveBandView] = useState('RGB'); // RGB | NIR | FalseColor | SWIR

  const sampleObservations = [
    {
      id: "S2B_MSIL2A_20261120T051949_N0511_R062_T43PDR",
      satellite: "Sentinel-2B",
      date: "2026-11-20",
      time: "05:19:49 UTC",
      cloudCover: 0.04,
      processingLevel: "Level-2A (Surface Reflectance)",
      resolution: "10m (B02, B03, B04, B08)",
      tileId: "T43PDR",
      bands: ["B02 (Blue)", "B03 (Green)", "B04 (Red)", "B08 (NIR)", "B11 (SWIR)"],
      status: "Ingested & Ready for U-Net",
      thumbnail: "https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "S2A_MSIL2A_20261115T052001_N0511_R062_T43PDR",
      satellite: "Sentinel-2A",
      date: "2026-11-15",
      time: "05:20:01 UTC",
      cloudCover: 1.18,
      processingLevel: "Level-2A (Surface Reflectance)",
      resolution: "10m (B02, B03, B04, B08)",
      tileId: "T43PDR",
      bands: ["B02", "B03", "B04", "B08"],
      status: "Ingested",
      thumbnail: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "S2B_MSIL2A_20261110T051939_N0511_R062_T43PDR",
      satellite: "Sentinel-2B",
      date: "2026-11-10",
      time: "05:19:39 UTC",
      cloudCover: 4.82,
      processingLevel: "Level-2A (Surface Reflectance)",
      resolution: "10m (B02, B03, B04, B08)",
      tileId: "T43PDR",
      bands: ["B02", "B03", "B04", "B08"],
      status: "Cloud-Masked",
      thumbnail: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#F1F5F2] flex items-center space-x-2">
            <span>Copernicus Sentinel-2 Satellite Explorer</span>
            <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-[#101F18] text-[#8BDBA5] border border-[#8BDBA5]/30">
              ESA COPERNICUS HUB
            </span>
          </h1>
          <p className="text-xs text-[#91A39A] font-mono mt-0.5">
            10-METRE MULTISPECTRAL IMAGERY ACQUISITION & PREPROCESSING ENGINE
          </p>
        </div>

        <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#101F18] border border-[#1B2E24] text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-[#8BDBA5]" />
          <span className="text-[#91A39A]">SENTINEL-2A/B STATUS:</span>
          <span className="text-[#8BDBA5] font-semibold">NOMINAL</span>
        </div>
      </div>

      {/* Query Filter Strip */}
      <div className="glass-panel p-4 rounded-xl border border-[#1B2E24] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 font-mono text-xs">
        <div>
          <label className="text-[#91A39A] block mb-1">LATITUDE / LONGITUDE</label>
          <div className="flex space-x-2">
            <input 
              type="number" 
              step="0.001" 
              value={lat} 
              onChange={(e) => setLat(Number(e.target.value))}
              className="w-1/2 p-2 rounded bg-[#07110D] border border-[#1B2E24] text-[#F1F5F2]"
            />
            <input 
              type="number" 
              step="0.001" 
              value={lng} 
              onChange={(e) => setLng(Number(e.target.value))}
              className="w-1/2 p-2 rounded bg-[#07110D] border border-[#1B2E24] text-[#F1F5F2]"
            />
          </div>
        </div>

        <div>
          <label className="text-[#91A39A] block mb-1">START DATE</label>
          <input 
            type="date" 
            value={startDate} 
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full p-2 rounded bg-[#07110D] border border-[#1B2E24] text-[#F1F5F2]"
          />
        </div>

        <div>
          <label className="text-[#91A39A] block mb-1">END DATE</label>
          <input 
            type="date" 
            value={endDate} 
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full p-2 rounded bg-[#07110D] border border-[#1B2E24] text-[#F1F5F2]"
          />
        </div>

        <div>
          <div className="flex justify-between text-[#91A39A] mb-1">
            <span>MAX CLOUD COVER</span>
            <span className="text-[#8BDBA5]">{maxCloud}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="30" 
            value={maxCloud} 
            onChange={(e) => setMaxCloud(Number(e.target.value))}
            className="w-full accent-[#8BDBA5] mt-1.5"
          />
        </div>

        <div className="flex items-end">
          <button
            className="w-full py-2.5 rounded-lg bg-[#8BDBA5] hover:bg-[#C7F36B] text-[#07110D] font-bold flex items-center justify-center space-x-1.5 transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Search Satellite Orbit</span>
          </button>
        </div>
      </div>

      {/* Observation Results Grid */}
      <div className="space-y-4">
        <div className="flex justify-between items-center text-xs font-mono text-[#91A39A]">
          <span className="text-[#F1F5F2] font-semibold">AVAILABLE SATELLITE PASSES (3 TILES IN REPOSITORY)</span>
          <span>SPATIAL COVERAGE: 100km x 100km PER TILE</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {sampleObservations.map((obs) => (
            <div key={obs.id} className="glass-panel rounded-2xl border border-[#1B2E24] overflow-hidden flex flex-col justify-between">
              {/* Image preview with composite selector */}
              <div className="relative h-48 bg-[#07110D] border-b border-[#1B2E24] overflow-hidden">
                <img 
                  src={obs.thumbnail} 
                  alt={obs.id} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#07110D]/80 text-[10px] font-mono text-[#8BDBA5] border border-[#1B2E24]">
                  {obs.satellite} • {obs.date}
                </div>
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-[#07110D]/80 text-[10px] font-mono text-[#F1F5F2] border border-[#1B2E24] flex items-center space-x-1">
                  <Cloud className="w-3 h-3 text-[#91A39A]" />
                  <span>{obs.cloudCover}% Cloud</span>
                </div>

                <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-[10px] font-mono bg-[#07110D]/90 px-2 py-1 rounded">
                  <span className="text-[#91A39A]">TILE: {obs.tileId}</span>
                  <span className="text-[#C7F36B]">{obs.status}</span>
                </div>
              </div>

              {/* Observation Metadata */}
              <div className="p-4 space-y-3 font-mono text-xs">
                <div className="text-[11px] text-[#91A39A] truncate font-mono" title={obs.id}>
                  {obs.id}
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2 rounded bg-[#07110D] border border-[#1B2E24]">
                    <div className="text-[#5A6F64]">TIME</div>
                    <div className="text-[#F1F5F2]">{obs.time}</div>
                  </div>
                  <div className="p-2 rounded bg-[#07110D] border border-[#1B2E24]">
                    <div className="text-[#5A6F64]">LEVEL</div>
                    <div className="text-[#8BDBA5]">BOA L2A</div>
                  </div>
                </div>

                <div>
                  <div className="text-[10px] text-[#5A6F64] mb-1">AVAILABLE BANDS (10M):</div>
                  <div className="flex flex-wrap gap-1">
                    {obs.bands.map((b, i) => (
                      <span key={i} className="px-1.5 py-0.5 rounded bg-[#101F18] border border-[#1B2E24] text-[10px] text-[#8BDBA5]">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#1B2E24] flex items-center space-x-2">
                  <button
                    onClick={() => onNavigate('ai-analysis')}
                    className="flex-1 py-2 rounded-lg bg-[#8BDBA5] hover:bg-[#C7F36B] text-[#07110D] font-bold text-xs flex items-center justify-center space-x-1 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Segment with U-Net</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
