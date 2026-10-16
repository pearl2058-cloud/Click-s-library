import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  MapPin, 
  Navigation, 
  ExternalLink, 
  Copy, 
  Check, 
  Layers, 
  Compass, 
  Car, 
  Footprints, 
  Bike, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Share2, 
  ShieldCheck, 
  Maximize2,
  Minimize2,
  LocateFixed,
  GraduationCap,
  Stethoscope,
  Laptop,
  Hotel,
  UtensilsCrossed,
  Phone,
  MessageCircle
} from 'lucide-react';
import { BusinessListing } from '../types/directory';
import { 
  CITY_COORDINATES, 
  REFERENCE_HUBS, 
  calculateDistanceKm, 
  estimateTravelTimes, 
  formatCoordinates, 
  getGoogleNavigationUrl, 
  getAppleMapsUrl, 
  getWhatsAppShareLocationUrl,
  LatLng 
} from '../utils/geoUtils';
import { calculateRealtimeStatus } from '../utils/nepalTime';

interface BusinessLocationMapProps {
  listing: BusinessListing;
  compact?: boolean;
}

type MapLayerType = 'streets' | 'satellite' | 'terrain';

const TILE_SERVERS: Record<MapLayerType, { url: string; attribution: string; maxZoom: number }> = {
  streets: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
    maxZoom: 18,
  },
  terrain: {
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: 'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, SRTM | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a>',
    maxZoom: 17,
  },
};

