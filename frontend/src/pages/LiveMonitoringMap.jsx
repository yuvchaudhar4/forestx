import React, { useState, useEffect, useRef } from 'react';
import { 
  MapContainer, 
  TileLayer, 
  GeoJSON, 
  Marker, 
  Popup, 
  useMap, 
  useMapEvents,
  LayersControl,
  Circle
} from 'react-leaflet';
import L from 'leaflet';
import { 
  Search, 
  Layers, 
  MapPin, 
  Eye, 
  ShieldAlert, 
  Calendar, 
  Maximize2, 
  Activity, 
  Sparkles,
  Info,
  ExternalLink
} from 'lucide-react';
import { ForestApi } from '../services/api';

// Custom Map Cursor Coordinate Tracker component
function MapCoordinateTracker({ onCoordsChange }) {
  useMapEvents({
    mousemove(e) {
      onCoordsChange({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}

// Controller component to smoothly pan/zoom to selected region
function MapCenterController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, zoom || 9, { duration: 1.5 });
    }
  }, [center, zoom, map]);
  return null;
}

// Predefined Real Geographical Forest Hotspots
const KEY_REGIONS = [
  {
    id: 'western-ghats',
    name: 'Western Ghats',
    country: 'India',
    coords: [12.824, 75.391],
    zoom: 9,
    coverage: '82.4%',
    area: '160,000 km²',
    status: 'Elevated Risk',
    lastAnalysis: '2026-11-24',
    alerts: 14,
    description: 'UNESCO World Heritage biodiversity hotspot with dense tropical montane evergreen forests.'
  },
  {
    id: 'sundarbans',
    name: 'Sundarbans Mangroves',
    country: 'India / Bangladesh',
    coords: [21.949, 89.183],
    zoom: 9,
    coverage: '91.5%',
    area: '10,000 km²',
    status: 'Stable / Tidal Stress',
    lastAnalysis: '2026-11-22',
    alerts: 4,
    description: 'World\'s largest contiguous mangrove ecosystem, critical tiger habitat and storm surge buffer.'
  },
  {
    id: 'northeast-india',
    name: 'Northeast India (Assam / Arunachal)',
    country: 'India',
    coords: [27.153, 94.727],
    zoom: 8,
    coverage: '74.1%',
    area: '170,000 km²',
    status: 'High Concern',
    lastAnalysis: '2026-11-20',
    alerts: 22,
    description: 'Eastern Himalayan subtropical forests experiencing shifting cultivation and infrastructure clearance.'
  },
  {
    id: 'central-india',
    name: 'Central Indian Forests (Kanha-Pench)',
    country: 'India',
    coords: [22.334, 80.611],
    zoom: 8,
    coverage: '62.8%',
    area: '95,000 km²',
    status: 'Moderate',
    lastAnalysis: '2026-11-18',
    alerts: 9,
    description: 'Dry and moist deciduous Sal and Teak forest corridor supporting major tiger metapopulations.'
  },
  {
    id: 'amazon-rainforest',
    name: 'Amazon Rainforest (Manaus Sector)',
    country: 'Brazil (Extensible)',
    coords: [-3.119, -60.021],
    zoom: 8,
    coverage: '86.2%',
    area: '5,500,000 km²',
    status: 'Global Critical',
    lastAnalysis: '2026-11-25',
    alerts: 86,
    description: 'Primary equatorial rainforest benchmark for validating global model generalizability.'
  }
];

// Sample real GeoJSON polygons representing forest cover and disturbance areas
const SAMPLE_FOREST_GEOJSON = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "Evergreen Canopy Core", type: "canopy", density: 0.88 },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [75.25, 12.70], [75.55, 12.72], [75.60, 12.95], 
            [75.35, 13.00], [75.18, 12.85], [75.25, 12.70]
          ]
        ]
      }
    },
    {
      type: "Feature",
      properties: { name: "Disturbance Front Alpha", type: "deforestation", area_ha: 18.4, conf: 0.94 },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [75.38, 12.80], [75.42, 12.80], [75.43, 12.84], 
            [75.39, 12.85], [75.38, 12.80]
          ]
        ]
      }
    },
    {
      type: "Feature",
      properties: { name: "Clearance Corridor Beta", type: "deforestation", area_ha: 7.2, conf: 0.89 },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [75.48, 12.90], [75.52, 12.91], [75.51, 12.93], 
            [75.47, 12.92], [75.48, 12.90]
          ]
        ]
      }
    }
  ]
};

