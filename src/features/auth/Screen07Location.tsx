import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Svg, {
  Rect,
  Circle,
  Path,
  Line,
  G,
} from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import {
  colors,
  fonts,
  typography,
  spacing,
  radius,
  borders,
} from '../../theme/headliner';
import { Button } from '../../components/headliner';

export interface Screen07LocationProps {
  onBack: () => void;
  onNotNow: () => void;
  onComplete: (locationData: { city: string; area: string; latitude: number; longitude: number }) => void;
}

const POPULAR_AREAS = [
  { name: 'Beach Road', tag: 'Central', lat: 13.0827, lng: 80.2707 },
  { name: 'Beach Road North', tag: 'Central', lat: 13.0900, lng: 80.2750 },
  { name: 'Beach Road Market', tag: 'East', lat: 13.0780, lng: 80.2800 },
  { name: 'Koramangala', tag: '5.2km away', lat: 12.9352, lng: 77.6245 },
  { name: 'Indiranagar', tag: '7.1km away', lat: 12.9784, lng: 77.6408 },
  { name: 'Cubbon Park', tag: '3.4km away', lat: 12.9763, lng: 77.5929 },
];

export const Screen07Location: React.FC<Screen07LocationProps> = ({
  onBack,
  onNotNow,
  onComplete,
}) => {
  const [mode, setMode] = useState<'prompt' | 'picker'>('prompt');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDetectingGps, setIsDetectingGps] = useState(false);
  const [detectedLocationName, setDetectedLocationName] = useState<string | null>(null);

  const handleAllowLocation = async () => {
    setIsDetectingGps(true);
    let coords = { latitude: 12.9716, longitude: 77.5946 };
    let city = 'Bengaluru';
    let area = 'Current Location';

    try {
      // 1. Request GPS permission via expo-location
      let hasPermission = false;
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        hasPermission = status === 'granted';
      } catch (permErr) {
        console.log('[GPS] Permission notice:', permErr);
      }

      if (hasPermission) {
        try {
          const loc = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          });
          coords = {
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
          };
        } catch (posErr) {
          console.log('[GPS] getCurrentPosition notice:', posErr);
        }
      } else if (typeof navigator !== 'undefined' && navigator.geolocation) {
        // 2. Fallback to Web Geolocation API for browser environments
        try {
          const browserPos = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
              enableHighAccuracy: true,
              timeout: 6000,
              maximumAge: 10000,
            });
          });
          coords = {
            latitude: browserPos.coords.latitude,
            longitude: browserPos.coords.longitude,
          };
        } catch (webGeoErr) {
          console.log('[GPS] Web geolocation notice:', webGeoErr);
        }
      }

      // 3. Reverse Geocode coords to get actual city and area
      try {
        const reverseResults = await Location.reverseGeocodeAsync({
          latitude: coords.latitude,
          longitude: coords.longitude,
        });
        if (reverseResults && reverseResults.length > 0) {
          const res = reverseResults[0];
          city = res.city || res.region || res.subregion || 'Nearby City';
          area = res.district || res.name || res.street || res.subregion || 'Nearby';
        }
      } catch (revErr) {
        console.log('[GPS] Reverse geocoding notice:', revErr);
      }

      setDetectedLocationName(`${area}, ${city}`);
      onComplete({
        city,
        area,
        latitude: coords.latitude,
        longitude: coords.longitude,
      });
    } catch (err: any) {
      console.log('[GPS] General fallback notice:', err);
      onComplete({
        city: 'Bengaluru',
        area: 'Koramangala',
        latitude: coords.latitude,
        longitude: coords.longitude,
      });
    } finally {
      setIsDetectingGps(false);
    }
  };

  const handleSelectArea = (area: typeof POPULAR_AREAS[0]) => {
    onComplete({
      city: 'Bengaluru',
      area: area.name,
      latitude: area.lat,
      longitude: area.lng,
    });
  };

  const filteredAreas = POPULAR_AREAS.filter((a) =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.tag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Header */}
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={mode === 'picker' ? () => setMode('prompt') : onBack}
            style={styles.backBtnCircle}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Text style={styles.backBtnArrow}>‹</Text>
          </TouchableOpacity>

          {mode === 'prompt' && (
            <TouchableOpacity onPress={onNotNow} activeOpacity={0.8}>
              <Text style={styles.notNowText}>Not now</Text>
            </TouchableOpacity>
          )}
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {mode === 'prompt' ? (
            /* ======================================================== */
            /* Screen 07: FIND EVENTS NEAR YOU                          */
            /* ======================================================== */
            <View style={styles.contentWrap}>
              {/* Headline */}
              <View style={styles.titleContainer}>
                <Text style={styles.titleCream}>FIND EVENTS</Text>
                <Text style={styles.titleOrange}>NEAR YOU</Text>
              </View>

              {/* Subtitle */}
              <Text style={styles.subtitle}>
                We use your location to sort events by distance. We never share it to anyone.
              </Text>

              {/* Map Graphic Illustration with Live GPS Indicator */}
              <View style={styles.mapCard}>
                {/* Live GPS Status Pill Badge */}
                <View style={styles.gpsBadge}>
                  <Ionicons
                    name={isDetectingGps ? 'sync' : 'navigate'}
                    size={13}
                    color={colors.orange}
                    style={{ marginRight: 5 }}
                  />
                  <Text style={styles.gpsBadgeText}>
                    {isDetectingGps
                      ? 'ACQUIRING GPS LOCK...'
                      : detectedLocationName
                      ? `📍 GPS: ${detectedLocationName}`
                      : '📍 LIVE GPS ACTIVE'}
                  </Text>
                </View>

                <Svg width="100%" height={210} viewBox="0 0 350 210">
                  {/* Cream background */}
                  <Rect width="350" height="210" fill={colors.cream} />

                  {/* Grid Lines */}
                  <G stroke="#E6DDC8" strokeWidth="1">
                    <Line x1="70" y1="0" x2="70" y2="210" />
                    <Line x1="140" y1="0" x2="140" y2="210" />
                    <Line x1="210" y1="0" x2="210" y2="210" />
                    <Line x1="280" y1="0" x2="280" y2="210" />
                    <Line x1="0" y1="52" x2="350" y2="52" />
                    <Line x1="0" y1="105" x2="350" y2="105" />
                    <Line x1="0" y1="157" x2="350" y2="157" />
                  </G>

                  {/* Green Park Block */}
                  <Rect x="215" y="32" width="55" height="42" rx="8" fill="#2DB56A" />

                  {/* Blue Wavy River */}
                  <Path
                    d="M 0 130 C 80 130, 120 160, 200 135 C 260 115, 300 120, 350 110"
                    fill="none"
                    stroke="#2447F5"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* Diagonal Black Road */}
                  <Line x1="45" y1="20" x2="155" y2="195" stroke={colors.black} strokeWidth="3.5" strokeLinecap="round" />

                  {/* Black Event Dots */}
                  <Circle cx="108" cy="74" r="4.5" fill={colors.black} />
                  <Circle cx="240" cy="98" r="4.5" fill={colors.black} />
                  <Circle cx="284" cy="145" r="4.5" fill={colors.black} />

                  {/* User Location Radar Pulse & GPS Location Pin (Orange Dot) */}
                  <Circle cx="175" cy="100" r={isDetectingGps ? 26 : 18} fill="rgba(242, 107, 29, 0.2)" />
                  <Circle cx="175" cy="100" r={isDetectingGps ? 17 : 12} fill="rgba(242, 107, 29, 0.35)" />
                  <Circle cx="175" cy="100" r={8} fill={colors.orange} stroke={colors.black} strokeWidth="2.5" />
                  <Circle cx="175" cy="100" r={2.5} fill="#FFFFFF" />
                </Svg>
              </View>

              {/* Bottom Spacer */}
              <View style={styles.bottomSpacer} />

              {/* Buttons Stack */}
              <View style={styles.buttonsStack}>
                <Button
                  title={isDetectingGps ? 'ACQUIRING GPS LOCATION...' : 'ALLOW LOCATION →'}
                  variant="cream"
                  onPress={handleAllowLocation}
                  disabled={isDetectingGps}
                  size="lg"
                />

                <TouchableOpacity
                  onPress={() => setMode('picker')}
                  activeOpacity={0.85}
                  style={styles.areaPickerBtn}
                  accessibilityRole="button"
                  accessibilityLabel="Type in my area instead"
                >
                  <Text style={styles.areaPickerBtnText}>Type in my area instead</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            /* ======================================================== */
            /* Screen 07b: WHERE DO YOU USUALLY GO?                    */
            /* ======================================================== */
            <View style={styles.contentWrap}>
              {/* Headline */}
              <View style={styles.titleContainer}>
                <Text style={styles.titleCream}>WHERE DO YOU</Text>
                <Text style={styles.titleOrange}>USUALLY GO?</Text>
              </View>

              {/* Section Subtitle */}
              <Text style={styles.pickerSectionLabel}>PICK ONE OR TYPE IN</Text>

              {/* Search Bar Pill */}
              <View style={styles.searchBarContainer}>
                <Ionicons name="search" size={20} color={colors.black} style={{ marginRight: 10 }} />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search neighbourhood or area"
                  placeholderTextColor="#746D5F"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  autoFocus
                />
              </View>

              {/* Popular Area List Card */}
              <View style={styles.areaListCard}>
                {/* 1-Tap Live GPS Location option */}
                <TouchableOpacity
                  onPress={handleAllowLocation}
                  activeOpacity={0.7}
                  style={[styles.areaRow, styles.gpsRow]}
                >
                  <View style={styles.gpsPinCircle}>
                    {isDetectingGps ? (
                      <ActivityIndicator size="small" color={colors.cream} />
                    ) : (
                      <Ionicons name="navigate" size={17} color={colors.cream} />
                    )}
                  </View>
                  <View style={styles.areaTextCol}>
                    <Text style={styles.gpsActionText}>
                      {isDetectingGps ? 'Acquiring GPS...' : 'Use Current GPS Location'}
                    </Text>
                    <Text style={styles.gpsSubText}>Auto-detect using device GPS coordinates</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={colors.orange} />
                </TouchableOpacity>
                <View style={styles.areaDivider} />

                {filteredAreas.map((area, idx) => (
                  <React.Fragment key={area.name}>
                    <TouchableOpacity
                      onPress={() => handleSelectArea(area)}
                      activeOpacity={0.7}
                      style={styles.areaRow}
                    >
                      <View style={styles.areaPinCircle}>
                        <Ionicons name="location-sharp" size={15} color={colors.cream} />
                      </View>
                      <View style={styles.areaTextCol}>
                        <Text style={styles.areaNameText}>{area.name}</Text>
                        <Text style={styles.areaTagText}>{area.tag}</Text>
                      </View>
                      <Ionicons name="chevron-forward" size={18} color={colors.black} />
                    </TouchableOpacity>
                    {idx < filteredAreas.length - 1 && <View style={styles.areaDivider} />}
                  </React.Fragment>
                ))}
              </View>
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.black,
  },
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 16,
  },
  backBtnCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: borders.ink,
    borderColor: colors.black,
  },
  backBtnArrow: {
    fontFamily: fonts.text700,
    fontSize: 28,
    color: colors.black,
    marginTop: -2,
  },
  notNowText: {
    ...typography.meta,
    color: colors.dimOnBlack,
    fontSize: 14,
    fontFamily: fonts.text600,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.gutter,
    paddingBottom: 28,
  },
  contentWrap: {
    flex: 1,
  },
  titleContainer: {
    marginBottom: 8,
  },
  titleCream: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 44,
    color: colors.cream,
    textTransform: 'uppercase',
  },
  titleOrange: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 44,
    color: colors.orange,
    textTransform: 'uppercase',
  },
  subtitle: {
    ...typography.body,
    color: colors.mutedOnBlack,
    marginBottom: 24,
  },
  mapCard: {
    width: '100%',
    height: 210,
    borderRadius: radius.card,
    overflow: 'hidden',
    borderWidth: borders.ink,
    borderColor: colors.cream,
    marginBottom: 20,
  },
  bottomSpacer: {
    flex: 1,
    minHeight: 30,
  },
  buttonsStack: {
    gap: 12,
    paddingTop: 12,
  },
  areaPickerBtn: {
    width: '100%',
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: 'transparent',
    borderWidth: borders.ink,
    borderColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  areaPickerBtnText: {
    fontFamily: fonts.display,
    fontSize: 18,
    letterSpacing: 0.5,
    color: colors.cream,
  },
  // Picker Mode Styles
  pickerSectionLabel: {
    fontFamily: fonts.display,
    fontSize: 13,
    letterSpacing: 0.8,
    color: colors.cream,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    borderWidth: borders.ink,
    borderColor: colors.black,
    height: 52,
    paddingHorizontal: 16,
    marginBottom: 18,
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.text600,
    fontSize: 16,
    color: colors.black,
    padding: 0,
  },
  areaListCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.ink,
    borderColor: colors.black,
    overflow: 'hidden',
  },
  areaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  areaPinCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  areaTextCol: {
    flex: 1,
  },
  areaNameText: {
    fontFamily: fonts.display,
    fontSize: 18,
    letterSpacing: 0.5,
    color: colors.black,
  },
  areaTagText: {
    ...typography.meta,
    fontSize: 12,
    color: '#746D5F',
    marginTop: 1,
  },
  areaDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.1)',
    marginHorizontal: 16,
  },
  gpsBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.78)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(255, 246, 227, 0.25)',
    zIndex: 10,
  },
  gpsBadgeText: {
    fontFamily: fonts.text700,
    fontSize: 10,
    letterSpacing: 0.6,
    color: colors.cream,
    textTransform: 'uppercase',
  },
  gpsRow: {
    backgroundColor: '#FFF2DF',
  },
  gpsPinCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  gpsActionText: {
    fontFamily: fonts.display,
    fontSize: 18,
    letterSpacing: 0.5,
    color: colors.orange,
  },
  gpsSubText: {
    ...typography.meta,
    fontSize: 12,
    color: '#8A583B',
    marginTop: 1,
  },
});
