/**
 * Geographic utilities and coordinates for Nepal locations & businesses.
 */

export interface LatLng {
  lat: number;
  lng: number;
}

// Default city center coordinates in Nepal
export const CITY_COORDINATES: Record<string, LatLng> = {
  Pokhara: { lat: 28.2096, lng: 83.9856 },
  Kathmandu: { lat: 27.7172, lng: 85.3240 },
  Lalitpur: { lat: 27.6710, lng: 85.3220 },
  Bhaktapur: { lat: 27.6710, lng: 85.4298 },
  Chitwan: { lat: 27.6833, lng: 84.4333 },
  Butwal: { lat: 27.7006, lng: 83.4484 },
  Dharan: { lat: 26.8125, lng: 87.2835 },
  Biratnagar: { lat: 26.4525, lng: 87.2718 },
  Nepalgunj: { lat: 28.0500, lng: 81.6167 },
  Birgunj: { lat: 27.0167, lng: 84.8833 },
  Janakpur: { lat: 26.7288, lng: 85.9244 },
  Dhangadhi: { lat: 28.6944, lng: 80.5978 },
  Hetauda: { lat: 27.4289, lng: 85.0308 },
  'All Cities': { lat: 27.7172, lng: 85.3240 },
};

// Popular transit hubs for distance calculation
export const REFERENCE_HUBS = [
  { name: 'Kathmandu Ratnapark / New Road', city: 'Kathmandu', coords: { lat: 27.7052, lng: 85.3142 } },
  { name: 'Tribhuvan International Airport (TIA)', city: 'Kathmandu', coords: { lat: 27.6966, lng: 85.3591 } },
  { name: 'Patan Durbar Square / Pulchowk', city: 'Lalitpur', coords: { lat: 27.6727, lng: 85.3253 } },
  { name: 'Pokhara Prithvi Chowk', city: 'Pokhara', coords: { lat: 28.2045, lng: 83.9860 } },
  { name: 'Pokhara International Airport', city: 'Pokhara', coords: { lat: 28.1885, lng: 84.0150 } },
  { name: 'Lakeside Center Point (Baidam)', city: 'Pokhara', coords: { lat: 28.2135, lng: 83.9568 } },
  { name: 'BPKIHS Main Gate', city: 'Dharan', coords: { lat: 26.8140, lng: 87.2820 } },
  { name: 'Biratnagar Airport Hub', city: 'Biratnagar', coords: { lat: 26.4839, lng: 87.2642 } },
  { name: 'Chitwan Pulchowk Narayangarh', city: 'Chitwan', coords: { lat: 27.7011, lng: 84.4250 } },
  { name: 'Butwal Traffic Chowk', city: 'Butwal', coords: { lat: 27.7010, lng: 83.4540 } },
];

/**
 * Calculates Haversine great-circle distance between two points in kilometers.
 */
export function calculateDistanceKm(p1: LatLng, p2: LatLng): number {
  const R = 6371; // Earth's radius in km
  const dLat = ((p2.lat - p1.lat) * Math.PI) / 180;
  const dLon = ((p2.lng - p1.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((p1.lat * Math.PI) / 180) *
      Math.cos((p2.lat * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Estimates road travel times in Nepal terrain (with typical city traffic and curvature factors).
 */
export function estimateTravelTimes(distanceKm: number) {
  // Road distance is roughly 1.25x - 1.4x of straight-line distance in Nepal terrain
  const roadKm = Math.max(0.5, distanceKm * 1.3);

  // Speeds: Car/Taxi ~ 28 km/h in Nepal urban/semi-urban, Scooter/Bike ~ 32 km/h, Walking ~ 4.5 km/h
  const drivingMinutes = Math.round((roadKm / 28) * 60);
  const bikeMinutes = Math.round((roadKm / 32) * 60);
  const walkingMinutes = Math.round((roadKm / 4.5) * 60);

  return {
    roadKm: Number(roadKm.toFixed(1)),
    drivingMinutes: Math.max(2, drivingMinutes),
    bikeMinutes: Math.max(2, bikeMinutes),
    walkingMinutes: Math.max(5, walkingMinutes),
  };
}

/**
 * Formats coordinates for clean display (e.g. "28.1691° N, 84.0782° E")
 */
export function formatCoordinates(lat: number, lng: number): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lng).toFixed(4)}° ${lngDir}`;
}

/**
 * Generates direct Google Maps turn-by-turn navigation URL
 */
export function getGoogleNavigationUrl(lat: number, lng: number, name?: string): string {
  const destination = `${lat},${lng}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=driving`;
}

/**
 * Generates Apple Maps URL
 */
export function getAppleMapsUrl(lat: number, lng: number, name?: string): string {
  const q = name ? encodeURIComponent(name) : `${lat},${lng}`;
  return `https://maps.apple.com/?daddr=${lat},${lng}&q=${q}`;
}

/**
 * Generates shareable WhatsApp text with location link
 */
export function getWhatsAppShareLocationUrl(name: string, lat: number, lng: number, address: string): string {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  const text = `📍 Location for ${name}:\n${address}\nGPS: ${lat.toFixed(4)}, ${lng.toFixed(4)}\nGoogle Maps: ${mapUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
