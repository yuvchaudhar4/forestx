import React, { useState } from 'react';
import { 
  Bell, 
  ShieldAlert, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ArrowRight,
  Filter,
  Eye,
  FileText
} from 'lucide-react';
import { ForestApi } from '../services/api';

export default function AlertCenter({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedAlert, setSelectedAlert] = useState(null);

  const [alerts, setAlerts] = useState([
    {
      id: "ALT-WG-2026-081",
      location: "Western Ghats - Agumbe Rainforest Core",
      coordinates: "12.824°N, 75.391°E",
      date: "2026-11-20",
      area_ha: 14.8,
      confidence: 0.94,
      status: "Under Review",
      previous_obs: "2025-11-15 (Sentinel-2A)",
      current_obs: "2026-11-20 (Sentinel-2B)",
      disturbance_type: "Commercial Encroachment / Plantation Expansion",
      verification_notes: "High NDVI drop confirmed across NIR Band 08. Field verification team dispatched by Forest Department."
    },
    {
      id: "ALT-NE-2026-042",
      location: "Northeast India - Namdapha Biosphere Edge",
      coordinates: "27.153°N, 94.727°E",
      date: "2026-11-18",
      area_ha: 28.6,
      confidence: 0.91,
      status: "New",
      previous_obs: "2025-11-10 (Sentinel-2B)",
      current_obs: "2026-11-18 (Sentinel-2A)",
      disturbance_type: "Shifting Agricultural Clearance / Jhum",
      verification_notes: "Awaiting automated seasonal verification against 3-year baseline."
    },
    {
      id: "ALT-CI-2026-019",
      location: "Central India - Kanha-Pench Tiger Corridor",
      coordinates: "22.334°N, 80.611°E",
      date: "2026-11-14",
      area_ha: 8.5,
      confidence: 0.88,
      status: "Verified",
      previous_obs: "2025-11-05 (Sentinel-2A)",
      current_obs: "2026-11-14 (Sentinel-2B)",
      disturbance_type: "Linear Infrastructure Clearance (Transmission Line)",
      verification_notes: "Verified against State Forest GIS survey records."
    },
    {
      id: "ALT-SB-2026-007",
      location: "Sundarbans - Tidal Mangrove Edge",
      coordinates: "21.949°N, 89.183°E",
      date: "2026-11-10",
      area_ha: 5.1,
      confidence: 0.82,
      status: "Dismissed",
      previous_obs: "2025-10-28 (Sentinel-2A)",
      current_obs: "2026-11-10 (Sentinel-2B)",
      disturbance_type: "Natural Tidal Inundation / Temporary Waterlogging",
      verification_notes: "NDWI moisture index showed subsequent mangrove recovery post-ebb tide."
    }
  ]);

  const handleUpdateStatus = (id, newStatus) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a));
    if (selectedAlert && selectedAlert.id === id) {
      setSelectedAlert({ ...selectedAlert, status: newStatus });
    }
  };

  const filteredAlerts = activeFilter === 'All' 
    ? alerts 
    : alerts.filter(a => a.status === activeFilter);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-[#F1F5F2] flex items-center space-x-2">
            <span>Forest Disturbance Alert Center</span>
            <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-[#FF6464]/20 text-[#FF6464] border border-[#FF6464]/30">
              {alerts.filter(a => a.status === 'New' || a.status === 'Under Review').length} ACTIVE ALERTS
            </span>
          </h1>
          <p className="text-xs text-[#91A39A] font-mono mt-0.5">
            TRIAGE, INVESTIGATE AND VERIFY POTENTIAL DEFORESTATION DETECTIONS
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center space-x-1.5 bg-[#101F18] p-1 rounded-xl border border-[#1B2E24] font-mono text-xs">
          {['All', 'New', 'Under Review', 'Verified', 'Dismissed'].map((st) => (
            <button
              key={st}
              onClick={() => setActiveFilter(st)}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeFilter === st 
                  ? 'bg-[#162820] text-[#8BDBA5] font-bold border border-[#8BDBA5]/30' 
                  : 'text-[#91A39A] hover:text-[#F1F5F2]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Main Alerts Grid & Inspection Modal / Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Alerts List (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          {filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              onClick={() => setSelectedAlert(alert)}
              className={`p-4 rounded-xl border transition-all cursor-pointer font-mono text-xs ${
                selectedAlert?.id === alert.id 
                  ? 'bg-[#101F18] border-[#8BDBA5] shadow-glow-green' 
                  : 'bg-[#101F18]/70 border-[#1B2E24] hover:border-[#8BDBA5]/40 hover:bg-[#101F18]'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-[#C7F36B] font-bold">{alert.id}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    alert.status === 'Verified' ? 'bg-[#FF6464]/20 text-[#FF6464]' :
                    alert.status === 'Under Review' ? 'bg-[#E5A93C]/20 text-[#E5A93C]' :
                    alert.status === 'New' ? 'bg-[#C7F36B]/20 text-[#C7F36B]' :
                    'bg-[#07110D] text-[#5A6F64]'
                  }`}>
                    {alert.status}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[#FF6464] font-bold text-sm">-{alert.area_ha} HA</span>
                </div>
              </div>

              <div className="text-sm font-semibold text-[#F1F5F2] font-display mb-1">
                {alert.location}
              </div>

              <div className="flex items-center space-x-4 text-[11px] text-[#91A39A]">
                <span>{alert.coordinates}</span>
                <span>•</span>
                <span>{alert.date}</span>
                <span>•</span>
                <span className="text-[#8BDBA5]">{(alert.confidence * 100).toFixed(0)}% Confidence</span>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Alert Detailed Inspection Panel (5 cols) */}
        <div className="lg:col-span-5">
          {selectedAlert ? (
            <div className="glass-panel p-5 rounded-2xl border border-[#1B2E24] space-y-4 font-mono text-xs sticky top-20">
              <div className="flex justify-between items-center pb-3 border-b border-[#1B2E24]">
                <div>
                  <div className="text-[10px] text-[#91A39A]">INSPECTING DETECTION</div>
                  <div className="text-base font-bold text-[#F1F5F2]">{selectedAlert.id}</div>
                </div>
                <span className={`px-2.5 py-1 rounded text-xs font-bold ${
                  selectedAlert.status === 'Verified' ? 'bg-[#FF6464]/20 text-[#FF6464]' :
                  selectedAlert.status === 'Under Review' ? 'bg-[#E5A93C]/20 text-[#E5A93C]' :
                  selectedAlert.status === 'New' ? 'bg-[#C7F36B]/20 text-[#C7F36B]' :
                  'bg-[#07110D] text-[#5A6F64]'
                }`}>
                  {selectedAlert.status}
                </span>
              </div>

              <div>
                <div className="text-[#91A39A] text-[10px] mb-0.5">GEOGRAPHICAL SECTOR</div>
                <div className="text-[#F1F5F2] font-semibold">{selectedAlert.location}</div>
                <div className="text-[#8BDBA5] text-[11px]">{selectedAlert.coordinates}</div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2.5 rounded-lg bg-[#07110D] border border-[#1B2E24]">
                  <div className="text-[#5A6F64]">AFFECTED CANOPY</div>
                  <div className="text-lg font-bold text-[#FF6464]">-{selectedAlert.area_ha} HA</div>
                </div>
                <div className="p-2.5 rounded-lg bg-[#07110D] border border-[#1B2E24]">
                  <div className="text-[#5A6F64]">MODEL CONFIDENCE</div>
                  <div className="text-lg font-bold text-[#8BDBA5]">{(selectedAlert.confidence * 100).toFixed(1)}%</div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-[#91A39A] text-[10px]">PAIRWISE OBSERVATIONS:</div>
                <div className="p-2 rounded bg-[#07110D] border border-[#1B2E24] text-[11px] space-y-1">
                  <div>T₁: <span className="text-[#8BDBA5]">{selectedAlert.previous_obs}</span></div>
                  <div>T₂: <span className="text-[#FF6464]">{selectedAlert.current_obs}</span></div>
                </div>
              </div>

              <div>
                <div className="text-[#91A39A] text-[10px] mb-1">SUSPECTED DRIVER / TYPE</div>
                <div className="p-2 rounded bg-[#07110D] border border-[#1B2E24] text-[#F1F5F2]">
                  {selectedAlert.disturbance_type}
                </div>
              </div>

              <div>
                <div className="text-[#91A39A] text-[10px] mb-1">VERIFICATION LOG</div>
                <div className="p-2 rounded bg-[#07110D] border border-[#1B2E24] text-[#91A39A] text-[11px] leading-relaxed">
                  {selectedAlert.verification_notes}
                </div>
              </div>

              {/* Status Update Actions */}
              <div className="pt-2 border-t border-[#1B2E24] space-y-2">
                <div className="text-[10px] text-[#5A6F64]">UPDATE TRIAGE STATUS:</div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleUpdateStatus(selectedAlert.id, 'Under Review')}
                    className="p-2 rounded bg-[#E5A93C]/10 hover:bg-[#E5A93C]/20 text-[#E5A93C] border border-[#E5A93C]/30 text-center text-[10px] font-bold"
                  >
                    Under Review
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedAlert.id, 'Verified')}
                    className="p-2 rounded bg-[#FF6464]/10 hover:bg-[#FF6464]/20 text-[#FF6464] border border-[#FF6464]/30 text-center text-[10px] font-bold"
                  >
                    Verify Loss
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedAlert.id, 'Dismissed')}
                    className="p-2 rounded bg-[#101F18] hover:bg-[#162820] text-[#91A39A] border border-[#1B2E24] text-center text-[10px]"
                  >
                    Dismiss
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('change-detection')}
                  className="w-full py-2 rounded-lg bg-[#8BDBA5] hover:bg-[#C7F36B] text-[#07110D] font-bold text-xs flex items-center justify-center space-x-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect in Change Visualizer</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="glass-panel p-10 rounded-2xl border border-[#1B2E24] text-center text-xs font-mono text-[#91A39A]">
              <Bell className="w-8 h-8 text-[#5A6F64] mx-auto mb-3" />
              <div>Select an alert from the list to inspect spatial boundaries and telemetry</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
