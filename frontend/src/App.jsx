import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Navigation from './components/Navigation';
import Sidebar from './components/Sidebar';

import LandingPage from './pages/LandingPage';
import DashboardOverview from './pages/DashboardOverview';
import LiveMonitoringMap from './pages/LiveMonitoringMap';
import SatelliteExplorer from './pages/SatelliteExplorer';
import AiAnalysis from './pages/AiAnalysis';
import ChangeDetection from './pages/ChangeDetection';
import ForestIntelligence from './pages/ForestIntelligence';
import AlertCenter from './pages/AlertCenter';
import HistoricalAnalytics from './pages/HistoricalAnalytics';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';

import { ForestApi } from './services/api';

const DEFAULT_REGIONS = [
  {
    id: 'western-ghats',
    name: 'Western Ghats',
    country: 'India',
    center_lat: 12.824,
    center_lng: 75.391,
    coordinates_display: '12.82°N, 75.39°E',
    total_area_ha: 16000000,
    forest_coverage_pct: 82.4
  },
  {
    id: 'sundarbans',
    name: 'Sundarbans Mangroves',
    country: 'India',
    center_lat: 21.949,
    center_lng: 89.183,
    coordinates_display: '21.95°N, 89.18°E',
    total_area_ha: 1000000,
    forest_coverage_pct: 91.5
  },
  {
    id: 'northeast-india',
    name: 'Northeast India (Arunachal/Assam)',
    country: 'India',
    center_lat: 27.153,
    center_lng: 94.727,
    coordinates_display: '27.15°N, 94.73°E',
    total_area_ha: 17000000,
    forest_coverage_pct: 74.1
  },
  {
    id: 'central-india',
    name: 'Central Indian Forests (Kanha-Pench)',
    country: 'India',
    center_lat: 22.334,
    center_lng: 80.611,
    coordinates_display: '22.33°N, 80.61°E',
    total_area_ha: 9500000,
    forest_coverage_pct: 62.8
  },
  {
    id: 'amazon-rainforest',
    name: 'Amazon Rainforest (Manaus Sector)',
    country: 'Brazil (Extensible)',
    center_lat: -3.119,
    center_lng: -60.021,
    coordinates_display: '3.12°S, 60.02°W',
    total_area_ha: 550000000,
    forest_coverage_pct: 86.2
  }
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLanding, setIsLanding] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [regions, setRegions] = useState(DEFAULT_REGIONS);
  const [currentRegion, setCurrentRegion] = useState(DEFAULT_REGIONS[0]);
  const [unreadAlertsCount, setUnreadAlertsCount] = useState(3);

  // Ingest regions from backend if accessible
  useEffect(() => {
    async function initData() {
      try {
        const fetchedRegions = await ForestApi.getRegions();
        if (Array.isArray(fetchedRegions) && fetchedRegions.length > 0) {
          setRegions(fetchedRegions);
          setCurrentRegion(fetchedRegions[0]);
        }
      } catch (err) {
        // Safe fallback already in state
      }
    }
    initData();
  }, []);

  return (
    <div className="min-h-screen bg-[#07110D] text-[#F1F5F2] font-sans antialiased overflow-x-hidden">
      {/* 1. Global Custom Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="flex flex-col min-h-screen">
          {/* Top Sticky Navigation */}
          <Navigation
            currentRegion={currentRegion}
            regions={regions}
            onSelectRegion={setCurrentRegion}
            unreadAlertsCount={unreadAlertsCount}
            onNavigate={(tab) => {
              setIsLanding(false);
              setActiveTab(tab);
            }}
            activeTab={activeTab}
            onToggleLanding={() => setIsLanding(!isLanding)}
            isLanding={isLanding}
          />

          {/* Conditional View: Landing Page or App Dashboard */}
          {isLanding ? (
            <main className="flex-1">
              <LandingPage onExplore={() => setIsLanding(false)} />
            </main>
          ) : (
            <div className="flex-1 flex overflow-hidden">
              {/* Sidebar */}
              <Sidebar
                activeTab={activeTab}
                onSelectTab={setActiveTab}
                unreadAlertsCount={unreadAlertsCount}
              />

              {/* Main Content Area */}
              <main className="flex-1 overflow-y-auto bg-[#07110D]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="min-h-full"
                  >
                    {activeTab === 'overview' && (
                      <DashboardOverview 
                        currentRegion={currentRegion}
                        onNavigate={setActiveTab}
                        onSelectRegion={setCurrentRegion}
                      />
                    )}
                    {activeTab === 'map' && (
                      <LiveMonitoringMap 
                        currentRegion={currentRegion}
                        onNavigate={setActiveTab}
                      />
                    )}
                    {activeTab === 'satellite' && (
                      <SatelliteExplorer 
                        currentRegion={currentRegion}
                        onNavigate={setActiveTab}
                      />
                    )}
                    {activeTab === 'ai-analysis' && (
                      <AiAnalysis 
                        currentRegion={currentRegion}
                        onNavigate={setActiveTab}
                      />
                    )}
                    {activeTab === 'change-detection' && (
                      <ChangeDetection 
                        currentRegion={currentRegion}
                        onNavigate={setActiveTab}
                      />
                    )}
                    {activeTab === 'forest-intelligence' && (
                      <ForestIntelligence 
                        onNavigate={setActiveTab}
                      />
                    )}
                    {activeTab === 'alerts' && (
                      <AlertCenter 
                        onNavigate={setActiveTab}
                      />
                    )}
                    {activeTab === 'historical' && (
                      <HistoricalAnalytics 
                        currentRegion={currentRegion}
                      />
                    )}
                    {activeTab === 'reports' && (
                      <ReportsPage 
                        currentRegion={currentRegion}
                      />
                    )}
                    {activeTab === 'settings' && (
                      <SettingsPage />
                    )}
                  </motion.div>
                </AnimatePresence>
              </main>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
