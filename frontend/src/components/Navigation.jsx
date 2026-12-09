import React from 'react';
import { 
  Satellite, 
  MapPin, 
  Bell, 
  ShieldAlert, 
  Layers, 
  ExternalLink,
  Activity,
  Globe
} from 'lucide-react';

export default function Navigation({ 
  currentRegion, 
  regions = [], 
  onSelectRegion, 
  unreadAlertsCount = 0,
  onNavigate,
  activeTab,
  onToggleLanding,
  isLanding
}) {
  return (
    <header className="h-16 bg-[#0B1712]/90 border-b border-[#1B2E24] backdrop-blur-md sticky top-0 z-40 px-4 lg:px-6 flex items-center justify-between">
      {/* Brand & Mode switch */}
      <div className="flex items-center space-x-6">
        <button 
          onClick={onToggleLanding}
          className="flex items-center space-x-3 text-left group focus:outline-none"
        >
          <div className="w-9 h-9 rounded-xl bg-[#101F18] border border-[#8BDBA5]/30 flex items-center justify-center group-hover:border-[#8BDBA5] transition-colors shadow-glow-green">
            <Satellite className="w-5 h-5 text-[#8BDBA5] group-hover:text-[#C7F36B] transition-colors" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-mono font-bold text-base tracking-wider text-[#F1F5F2]">
                FORESTWATCH
              </span>
              <span className="text-xs font-mono font-semibold px-1.5 py-0.5 rounded bg-[#101F18] text-[#8BDBA5] border border-[#8BDBA5]/30">
                AI
              </span>
            </div>
            <p className="text-[10px] text-[#91A39A] font-mono tracking-tight -mt-0.5">
              SENTINEL-2 INTELLIGENCE
            </p>
          </div>
        </button>

        {/* Global/Landing view toggle button */}
        <button
          onClick={onToggleLanding}
          className={`hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
            isLanding 
              ? 'bg-[#8BDBA5] text-[#07110D] border-[#8BDBA5]' 
              : 'bg-[#101F18] text-[#91A39A] border-[#1B2E24] hover:text-[#F1F5F2] hover:border-[#8BDBA5]/40'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>{isLanding ? "Return to Dashboard" : "Platform Overview"}</span>
        </button>
      </div>

      {/* Center Monitoring Region Selector */}
      {!isLanding && (
        <div className="hidden lg:flex items-center space-x-3 bg-[#101F18] border border-[#1B2E24] rounded-lg px-3 py-1.5">
          <MapPin className="w-4 h-4 text-[#8BDBA5]" />
          <span className="text-xs text-[#91A39A] font-mono">SECTOR:</span>
          <select 
            value={currentRegion?.id || ''}
            onChange={(e) => {
              const selected = regions.find(r => r.id === e.target.value);
              if (selected) onSelectRegion(selected);
            }}
            className="bg-transparent text-xs font-medium text-[#F1F5F2] focus:outline-none cursor-pointer pr-2"
          >
            {regions.map((reg) => (
              <option key={reg.id} value={reg.id} className="bg-[#101F18] text-[#F1F5F2]">
                {reg.name} ({reg.country})
              </option>
            ))}
          </select>
          {currentRegion && (
            <span className="text-[11px] font-mono text-[#8BDBA5] pl-2 border-l border-[#1B2E24]">
              {currentRegion.coordinates_display || `${currentRegion.center_lat?.toFixed(2)}°N, ${currentRegion.center_lng?.toFixed(2)}°E`}
            </span>
          )}
        </div>
      )}

      {/* Right Telemetry & Status Badges */}
      <div className="flex items-center space-x-4">
        {/* Constellation link indicator */}
        <div className="hidden sm:flex items-center space-x-2 px-2.5 py-1 rounded-md bg-[#101F18] border border-[#1B2E24] text-xs font-mono">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8BDBA5] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8BDBA5]"></span>
          </span>
          <span className="text-[#91A39A] text-[11px]">SENTINEL-2 LINK:</span>
          <span className="text-[#8BDBA5] text-[11px] font-semibold">SYNCHRONIZED</span>
        </div>

        {/* Alerts quick button */}
        {!isLanding && (
          <button
            onClick={() => onNavigate('alerts')}
            className={`relative p-2 rounded-lg border transition-colors ${
              activeTab === 'alerts' 
                ? 'bg-[#FF6464]/10 text-[#FF6464] border-[#FF6464]/40' 
                : 'bg-[#101F18] text-[#91A39A] border-[#1B2E24] hover:text-[#F1F5F2]'
            }`}
            title="Forest Loss Alert Center"
          >
            <Bell className="w-4 h-4" />
            {unreadAlertsCount > 0 && (
              <span className="absolute -top-1 -right-1 px-1.5 py-0.2 min-w-4 h-4 bg-[#FF6464] text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                {unreadAlertsCount}
              </span>
            )}
          </button>
        )}

        {/* User profile / System ID badge */}
        <div className="flex items-center space-x-2.5 pl-2 border-l border-[#1B2E24]">
          <div className="w-8 h-8 rounded-lg bg-[#162820] border border-[#8BDBA5]/30 flex items-center justify-center text-xs font-mono font-semibold text-[#8BDBA5]">
            FW
          </div>
          <div className="hidden xl:block text-left">
            <div className="text-xs font-medium text-[#F1F5F2]">Analyst Station</div>
            <div className="text-[10px] font-mono text-[#91A39A]">COPERNICUS-ID: #8492</div>
          </div>
        </div>
      </div>
    </header>
  );
}
