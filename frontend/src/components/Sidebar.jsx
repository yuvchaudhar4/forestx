import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Map, 
  Satellite, 
  Cpu, 
  GitCompare, 
  Trees, 
  Bell, 
  History, 
  FileText, 
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Sparkles
} from 'lucide-react';

const MENU_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'map', label: 'Live Monitoring', icon: Map, badge: 'Live' },
  { id: 'satellite', label: 'Satellite Explorer', icon: Satellite },
  { id: 'ai-analysis', label: 'AI Analysis', icon: Cpu, badge: 'U-Net' },
  { id: 'change-detection', label: 'Change Detection', icon: GitCompare },
  { id: 'forest-intelligence', label: 'Forest Intelligence', icon: Trees },
  { id: 'alerts', label: 'Alert Center', icon: Bell, alertKey: true },
  { id: 'historical', label: 'Historical Analytics', icon: History },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ activeTab, onSelectTab, unreadAlertsCount = 0 }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside 
      className={`h-[calc(100vh-4rem)] bg-[#07110D] border-r border-[#1B2E24] transition-all duration-300 flex flex-col justify-between shrink-0 z-30 ${
        collapsed ? 'w-18' : 'w-64'
      }`}
    >
      {/* Menu links */}
      <div className="p-3 space-y-1 overflow-y-auto">
        <div className="px-3 py-2 text-[10px] font-mono text-[#5A6F64] uppercase tracking-wider">
          {!collapsed ? 'Environmental Intelligence' : '•••'}
        </div>

        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all group relative ${
                isActive 
                  ? 'bg-[#101F18] text-[#8BDBA5] border border-[#8BDBA5]/30 shadow-[0_0_15px_-3px_rgba(139,219,165,0.15)] font-semibold' 
                  : 'text-[#91A39A] hover:bg-[#0B1712] hover:text-[#F1F5F2]'
              }`}
            >
              <div className="flex items-center space-x-3 truncate">
                <Icon className={`w-4 h-4 shrink-0 transition-colors ${
                  isActive ? 'text-[#8BDBA5]' : 'text-[#91A39A] group-hover:text-[#F1F5F2]'
                }`} />
                {!collapsed && (
                  <span className="truncate">{item.label}</span>
                )}
              </div>

              {!collapsed && (
                <div className="flex items-center space-x-1.5 ml-2">
                  {item.badge && (
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#162820] text-[#8BDBA5] border border-[#8BDBA5]/20">
                      {item.badge}
                    </span>
                  )}
                  {item.alertKey && unreadAlertsCount > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#FF6464] text-white">
                      {unreadAlertsCount}
                    </span>
                  )}
                </div>
              )}

              {/* Active left edge accent pill */}
              {isActive && (
                <div className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-[#8BDBA5]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Model Status Card & Collapse Toggle */}
      <div className="p-3 border-t border-[#1B2E24] space-y-2">
        {!collapsed && (
          <div className="p-3 rounded-xl bg-[#101F18] border border-[#1B2E24] text-[11px] font-mono">
            <div className="flex items-center justify-between text-[#8BDBA5] mb-1">
              <span className="flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C7F36B]" />
                <span className="font-semibold">U-Net Model v2.4</span>
              </span>
              <span className="text-[9px] px-1 py-0.2 rounded bg-[#162820] text-[#C7F36B] border border-[#C7F36B]/30">
                ACTIVE
              </span>
            </div>
            <div className="text-[#91A39A] text-[10px]">
              Val IoU: <span className="text-[#F1F5F2] font-semibold">0.842</span> • Dice: <span className="text-[#F1F5F2] font-semibold">0.914</span>
            </div>
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 rounded-lg bg-[#0B1712] text-[#91A39A] hover:text-[#F1F5F2] hover:bg-[#101F18] border border-[#1B2E24] transition-colors"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  );
}