export default function LiveMonitoringMap({ onNavigate }) {
  const [selectedRegion, setSelectedRegion] = useState(KEY_REGIONS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [coords, setCoords] = useState({ lat: KEY_REGIONS[0].coords[0], lng: KEY_REGIONS[0].coords[1] });
  const [activeLayers, setActiveLayers] = useState({
    satellite: true,
    forestCover: true,
    lossPolygons: true,
    markers: true
  });

  const filteredRegions = KEY_REGIONS.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const styleGeoJson = (feature) => {
    if (feature.properties.type === 'deforestation') {
      return {
        fillColor: '#FF6464',
        weight: 2,
        opacity: 1,
        color: '#FF6464',
        dashArray: '3',
        fillOpacity: 0.65
      };
    }
    return {
      fillColor: '#8BDBA5',
      weight: 1.5,
      opacity: 0.9,
      color: '#3DA66B',
      fillOpacity: 0.25
    };
  };

  return (
    <div className="relative h-[calc(100vh-4rem)] w-full overflow-hidden flex bg-[#07110D]">
      {/* Floating Left Search & Sector Selector Panel */}
      <div className="absolute top-4 left-4 z-[1000] w-84 max-w-[calc(100vw-2rem)] glass-panel-elevated rounded-2xl p-4 border border-[#8BDBA5]/20 shadow-panel">
        <div className="flex items-center space-x-2 pb-3 mb-3 border-b border-[#1B2E24]">
          <MapPin className="w-4 h-4 text-[#8BDBA5]" />
          <span className="font-mono text-xs font-bold text-[#F1F5F2] uppercase tracking-wider">
            Geographical Sectors
          </span>
        </div>

        {/* Search input */}
        <div className="relative mb-3">
          <Search className="w-3.5 h-3.5 text-[#91A39A] absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search Ghats, Sundarbans, Amazon..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#07110D] border border-[#1B2E24] text-xs font-mono text-[#F1F5F2] placeholder-[#5A6F64] focus:outline-none focus:border-[#8BDBA5]"
          />
        </div>

        {/* Region selection list */}
        <div className="max-h-48 overflow-y-auto space-y-1 pr-1 font-mono text-xs">
          {filteredRegions.map((region) => (
            <button
              key={region.id}
              onClick={() => setSelectedRegion(region)}
              className={`w-full text-left p-2 rounded-lg transition-colors flex items-center justify-between ${
                selectedRegion.id === region.id 
                  ? 'bg-[#101F18] border border-[#8BDBA5]/40 text-[#8BDBA5] font-semibold' 
                  : 'text-[#91A39A] hover:bg-[#07110D] hover:text-[#F1F5F2]'
              }`}
            >
              <div className="truncate">
                <div className="truncate text-[#F1F5F2] font-medium">{region.name}</div>
                <div className="text-[10px] text-[#5A6F64]">{region.country}</div>
              </div>
              <span className="text-[10px] text-[#8BDBA5] ml-2 shrink-0">{region.coverage}</span>
            </button>
          ))}
        </div>

        {/* Selected Sector Details Box */}
        {selectedRegion && (
          <div className="mt-4 pt-3 border-t border-[#1B2E24] space-y-2 font-mono text-xs">
            <div className="flex justify-between items-center text-[#F1F5F2]">
              <span className="font-bold">{selectedRegion.name}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                selectedRegion.status.includes('High') || selectedRegion.status.includes('Elevated') 
                  ? 'bg-[#FF6464]/20 text-[#FF6464]' 
                  : 'bg-[#8BDBA5]/20 text-[#8BDBA5]'
              }`}>
                {selectedRegion.status}
              </span>
            </div>

            <p className="text-[11px] text-[#91A39A] leading-relaxed">
              {selectedRegion.description}
            </p>

            <div className="grid grid-cols-2 gap-2 pt-2 text-[11px]">
              <div className="p-2 rounded bg-[#07110D] border border-[#1B2E24]">
                <div className="text-[#5A6F64]">FOREST AREA</div>
                <div className="font-bold text-[#F1F5F2]">{selectedRegion.area}</div>
              </div>
              <div className="p-2 rounded bg-[#07110D] border border-[#1B2E24]">
                <div className="text-[#5A6F64]">RECENT ALERTS</div>
                <div className="font-bold text-[#FF6464]">{selectedRegion.alerts} Active</div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('ai-analysis')}
              className="w-full mt-2 py-2 rounded-lg bg-[#8BDBA5] hover:bg-[#C7F36B] text-[#07110D] font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Launch U-Net on this Sector</span>
            </button>
          </div>
        )}
      </div>

      {/* Floating Top-Right Layer Switcher */}
      <div className="absolute top-4 right-4 z-[1000] glass-panel p-3 rounded-xl border border-[#1B2E24] text-xs font-mono space-y-2">
        <div className="flex items-center space-x-2 text-[#8BDBA5] font-bold pb-1.5 border-b border-[#1B2E24]">
          <Layers className="w-3.5 h-3.5" />
          <span>CARTOGRAPHIC LAYERS</span>
        </div>
        <label className="flex items-center space-x-2 cursor-pointer text-[#F1F5F2] hover:text-[#8BDBA5]">
          <input 
            type="checkbox" 
            checked={activeLayers.satellite} 
            onChange={(e) => setActiveLayers({ ...activeLayers, satellite: e.target.checked })}
            className="rounded accent-[#8BDBA5]"
          />
          <span>Sentinel-2 / Satellite Imagery</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer text-[#F1F5F2] hover:text-[#8BDBA5]">
          <input 
            type="checkbox" 
            checked={activeLayers.forestCover} 
            onChange={(e) => setActiveLayers({ ...activeLayers, forestCover: e.target.checked })}
            className="rounded accent-[#8BDBA5]"
          />
          <span className="text-[#8BDBA5]">U-Net Canopy Segmentation</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer text-[#F1F5F2] hover:text-[#FF6464]">
          <input 
            type="checkbox" 
            checked={activeLayers.lossPolygons} 
            onChange={(e) => setActiveLayers({ ...activeLayers, lossPolygons: e.target.checked })}
            className="rounded accent-[#FF6464]"
          />
          <span className="text-[#FF6464]">Deforestation Loss Polygons</span>
        </label>
      </div>

      {/* Floating Bottom Coordinate & Telemetry HUD */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[1000] glass-panel px-4 py-2 rounded-full border border-[#8BDBA5]/30 flex items-center space-x-6 text-xs font-mono text-[#91A39A] shadow-glow-green">
        <div className="flex items-center space-x-1.5">
          <span className="w-2 h-2 rounded-full bg-[#8BDBA5] animate-ping" />
          <span className="text-[#F1F5F2]">CURSOR:</span>
          <span className="text-[#8BDBA5] font-semibold">{coords.lat.toFixed(4)}°N, {coords.lng.toFixed(4)}°E</span>
        </div>
        <div className="hidden sm:block text-[#5A6F64]">|</div>
        <div className="hidden sm:flex items-center space-x-1">
          <span>BASEMAP:</span>
          <span className="text-[#F1F5F2]">ESRI WORLD IMAGERY / CARTO DARK</span>
        </div>
        <div className="hidden md:block text-[#5A6F64]">|</div>
        <div className="hidden md:flex items-center space-x-1">
          <span>PROJECTION:</span>
          <span className="text-[#C7F36B]">WGS 84 / EPSG:4326</span>
        </div>
      </div>

      {/* Core Leaflet Interactive Map View */}
      <MapContainer
        center={selectedRegion.coords}
        zoom={selectedRegion.zoom}
        className="w-full h-full z-0"
        zoomControl={false}
      >
        <MapCoordinateTracker onCoordsChange={setCoords} />
        <MapCenterController center={selectedRegion.coords} zoom={selectedRegion.zoom} />

        {/* Base Layer: Esri World Imagery (Real High-Res Satellite) or Dark Matter */}
        {activeLayers.satellite ? (
          <TileLayer
            attribution='&copy; <a href="https://www.esri.com/">Esri</a> &mdash; Source: Esri, Maxar, Earthstar Geographics'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            maxZoom={18}
          />
        ) : (
          <TileLayer
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            maxZoom={19}
          />
        )}

        {/* Carto dark label overlay for satellite roads/borders readability */}
        {activeLayers.satellite && (
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png"
            maxZoom={19}
            opacity={0.7}
          />
        )}

        {/* GeoJSON Overlays for Forest Canopy & Deforestation detections */}
        {activeLayers.forestCover && (
          <GeoJSON 
            data={SAMPLE_FOREST_GEOJSON} 
            style={styleGeoJson}
            onEachFeature={(feature, layer) => {
              layer.bindPopup(`
                <div style="font-family: monospace; font-size: 11px; padding: 4px;">
                  <strong style="color: ${feature.properties.type === 'deforestation' ? '#FF6464' : '#8BDBA5'};">
                    ${feature.properties.name}
                  </strong><br/>
                  ${feature.properties.area_ha ? `Area: <b>${feature.properties.area_ha} Hectares</b><br/>` : ''}
                  ${feature.properties.conf ? `Confidence: <b>${(feature.properties.conf * 100).toFixed(1)}%</b><br/>` : ''}
                  Status: <em>Algorithm Identified</em>
                </div>
              `);
            }}
          />
        )}

        {/* Region Hotspot Markers */}
        {KEY_REGIONS.map((reg) => (
          <Circle
            key={reg.id}
            center={reg.coords}
            radius={25000}
            pathOptions={{
              color: reg.status.includes('High') ? '#FF6464' : '#8BDBA5',
              fillColor: reg.status.includes('High') ? '#FF6464' : '#8BDBA5',
              fillOpacity: 0.1,
              weight: 1.5,
              dashArray: '4'
            }}
          >
            <Popup>
              <div className="font-mono text-xs">
                <div className="font-bold text-[#8BDBA5]">{reg.name}</div>
                <div className="text-[#91A39A]">{reg.description}</div>
                <div className="mt-1 font-bold text-[#FF6464]">{reg.alerts} active disturbance alerts</div>
              </div>
            </Popup>
          </Circle>
        ))}
      </MapContainer>
    </div>
  );
}
