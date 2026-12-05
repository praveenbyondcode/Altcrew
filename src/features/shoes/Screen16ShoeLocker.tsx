import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { colors, borderRadius } from '../../theme';
import Svg, { Path } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { Shoe } from '../../types';
import { shoeService } from '../../services/shoeService';

interface Screen16ShoeLockerProps {
  onAddPair: () => void;
  onLogRun?: () => void;
  onBack?: () => void;
}

export const Screen16ShoeLocker: React.FC<Screen16ShoeLockerProps> = ({
  onAddPair,
  onLogRun,
  onBack,
}) => {
  const [unit, setUnit] = useState<'km' | 'mi'>('km');
  const [shoes, setShoes] = useState<Shoe[]>([]);
  const [loading, setLoading] = useState(true);
  const [quickAddFeedback, setQuickAddFeedback] = useState<string | null>(null);

  const loadShoes = useCallback(async () => {
    try {
      const list = await shoeService.getShoes();
      setShoes(list);
    } catch {
      // fallback to empty
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadShoes();
  }, [loadShoes]);

  // Find active shoe or default to first
  const activeShoe = shoes.find(s => s.isCurrent) || shoes[0];
  const otherShoes = shoes.filter(s => s.id !== activeShoe?.id);

  const currentKm = activeShoe?.distanceKm ?? 0;
  const targetKm = activeShoe?.wearThresholdKm ?? 700;
  const kmLeft = Math.max(0, targetKm - currentKm);

  // Conversion helpers
  const formatDist = (km: number) => {
    if (unit === 'mi') {
      return Math.round(km * 0.621371);
    }
    return Math.round(km);
  };

  const unitLabel = unit === 'mi' ? 'MI' : 'KM';

  const handleQuickAdd = async (addedVal: number) => {
    if (!activeShoe) return;
    const addedKm = unit === 'mi' ? addedVal * 1.60934 : addedVal;
    const today = new Date().toISOString().split('T')[0];

    try {
      await shoeService.logRun(activeShoe.id, {
        date: today,
        distance: Math.round(addedKm * 10) / 10,
        unit: 'KM',
        notes: `Quick logged +${addedVal} ${unitLabel}`,
      });
      await loadShoes();
      setQuickAddFeedback(`+${addedVal} ${unitLabel} added!`);
      setTimeout(() => setQuickAddFeedback(null), 2500);
    } catch {
      Alert.alert('Error', 'Failed to log quick run.');
    }
  };

  const handleSetActive = async (shoeId: string) => {
    try {
      await shoeService.setCurrentShoe(shoeId);
      await loadShoes();
    } catch {
      Alert.alert('Error', 'Failed to update active shoe rotation.');
    }
  };

  const handleDeleteShoe = (shoe: Shoe) => {
    Alert.alert(
      'Retire Shoe',
      `Are you sure you want to retire ${shoe.nickname || shoe.model} from your rotation?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Retire',
          style: 'destructive',
          onPress: async () => {
            await shoeService.deleteShoe(shoe.id);
            await loadShoes();
          },
        },
      ]
    );
  };

  const getBadgeColor = (cur: number, target: number) => {
    const ratio = cur / target;
    if (ratio >= 0.95) return '#EF4444';
    if (ratio >= 0.75) return '#F59E0B';
    return '#16A34A';
  };

  const getShoeBadgeColor = (brand: string) => {
    const b = brand.toLowerCase();
    if (b.includes('nike')) return '#2563EB';
    if (b.includes('asics')) return '#FF4F17';
    if (b.includes('saucony')) return '#10B981';
    if (b.includes('hoka')) return '#0EA5E9';
    if (b.includes('adidas')) return '#8B5CF6';
    return '#64748B';
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top Header: SHOE LOCKER + KM/MI Toggle + Add Pair Action */}
        <View style={styles.topHeader}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {onBack && (
              <TouchableOpacity
                onPress={onBack}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 19,
                  backgroundColor: '#FFF2DC',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 10,
                }}
                activeOpacity={0.7}
                accessibilityLabel="Back"
              >
                <Ionicons name="chevron-back" size={22} color="#08090C" />
              </TouchableOpacity>
            )}
            <Text style={styles.headerTitle}>SHOE LOCKER</Text>
          </View>

          <View style={styles.headerRight}>
            <View style={styles.unitToggle}>
              <TouchableOpacity
                onPress={() => setUnit('km')}
                style={[styles.unitBtn, unit === 'km' && styles.unitBtnActive]}
                activeOpacity={0.8}
              >
                <Text style={[styles.unitBtnText, unit === 'km' && styles.unitBtnTextActive]}>KM</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setUnit('mi')}
                style={[styles.unitBtn, unit === 'mi' && styles.unitBtnActive]}
                activeOpacity={0.8}
              >
                <Text style={[styles.unitBtnText, unit === 'mi' && styles.unitBtnTextActive]}>MI</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={onAddPair}
              style={styles.addPairHeaderBtn}
              activeOpacity={0.8}
            >
              <Ionicons name="add" size={18} color="#FFFFFF" />
              <Text style={styles.addPairHeaderText}>PAIR</Text>
            </TouchableOpacity>
          </View>
        </View>

        {loading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="small" color={colors.primary} />
            <Text style={styles.loadingText}>Opening shoe locker...</Text>
          </View>
        ) : (
          <>
            {/* Current Pair Card (Cream Card) */}
            {activeShoe ? (
              <View style={styles.currentCard}>
                <View style={styles.currentTopRow}>
                  <View style={styles.activeTagContainer}>
                    <View style={styles.activeDot} />
                    <Text style={styles.currentLabel}>CURRENT ACTIVE ROTATION</Text>
                  </View>

                  <View
                    style={[
                      styles.kmLeftBadge,
                      { backgroundColor: getBadgeColor(currentKm, targetKm) },
                    ]}
                  >
                    <Text style={styles.kmLeftText}>
                      {formatDist(kmLeft)} {unitLabel} LEFT
                    </Text>
                  </View>
                </View>

                <Text style={styles.shoeName}>
                  {(activeShoe.nickname || `${activeShoe.brand} ${activeShoe.model}`).toUpperCase()}
                </Text>
                <Text style={styles.shoeModel}>
                  {activeShoe.brand} {activeShoe.model}
                </Text>

                {/* Mileage & Shoe outline */}
                <View style={styles.mileageRow}>
                  <View style={styles.mileageTextCol}>
                    <Text style={styles.bigMileage}>
                      {formatDist(currentKm)}{' '}
                      <Text style={styles.targetMileage}>
                        / {formatDist(targetKm)} {unitLabel.toLowerCase()}
                      </Text>
                    </Text>
                  </View>

                  {/* Sneaker contour SVG */}
                  <Svg width="72" height="34" viewBox="0 0 70 34">
                    <Path
                      d="M10,24 Q20,10 40,12 Q55,10 65,16 Q68,22 60,26 L10,26 Z"
                      fill="none"
                      stroke="#08090C"
                      strokeWidth="2.2"
                    />
                    <Path d="M10,26 L60,26" stroke="#08090C" strokeWidth="2.8" />
                  </Svg>
                </View>

                {/* Segmented Mileage Bar */}
                <View style={styles.segmentedBar}>
                  {Array.from({ length: 14 }).map((_, i) => {
                    const isFilled = i < Math.floor((currentKm / targetKm) * 14);
                    return (
                      <View
                        key={i}
                        style={[
                          styles.segmentBlock,
                          isFilled ? styles.segmentFilled : styles.segmentEmpty,
                        ]}
                      />
                    );
                  })}
                </View>

                {/* Quick Add Chips with Real Conversion */}
                <View style={styles.quickAddContainer}>
                  <Text style={styles.quickAddLabel}>QUICK LOG DISTANCE:</Text>
                  <View style={styles.quickAddRow}>
                    {(unit === 'km' ? [3, 5, 10] : [2, 3, 5]).map((addVal) => (
                      <TouchableOpacity
                        key={addVal}
                        onPress={() => handleQuickAdd(addVal)}
                        activeOpacity={0.8}
                        style={styles.quickAddChip}
                      >
                        <Text style={styles.quickAddText}>
                          +{addVal} {unitLabel}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  {quickAddFeedback && (
                    <Text style={styles.quickAddFeedback}>{quickAddFeedback}</Text>
                  )}
                </View>
              </View>
            ) : (
              <View style={styles.emptyCard}>
                <Ionicons name="footsteps-outline" size={36} color="#64748B" />
                <Text style={styles.emptyTitle}>NO SHOES IN LOCKER YET</Text>
                <Text style={styles.emptySubtitle}>
                  Track your foam degradation and shoe rotation odometer.
                </Text>
                <TouchableOpacity
                  onPress={onAddPair}
                  style={styles.addFirstBtn}
                  activeOpacity={0.8}
                >
                  <Text style={styles.addFirstBtnText}>+ ADD YOUR FIRST PAIR</Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Section: OTHER PAIRS (shown only when shoes exist) */}
            {activeShoe && (
              <>
                <View style={styles.otherPairsHeader}>
                  <Text style={styles.sectionTitle}>
                    OTHER ROTATION PAIRS ({otherShoes.length})
                  </Text>
                  <TouchableOpacity
                    onPress={onLogRun || onAddPair}
                    activeOpacity={0.7}
                    style={styles.logRunTouchable}
                  >
                    <Text style={styles.logRunLink}>LOG A RUN →</Text>
                  </TouchableOpacity>
                </View>

                {/* List of other pairs */}
                {otherShoes.length > 0 ? (
                  otherShoes.map((shoe) => {
                    const shoeKm = shoe.distanceKm;
                    const shoeTarget = shoe.wearThresholdKm;
                    const percent = Math.min(100, Math.round((shoeKm / shoeTarget) * 100));

                    return (
                      <View key={shoe.id} style={styles.pairCard}>
                        <View
                          style={[
                            styles.pairIconBadge,
                            { backgroundColor: getShoeBadgeColor(shoe.brand) },
                          ]}
                        >
                          <Text style={styles.pairIconText}>
                            {shoe.brand.substring(0, 4).toUpperCase()}
                          </Text>
                        </View>

                        <TouchableOpacity
                          style={styles.pairInfo}
                          onPress={() => handleSetActive(shoe.id)}
                          activeOpacity={0.7}
                        >
                          <View style={styles.pairTitleRow}>
                            <Text style={styles.pairTitle}>
                              {shoe.nickname || shoe.model}
                            </Text>
                            <Text style={styles.pairPercentText}>{percent}% worn</Text>
                          </View>
                          <Text style={styles.pairSubtitle}>
                            {shoe.brand} {shoe.model}
                          </Text>
                        </TouchableOpacity>

                        <View style={styles.pairRightCol}>
                          <Text style={styles.pairMileage}>
                            {formatDist(shoeKm)}{' '}
                            <Text style={styles.pairTarget}>
                              / {formatDist(shoeTarget)}
                            </Text>
                          </Text>

                          <View style={styles.pairActionRow}>
                            <TouchableOpacity
                              onPress={() => handleSetActive(shoe.id)}
                              style={styles.setActiveBtn}
                              activeOpacity={0.7}
                            >
                              <Text style={styles.setActiveText}>SET ACTIVE</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                              onPress={() => handleDeleteShoe(shoe)}
                              style={styles.retireBtn}
                              activeOpacity={0.7}
                            >
                              <Ionicons name="trash-outline" size={13} color="#94A3B8" />
                            </TouchableOpacity>
                          </View>
                        </View>
                      </View>
                    );
                  })
                ) : (
                  <View style={styles.emptyOtherBox}>
                    <Text style={styles.emptyOtherText}>
                      Only 1 shoe in your rotation. Add another pair to monitor your shoe swap schedule.
                    </Text>
                  </View>
                )}
              </>
            )}

            {/* Bottom Add Pair Action Card */}
            <TouchableOpacity
              onPress={onAddPair}
              style={styles.bottomAddCard}
              activeOpacity={0.8}
            >
              <View style={styles.bottomAddIconCircle}>
                <Ionicons name="add" size={20} color={colors.primary} />
              </View>
              <View style={styles.bottomAddTextCol}>
                <Text style={styles.bottomAddTitle}>ADD NEW PAIR TO LOCKER</Text>
                <Text style={styles.bottomAddSubtitle}>
                  Track brand, starting distance, and foam life limits
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#64748B" />
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090C',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 110,
  },
  loadingBox: {
    paddingVertical: 50,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    color: '#94A3B8',
    fontSize: 14,
    fontFamily: 'sans-serif-condensed',
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -0.5,
    fontFamily: 'sans-serif-condensed',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  unitToggle: {
    flexDirection: 'row',
    backgroundColor: colors.cream,
    borderRadius: borderRadius.full,
    padding: 3,
  },
  unitBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  unitBtnActive: {
    backgroundColor: '#08090C',
  },
  unitBtnText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
  },
  unitBtnTextActive: {
    color: '#FFFFFF',
  },
  addPairHeaderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: borderRadius.full,
    gap: 3,
  },
  addPairHeaderText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
    fontFamily: 'sans-serif-condensed',
    letterSpacing: 0.5,
  },
  currentCard: {
    backgroundColor: colors.cream,
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
  },
  currentTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  activeTagContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  activeDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#16A34A',
  },
  currentLabel: {
    fontSize: 11,
    fontWeight: '900',
    color: '#4B5563',
    letterSpacing: 0.5,
    fontFamily: 'sans-serif-condensed',
  },
  kmLeftBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  kmLeftText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5,
    fontFamily: 'sans-serif-condensed',
  },
  shoeName: {
    fontSize: 24,
    fontWeight: '900',
    color: '#08090C',
    letterSpacing: -0.5,
    fontFamily: 'sans-serif-condensed',
  },
  shoeModel: {
    fontSize: 12,
    color: '#4B5563',
    marginBottom: 16,
    fontWeight: '600',
  },
  mileageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 14,
  },
  mileageTextCol: {
    flex: 1,
  },
  bigMileage: {
    fontSize: 38,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
  },
  targetMileage: {
    fontSize: 16,
    fontWeight: '700',
    color: '#6B7280',
  },
  segmentedBar: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 18,
  },
  segmentBlock: {
    flex: 1,
    height: 14,
    borderRadius: 2,
  },
  segmentFilled: {
    backgroundColor: '#08090C',
  },
  segmentEmpty: {
    borderWidth: 1.5,
    borderColor: '#08090C',
  },
  quickAddContainer: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(8, 9, 12, 0.08)',
    paddingTop: 12,
  },
  quickAddLabel: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748B',
    letterSpacing: 0.5,
    fontFamily: 'sans-serif-condensed',
    marginBottom: 8,
  },
  quickAddRow: {
    flexDirection: 'row',
    gap: 10,
  },
  quickAddChip: {
    backgroundColor: '#08090C',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: borderRadius.full,
  },
  quickAddText: {
    color: colors.cream,
    fontSize: 11,
    fontWeight: '900',
    fontFamily: 'sans-serif-condensed',
    letterSpacing: 0.5,
  },
  quickAddFeedback: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '700',
    color: '#16A34A',
    fontFamily: 'sans-serif-condensed',
  },
  emptyCard: {
    backgroundColor: colors.cream,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#08090C',
    marginTop: 10,
    letterSpacing: -0.5,
    fontFamily: 'sans-serif-condensed',
  },
  emptySubtitle: {
    fontSize: 12,
    color: '#4B5563',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  addFirstBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: borderRadius.full,
  },
  addFirstBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
    fontFamily: 'sans-serif-condensed',
    letterSpacing: 0.5,
  },
  otherPairsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#CBD5E1',
    letterSpacing: 0.5,
    fontFamily: 'sans-serif-condensed',
  },
  logRunTouchable: {
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  logRunLink: {
    fontSize: 12,
    fontWeight: '900',
    color: colors.primary,
    letterSpacing: 0.4,
    fontFamily: 'sans-serif-condensed',
  },
  pairCard: {
    backgroundColor: colors.cream,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  pairIconBadge: {
    width: 42,
    height: 42,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  pairIconText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  pairInfo: {
    flex: 1,
    marginRight: 8,
  },
  pairTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pairTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
  },
  pairPercentText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
  },
  pairSubtitle: {
    fontSize: 11,
    color: '#4B5563',
    marginTop: 1,
  },
  pairRightCol: {
    alignItems: 'flex-end',
  },
  pairMileage: {
    fontSize: 15,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
  },
  pairTarget: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '600',
  },
  pairActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  setActiveBtn: {
    backgroundColor: '#08090C',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  setActiveText: {
    color: colors.cream,
    fontSize: 9,
    fontWeight: '900',
    fontFamily: 'sans-serif-condensed',
    letterSpacing: 0.4,
  },
  retireBtn: {
    padding: 3,
  },
  emptyOtherBox: {
    backgroundColor: '#14161E',
    borderWidth: 1,
    borderColor: '#242836',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
  },
  emptyOtherText: {
    color: '#94A3B8',
    fontSize: 12,
    textAlign: 'center',
  },
  bottomAddCard: {
    marginTop: 8,
    backgroundColor: '#14161E',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#323746',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomAddIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 79, 23, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  bottomAddTextCol: {
    flex: 1,
  },
  bottomAddTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#FFFFFF',
    fontFamily: 'sans-serif-condensed',
    letterSpacing: 0.4,
  },
  bottomAddSubtitle: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
});
