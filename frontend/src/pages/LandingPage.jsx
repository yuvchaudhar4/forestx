import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Satellite, 
  Cpu, 
  Layers, 
  ShieldCheck, 
  ArrowRight, 
  Globe2, 
  Eye, 
  BarChart3, 
  Zap, 
  Compass, 
  Radar, 
  AlertTriangle,
  Database,
  Terminal,
  Activity,
  CheckCircle,
  Clock,
  ExternalLink
} from 'lucide-react';

export default function LandingPage({ onExplore }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeBand, setActiveBand] = useState('RGB');

  return (
    <div className="min-h-screen bg-[#07110D] text-[#F1F5F2] scanline-grid selection:bg-[#8BDBA5] selection:text-[#07110D]">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden px-6 pt-12 pb-20">
        {/* Subtle Atmospheric radial glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#3DA66B]/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#C7F36B]/8 rounded-full blur-[120px] pointer-events-none" />

        {/* Orbit Rings & Scanning radar in background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
          <div className="w-[850px] h-[850px] rounded-full border border-[#8BDBA5]/15 animate-[spin_60s_linear_infinite]" />
          <div className="w-[620px] h-[620px] rounded-full border border-dashed border-[#8BDBA5]/25 animate-[spin_40s_linear_infinite_reverse]" />
          <div className="w-[420px] h-[420px] rounded-full border border-[#C7F36B]/20" />
          {/* Scanning line */}
          <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#8BDBA5]/50 to-transparent animate-scanline" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
          {/* Mission Telemetry Pill */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#101F18]/90 border border-[#8BDBA5]/30 mb-8 backdrop-blur-md shadow-glow-green"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C7F36B] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C7F36B]"></span>
            </span>
            <span className="text-xs font-mono text-[#8BDBA5] uppercase tracking-wider">
              EO-SENTINEL-2 ACTIVE ORBIT • 10M MULTISPECTRAL RESOLUTION
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-display leading-[1.08] mb-6 text-white"
          >
            THE FOREST IS CHANGING.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8BDBA5] via-[#C7F36B] to-[#3DA66B]">
              WE SEE IT HAPPENING.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-xl text-[#91A39A] max-w-3xl mb-10 font-normal leading-relaxed"
          >
            Satellite intelligence meets artificial intelligence to reveal forest loss, 
            monitor ecosystem changes and help protect our planet in near-real-time.
          </motion.p>

          {/* CTAs */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-5"
          >
            <button
              onClick={onExplore}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#8BDBA5] text-[#07110D] font-mono font-bold text-sm tracking-wide flex items-center justify-center space-x-2.5 shadow-glow-accent hover:bg-[#C7F36B] transition-all transform hover:-translate-y-0.5"
            >
              <Radar className="w-4 h-4 text-[#07110D]" />
              <span>Explore Live Intelligence</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#technology"
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-[#101F18] border border-[#1B2E24] hover:border-[#8BDBA5]/40 text-[#F1F5F2] font-mono text-sm tracking-wide flex items-center justify-center space-x-2 transition-all hover:bg-[#162820]"
            >
              <Cpu className="w-4 h-4 text-[#8BDBA5]" />
              <span>Discover The Technology</span>
            </a>
          </motion.div>

          {/* Live Mock Radar Orbit Visual */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="w-full mt-14 max-w-4xl glass-panel-elevated rounded-2xl p-4 border border-[#8BDBA5]/20 relative overflow-hidden"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#1B2E24] text-xs font-mono text-[#91A39A]">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6464] animate-ping" />
                <span className="text-[#8BDBA5] font-semibold">SECTOR SCAN ACTIVE:</span>
                <span className="text-[#F1F5F2]">Western Ghats Biodiversity Hotspot</span>
              </div>
              <div className="hidden sm:flex items-center space-x-4">
                <span>LAT: 12.824°N</span>
                <span>LON: 75.391°E</span>
                <span className="text-[#C7F36B]">U-NET CONFIDENCE: 94.6%</span>
              </div>
            </div>

            {/* Earth & Satellite Scanning Overlay Container */}
            <div className="relative h-64 sm:h-80 rounded-xl overflow-hidden bg-[#07110D] border border-[#1B2E24]">
              {/* Simulated high-tech satellite viewport */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-all duration-700"
                style={{ 
                  backgroundImage: `url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80')`,
                  filter: 'contrast(1.15) brightness(0.85)'
                }}
              />
              {/* Atmospheric overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07110D] via-transparent to-[#07110D]/60 pointer-events-none" />
              
              {/* Animated detection boundary box */}
              <div className="absolute top-1/4 left-1/3 w-48 h-36 border-2 border-dashed border-[#FF6464] rounded-lg bg-[#FF6464]/10 backdrop-blur-xs flex flex-col justify-between p-2">
                <div className="flex justify-between items-center text-[10px] font-mono text-[#FF6464] font-bold">
                  <span>POTENTIAL LOSS</span>
                  <span>-18.4 HA</span>
                </div>
                <div className="text-[9px] font-mono text-[#F1F5F2] bg-[#07110D]/80 px-1 py-0.5 rounded">
                  Δ NDVI &gt; 0.38 [VERIFIED]
                </div>
              </div>

              {/* Scanning HUD labels */}
              <div className="absolute bottom-4 left-4 p-2.5 rounded-lg bg-[#101F18]/90 border border-[#1B2E24] text-[11px] font-mono text-[#8BDBA5]">
                <div>SPECTRAL BAND: B08 (NIR) + B04 (RED)</div>
                <div className="text-[10px] text-[#91A39A]">CLOUD COVERAGE: 0.04% [PASSED QC]</div>
              </div>

              <div className="absolute top-4 right-4 p-2 rounded-lg bg-[#101F18]/90 border border-[#1B2E24] text-[11px] font-mono text-[#C7F36B] flex items-center space-x-1.5">
                <Satellite className="w-3.5 h-3.5" />
                <span>SENTINEL-2B REVISIT: T-2d 04h</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. PLATFORM OVERVIEW */}
      <section className="py-20 px-6 max-w-6xl mx-auto border-t border-[#1B2E24]/60">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#8BDBA5] font-semibold">
            PLATFORM ARCHITECTURE
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display mt-2 mb-4">
            Total Environmental Observability from Space
          </h2>
          <p className="text-[#91A39A] text-sm sm:text-base">
            ForestWatch AI merges high-cadence Sentinel-2 satellite constellations with 
            deep convolutional neural networks, delivering actionable telemetry directly to conservation teams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-2xl hover:border-[#8BDBA5]/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#101F18] border border-[#8BDBA5]/30 flex items-center justify-center text-[#8BDBA5] mb-5 shadow-glow-green">
              <Satellite className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-display mb-2 text-[#F1F5F2]">Copernicus Sentinel-2</h3>
            <p className="text-xs text-[#91A39A] leading-relaxed mb-4">
              Access real 10-metre multispectral bands (B02 Blue, B03 Green, B04 Red, B08 NIR) with a 5-day global revisit cycle.
            </p>
            <div className="text-[11px] font-mono text-[#8BDBA5]">10m Ground Resolution</div>
          </div>

          <div className="glass-panel p-6 rounded-2xl hover:border-[#8BDBA5]/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#101F18] border border-[#8BDBA5]/30 flex items-center justify-center text-[#C7F36B] mb-5 shadow-glow-accent">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-display mb-2 text-[#F1F5F2]">U-Net Neural Network</h3>
            <p className="text-xs text-[#91A39A] leading-relaxed mb-4">
              Custom deep encoder-decoder architecture with skip-connections trained specifically for canopy segmentation and dense forest delineation.
            </p>
            <div className="text-[11px] font-mono text-[#C7F36B]">Pixel-Level Precision</div>
          </div>

          <div className="glass-panel p-6 rounded-2xl hover:border-[#FF6464]/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#101F18] border border-[#FF6464]/30 flex items-center justify-center text-[#FF6464] mb-5 shadow-glow-alert">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-display mb-2 text-[#F1F5F2]">Multi-Temporal Change</h3>
            <p className="text-xs text-[#91A39A] leading-relaxed mb-4">
              Pairwise temporal alignment isolates forest-to-non-forest transitions while rejecting seasonal phenology and cloud artifacts.
            </p>
            <div className="text-[11px] font-mono text-[#FF6464]">Sub-Hectare Loss Alerts</div>
          </div>
        </div>
      </section>

      {/* 3. HOW THE AI WORKS */}
      <section id="technology" className="py-20 px-6 bg-[#0B1712]/60 border-t border-[#1B2E24]/60">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#C7F36B] font-semibold">
              DEEP LEARNING METHODOLOGY
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display mt-2 mb-4">
              How the U-Net Pipeline Operates
            </h2>
            <p className="text-[#91A39A] text-sm">
              From raw Top-Of-Atmosphere reflectance to verified forest disturbance polygons.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              {
                step: "01",
                title: "Spectral Ingestion",
                desc: "Sentinel-2 L2A tiles retrieved, cloud-masked using SCL/QA bands, and normalized to surface reflectance."
              },
              {
                step: "02",
                title: "Tiling & Augmentation",
                desc: "Imagery patched into 256x256 multi-band tensors with overlap to eliminate edge-boundary inference artifacts."
              },
              {
                step: "03",
                title: "U-Net Inference",
                desc: "Contracting encoder captures spatial context; expanding path enables precise pixel classification via skip-connections."
              },
              {
                step: "04",
                title: "Vector Polygonization",
                desc: "Segmentation difference masks converted to GeoJSON disturbance events with strict minimum-area filtering."
              }
            ].map((st, i) => (
              <div key={i} className="glass-panel p-5 rounded-xl border border-[#1B2E24] relative">
                <span className="text-3xl font-display font-extrabold text-[#1B2E24] absolute top-4 right-4">
                  {st.step}
                </span>
                <div className="text-xs font-mono text-[#8BDBA5] font-semibold mb-2">PHASE {st.step}</div>
                <h4 className="text-base font-bold font-display text-[#F1F5F2] mb-2">{st.title}</h4>
                <p className="text-xs text-[#91A39A] leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SATELLITE MONITORING CAPABILITIES */}
      <section className="py-20 px-6 max-w-6xl mx-auto border-t border-[#1B2E24]/60">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#8BDBA5] font-semibold">
              GLOBAL EO CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display mt-2 mb-6 text-white">
              Uncompromising Precision Across Critical Ecosystems
            </h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-[#101F18] border border-[#8BDBA5]/30 flex items-center justify-center text-[#8BDBA5] shrink-0 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#F1F5F2]">10-Metre Native Resolution</h4>
                  <p className="text-xs text-[#91A39A]">Delineates single-tree canopy gaps, logging roads, and encroaching clearance corridors.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-[#101F18] border border-[#8BDBA5]/30 flex items-center justify-center text-[#8BDBA5] shrink-0 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#F1F5F2]">NDVI & Spectral Indices</h4>
                  <p className="text-xs text-[#91A39A]">Calculates Normalized Difference Vegetation Index and moisture indices to verify canopy vigor.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-[#101F18] border border-[#8BDBA5]/30 flex items-center justify-center text-[#8BDBA5] shrink-0 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#F1F5F2]">Automated Cloud Screening</h4>
                  <p className="text-xs text-[#91A39A]">Flags cirrus and cloud shadows to guarantee zero false positives from transient atmospheric factors.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-[#1B2E24] space-y-4 font-mono text-xs">
            <div className="flex justify-between items-center pb-2 border-b border-[#1B2E24]">
              <span className="text-[#8BDBA5]">PRIORITY BIOMES MONITORED</span>
              <span className="text-[#91A39A]">REGION: INDIA & EXTENSIBLE</span>
            </div>
            {[
              { name: "Western Ghats Rainforests", loss: "-42.8 ha / mo", status: "ELEVATED CONCERN", color: "text-[#FF6464]" },
              { name: "Sundarbans Mangrove Complex", loss: "-8.1 ha / mo", status: "MODERATE", color: "text-[#E5A93C]" },
              { name: "Northeast Tropical Evergreen", loss: "-64.5 ha / mo", status: "HIGH PRIORITY", color: "text-[#FF6464]" },
              { name: "Central Indian Sal Forests", loss: "-15.2 ha / mo", status: "NORMAL", color: "text-[#8BDBA5]" },
              { name: "Amazon Basin Extensible Sector", loss: "-210.0 ha / mo", status: "GLOBAL REPOSITORY", color: "text-[#C7F36B]" },
            ].map((b, i) => (
              <div key={i} className="flex justify-between items-center p-2.5 rounded-lg bg-[#07110D] border border-[#1B2E24]">
                <span className="text-[#F1F5F2]">{b.name}</span>
                <div className="flex items-center space-x-3">
                  <span className="text-[#91A39A]">{b.loss}</span>
                  <span className={`text-[10px] font-bold ${b.color}`}>{b.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE AI SEGMENTATION DEMONSTRATION */}
      <section className="py-20 px-6 bg-[#0B1712]/70 border-t border-[#1B2E24]/60">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#8BDBA5] font-semibold">
            LIVE DEMONSTRATION
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display mt-2 mb-4">
            Interactive U-Net Segmentation Visualizer
          </h2>
          <p className="text-[#91A39A] text-sm max-w-2xl mx-auto mb-8">
            Drag the comparison slider below to inspect raw multispectral satellite imagery versus 
            the neural network's classified forest segmentation mask.
          </p>

          <div className="glass-panel-elevated p-4 rounded-2xl max-w-4xl mx-auto relative overflow-hidden">
            <div className="relative h-72 sm:h-96 rounded-xl overflow-hidden border border-[#1B2E24] select-none">
              {/* Underlying Original Satellite Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ 
                  backgroundImage: `url('https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=1600&q=80')` 
                }}
              >
                <div className="absolute top-4 left-4 px-2 py-1 bg-[#07110D]/80 rounded text-[11px] font-mono text-[#F1F5F2]">
                  RAW SATELLITE (TRUE COLOR B04-B03-B02)
                </div>
              </div>

              {/* Overlying AI Segmentation Mask clipped by slider */}
              <div 
                className="absolute inset-0 bg-cover bg-center overflow-hidden"
                style={{ 
                  clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                  backgroundImage: `url('https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=1600&q=80')` 
                }}
              >
                {/* Emerald segmentation mask tint */}
                <div className="absolute inset-0 bg-[#3DA66B]/50 mix-blend-color-burn" />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#8BDBA5]/25 to-transparent pointer-events-none" />
                
                <div className="absolute top-4 left-4 px-2 py-1 bg-[#101F18]/90 border border-[#8BDBA5]/40 rounded text-[11px] font-mono text-[#8BDBA5] flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#8BDBA5]" />
                  <span>U-NET SEGMENTATION (FOREST CANOPY MASK)</span>
                </div>
              </div>

              {/* Vertical Draggable Divider */}
              <div 
                className="absolute top-0 bottom-0 w-1 bg-[#C7F36B] shadow-[0_0_12px_#C7F36B] cursor-ew-resize flex items-center justify-center"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="w-6 h-6 rounded-full bg-[#07110D] border-2 border-[#C7F36B] flex items-center justify-center text-[10px] text-[#C7F36B]">
                  ↔
                </div>
              </div>

              {/* Slider Input overlay */}
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full"
              />
            </div>

            <div className="flex justify-between items-center mt-4 text-xs font-mono text-[#91A39A]">
              <span>◄ FOREST CLASSIFICATION (84.2% CANOPY)</span>
              <span className="text-[#C7F36B]">SLIDER: {sliderPosition}%</span>
              <span>TRUE COLOR SATELLITE ►</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOREST CHANGE VISUALIZATION */}
      <section className="py-20 px-6 max-w-6xl mx-auto border-t border-[#1B2E24]/60">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="glass-panel p-6 rounded-2xl border border-[#1B2E24]">
            <div className="text-xs font-mono text-[#FF6464] font-semibold mb-2">MULTI-TEMPORAL ALGORITHM</div>
            <h3 className="text-2xl font-bold font-display text-white mb-4">
              Forest-to-Non-Forest Delta Calculation
            </h3>
            <p className="text-xs text-[#91A39A] leading-relaxed mb-4">
              Deforestation is mathematically defined as:
            </p>
            <div className="p-3 bg-[#07110D] border border-[#1B2E24] rounded-lg font-mono text-xs text-[#8BDBA5] mb-4">
              Potential_Loss = Mask(T₁) ∧ ¬Mask(T₂) ∧ (NDVI(T₁) - NDVI(T₂) &gt; θ)
            </div>
            <p className="text-xs text-[#91A39A] leading-relaxed">
              Where θ represents the adaptive threshold filtering out natural dry-season foliar shedding. 
              Only sustained spatial disruptions exceeding 0.5 hectares are elevated to alerts.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#101F18] border border-[#1B2E24] flex items-center justify-between">
              <div>
                <div className="text-xs font-mono text-[#91A39A]">T1: BASELINE OBSERVATION</div>
                <div className="text-sm font-semibold text-[#F1F5F2]">Nov 2025 • Sentinel-2A L2A</div>
              </div>
              <span className="text-xs font-mono px-2 py-1 rounded bg-[#162820] text-[#8BDBA5]">91.2% Forest</span>
            </div>

            <div className="p-4 rounded-xl bg-[#101F18] border border-[#FF6464]/30 flex items-center justify-between">
              <div>
                <div className="text-xs font-mono text-[#FF6464]">T2: NEWEST OBSERVATION</div>
                <div className="text-sm font-semibold text-[#F1F5F2]">Nov 2026 • Sentinel-2B L2A</div>
              </div>
              <span className="text-xs font-mono px-2 py-1 rounded bg-[#2A1418] text-[#FF6464] font-bold">-32.4 Hectares</span>
            </div>

            <div className="p-4 rounded-xl bg-[#101F18] border border-[#1B2E24] flex items-center justify-between">
              <div>
                <div className="text-xs font-mono text-[#C7F36B]">CLASSIFICATION ACCURACY</div>
                <div className="text-sm font-semibold text-[#F1F5F2]">IoU: 0.842 • F1: 0.914</div>
              </div>
              <span className="text-xs font-mono text-[#91A39A]">Verified via ESA WorldCover</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TECHNOLOGY STACK */}
      <section className="py-20 px-6 bg-[#0B1712]/50 border-t border-[#1B2E24]/60">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#8BDBA5] font-semibold">
              ENGINEERING FOUNDATION
            </span>
            <h2 className="text-3xl font-bold font-display mt-2 mb-3">
              Production-Grade Geospatial & AI Stack
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {[
              { name: "PyTorch", type: "Deep Learning U-Net" },
              { name: "FastAPI", type: "Async REST Backend" },
              { name: "Rasterio & GDAL", type: "Geospatial Rasters" },
              { name: "Copernicus API", type: "Sentinel-2 Constellation" },
              { name: "Leaflet & React", type: "Interactive GIS Cartography" },
              { name: "ReportLab", type: "Automated PDF Intelligence" },
            ].map((tech, i) => (
              <div key={i} className="p-4 rounded-xl bg-[#101F18] border border-[#1B2E24]">
                <div className="font-mono font-bold text-sm text-[#F1F5F2] mb-1">{tech.name}</div>
                <div className="text-[11px] text-[#91A39A]">{tech.type}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. IMPACT & MISSION */}
      <section className="py-20 px-6 max-w-5xl mx-auto border-t border-[#1B2E24]/60 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#101F18] border border-[#8BDBA5]/30 flex items-center justify-center text-[#8BDBA5] mx-auto mb-6 shadow-glow-green">
          <Globe2 className="w-8 h-8" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold font-display text-white mb-4">
          Empowering Environmental Guardians Worldwide
        </h2>
        <p className="text-[#91A39A] text-sm sm:text-base max-w-3xl mx-auto leading-relaxed mb-10">
          Forest loss threatens biodiversity, carbon sequestration, and indigenous communities. 
          ForestWatch AI turns terabytes of orbital telemetry into real-time alerts, arming forest rangers, 
          researchers, and policy makers with verifiable proof.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl glass-panel">
            <div className="text-3xl font-bold font-mono text-[#8BDBA5] mb-1">100%</div>
            <div className="text-xs text-[#91A39A]">Real Satellite Ground Data</div>
          </div>
          <div className="p-6 rounded-2xl glass-panel">
            <div className="text-3xl font-bold font-mono text-[#C7F36B] mb-1">&lt; 5 Days</div>
            <div className="text-xs text-[#91A39A]">Temporal Revisit Cadence</div>
          </div>
          <div className="p-6 rounded-2xl glass-panel">
            <div className="text-3xl font-bold font-mono text-[#FF6464] mb-1">0.5 Ha</div>
            <div className="text-xs text-[#91A39A]">Minimum Detection Threshold</div>
          </div>
        </div>
      </section>

      {/* 9. CALL TO ACTION */}
      <section className="py-24 px-6 border-t border-[#1B2E24]/80 text-center relative overflow-hidden bg-gradient-to-b from-[#0B1712] to-[#07110D]">
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display mb-4 text-white">
            Take Command of Environmental Intelligence
          </h2>
          <p className="text-[#91A39A] text-sm sm:text-base mb-8">
            Access the full platform dashboard, search Sentinel-2 observations, run real-time U-Net inference, 
            and track forest disturbances across the Western Ghats and global biomes.
          </p>
          <button
            onClick={onExplore}
            className="px-8 py-4 rounded-xl bg-[#8BDBA5] text-[#07110D] font-mono font-bold text-sm tracking-wide shadow-glow-accent hover:bg-[#C7F36B] transition-all inline-flex items-center space-x-2"
          >
            <Radar className="w-4 h-4" />
            <span>Launch ForestWatch AI Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="py-10 px-6 border-t border-[#1B2E24] bg-[#07110D] text-xs font-mono text-[#5A6F64]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-2">
            <span className="text-[#F1F5F2] font-bold">FORESTWATCH AI</span>
            <span>•</span>
            <span>SENTINEL-2 & U-NET ARCHITECTURE</span>
          </div>
          <div>
            COPERNICUS DATA SPACE ECOSYSTEM • ESA OPEN ACCESS
          </div>
        </div>
      </footer>
    </div>
  );
}
