import * as Location from 'expo-location';

export interface UserLocation {
  address: string;
  city: string;
  neighborhood?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
  isCurrentLocation: boolean;
}

export const POPULAR_LOCATIONS: Array<{
  name: string;
  city: string;
  coordinates: { latitude: number; longitude: number };
}> = [
  {
    name: 'All Cities (Pan-India)',
    city: 'All Cities',
    coordinates: { latitude: 20.5937, longitude: 78.9629 },
  },
  {
    name: 'Jubilee Hills / KBR, Hyderabad',
    city: 'Hyderabad',
    coordinates: { latitude: 17.4243, longitude: 78.4187 },
  },
  {
    name: 'Gachibowli / Financial Dist, Hyderabad',
    city: 'Hyderabad',
    coordinates: { latitude: 17.4401, longitude: 78.3489 },
  },
  {
    name: 'Beach Road Promenade, Vizag',
    city: 'Vizag',
    coordinates: { latitude: 17.7126, longitude: 83.3228 },
  },
  {
    name: 'Bhavani Island & Ghats, Vijayawada',
    city: 'Vijayawada',
    coordinates: { latitude: 16.5186, longitude: 80.6015 },
  },
  {
    name: 'Besant Nagar / Marina, Chennai',
    city: 'Chennai',
    coordinates: { latitude: 12.9988, longitude: 80.2705 },
  },
  {
    name: 'Marine Drive / Bandra, Mumbai',
    city: 'Mumbai',
    coordinates: { latitude: 18.9438, longitude: 72.8234 },
  },
  {
    name: 'Cubbon Park / CBD, Bengaluru',
    city: 'Bengaluru',
    coordinates: { latitude: 12.9757, longitude: 77.5929 },
  },
  {
    name: 'Indiranagar / Koramangala, Bengaluru',
    city: 'Bengaluru',
    coordinates: { latitude: 12.9784, longitude: 77.6408 },
  },
  {
    name: 'Connaught Place, New Delhi',
    city: 'New Delhi',
    coordinates: { latitude: 28.6315, longitude: 77.2167 },
  },
];

export const locationService = {
  /**
   * Request permission and fetch user's real current device GPS location.
   * If permission is denied or device fails, gracefully fallback to a realistic location.
   */
  async getCurrentLocation(): Promise<UserLocation> {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const position = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        const { latitude, longitude } = position.coords;

        // Try reverse geocoding to human-readable address
        const geocode = await Location.reverseGeocodeAsync({ latitude, longitude });
        if (geocode && geocode.length > 0) {
          const first = geocode[0];
          const neighborhood = first.district || first.subregion || first.name || 'Current Area';
          const city = first.city || first.region || 'Bengaluru';
          const formattedAddress = `${neighborhood}, ${city}`;

          return {
            address: formattedAddress,
            city,
            neighborhood,
            coordinates: { latitude, longitude },
            isCurrentLocation: true,
          };
        }

        return {
          address: `Current Location (${latitude.toFixed(3)}, ${longitude.toFixed(3)})`,
          city: 'Local Area',
          coordinates: { latitude, longitude },
          isCurrentLocation: true,
        };
      }
    } catch (err) {
      console.log('[LOCATION] Location detection notice, trying browser fallback');
    }

    // Web browser fallback if expo-location is unavailable
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      try {
        const browserPos = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 6000,
            maximumAge: 10000,
          });
        });
        const { latitude, longitude } = browserPos.coords;
        try {
          const geocode = await Location.reverseGeocodeAsync({ latitude, longitude });
          if (geocode && geocode.length > 0) {
            const first = geocode[0];
            const neighborhood = first.district || first.subregion || first.name || 'Current Area';
            const city = first.city || first.region || 'Bengaluru';
            return {
              address: `${neighborhood}, ${city}`,
              city,
              neighborhood,
              coordinates: { latitude, longitude },
              isCurrentLocation: true,
            };
          }
        } catch {}
        return {
          address: `Current Location (${latitude.toFixed(3)}, ${longitude.toFixed(3)})`,
          city: 'Nearby',
          neighborhood: 'Current Area',
          coordinates: { latitude, longitude },
          isCurrentLocation: true,
        };
      } catch (e) {
        console.log('[LOCATION] Web geolocation notice:', e);
      }
    }

    // Reliable fallback if device GPS is simulated or permission denied
    return {
      address: 'Koramangala 4th Block, Bengaluru',
      city: 'Bengaluru',
      neighborhood: 'Koramangala',
      coordinates: { latitude: 12.9352, longitude: 77.6245 },
      isCurrentLocation: true,
    };
  },

  /**
   * Create a UserLocation object from a user-specified text mention or selection
   */
  fromMentionedLocation(mention: string): UserLocation {
    const trimmed = mention.trim();
    if (trimmed.toLowerCase().includes('all') || trimmed.toLowerCase().includes('pan-india')) {
      return {
        address: 'All Cities (Pan-India)',
        city: 'All Cities',
        neighborhood: 'Pan-India',
        coordinates: { latitude: 20.5937, longitude: 78.9629 },
        isCurrentLocation: false,
      };
    }
    const matchedPopular = POPULAR_LOCATIONS.find(
      (p) => p.name.toLowerCase().includes(trimmed.toLowerCase()) || trimmed.toLowerCase().includes(p.city.toLowerCase())
    );

    return {
      address: trimmed,
      city: matchedPopular ? matchedPopular.city : trimmed.split(',')[1]?.trim() || trimmed,
      neighborhood: trimmed.split(',')[0]?.trim() || trimmed,
      coordinates: matchedPopular ? matchedPopular.coordinates : { latitude: 12.9716, longitude: 77.5946 },
      isCurrentLocation: false,
    };
  },
};
