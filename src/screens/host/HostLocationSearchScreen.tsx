import React, { useState, useEffect } from 'react';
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
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  typography,
  spacing,
  radius,
  borders,
} from '../../theme/headliner';
import { googleMapsService, PRESET_ATHLETIC_VENUES } from '../../services/googleMapsService';
import { locationService } from '../../services/locationService';

export interface LocationResultItem {
  id: string;
  title: string;
  subtitle: string;
  hasChevron?: boolean;
  coordinates?: { latitude: number; longitude: number };
}

export interface HostLocationSearchScreenProps {
  initialQuery?: string;
  onBack: () => void;
  onSelectLocation: (locationName: string, coordinates?: { latitude: number; longitude: number }) => void;
  onDropPin?: () => void;
  onUseCurrentLocation?: () => void;
}

export const HostLocationSearchScreen: React.FC<HostLocationSearchScreenProps> = ({
  initialQuery = '',
  onBack,
  onSelectLocation,
  onDropPin,
  onUseCurrentLocation,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<LocationResultItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

  // Live dynamic places autocomplete search
  useEffect(() => {
    let active = true;

    const performSearch = async () => {
      const q = query.trim();
      if (!q) {
        // Show curated landmarks across popular cities
        const initialList: LocationResultItem[] = PRESET_ATHLETIC_VENUES.slice(0, 10).map((v, i) => ({
          id: `preset_${i}`,
          title: v.name,
          subtitle: `${v.discipline} · ${v.city}`,
          hasChevron: true,
          coordinates: v.coordinates,
        }));
        if (active) setResults(initialList);
        return;
      }

      setIsSearching(true);
      try {
        const places = await googleMapsService.searchPlaces(q);
        if (active) {
          const list: LocationResultItem[] = places.map((p, i) => ({
            id: p.placeId || `place_${i}`,
            title: p.mainText || p.description,
            subtitle: p.secondaryText || p.description,
            hasChevron: true,
            coordinates: p.coordinates,
          }));
          setResults(list);
        }
      } catch (err) {
        // Fallback search against preset venues
        const matched = PRESET_ATHLETIC_VENUES.filter(
          (v) =>
            v.name.toLowerCase().includes(q.toLowerCase()) ||
            v.address.toLowerCase().includes(q.toLowerCase()) ||
            v.city.toLowerCase().includes(q.toLowerCase())
        ).map((v, i) => ({
          id: `match_${i}`,
          title: v.name,
          subtitle: `${v.discipline} · ${v.city}`,
          hasChevron: true,
          coordinates: v.coordinates,
        }));
        if (active) setResults(matched);
      } finally {
        if (active) setIsSearching(false);
      }
    };

    const debounce = setTimeout(performSearch, 180);
    return () => {
      active = false;
      clearTimeout(debounce);
    };
  }, [query]);

  const handleSelect = (item: LocationResultItem) => {
    const locName = item.title || query.trim() || 'Community Assembly Base';
    onSelectLocation(locName, item.coordinates);
  };

  const handleCustomQuerySelect = () => {
    const clean = query.trim();
    if (clean) {
      onSelectLocation(clean);
    }
  };

  const handleCurrentLocation = async () => {
    if (onUseCurrentLocation) {
      onUseCurrentLocation();
      return;
    }

    setIsLocating(true);
    try {
      const loc = await locationService.getCurrentLocation();
      const locName = loc.address || `${loc.neighborhood || 'Central'}, ${loc.city}`;
      onSelectLocation(locName, loc.coordinates);
    } catch {
      onSelectLocation('Current Location, Bengaluru', { latitude: 12.9716, longitude: 77.5946 });
    } finally {
      setIsLocating(false);
    }
  };

  const handleDropPin = () => {
    if (onDropPin) {
      onDropPin();
    } else {
      const name = query.trim() ? `${query.trim()} (Exact Pin Spot)` : 'Custom Map Pin Location';
      onSelectLocation(name, { latitude: 12.9716, longitude: 77.5946 });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Header: Back Button & Search Input */}
        <View style={styles.topHeader}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.backBtn}
            activeOpacity={0.8}
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={20} color={colors.black} />
          </TouchableOpacity>

          <View style={styles.searchInputWrapper}>
            <Ionicons name="search" size={18} color={colors.black} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              value={query}
              onChangeText={setQuery}
              placeholder="Search location or type spot name..."
              placeholderTextColor="#666666"
              autoFocus={true}
              returnKeyType="search"
              onSubmitEditing={handleCustomQuerySelect}
            />
            {query.length > 0 && (
              <TouchableOpacity
                onPress={() => setQuery('')}
                style={styles.clearSearchBtn}
                activeOpacity={0.7}
              >
                <Ionicons name="close-circle" size={18} color="#666666" />
              </TouchableOpacity>
            )}
            {isSearching && (
              <ActivityIndicator size="small" color={colors.black} style={{ marginLeft: 4 }} />
            )}
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Use My Current Location Card */}
          <TouchableOpacity
            onPress={handleCurrentLocation}
            style={styles.currentLocationCard}
            activeOpacity={0.85}
          >
            <View style={styles.currentLocationLeft}>
              <View style={styles.iconCircleBlack}>
                {isLocating ? (
                  <ActivityIndicator size="small" color={colors.cream} />
                ) : (
                  <Ionicons name="navigate" size={17} color={colors.cream} />
                )}
              </View>

              <View style={styles.currentLocationText}>
                <Text style={styles.currentLocationTitle}>
                  {isLocating ? 'Detecting GPS location...' : 'Use my current location'}
                </Text>
                <Text style={styles.currentLocationSubtitle}>
                  {isLocating ? 'Acquiring coordinates' : 'Uses device GPS position'}
                </Text>
              </View>
            </View>

            <Ionicons name="chevron-forward" size={18} color={colors.black} />
          </TouchableOpacity>

          {/* Section: RESULTS / LOCATIONS */}
          <View style={styles.resultsSection}>
            <Text style={styles.sectionHeader}>
              {query.trim() ? 'SEARCH RESULTS' : 'RECOMMENDED ATHLETIC VENUES'}
            </Text>

            {/* Results Card */}
            <View style={styles.resultsCard}>
              {/* Option to use exact typed query */}
              {query.trim().length > 0 && (
                <TouchableOpacity
                  onPress={handleCustomQuerySelect}
                  style={[styles.resultRow, styles.customQueryRow]}
                  activeOpacity={0.8}
                >
                  <View style={styles.resultLeft}>
                    <View style={styles.iconCircleOrange}>
                      <Ionicons name="checkmark-sharp" size={16} color={colors.black} />
                    </View>
                    <View style={styles.resultTextContainer}>
                      <Text style={styles.customQueryTitle}>Use "{query.trim()}"</Text>
                      <Text style={styles.resultSubtitle}>Custom meeting spot name</Text>
                    </View>
                  </View>
                  <Ionicons name="arrow-forward" size={18} color={colors.black} />
                </TouchableOpacity>
              )}

              {/* Dynamic Suggestions List */}
              {results.map((item, index) => {
                const isLast = index === results.length - 1;
                return (
                  <TouchableOpacity
                    key={item.id}
                    onPress={() => handleSelect(item)}
                    style={[
                      styles.resultRow,
                      !isLast && styles.resultRowDivider,
                    ]}
                    activeOpacity={0.8}
                  >
                    <View style={styles.resultLeft}>
                      <View style={styles.iconCircleBlack}>
                        <Ionicons name="location" size={16} color={colors.cream} />
                      </View>

                      <View style={styles.resultTextContainer}>
                        <Text style={styles.resultTitle}>{item.title}</Text>
                        <Text style={styles.resultSubtitle}>{item.subtitle}</Text>
                      </View>
                    </View>

                    {item.hasChevron ? (
                      <Ionicons name="chevron-forward" size={18} color={colors.black} />
                    ) : null}
                  </TouchableOpacity>
                );
              })}

              {results.length === 0 && !query.trim() && (
                <View style={{ padding: 20, alignItems: 'center' }}>
                  <Text style={styles.resultSubtitle}>Loading locations...</Text>
                </View>
              )}
            </View>
          </View>

          {/* Can't Find The Spot? Dashed Card */}
          <View style={styles.dashedCard}>
            <Text style={styles.dashedTitle}>Can't find the exact spot?</Text>
            <Text style={styles.dashedDesc}>
              Trails, parks, and assembly points often have no street address. Drop a custom pin or name a landmark like "Near Big Banyan Tree".
            </Text>

            <TouchableOpacity
              onPress={handleDropPin}
              activeOpacity={0.7}
              style={styles.dropPinTouch}
            >
              <Text style={styles.dropPinText}>📍 DROP A PIN INSTEAD</Text>
            </TouchableOpacity>
          </View>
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
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 12,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchInputWrapper: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.cream,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginLeft: 12,
  },
  searchIcon: {
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 14,
    color: colors.black,
    paddingVertical: 0,
  },
  clearSearchBtn: {
    padding: 4,
    marginRight: 2,
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 6,
    paddingBottom: 32,
  },
  currentLocationCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  currentLocationLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconCircleBlack: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconCircleOrange: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  currentLocationText: {
    flex: 1,
  },
  currentLocationTitle: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 15,
    fontWeight: '700',
    color: colors.black,
  },
  currentLocationSubtitle: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#746D5F',
    marginTop: 2,
  },
  resultsSection: {
    marginBottom: 24,
  },
  sectionHeader: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 13,
    color: '#8A99A2',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  resultsCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    overflow: 'hidden',
  },
  customQueryRow: {
    backgroundColor: '#FFECCC',
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0,0,0,0.12)',
  },
  customQueryTitle: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 15,
    fontWeight: '800',
    color: colors.black,
    marginBottom: 2,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  resultRowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.08)',
  },
  resultLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  resultTextContainer: {
    flex: 1,
    marginRight: 8,
  },
  resultTitle: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 14,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 2,
  },
  resultSubtitle: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#746D5F',
  },
  dashedCard: {
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.3)',
    borderStyle: 'dashed',
    borderRadius: radius.card,
    padding: 18,
    backgroundColor: 'transparent',
  },
  dashedTitle: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 16,
    fontWeight: '700',
    color: colors.cream,
    marginBottom: 8,
  },
  dashedDesc: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13,
    lineHeight: 19,
    color: colors.cream,
    opacity: 0.85,
    marginBottom: 16,
  },
  dropPinTouch: {
    alignSelf: 'flex-start',
  },
  dropPinText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 13,
    color: colors.orange,
    letterSpacing: 0.8,
  },
});

export default HostLocationSearchScreen;
