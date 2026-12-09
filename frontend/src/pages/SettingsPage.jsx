import React, { useState } from 'react';
import { 
  Settings, 
  Key, 
  Database, 
  Cpu, 
  Satellite, 
  CheckCircle, 
  Save, 
  Radio,
  Sliders,
  Shield,
  Layers
} from 'lucide-react';

export default function SettingsPage() {
  const [copernicusClientId, setCopernicusClientId] = useState('demo-copernicus-client-id');
  const [copernicusSecret, setCopernicusSecret] = useState('••••••••••••••••••••••••••••••••');
  const [cloudThreshold, setCloudThreshold] = useState(15);
  const [minDetectionHa, setMinDetectionHa] = useState(0.5);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold font-display text-[#F1F5F2] flex items-center space-x-2">
          <span>Platform Settings & Data Engine</span>
        </h1>
        <p className="text-xs text-[#91A39A] font-mono mt-0.5">
          CONFIGURE SATELLITE ACCESS, U-NET INFERENCE PARAMETERS & GEOSPATIAL STORAGE
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Copernicus Sentinel-2 API Config */}
        <div className="glass-panel p-5 rounded-2xl border border-[#1B2E24] space-y-4 font-mono text-xs">
          <div className="flex justify-between items-center pb-2 border-b border-[#1B2E24]">
            <div className="flex items-center space-x-2 text-[#8BDBA5] font-bold">
              <Satellite className="w-4 h-4" />
              <span>COPERNICUS DATA SPACE ECOSYSTEM (SENTINEL-2)</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded bg-[#162820] text-[#8BDBA5] border border-[#8BDBA5]/30">
              CONNECTED
            </span>
          </div>

          <p className="text-[#91A39A] text-[11px] leading-relaxed">
            Enter OAuth2 client credentials from the Copernicus Data Space Portal (dataspace.copernicus.eu). 
            When omitted, ForestWatch operates in cached offline repository mode.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[#91A39A] block mb-1">CLIENT ID</label>
              <input
                type="text"
                value={copernicusClientId}
                onChange={(e) => setCopernicusClientId(e.target.value)}
                className="w-full p-2.5 rounded-lg bg-[#07110D] border border-[#1B2E24] text-[#F1F5F2] focus:border-[#8BDBA5] focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[#91A39A] block mb-1">CLIENT SECRET</label>
              <input
                type="password"
                value={copernicusSecret}
                onChange={(e) => setCopernicusSecret(e.target.value)}
                className="w-full p-2.5 rounded-lg bg-[#07110D] border border-[#1B2E24] text-[#F1F5F2] focus:border-[#8BDBA5] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* U-Net Inference & Quality Thresholds */}
        <div className="glass-panel p-5 rounded-2xl border border-[#1B2E24] space-y-4 font-mono text-xs">
          <div className="flex items-center space-x-2 text-[#8BDBA5] font-bold pb-2 border-b border-[#1B2E24]">
            <Cpu className="w-4 h-4" />
            <span>AI SEGMENTATION & DEFORESTATION THRESHOLDS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <div className="flex justify-between text-[#91A39A] mb-1">
                <span>MAX CLOUD SCREENING TOLERANCE</span>
                <span className="text-[#8BDBA5]">{cloudThreshold}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="30" 
                value={cloudThreshold}
                onChange={(e) => setCloudThreshold(Number(e.target.value))}
                className="w-full accent-[#8BDBA5]"
              />
              <p className="text-[10px] text-[#5A6F64] mt-1">
                Tiles exceeding this cloud fraction are automatically rejected or masked.
              </p>
            </div>

            <div>
              <div className="flex justify-between text-[#91A39A] mb-1">
                <span>MIN DISTURBANCE ALERT AREA</span>
                <span className="text-[#FF6464]">{minDetectionHa} HECTARES</span>
              </div>
              <input 
                type="range" 
                min="0.1" 
                max="5.0" 
                step="0.1"
                value={minDetectionHa}
                onChange={(e) => setMinDetectionHa(Number(e.target.value))}
                className="w-full accent-[#FF6464]"
              />
              <p className="text-[10px] text-[#5A6F64] mt-1">
                Minimum contiguous cluster size required to trigger an alert.
              </p>
            </div>
          </div>
        </div>

        {/* Database & Spatial Engine */}
        <div className="glass-panel p-5 rounded-2xl border border-[#1B2E24] space-y-3 font-mono text-xs">
          <div className="flex items-center space-x-2 text-[#8BDBA5] font-bold pb-2 border-b border-[#1B2E24]">
            <Database className="w-4 h-4" />
            <span>POSTGRESQL / POSTGIS GEOSPATIAL DATABASE</span>
          </div>

          <div className="flex justify-between items-center text-[11px] p-2.5 rounded-lg bg-[#07110D] border border-[#1B2E24]">
            <span className="text-[#91A39A]">DATABASE DRIVER:</span>
            <span className="text-[#8BDBA5] font-semibold">SQLAlchemy + PostGIS / SQLite Spatial Fallback</span>
          </div>

          <div className="flex justify-between items-center text-[11px] p-2.5 rounded-lg bg-[#07110D] border border-[#1B2E24]">
            <span className="text-[#91A39A]">VECTOR GEOMETRY STORAGE:</span>
            <span className="text-[#C7F36B] font-semibold">GeoJSON / WKB EPSG:4326</span>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-between pt-2">
          {savedSuccess ? (
            <span className="text-xs font-mono text-[#8BDBA5] flex items-center space-x-1.5 animate-pulse">
              <CheckCircle className="w-4 h-4" />
              <span>Platform configuration updated successfully.</span>
            </span>
          ) : <div />}

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#8BDBA5] hover:bg-[#C7F36B] text-[#07110D] font-mono font-bold text-xs flex items-center space-x-2 transition-all shadow-glow-accent"
          >
            <Save className="w-4 h-4" />
            <span>Save Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
}
