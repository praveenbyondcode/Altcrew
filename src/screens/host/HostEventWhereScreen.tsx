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
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  typography,
  spacing,
  radius,
  borders,
} from '../../theme/headliner';
import {
  StepHeader,
  Button,
} from '../../components/headliner';

export interface EventWhereData {
  locationName: string;
  tips: string;
}

export interface HostEventWhereScreenProps {
  initialLocation?: string;
  initialTips?: string;
  onBack: () => void;
  onConfirm: (data: EventWhereData) => void;
  onOpenSearch?: () => void;
}

const POPULAR_PRESETS = [
  'Cubbon Park, Bengaluru',
  'KBR Park, Hyderabad',
  'Marine Drive, Mumbai',
  'Besant Nagar, Chennai',
  'RK Beach, Vizag',
];

export const HostEventWhereScreen: React.FC<HostEventWhereScreenProps> = ({
  initialLocation = '',
  initialTips = 'Look for the orange AltCrew flag at the gate.',
  onBack,
  onConfirm,
  onOpenSearch,
}) => {
  const [locationName, setLocationName] = useState(initialLocation);
  const [tips, setTips] = useState(initialTips);

  // Synchronize state when returning from search or props change
  useEffect(() => {
    if (initialLocation !== undefined) {
      setLocationName(initialLocation);
    }
  }, [initialLocation]);

  useEffect(() => {
    if (initialTips !== undefined) {
      setTips(initialTips);
    }
  }, [initialTips]);

  const handleConfirm = () => {
    const finalLocation = locationName.trim() || 'Community Assembly Base';
    onConfirm({
      locationName: finalLocation,
      tips: tips.trim(),
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Step 5/8 Header */}
        <StepHeader
          currentStep={5}
          totalSteps={9}
          onBack={onBack}
          icon="back"
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Main Title */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleCream}>WHERE DO WE</Text>
            <Text style={styles.titleOrange}>MEET?</Text>
          </View>

          {/* Search Bar / Direct Input */}
          <View style={styles.searchPill}>
            <TouchableOpacity
              onPress={onOpenSearch}
              style={styles.searchIconBtn}
              activeOpacity={0.7}
              accessibilityLabel="Search places"
            >
              <Ionicons name="search" size={20} color={colors.black} />
            </TouchableOpacity>

            <TextInput
              style={styles.searchInputText}
              value={locationName}
              onChangeText={setLocationName}
              placeholder="Search or enter meeting spot..."
              placeholderTextColor="#666666"
              returnKeyType="done"
            />

            {locationName.length > 0 && (
              <TouchableOpacity
                onPress={() => setLocationName('')}
                style={styles.clearBtn}
                activeOpacity={0.7}
                accessibilityLabel="Clear location"
              >
                <Ionicons name="close-circle" size={18} color="#777777" />
              </TouchableOpacity>
            )}

            {onOpenSearch && (
              <TouchableOpacity
                onPress={onOpenSearch}
                style={styles.searchMapBtn}
                activeOpacity={0.85}
                accessibilityLabel="Open map search"
              >
                <Ionicons name="map-outline" size={15} color={colors.cream} style={{ marginRight: 4 }} />
                <Text style={styles.searchMapBtnText}>SEARCH</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Quick Preset Location Chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsContainer}
          >
            {POPULAR_PRESETS.map((preset) => {
              const isActive = locationName.toLowerCase().includes(preset.toLowerCase().split(',')[0]);
              return (
                <TouchableOpacity
                  key={preset}
                  style={[styles.quickChip, isActive && styles.quickChipActive]}
                  onPress={() => setLocationName(preset)}
                  activeOpacity={0.75}
                >
                  <Text style={[styles.quickChipText, isActive && styles.quickChipTextActive]}>
                    {preset.split(',')[0]}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Stylized Interactive Map Preview */}
          <TouchableOpacity
            style={styles.mapContainer}
            onPress={onOpenSearch}
            activeOpacity={0.92}
            accessibilityLabel="Tap map to set exact spot"
          >
            {/* Background Roads & Parks Graphic */}
            <View style={styles.mapGraphicCanvas}>
              {/* Park 1 (Top Left) */}
              <View style={[styles.parkPatch, styles.parkTopLeft]} />

              {/* Park 2 (Bottom Right) */}
              <View style={[styles.parkPatch, styles.parkBottomRight]} />

              {/* Diagonal Road 1 */}
              <View style={[styles.mapRoad, styles.roadDiagonal1]} />

              {/* Diagonal Road 2 */}
              <View style={[styles.mapRoad, styles.roadDiagonal2]} />

              {/* Dashed Trail Line */}
              <View style={styles.dashedTrail} />

              {/* Center Pin & MEET HERE Banner */}
              <View style={styles.pinAndBannerGroup}>
                <View style={styles.pinCircle}>
                  <Ionicons name="location" size={22} color={colors.black} />
                </View>

                {/* MEET HERE Orange Sawtooth Ribbon */}
                <View style={styles.meetHereRibbon}>
                  <Text style={styles.meetHereText}>
                    {locationName ? locationName.slice(0, 18).toUpperCase() : 'MEET HERE'}
                  </Text>
                </View>
              </View>
            </View>

            {/* Bottom Caption inside Map */}
            <View style={styles.mapCaptionBox}>
              <Ionicons name="navigate-circle-outline" size={16} color="#1E2A30" style={{ marginRight: 6 }} />
              <Text style={styles.mapCaptionText}>Tap map to search or drop exact GPS pin</Text>
            </View>
          </TouchableOpacity>

          {/* Tips to Find You Section */}
          <View style={styles.tipsSection}>
            <Text style={styles.fieldLabel}>TIPS TO FIND YOU</Text>

            <View style={styles.tipsBox}>
              <TextInput
                style={styles.tipsInput}
                value={tips}
                onChangeText={setTips}
                placeholder="e.g. Look for the orange flag at the gate."
                placeholderTextColor="#777777"
                multiline
              />
            </View>
          </View>
        </ScrollView>

        {/* Bottom CTA */}
        <View style={styles.bottomSection}>
          <Button
            title="CONFIRM PLACE →"
            onPress={handleConfirm}
            variant="cream"
          />
        </View>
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
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },
  headlineContainer: {
    marginBottom: 16,
  },
  titleCream: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 42,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  titleOrange: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 42,
    lineHeight: 44,
    color: colors.orange,
    letterSpacing: 0.5,
  },
  searchPill: {
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    borderWidth: borders.standard,
    borderColor: colors.black,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 52,
    marginBottom: 10,
  },
  searchIconBtn: {
    padding: 6,
    marginRight: 4,
  },
  searchInputText: {
    flex: 1,
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 14,
    color: colors.black,
    paddingVertical: 0,
  },
  clearBtn: {
    padding: 6,
    marginRight: 4,
  },
  searchMapBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.black,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radius.pill,
  },
  searchMapBtnText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 11,
    color: colors.cream,
    letterSpacing: 0.8,
  },
  chipsContainer: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 16,
    paddingTop: 4,
  },
  quickChip: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  quickChipActive: {
    backgroundColor: colors.orange,
    borderColor: colors.orange,
  },
  quickChipText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 12,
    color: colors.cream,
  },
  quickChipTextActive: {
    color: colors.black,
    fontWeight: '700',
  },
  mapContainer: {
    height: 200,
    backgroundColor: '#BFCCD2',
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 20,
  },
  mapGraphicCanvas: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  parkPatch: {
    position: 'absolute',
    backgroundColor: '#52B788',
    borderRadius: 45,
  },
  parkTopLeft: {
    top: 24,
    left: 20,
    width: 85,
    height: 60,
  },
  parkBottomRight: {
    bottom: 24,
    right: 25,
    width: 95,
    height: 65,
  },
  mapRoad: {
    position: 'absolute',
    backgroundColor: '#FAF6E8',
  },
  roadDiagonal1: {
    top: -20,
    bottom: -20,
    left: '48%',
    width: 22,
    transform: [{ rotate: '25deg' }],
  },
  roadDiagonal2: {
    top: '55%',
    left: -40,
    right: -40,
    height: 20,
    transform: [{ rotate: '-18deg' }],
  },
  dashedTrail: {
    position: 'absolute',
    top: 40,
    left: 30,
    width: 240,
    height: 70,
    borderBottomWidth: 2,
    borderBottomColor: '#222222',
    borderStyle: 'dashed',
    transform: [{ rotate: '15deg' }],
  },
  pinAndBannerGroup: {
    position: 'absolute',
    top: '32%',
    left: '20%',
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: '75%',
  },
  pinCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.orange,
    borderWidth: 2,
    borderColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  meetHereRibbon: {
    backgroundColor: colors.orange,
    borderWidth: 2,
    borderColor: colors.black,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginLeft: 4,
    transform: [{ rotate: '-3deg' }],
    zIndex: 1,
    maxWidth: 200,
  },
  meetHereText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 12,
    color: colors.black,
    letterSpacing: 0.5,
  },
  mapCaptionBox: {
    position: 'absolute',
    bottom: 8,
    left: 12,
    right: 12,
    backgroundColor: 'rgba(255,255,255,0.85)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  mapCaptionText: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#1E2A30',
    fontWeight: '600',
  },
  tipsSection: {
    marginBottom: 20,
  },
  fieldLabel: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 12,
    letterSpacing: 1.2,
    color: '#8A8A8A',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  tipsBox: {
    backgroundColor: colors.black,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.cream,
    paddingHorizontal: 16,
    paddingVertical: 14,
    minHeight: 56,
  },
  tipsInput: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14,
    lineHeight: 20,
    color: colors.cream,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
});

export default HostEventWhereScreen;
