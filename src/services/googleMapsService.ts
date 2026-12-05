import { Linking, Platform, Alert } from 'react-native';

export interface LocationCoordinates {
  latitude: number;
  longitude: number;
}

export interface PlaceSuggestion {
  description: string;
  placeId: string;
  mainText?: string;
  secondaryText?: string;
  coordinates?: LocationCoordinates;
  city?: string;
}

// 6 Core Focus Cities requested by user
export const FOCUS_CITIES = [
  'Vizag',
  'Vijayawada',
  'Hyderabad',
  'Bengaluru',
  'Chennai',
  'Mumbai',
] as const;

export type FocusCity = (typeof FOCUS_CITIES)[number];

export interface CityInfo {
  name: FocusCity;
  state: string;
  tagline: string;
  coordinates: LocationCoordinates;
}

export const CITY_METADATA: Record<FocusCity, CityInfo> = {
  Vizag: {
    name: 'Vizag',
    state: 'Andhra Pradesh',
    tagline: 'Coastal Marine Promenade & Hill Trails',
    coordinates: { latitude: 17.6868, longitude: 83.2185 },
  },
  Vijayawada: {
    name: 'Vijayawada',
    state: 'Andhra Pradesh',
    tagline: 'Krishna Riverbank & Canal Corridors',
    coordinates: { latitude: 16.5062, longitude: 80.6480 },
  },
  Hyderabad: {
    name: 'Hyderabad',
    state: 'Telangana',
    tagline: 'Lakeside Loops & Heritage Trails',
    coordinates: { latitude: 17.3850, longitude: 78.4867 },
  },
  Bengaluru: {
    name: 'Bengaluru',
    state: 'Karnataka',
    tagline: 'Garden Canopy & Track Circuits',
    coordinates: { latitude: 12.9716, longitude: 77.5946 },
  },
  Chennai: {
    name: 'Chennai',
    state: 'Tamil Nadu',
    tagline: 'Bay of Bengal Seashore Promenades',
    coordinates: { latitude: 13.0827, longitude: 80.2707 },
  },
  Mumbai: {
    name: 'Mumbai',
    state: 'Maharashtra',
    tagline: 'Seafront Boulevard & Historic Parks',
    coordinates: { latitude: 19.0760, longitude: 72.8777 },
  },
};