export const BusinessLocationMap: React.FC<BusinessLocationMapProps> = ({ 
  listing,
  compact = false
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const routeLineRef = useRef<L.Polyline | null>(null);

  // Resolve coordinates
  const defaultCityCoord = CITY_COORDINATES[listing.city] || CITY_COORDINATES['Kathmandu'];
  const lat = listing.latitude ?? defaultCityCoord.lat;
  const lng = listing.longitude ?? defaultCityCoord.lng;

  // State
  const [mapLayer, setMapLayer] = useState<MapLayerType>('streets');
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [userCoords, setUserCoords] = useState<LatLng | null>(null);
  const [selectedHub, setSelectedHub] = useState<string>('auto');

  const status = calculateRealtimeStatus(listing.openingHours);

  // Set default reference hub based on listing city
  useEffect(() => {
    if (listing.city === 'Pokhara') {
      setSelectedHub('Pokhara Prithvi Chowk');
    } else if (listing.city === 'Kathmandu') {
      setSelectedHub('Kathmandu Ratnapark / New Road');
    } else if (listing.city === 'Lalitpur') {
      setSelectedHub('Patan Durbar Square / Pulchowk');
    } else if (listing.city === 'Dharan') {
      setSelectedHub('BPKIHS Main Gate');
    } else if (listing.city === 'Chitwan') {
      setSelectedHub('Chitwan Pulchowk Narayangarh');
    } else if (listing.city === 'Butwal') {
      setSelectedHub('Butwal Traffic Chowk');
    } else {
      setSelectedHub(REFERENCE_HUBS[0].name);
    }
  }, [listing.city]);

  // Calculate distance
  const currentOriginCoords: LatLng = userCoords || 
    (REFERENCE_HUBS.find(h => h.name === selectedHub)?.coords ?? defaultCityCoord);

  const straightDistKm = calculateDistanceKm(currentOriginCoords, { lat, lng });
  const travelEstimates = estimateTravelTimes(straightDistKm);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Destroy existing instance if container is being re-used
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current, {
      center: [lat, lng],
      zoom: 15,
      zoomControl: false, // We provide custom styled controls
      scrollWheelZoom: false, // Prevent page scroll trapping inside modal
      attributionControl: false,
    });

    // Add Attribution in bottom-right
    L.control.attribution({ position: 'bottomright', prefix: false })
      .addAttribution('Leaflet &copy; Clicks Library Nepal')
      .addTo(map);

    // Add Tile Layer
    const currentLayerConfig = TILE_SERVERS[mapLayer];
    const tiles = L.tileLayer(currentLayerConfig.url, {
      attribution: currentLayerConfig.attribution,
      maxZoom: currentLayerConfig.maxZoom,
      subdomains: 'abcd',
    }).addTo(map);
    tileLayerRef.current = tiles;

    // Create custom pin icon
    const markerHtml = `
      <div class="relative flex items-center justify-center cursor-pointer group">
        <span class="absolute w-10 h-10 rounded-full bg-red-500/25 animate-ping"></span>
        <div class="w-10 h-10 rounded-2xl bg-red-600 text-white shadow-xl flex items-center justify-center border-2 border-white ring-2 ring-red-600/30 transform hover:scale-110 transition-transform">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <div class="absolute -bottom-1 w-2.5 h-2.5 bg-red-600 rotate-45 border-r-2 border-b-2 border-white"></div>
      </div>
    `;

    const customIcon = L.divIcon({
      className: 'custom-leaflet-pin',
      html: markerHtml,
      iconSize: [40, 40],
      iconAnchor: [20, 42],
      popupAnchor: [0, -44],
    });

    // Add main marker
    const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);
    markerRef.current = marker;

    // Bind Popup
    const popupContent = `
      <div style="font-family: 'Plus Jakarta Sans', sans-serif; min-width: 220px; padding: 2px;">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px;">
          <span style="font-size: 10px; font-weight: 800; text-transform: uppercase; color: #dc2626; background: #fee2e2; padding: 2px 6px; border-radius: 4px;">
            ${listing.subcategory}
          </span>
          <span style="font-size: 11px; font-weight: 700; color: #d97706;">
            ★ ${listing.rating.toFixed(1)}
          </span>
        </div>
        <h4 style="font-size: 14px; font-weight: 800; color: #0f172a; margin: 0 0 2px 0;">
          ${listing.name}
        </h4>
        ${listing.nepaliName ? `<p style="font-size: 11px; color: #64748b; margin: 0 0 6px 0;">${listing.nepaliName}</p>` : ''}
        <p style="font-size: 11px; color: #475569; margin: 0 0 8px 0; line-height: 1.3;">
          📍 ${listing.address}
        </p>
        <div style="display: flex; gap: 4px; margin-top: 6px;">
          <button id="popup-navigate-btn" 
             style="display: block; width: 100%; font-size: 11px; font-weight: 700; color: #ffffff; background: #0f172a; padding: 6px 12px; border-radius: 6px; text-decoration: none; text-align: center; border: none; cursor: pointer;">
            Navigate (Google) ↗
          </button>
        </div>
      </div>
    `;

    marker.bindPopup(popupContent);

    marker.on('popupopen', () => {
      const btn = document.getElementById('popup-navigate-btn');
      if (btn) {
        btn.onclick = (e) => {
          e.preventDefault();
          const navUrl = getGoogleNavigationUrl(lat, lng, listing.name);
          window.open(navUrl, '_blank');
        };
      }
    });

    mapInstanceRef.current = map;

    // Trigger invalidateSize after initial render
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 200);

    return () => {
      clearTimeout(timer);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [lat, lng, listing.name, listing.nepaliName, listing.address, listing.subcategory, listing.rating]);

  // Handle Layer change dynamically
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const newConfig = TILE_SERVERS[mapLayer];
    const newTiles = L.tileLayer(newConfig.url, {
      attribution: newConfig.attribution,
      maxZoom: newConfig.maxZoom,
      subdomains: 'abcd',
    }).addTo(map);

    tileLayerRef.current = newTiles;
  }, [mapLayer]);

  // Invalidate size on expand/collapse
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const timer = setTimeout(() => {
      mapInstanceRef.current?.invalidateSize();
    }, 250);
    return () => clearTimeout(timer);
  }, [isExpanded]);

  // Handle User coordinates / Reference Hub route polyline
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    // Clean up old user marker & line
    if (userMarkerRef.current) {
      map.removeLayer(userMarkerRef.current);
      userMarkerRef.current = null;
    }
    if (routeLineRef.current) {
      map.removeLayer(routeLineRef.current);
      routeLineRef.current = null;
    }

    if (userCoords) {
      // Add blue pulse marker for user
      const userMarkerHtml = `
        <div class="relative flex items-center justify-center">
          <span class="absolute w-8 h-8 rounded-full bg-blue-500/30 animate-ping"></span>
          <div class="w-6 h-6 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center border-2 border-white">
            <div class="w-2 h-2 rounded-full bg-white"></div>
          </div>
        </div>
      `;

      const userIcon = L.divIcon({
        className: 'user-location-pin',
        html: userMarkerHtml,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      const userMarker = L.marker([userCoords.lat, userCoords.lng], { icon: userIcon }).addTo(map);
      userMarker.bindPopup('<strong style="font-size: 12px;">Your Current Location</strong>');
      userMarkerRef.current = userMarker;

      // Draw dashed connecting route line
      const routeLine = L.polyline([[userCoords.lat, userCoords.lng], [lat, lng]], {
        color: '#dc2626',
        weight: 3,
        opacity: 0.8,
        dashArray: '8, 8',
      }).addTo(map);
      routeLineRef.current = routeLine;

      // Fit bounds with comfortable padding
      map.fitBounds([[userCoords.lat, userCoords.lng], [lat, lng]], {
        padding: [60, 60],
        maxZoom: 16,
      });
    }
  }, [userCoords, lat, lng]);

  // Controls
  const handleZoomIn = () => {
    mapInstanceRef.current?.zoomIn();
  };

  const handleZoomOut = () => {
    mapInstanceRef.current?.zoomOut();
  };

  const handleResetCenter = () => {
    mapInstanceRef.current?.setView([lat, lng], 15, { animate: true });
    markerRef.current?.openPopup();
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        });
        setIsLocating(false);
      },
      (err) => {
        console.warn('Geolocation failed or denied', err);
        setIsLocating(false);
        alert('Could not retrieve GPS location. Please ensure location permissions are enabled.');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const handleCopyCoords = async () => {
    const text = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <div className={`space-y-4 ${isExpanded ? 'fixed inset-4 z-50 bg-white p-4 sm:p-6 rounded-3xl shadow-2xl border border-slate-300 flex flex-col overflow-y-auto' : ''}`}>
      {/* Top Header / Status bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3.5 sm:p-4 rounded-2xl border border-slate-200/90 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <p className="font-bold text-slate-800 flex items-center gap-1.5">
              <span>{listing.area}, {listing.city}</span>
              <span className="text-[11px] font-medium text-slate-400">({listing.district || listing.province})</span>
            </p>
            <p className="text-[11px] text-slate-500 font-mono">
              {formatCoordinates(lat, lng)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Layer Selector */}
          <div className="inline-flex p-0.5 rounded-xl bg-slate-200/80 text-[11px]">
            <button
              onClick={() => setMapLayer('streets')}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                mapLayer === 'streets' 
                  ? 'bg-white text-slate-900 shadow-xs' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Streets
            </button>
            <button
              onClick={() => setMapLayer('satellite')}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                mapLayer === 'satellite' 
                  ? 'bg-white text-slate-900 shadow-xs' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Satellite
            </button>
            <button
              onClick={() => setMapLayer('terrain')}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                mapLayer === 'terrain' 
                  ? 'bg-white text-slate-900 shadow-xs' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Terrain
            </button>
          </div>

          {/* Copy Coordinates Button */}
          <button
            onClick={handleCopyCoords}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-xs cursor-pointer shadow-2xs"
            title="Copy Latitude, Longitude"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
            <span className="hidden sm:inline">{copied ? 'Copied' : 'Coords'}</span>
          </button>

          {/* Expand Fullscreen */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-8 h-8 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center cursor-pointer shadow-2xs"
            title={isExpanded ? 'Collapse' : 'Expand full map'}
          >
            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Leaflet Map Frame */}
      <div className={`relative w-full rounded-2xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100 ${isExpanded ? 'flex-1 min-h-[460px]' : compact ? 'h-64' : 'h-80 sm:h-96'}`}>
        {/* Leaflet container */}
        <div ref={mapContainerRef} className="w-full h-full z-0" />

        {/* Custom On-Map Control Floating Bar */}
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5 shadow-md">
          <button
            onClick={handleZoomIn}
            className="w-8 h-8 rounded-xl bg-white/95 hover:bg-white text-slate-700 border border-slate-200 flex items-center justify-center shadow-xs cursor-pointer transition-colors"
            title="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomOut}
            className="w-8 h-8 rounded-xl bg-white/95 hover:bg-white text-slate-700 border border-slate-200 flex items-center justify-center shadow-xs cursor-pointer transition-colors"
            title="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetCenter}
            className="w-8 h-8 rounded-xl bg-white/95 hover:bg-white text-slate-700 border border-slate-200 flex items-center justify-center shadow-xs cursor-pointer transition-colors"
            title="Re-center on business"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleDetectLocation}
            disabled={isLocating}
            className={`w-8 h-8 rounded-xl border flex items-center justify-center shadow-xs cursor-pointer transition-colors ${
              userCoords 
                ? 'bg-blue-600 text-white border-blue-600' 
                : 'bg-white/95 hover:bg-white text-slate-700 border-slate-200'
            }`}
            title="Detect My Location (GPS)"
          >
            <LocateFixed className={`w-4 h-4 ${isLocating ? 'animate-spin text-blue-600' : ''}`} />
          </button>
        </div>

        {/* Floating Interactive Badge (Bottom Left) */}
        <div className="absolute bottom-3 left-3 z-10 bg-slate-900/90 backdrop-blur-md text-white px-3.5 py-2 rounded-xl shadow-lg border border-slate-700/80 flex items-center gap-2.5 text-xs max-w-[85%] sm:max-w-sm">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping shrink-0" />
          <div className="truncate">
            <p className="font-bold truncate">{listing.name}</p>
            <p className="text-[11px] text-slate-300 truncate">
              {status.isOpen ? '🟢 Open Now (NPT)' : '🔴 Closed Now'} • {listing.address}
            </p>
          </div>
        </div>
      </div>

      {/* Transit Hubs & Route Distance Estimates */}
      <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Navigation className="w-4 h-4 text-red-600" />
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Transit Hub & Distance Calculator
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Origin:</span>
            <select
              value={selectedHub}
              onChange={(e) => {
                setSelectedHub(e.target.value);
                setUserCoords(null);
              }}
              className="bg-white text-slate-800 text-xs font-semibold px-2.5 py-1.5 rounded-xl border border-slate-200 focus:outline-hidden cursor-pointer"
            >
              {REFERENCE_HUBS.map((hub) => (
                <option key={hub.name} value={hub.name}>
                  {hub.name} ({hub.city})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Travel Time Chips */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          <div className="bg-white p-2.5 rounded-xl border border-slate-200/80 flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
              <MapPin className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-semibold uppercase">Road Distance</p>
              <p className="text-xs font-extrabold text-slate-800">{travelEstimates.roadKm} km</p>
            </div>
          </div>

          <div className="bg-white p-2.5 rounded-xl border border-slate-200/80 flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Car className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-semibold uppercase">Car / Taxi</p>
              <p className="text-xs font-extrabold text-slate-800">~{travelEstimates.drivingMinutes} mins</p>
            </div>
          </div>

          <div className="bg-white p-2.5 rounded-xl border border-slate-200/80 flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Bike className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-semibold uppercase">Scooter / Bike</p>
              <p className="text-xs font-extrabold text-slate-800">~{travelEstimates.bikeMinutes} mins</p>
            </div>
          </div>

          <div className="bg-white p-2.5 rounded-xl border border-slate-200/80 flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Footprints className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-semibold uppercase">Walking</p>
              <p className="text-xs font-extrabold text-slate-800">~{travelEstimates.walkingMinutes} mins</p>
            </div>
          </div>
        </div>
      </div>

      {/* External Navigation Links Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <a
          href={getGoogleNavigationUrl(lat, lng, listing.name)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            const navUrl = getGoogleNavigationUrl(lat, lng, listing.name);
            const win = window.open(navUrl, '_blank');
            if (win) {
              e.preventDefault();
            }
          }}
          className="inline-flex items-center justify-center gap-2 py-2.5 px-3.5 rounded-xl font-bold text-xs bg-slate-900 hover:bg-slate-800 text-white transition-all shadow-xs cursor-pointer"
        >
          <Navigation className="w-3.5 h-3.5 text-red-400" />
          <span>Google Navigation</span>
          <ExternalLink className="w-3 h-3 text-slate-400 ml-auto" />
        </a>

        <a
          href={getAppleMapsUrl(lat, lng, listing.name)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            const appleUrl = getAppleMapsUrl(lat, lng, listing.name);
            const win = window.open(appleUrl, '_blank');
            if (win) {
              e.preventDefault();
            }
          }}
          className="inline-flex items-center justify-center gap-2 py-2.5 px-3.5 rounded-xl font-bold text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 transition-all border border-slate-200 cursor-pointer"
        >
          <Compass className="w-3.5 h-3.5 text-slate-600" />
          <span>Apple Maps</span>
          <ExternalLink className="w-3 h-3 text-slate-400 ml-auto" />
        </a>

        <a
          href={getWhatsAppShareLocationUrl(listing.name, lat, lng, listing.address)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            const waUrl = getWhatsAppShareLocationUrl(listing.name, lat, lng, listing.address);
            const win = window.open(waUrl, '_blank');
            if (win) {
              e.preventDefault();
            }
          }}
          className="inline-flex items-center justify-center gap-2 py-2.5 px-3.5 rounded-xl font-bold text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-800 transition-all border border-emerald-200 cursor-pointer"
        >
          <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
          <span>Share via WhatsApp</span>
          <ExternalLink className="w-3 h-3 text-emerald-500 ml-auto" />
        </a>
      </div>
    </div>
  );
};