// Curated Athletic Hubs across all 6 focus cities with exact GPS coordinates
export const PRESET_ATHLETIC_VENUES: Array<{
  name: string;
  city: FocusCity;
  address: string;
  coordinates: LocationCoordinates;
  discipline: string;
}> = [
  // --- VIZAG ---
  {
    name: 'RK Beach Road Promenade (Submarine Museum)',
    city: 'Vizag',
    address: 'RK Beach Road, Pandurangapuram, Visakhapatnam, Andhra Pradesh 530003',
    coordinates: { latitude: 17.7142, longitude: 83.3238 },
    discipline: '10K Coastal Running / Cycling',
  },
  {
    name: 'Kailasagiri Hilltop Trailhead',
    city: 'Vizag',
    address: 'Hill Top Road, Kailasagiri, Visakhapatnam, Andhra Pradesh 530043',
    coordinates: { latitude: 17.7501, longitude: 83.3421 },
    discipline: 'Hill Incline Trekking & Ridge Run',
  },
  {
    name: 'Rushikonda Beach Water Sports Base',
    city: 'Vizag',
    address: 'Rushikonda Beach, Bheemili Road, Visakhapatnam, Andhra Pradesh 530045',
    coordinates: { latitude: 17.7824, longitude: 83.3853 },
    discipline: 'Swimming & Open Water Sports',
  },
  {
    name: 'Tenneti Park Coastal Overlook',
    city: 'Vizag',
    address: 'Beach Rd, Jodugullapalem, Visakhapatnam, Andhra Pradesh 530040',
    coordinates: { latitude: 17.7600, longitude: 83.3550 },
    discipline: 'Morning Strides & Sunrise Yoga',
  },
  {
    name: 'YSR ACA-VDCA Cricket Stadium Environs',
    city: 'Vizag',
    address: 'PM Palem, Madhurawada, Visakhapatnam, Andhra Pradesh 530041',
    coordinates: { latitude: 17.7984, longitude: 83.3544 },
    discipline: 'Athletic Track Conditioning',
  },

  // --- VIJAYAWADA ---
  {
    name: 'Bhavani Island Ferry Ghat Promenade',
    city: 'Vijayawada',
    address: 'Bhavani Island Road, Bhavanipuram, Vijayawada, Andhra Pradesh 520012',
    coordinates: { latitude: 16.5186, longitude: 80.5900 },
    discipline: 'Running, Kayaking & Watersports',
  },
  {
    name: 'Prakasam Barrage Waterfront Loop',
    city: 'Vijayawada',
    address: 'Prakasam Barrage, Krishna River, Vijayawada, Andhra Pradesh 520001',
    coordinates: { latitude: 16.5074, longitude: 80.6050 },
    discipline: 'Sunrise Cycling Peloton & Tempo',
  },
  {
    name: 'Indrakeeladri Hill Steps Trailhead',
    city: 'Vijayawada',
    address: 'Indrakeeladri Hill, Mallikarjunapeta, Vijayawada, Andhra Pradesh 520001',
    coordinates: { latitude: 16.5152, longitude: 80.6120 },
    discipline: 'Stair Incline & Hill Ascent',
  },
  {
    name: 'MG Road (Bandar Road) Athletic Corridor',
    city: 'Vijayawada',
    address: 'Mahatma Gandhi Rd, Governor Peta, Vijayawada, Andhra Pradesh 520002',
    coordinates: { latitude: 16.5062, longitude: 80.6480 },
    discipline: 'City Morning Strides',
  },
  {
    name: 'BRTS Road Cycling Corridor',
    city: 'Vijayawada',
    address: 'BRTS Main Corridor, Satyanarayanapuram, Vijayawada, Andhra Pradesh 520011',
    coordinates: { latitude: 16.5200, longitude: 80.6400 },
    discipline: 'Speed Interval Road Cycling',
  },

  // --- HYDERABAD ---
  {
    name: 'KBR National Park Outer Trail (Jubilee Hills)',
    city: 'Hyderabad',
    address: 'KBR Park Ring Road, Road No. 2, Jubilee Hills, Hyderabad, Telangana 500034',
    coordinates: { latitude: 17.4243, longitude: 78.4187 },
    discipline: '5K Loop Running & Social Pace',
  },
  {
    name: 'Necklace Road / Hussain Sagar Lake Promenade',
    city: 'Hyderabad',
    address: 'PV Narasimha Rao Marg, Hussain Sagar, Hyderabad, Telangana 500004',
    coordinates: { latitude: 17.4285, longitude: 78.4735 },
    discipline: 'Peloton Cycling & 10K Tempo Run',
  },
  {
    name: 'Durgam Cheruvu Cable Bridge Promenade',
    city: 'Hyderabad',
    address: 'Inorbit Mall Rd, Mindspace, Madhapur, Hyderabad, Telangana 500081',
    coordinates: { latitude: 17.4332, longitude: 78.3848 },
    discipline: 'Lakeview Strides & Elevation Pace',
  },
  {
    name: 'Pala Pitta Cycling Park (Botanical Garden)',
    city: 'Hyderabad',
    address: 'Near Botanical Garden, Kothaguda, Gachibowli, Hyderabad, Telangana 500084',
    coordinates: { latitude: 17.4578, longitude: 78.3582 },
    discipline: 'Gravel Trail & Cycling Tracks',
  },
  {
    name: 'Gachibowli Stadium Athletic Complex Track',
    city: 'Hyderabad',
    address: 'Old Mumbai Highway, Gachibowli, Hyderabad, Telangana 500032',
    coordinates: { latitude: 17.4418, longitude: 78.3498 },
    discipline: 'Track Intervals & Speedwork',
  },
  {
    name: 'Osman Sagar / Gandipet Lake Trailhead',
    city: 'Hyderabad',
    address: 'Gandipet Reservoir Road, Hyderabad, Telangana 500075',
    coordinates: { latitude: 17.3820, longitude: 78.3050 },
    discipline: 'Weekend Long Run & Trekking',
  },

  // --- BENGALURU ---
  {
    name: 'Cubbon Park Bandstand',
    city: 'Bengaluru',
    address: 'Kasturba Road, Sampangi Rama Nagar, Bengaluru, Karnataka 560001',
    coordinates: { latitude: 12.9757, longitude: 77.5929 },
    discipline: 'Running / Walking',
  },
  {
    name: 'Kanteerava Outdoor Stadium Track',
    city: 'Bengaluru',
    address: 'Kasturba Road, Nunegundlapalli, Bengaluru, Karnataka 560001',
    coordinates: { latitude: 12.9698, longitude: 77.5927 },
    discipline: 'Track Sprint / Intervals',
  },
  {
    name: 'Sankey Tank East Promenade',
    city: 'Bengaluru',
    address: 'Kodandarampura, Malleshwaram, Bengaluru, Karnataka 560003',
    coordinates: { latitude: 13.0076, longitude: 77.5724 },
    discipline: 'Sunrise Yoga & Flow',
  },
  {
    name: 'Hebbal Flyover Service Road / Airport Highway',
    city: 'Bengaluru',
    address: 'Outer Ring Road, Hebbal, Bengaluru, Karnataka 560024',
    coordinates: { latitude: 13.0358, longitude: 77.5970 },
    discipline: 'Cycling Peloton / Road Tempo',
  },
  {
    name: 'Turahalli Forest Gate',
    city: 'Bengaluru',
    address: 'Turahalli Forest Base, Uttarahalli Hobli, Bengaluru, Karnataka 560061',
    coordinates: { latitude: 12.8872, longitude: 77.5312 },
    discipline: 'Trail Running & Mountain Ridge',
  },
  {
    name: 'Savandurga Base Camp Trailhead',
    city: 'Bengaluru',
    address: 'Savandurga State Forest, Magadi Road, Karnataka 562120',
    coordinates: { latitude: 12.9182, longitude: 77.2917 },
    discipline: 'Trekking & Elevation Trail',
  },

  // --- CHENNAI ---
  {
    name: 'Marina Beach Promenade (Gandhi Statue)',
    city: 'Chennai',
    address: 'Kamarajar Salai, Triplicane, Chennai, Tamil Nadu 600005',
    coordinates: { latitude: 13.0450, longitude: 80.2824 },
    discipline: 'Coastal 10K & Sunrise Long Run',
  },
  {
    name: 'Besant Nagar Elliot’s Beach Promenade',
    city: 'Chennai',
    address: '6th Avenue, Besant Nagar, Chennai, Tamil Nadu 600090',
    coordinates: { latitude: 12.9990, longitude: 80.2706 },
    discipline: 'Social Running & Cooldown Walk',
  },
  {
    name: 'Semmozhi Poonga Central Lawn',
    city: 'Chennai',
    address: 'Cathedral Rd, Ellaiamman Colony, Chennai, Tamil Nadu 600086',
    coordinates: { latitude: 13.0514, longitude: 80.2520 },
    discipline: 'Athlete Mobility & Morning Flow',
  },
  {
    name: 'ECR Akkarai Beach Highway Checkpoint',
    city: 'Chennai',
    address: 'East Coast Road, Akkarai, Sholinganallur, Chennai, Tamil Nadu 600119',
    coordinates: { latitude: 12.9020, longitude: 80.2450 },
    discipline: '50K Weekend Cycling Peloton',
  },
  {
    name: 'Jawaharlal Nehru Stadium Athletic Track',
    city: 'Chennai',
    address: 'Sydenhams Rd, Periamet, Chennai, Tamil Nadu 600003',
    coordinates: { latitude: 13.0838, longitude: 80.2760 },
    discipline: 'Sprint Technique & Conditioning',
  },

  // --- MUMBAI ---
  {
    name: 'Marine Drive Promenade (NCPA to Chowpatty)',
    city: 'Mumbai',
    address: 'Netaji Subhash Chandra Bose Rd, Marine Drive, Mumbai, Maharashtra 400020',
    coordinates: { latitude: 18.9438, longitude: 72.8232 },
    discipline: 'Iconic 10K Seafront Strides',
  },
  {
    name: 'Bandra Bandstand Promenade',
    city: 'Mumbai',
    address: 'Bandstand Promenade, Bandra West, Mumbai, Maharashtra 400050',
    coordinates: { latitude: 19.0465, longitude: 72.8205 },
    discipline: 'Coastal Tempo & Hill Steps',
  },
  {
    name: 'Shivaji Park Outer Loop (Dadar)',
    city: 'Mumbai',
    address: 'Shivaji Park, Dadar West, Mumbai, Maharashtra 400028',
    coordinates: { latitude: 19.0270, longitude: 72.8385 },
    discipline: 'Classic Athletic Ground Strides',
  },
  {
    name: 'Carter Road Promenade (Bandra)',
    city: 'Mumbai',
    address: 'Sangeet Samrat Naushad Ali Marg, Bandra West, Mumbai, Maharashtra 400052',
    coordinates: { latitude: 19.0650, longitude: 72.8250 },
    discipline: 'Sunset Strides & Recovery Yoga',
  },
  {
    name: 'Sanjay Gandhi National Park (Borivali Gate)',
    city: 'Mumbai',
    address: 'Western Express Hwy, Borivali East, Mumbai, Maharashtra 400066',
    coordinates: { latitude: 19.2288, longitude: 72.8570 },
    discipline: 'Forest Trail Running & Trekking',
  },
];

// Configuration object where Host/User can plug in their Google Maps API Key
export const GOOGLE_MAPS_CONFIG = {
  apiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY || '',
  setApiKey(key: string) {
    this.apiKey = key.trim();
  },
  getApiKey(): string {
    return this.apiKey;
  },
};

export const googleMapsService = {
  /**
   * Set or update Google Maps API Key at runtime
   */
  setApiKey(key: string) {
    GOOGLE_MAPS_CONFIG.setApiKey(key);
  },

  /**
   * Retrieve active Google Maps API Key
   */
  getApiKey(): string {
    return GOOGLE_MAPS_CONFIG.getApiKey();
  },

  /**
   * Get default coordinates for a specific city
   */
  getCityCoordinates(city: string): LocationCoordinates {
    const meta = CITY_METADATA[city as FocusCity];
    if (meta) return meta.coordinates;
    return { latitude: 12.9716, longitude: 77.5946 };
  },

  /**
   * Get presets for a specific city
   */
  getPresetsForCity(city: string) {
    return PRESET_ATHLETIC_VENUES.filter(
      (v) => v.city.toLowerCase() === city.toLowerCase()
    );
  },

  /**
   * Constructs universal Google Maps search URL with pin
   */
  buildGoogleMapsUrl(location: string, coordinates?: LocationCoordinates): string {
    if (coordinates && coordinates.latitude && coordinates.longitude) {
      return `https://www.google.com/maps/search/?api=1&query=${coordinates.latitude},${coordinates.longitude}`;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
  },

  /**
   * Constructs Google Maps turn-by-turn directions URL
   */
  buildDirectionsUrl(destination: string, coordinates?: LocationCoordinates): string {
    if (coordinates && coordinates.latitude && coordinates.longitude) {
      return `https://www.google.com/maps/dir/?api=1&destination=${coordinates.latitude},${coordinates.longitude}`;
    }
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
  },

  /**
   * Opens Google Maps natively on Android/iOS, or in the web browser
   */
  async openGoogleMaps(location: string, coordinates?: LocationCoordinates): Promise<boolean> {
    const query = encodeURIComponent(location);
    const webUrl = coordinates
      ? `https://www.google.com/maps/search/?api=1&query=${coordinates.latitude},${coordinates.longitude}`
      : `https://www.google.com/maps/search/?api=1&query=${query}`;

    try {
      if (Platform.OS === 'web' && typeof window !== 'undefined') {
        window.open(webUrl, '_blank');
        return true;
      }

      if (Platform.OS === 'android') {
        const geoUrl = coordinates
          ? `geo:${coordinates.latitude},${coordinates.longitude}?q=${query}`
          : `geo:0,0?q=${query}`;
        const canOpenGeo = await Linking.canOpenURL(geoUrl);
        if (canOpenGeo) {
          await Linking.openURL(geoUrl);
          return true;
        }
      } else if (Platform.OS === 'ios') {
        const googleMapsAppUrl = coordinates
          ? `comgooglemaps://?center=${coordinates.latitude},${coordinates.longitude}&q=${query}`
          : `comgooglemaps://?q=${query}`;
        const canOpenGoogle = await Linking.canOpenURL(googleMapsAppUrl);
        if (canOpenGoogle) {
          await Linking.openURL(googleMapsAppUrl);
          return true;
        }

        const appleMapsUrl = coordinates
          ? `maps://?ll=${coordinates.latitude},${coordinates.longitude}&q=${query}`
          : `maps://?q=${query}`;
        const canOpenApple = await Linking.canOpenURL(appleMapsUrl);
        if (canOpenApple) {
          await Linking.openURL(appleMapsUrl);
          return true;
        }
      }

      // Universal Web Fallback (opens Google Maps on any device)
      await Linking.openURL(webUrl);
      return true;
    } catch (err) {
      console.log('[GoogleMaps] Error opening maps:', err);
      try {
        await Linking.openURL(webUrl);
        return true;
      } catch {
        Alert.alert(
          'Location 📍',
          `${location}\n\nCoordinates: ${coordinates?.latitude?.toFixed(4) || 'N/A'}, ${coordinates?.longitude?.toFixed(4) || 'N/A'}`
        );
        return false;
      }
    }
  },

  /**
   * Autocomplete places search: dynamically queries real maps + local curated landmarks
   */
  async searchPlaces(query: string, city?: string): Promise<PlaceSuggestion[]> {
    const trimmed = query.trim();
    const targetCity = city || 'Hyderabad';
    const cityCoords = this.getCityCoordinates(targetCity);
    const apiKey = GOOGLE_MAPS_CONFIG.getApiKey();

    // If query is empty, return top venues for that city
    if (!trimmed) {
      const cityVenues = this.getPresetsForCity(targetCity);
      return cityVenues.map((m, idx) => ({
        description: `${m.name}, ${m.city}`,
        placeId: `preset_${m.city}_${idx}`,
        mainText: m.name,
        secondaryText: `${m.discipline} · ${m.city}`,
        coordinates: m.coordinates,
        city: m.city,
      }));
    }

    const suggestions: PlaceSuggestion[] = [];

    // 1. Check curated athletic landmarks that actually match the typed text
    const matchedPresets = PRESET_ATHLETIC_VENUES.filter(
      (v) =>
        v.name.toLowerCase().includes(trimmed.toLowerCase()) ||
        v.address.toLowerCase().includes(trimmed.toLowerCase()) ||
        v.city.toLowerCase().includes(trimmed.toLowerCase())
    );
    for (const p of matchedPresets) {
      suggestions.push({
        description: `${p.name}, ${p.city}`,
        placeId: `preset_${p.name.replace(/\s+/g, '_')}`,
        mainText: p.name,
        secondaryText: `${p.discipline} · ${p.city}`,
        coordinates: p.coordinates,
        city: p.city,
      });
    }

    // 2. Query Google Places API if configured
    if (apiKey && trimmed.length >= 2) {
      try {
        const endpoint = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(
          `${trimmed}, ${targetCity}`
        )}&key=${apiKey}&components=country:in&location=${cityCoords.latitude},${cityCoords.longitude}&radius=35000`;

        const response = await fetch(endpoint);
        const data = await response.json();

        if (data.status === 'OK' && data.predictions) {
          for (const p of data.predictions) {
            suggestions.push({
              description: p.description,
              placeId: p.place_id,
              mainText: p.structured_formatting?.main_text || p.description,
              secondaryText: p.structured_formatting?.secondary_text || targetCity,
              city: targetCity,
            });
          }
        }
      } catch (err) {
        console.log('[GoogleMaps] Autocomplete API error:', err);
      }
    }

    // 3. Real-time Map Geocoding / Place Search (Photon / OpenStreetMap)
    if (trimmed.length >= 2) {
      try {
        const photonUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(
          `${trimmed} ${targetCity}`
        )}&lat=${cityCoords.latitude}&lon=${cityCoords.longitude}&limit=5`;

        const res = await fetch(photonUrl);
        const data = await res.json();

        if (data && data.features && data.features.length > 0) {
          for (const f of data.features) {
            const props = f.properties || {};
            const coords = f.geometry?.coordinates;
            const placeName = props.name || props.street || trimmed;
            const locality = [props.street, props.district, props.city || targetCity, props.state]
              .filter(Boolean)
              .join(', ');

            // Avoid duplicate mainText
            if (!suggestions.some((s) => s.mainText?.toLowerCase() === placeName.toLowerCase())) {
              suggestions.push({
                description: `${placeName}, ${locality}`,
                placeId: `map_${props.osm_id || Math.random()}`,
                mainText: placeName,
                secondaryText: locality || targetCity,
                coordinates: coords && coords.length >= 2 ? { latitude: coords[1], longitude: coords[0] } : undefined,
                city: props.city || targetCity,
              });
            }
          }
        }
      } catch (e) {
        console.log('[GoogleMaps] Real-time places fetch notice:', e);
      }
    }

    // 4. If nothing returned from external or presets, offer the typed location directly pinned in target city
    if (suggestions.length === 0) {
      suggestions.push({
        description: `${trimmed}, ${targetCity}`,
        placeId: `custom_${Date.now()}`,
        mainText: trimmed,
        secondaryText: `Location in ${targetCity}`,
        coordinates: cityCoords,
        city: targetCity,
      });
    }

    return suggestions;
  },

  /**
   * Geocodes an address or place ID to exact latitude and longitude
   */
  async geocodeAddress(
    address: string,
    city?: string
  ): Promise<{ latitude: number; longitude: number; formattedAddress: string } | null> {
    const trimmed = address.trim();
    const targetCity = city || 'Hyderabad';
    const defaultCoords = this.getCityCoordinates(targetCity);
    const apiKey = GOOGLE_MAPS_CONFIG.getApiKey();

    if (!trimmed) {
      return {
        latitude: defaultCoords.latitude,
        longitude: defaultCoords.longitude,
        formattedAddress: `${targetCity} City Center`,
      };
    }

    // 1. Check exact preset matches first
    const matchedPreset = PRESET_ATHLETIC_VENUES.find(
      (v) =>
        v.name.toLowerCase().includes(trimmed.toLowerCase()) ||
        trimmed.toLowerCase().includes(v.name.toLowerCase())
    );
    if (matchedPreset) {
      return {
        latitude: matchedPreset.coordinates.latitude,
        longitude: matchedPreset.coordinates.longitude,
        formattedAddress: `${matchedPreset.name}, ${matchedPreset.city}`,
      };
    }

    // 2. Query Google Geocoding API if key configured
    if (apiKey) {
      try {
        const fullQuery = trimmed.toLowerCase().includes(targetCity.toLowerCase())
          ? trimmed
          : `${trimmed}, ${targetCity}, India`;
        const endpoint = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
          fullQuery
        )}&key=${apiKey}`;
        const response = await fetch(endpoint);
        const data = await response.json();

        if (data.status === 'OK' && data.results && data.results.length > 0) {
          const first = data.results[0];
          return {
            latitude: first.geometry.location.lat,
            longitude: first.geometry.location.lng,
            formattedAddress: first.formatted_address,
          };
        }
      } catch (err) {
        console.log('[GoogleMaps] Geocoding API error:', err);
      }
    }

    // 3. Real-time Photon / OpenStreetMap geocode lookup
    try {
      const photonUrl = `https://photon.komoot.io/api/?q=${encodeURIComponent(
        `${trimmed} ${targetCity}`
      )}&lat=${defaultCoords.latitude}&lon=${defaultCoords.longitude}&limit=1`;
      const res = await fetch(photonUrl);
      const data = await res.json();
      if (data && data.features && data.features.length > 0) {
        const f = data.features[0];
        const coords = f.geometry?.coordinates;
        if (coords && coords.length >= 2) {
          return {
            latitude: coords[1],
            longitude: coords[0],
            formattedAddress: `${trimmed}, ${targetCity}`,
          };
        }
      }
    } catch {
      // ignore
    }

    // 4. Fallback to target city coordinates
    return {
      latitude: defaultCoords.latitude,
      longitude: defaultCoords.longitude,
      formattedAddress: `${trimmed}, ${targetCity}`,
    };
  },
};
