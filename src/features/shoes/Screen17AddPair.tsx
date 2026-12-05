import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { colors, borderRadius } from '../../theme';
import { Ionicons } from '@expo/vector-icons';
import { StickerBadge } from '../../components/common/AltCrewGraphics';
import { Shoe } from '../../types';
import { shoeService } from '../../services/shoeService';

interface Screen17AddPairProps {
  initialMode?: 'log_run' | 'add_shoe';
  onClose: () => void;
  onSavePair: (pair?: any) => void;
}

const POPULAR_BRANDS = ['Nike', 'ASICS', 'Saucony', 'Hoka', 'On', 'Adidas', 'New Balance'];
const THRESHOLD_OPTIONS = [400, 500, 600, 700, 800];

export const Screen17AddPair: React.FC<Screen17AddPairProps> = ({
  initialMode = 'log_run',
  onClose,
  onSavePair,
}) => {
  const [mode, setMode] = useState<'log_run' | 'add_shoe'>(initialMode);
  const [shoes, setShoes] = useState<Shoe[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // LOG A RUN state
  const [kmToday, setKmToday] = useState(5);
  const [logUnit, setLogUnit] = useState<'KM' | 'MI'>('KM');
  const [selectedShoeId, setSelectedShoeId] = useState<string>('');
  const [runNotes, setRunNotes] = useState('');

  // ADD SHOE state
  const [brand, setBrand] = useState('ASICS');
  const [customBrand, setCustomBrand] = useState('');
  const [model, setModel] = useState('');
  const [nickname, setNickname] = useState('');
  const [startDist, setStartDist] = useState('0');
  const [wearThreshold, setWearThreshold] = useState(700);
  const [setAsActive, setSetAsActive] = useState(true);

  useEffect(() => {
    loadShoes();
  }, []);

  const loadShoes = async () => {
    try {
      const list = await shoeService.getShoes();
      setShoes(list);
      const active = list.find(s => s.isCurrent) || list[0];
      if (active) {
        setSelectedShoeId(active.id);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (saving) return;

    if (mode === 'log_run') {
      if (!selectedShoeId) {
        Alert.alert('Select Shoe', 'Please select a shoe from your locker for this run.');
        return;
      }
      if (kmToday <= 0) {
        Alert.alert('Invalid Distance', 'Run distance must be greater than 0.');
        return;
      }

      setSaving(true);
      try {
        const finalKm = logUnit === 'MI' ? kmToday * 1.60934 : kmToday;
        const today = new Date().toISOString().split('T')[0];
        await shoeService.logRun(selectedShoeId, {
          date: today,
          distance: Math.round(finalKm * 10) / 10,
          unit: logUnit === 'MI' ? 'Miles' : 'KM',
          notes: runNotes.trim() || undefined,
        });
        onSavePair();
      } catch {
        Alert.alert('Error', 'Failed to save run. Please try again.');
      } finally {
        setSaving(false);
      }
    } else {
      // ADD SHOE
      const effectiveBrand = (brand === 'Other' ? customBrand : brand).trim();
      if (!effectiveBrand) {
        Alert.alert('Missing Brand', 'Please enter or select a shoe brand.');
        return;
      }
      if (!model.trim()) {
        Alert.alert('Missing Model', 'Please specify the shoe model name (e.g. Novablast 4, Vaporfly 3).');
        return;
      }

      const startingDistanceKm = parseFloat(startDist) || 0;
      setSaving(true);
      try {
        await shoeService.addShoe({
          brand: effectiveBrand,
          model: model.trim(),
          nickname: nickname.trim() || `${effectiveBrand} ${model.trim()}`,
          distanceKm: startingDistanceKm,
          wearThresholdKm: wearThreshold,
          isCurrent: setAsActive,
        });
        onSavePair();
      } catch {
        Alert.alert('Error', 'Failed to add shoe to locker. Please try again.');
      } finally {
        setSaving(false);
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.creamSheet}>
        {/* Top Header: Cancel, Mode Switcher Tabs, SAVE */}
        <View style={styles.topHeader}>
          <TouchableOpacity onPress={onClose} activeOpacity={0.7} style={styles.cancelBtn}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>

          {/* Mode Switcher */}
          <View style={styles.modeTabs}>
            <TouchableOpacity
              onPress={() => setMode('log_run')}
              style={[styles.modeTab, mode === 'log_run' && styles.modeTabActive]}
              activeOpacity={0.8}
            >
              <Text style={[styles.modeTabText, mode === 'log_run' && styles.modeTabTextActive]}>
                LOG A RUN
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setMode('add_shoe')}
              style={[styles.modeTab, mode === 'add_shoe' && styles.modeTabActive]}
              activeOpacity={0.8}
            >
              <Text style={[styles.modeTabText, mode === 'add_shoe' && styles.modeTabTextActive]}>
                + NEW PAIR
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={handleSave}
            activeOpacity={0.7}
            style={styles.saveBtn}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator size="small" color={colors.primary} />
            ) : (
              <Text style={styles.saveText}>SAVE</Text>
            )}
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollBody}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          {loading ? (
            <View style={styles.loadingBox}>
              <ActivityIndicator size="small" color={colors.primary} />
            </View>
          ) : mode === 'log_run' ? (
            /* ================= MODE: LOG A RUN ================= */
            <>
              {/* Sticker */}
              <View style={styles.stickerRow}>
                <StickerBadge text="NICE ONE" variant="orange" rotation="-2deg" />
              </View>

              {/* Big Black Counter Card */}
              <View style={styles.blackCounterCard}>
                {/* Unit Switcher */}
                <View style={styles.logUnitToggle}>
                  <TouchableOpacity
                    onPress={() => setLogUnit('KM')}
                    style={[styles.logUnitBtn, logUnit === 'KM' && styles.logUnitBtnActive]}
                  >
                    <Text style={[styles.logUnitBtnText, logUnit === 'KM' && styles.logUnitBtnTextActive]}>
                      KM
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setLogUnit('MI')}
                    style={[styles.logUnitBtn, logUnit === 'MI' && styles.logUnitBtnActive]}
                  >
                    <Text style={[styles.logUnitBtnText, logUnit === 'MI' && styles.logUnitBtnTextActive]}>
                      MI
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* Counter */}
                <View style={styles.counterRow}>
                  <TouchableOpacity
                    onPress={() => setKmToday(Math.max(1, kmToday - 1))}
                    style={styles.counterCircleBtn}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.counterBtnText}>−</Text>
                  </TouchableOpacity>

                  <Text style={styles.bigKmNumber}>{kmToday}</Text>

                  <TouchableOpacity
                    onPress={() => setKmToday(kmToday + 1)}
                    style={styles.counterCircleBtn}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.counterBtnText}>+</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.kmTodayLabel}>{logUnit} TODAY</Text>

                {/* Quick Add Increment Chips */}
                <View style={styles.quickAddChipsRow}>
                  {[1, 3, 5, 10].map(addVal => (
                    <TouchableOpacity
                      key={addVal}
                      onPress={() => setKmToday(prev => prev + addVal)}
                      style={styles.counterChip}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.counterChipText}>+{addVal}</Text>
                    </TouchableOpacity>
                  ))}
                  <TouchableOpacity
                    onPress={() => setKmToday(5)}
                    style={[styles.counterChip, { borderColor: '#475569' }]}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.counterChipText, { color: '#94A3B8' }]}>Reset</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* SHOES Selection */}
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.sectionHeading}>SELECT SHOE FROM LOCKER</Text>
                <TouchableOpacity onPress={() => setMode('add_shoe')}>
                  <Text style={styles.addPairInlineLink}>+ ADD PAIR</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.shoesList}>
                {shoes.map(shoe => {
                  const isSelected = selectedShoeId === shoe.id;
                  const distFormatted =
                    logUnit === 'MI'
                      ? `${Math.round(shoe.distanceKm * 0.621371)} mi`
                      : `${shoe.distanceKm} km`;

                  return (
                    <TouchableOpacity
                      key={shoe.id}
                      onPress={() => setSelectedShoeId(shoe.id)}
                      activeOpacity={0.85}
                      style={[
                        styles.shoeItemPill,
                        isSelected ? styles.shoePillSelected : styles.shoePillUnselected,
                      ]}
                    >
                      <View style={{ flex: 1, marginRight: 8 }}>
                        <Text
                          style={[
                            styles.shoeItemName,
                            isSelected ? styles.textWhite : styles.textDark,
                          ]}
                          numberOfLines={1}
                        >
                          {shoe.nickname || `${shoe.brand} ${shoe.model}`}
                        </Text>
                        <Text
                          style={[
                            styles.shoeItemSub,
                            isSelected ? styles.textWhiteSub : styles.textMuted,
                          ]}
                        >
                          {shoe.brand} {shoe.model}
                        </Text>
                      </View>

                      <View style={styles.shoeItemRight}>
                        <Text
                          style={[
                            styles.shoeItemKm,
                            isSelected ? styles.textWhiteSub : styles.textMuted,
                          ]}
                        >
                          {distFormatted}
                        </Text>

                        <View
                          style={[
                            styles.radioDot,
                            isSelected ? styles.radioSelected : styles.radioUnselected,
                          ]}
                        >
                          {isSelected && <Ionicons name="checkmark" size={12} color="#FFFFFF" />}
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Optional Run Notes */}
              <Text style={styles.inputLabel}>RUN NOTES (OPTIONAL)</Text>
              <TextInput
                style={styles.notesInput}
                placeholder="e.g. Morning intervals, damp road tempo"
                placeholderTextColor="#94A3B8"
                value={runNotes}
                onChangeText={setRunNotes}
              />
            </>
          ) : (
            /* ================= MODE: ADD NEW PAIR ================= */
            <>
              <View style={styles.stickerRow}>
                <StickerBadge text="FRESH FOAM" variant="pink" rotation="2deg" />
              </View>

              <View style={styles.formContainer}>
                {/* Brand Selection Chips */}
                <Text style={styles.formLabel}>BRAND</Text>
                <View style={styles.brandChipsWrap}>
                  {POPULAR_BRANDS.map(b => (
                    <TouchableOpacity
                      key={b}
                      onPress={() => {
                        setBrand(b);
                        setCustomBrand('');
                      }}
                      style={[
                        styles.brandChip,
                        brand === b && styles.brandChipActive,
                      ]}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.brandChipText,
                          brand === b && styles.brandChipTextActive,
                        ]}
                      >
                        {b}
                      </Text>
                    </TouchableOpacity>
                  ))}
                  <TouchableOpacity
                    onPress={() => setBrand('Other')}
                    style={[
                      styles.brandChip,
                      brand === 'Other' && styles.brandChipActive,
                    ]}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.brandChipText,
                        brand === 'Other' && styles.brandChipTextActive,
                      ]}
                    >
                      Other...
                    </Text>
                  </TouchableOpacity>
                </View>

                {brand === 'Other' && (
                  <TextInput
                    style={styles.formInput}
                    placeholder="Enter custom brand name"
                    placeholderTextColor="#94A3B8"
                    value={customBrand}
                    onChangeText={setCustomBrand}
                  />
                )}

                {/* Model */}
                <Text style={styles.formLabel}>MODEL NAME *</Text>
                <TextInput
                  style={styles.formInput}
                  placeholder="e.g. Novablast 4, ZoomX Vaporfly 3"
                  placeholderTextColor="#94A3B8"
                  value={model}
                  onChangeText={setModel}
                />

                {/* Nickname */}
                <Text style={styles.formLabel}>NICKNAME (OPTIONAL)</Text>
                <TextInput
                  style={styles.formInput}
                  placeholder="e.g. Daily Cruiser, Race Day Mint"
                  placeholderTextColor="#94A3B8"
                  value={nickname}
                  onChangeText={setNickname}
                />

                {/* Starting Mileage */}
                <Text style={styles.formLabel}>STARTING DISTANCE (KM)</Text>
                <TextInput
                  style={styles.formInput}
                  placeholder="0 (New out of box)"
                  placeholderTextColor="#94A3B8"
                  keyboardType="numeric"
                  value={startDist}
                  onChangeText={setStartDist}
                />

                {/* Wear Threshold */}
                <Text style={styles.formLabel}>WEAR THRESHOLD (KM LIFESPAN)</Text>
                <View style={styles.thresholdRow}>
                  {THRESHOLD_OPTIONS.map(opt => (
                    <TouchableOpacity
                      key={opt}
                      onPress={() => setWearThreshold(opt)}
                      style={[
                        styles.thresholdChip,
                        wearThreshold === opt && styles.thresholdChipActive,
                      ]}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.thresholdText,
                          wearThreshold === opt && styles.thresholdTextActive,
                        ]}
                      >
                        {opt} km
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
                <Text style={styles.thresholdHelper}>
                  Most daily trainers last 600-800 km; super racing shoes last 400-500 km.
                </Text>

                {/* Active Rotation Toggle */}
                <TouchableOpacity
                  style={styles.activeCheckRow}
                  onPress={() => setSetAsActive(!setAsActive)}
                  activeOpacity={0.8}
                >
                  <View style={[styles.checkbox, setAsActive && styles.checkboxActive]}>
                    {setAsActive && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.activeCheckTitle}>Set as current active shoe</Text>
                    <Text style={styles.activeCheckSub}>
                      Make this pair appear at the top of your locker odometer
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </>
          )}

          {/* Primary Bottom Action Button */}
          <TouchableOpacity
            onPress={handleSave}
            disabled={saving}
            activeOpacity={0.85}
            style={{
              backgroundColor: '#FF5500',
              borderWidth: 2,
              borderColor: '#08090C',
              borderRadius: 999,
              height: 52,
              marginTop: 24,
              marginBottom: 30,
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              paddingHorizontal: 20,
            }}
          >
            {saving ? (
              <ActivityIndicator color="#08090C" />
            ) : (
              <>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: '900',
                    color: '#08090C',
                    letterSpacing: 0.8,
                    fontFamily: 'sans-serif-condensed',
                  }}
                >
                  {mode === 'add_shoe' ? 'SAVE SHOE TO LOCKER' : 'LOG THIS RUN'}
                </Text>
                <Ionicons name="arrow-forward" size={18} color="#08090C" style={{ marginLeft: 8 }} />
              </>
            )}
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090C',
    paddingTop: 40,
  },
  creamSheet: {
    flex: 1,
    backgroundColor: colors.cream,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cancelBtn: {
    paddingVertical: 6,
    paddingHorizontal: 4,
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#4B5563',
  },
  modeTabs: {
    flexDirection: 'row',
    backgroundColor: 'rgba(8, 9, 12, 0.08)',
    borderRadius: borderRadius.full,
    padding: 3,
  },
  modeTab: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: borderRadius.full,
  },
  modeTabActive: {
    backgroundColor: '#08090C',
  },
  modeTabText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#4B5563',
    fontFamily: 'sans-serif-condensed',
    letterSpacing: 0.4,
  },
  modeTabTextActive: {
    color: '#FFFFFF',
  },
  saveBtn: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    minWidth: 48,
    alignItems: 'flex-end',
  },
  saveText: {
    fontSize: 14,
    fontWeight: '900',
    color: colors.primary,
    letterSpacing: 0.5,
    fontFamily: 'sans-serif-condensed',
  },
  scrollBody: {
    paddingBottom: 40,
  },
  loadingBox: {
    paddingVertical: 60,
    alignItems: 'center',
  },
  stickerRow: {
    alignItems: 'flex-end',
    marginBottom: -8,
    zIndex: 2,
    marginRight: 10,
  },
  blackCounterCard: {
    backgroundColor: '#08090C',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 18,
    alignItems: 'center',
    marginBottom: 20,
  },
  logUnitToggle: {
    flexDirection: 'row',
    backgroundColor: '#1E222D',
    borderRadius: borderRadius.full,
    padding: 2,
    marginBottom: 12,
  },
  logUnitBtn: {
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  logUnitBtnActive: {
    backgroundColor: colors.primary,
  },
  logUnitBtnText: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '900',
    fontFamily: 'sans-serif-condensed',
  },
  logUnitBtnTextActive: {
    color: '#FFFFFF',
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 16,
  },
  counterCircleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1E222D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterBtnText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 28,
  },
  bigKmNumber: {
    fontSize: 60,
    fontWeight: '900',
    color: '#FFFFFF',
    fontFamily: 'sans-serif-condensed',
  },
  kmTodayLabel: {
    fontSize: 12,
    fontWeight: '900',
    color: '#94A3B8',
    letterSpacing: 1,
    fontFamily: 'sans-serif-condensed',
    marginTop: 2,
    marginBottom: 14,
  },
  quickAddChipsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  counterChip: {
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: borderRadius.full,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  counterChipText: {
    color: colors.cream,
    fontSize: 11,
    fontWeight: '900',
    fontFamily: 'sans-serif-condensed',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: '900',
    color: '#08090C',
    letterSpacing: 0.5,
    fontFamily: 'sans-serif-condensed',
  },
  addPairInlineLink: {
    fontSize: 11,
    fontWeight: '900',
    color: colors.primary,
    fontFamily: 'sans-serif-condensed',
  },
  shoesList: {
    gap: 8,
    marginBottom: 18,
  },
  shoeItemPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  shoePillSelected: {
    backgroundColor: '#08090C',
  },
  shoePillUnselected: {
    backgroundColor: 'rgba(8, 9, 12, 0.06)',
  },
  shoeItemName: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.3,
    fontFamily: 'sans-serif-condensed',
  },
  shoeItemSub: {
    fontSize: 11,
    marginTop: 1,
  },
  shoeItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  shoeItemKm: {
    fontSize: 12,
    fontWeight: '700',
  },
  textWhite: {
    color: '#FFFFFF',
  },
  textWhiteSub: {
    color: '#94A3B8',
  },
  textDark: {
    color: '#08090C',
  },
  textMuted: {
    color: '#64748B',
  },
  radioDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    backgroundColor: colors.primary,
  },
  radioUnselected: {
    borderWidth: 1.5,
    borderColor: '#94A3B8',
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '900',
    color: '#4B5563',
    letterSpacing: 0.5,
    fontFamily: 'sans-serif-condensed',
    marginBottom: 6,
  },
  notesInput: {
    backgroundColor: 'rgba(8, 9, 12, 0.06)',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 13,
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
  },
  // ADD SHOE STYLES
  formContainer: {
    marginTop: 4,
  },
  formLabel: {
    fontSize: 11,
    fontWeight: '900',
    color: '#08090C',
    letterSpacing: 0.5,
    fontFamily: 'sans-serif-condensed',
    marginBottom: 8,
    marginTop: 12,
  },
  brandChipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  brandChip: {
    backgroundColor: 'rgba(8, 9, 12, 0.06)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: borderRadius.full,
  },
  brandChipActive: {
    backgroundColor: '#08090C',
  },
  brandChipText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
  },
  brandChipTextActive: {
    color: '#FFFFFF',
  },
  formInput: {
    backgroundColor: 'rgba(8, 9, 12, 0.06)',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: '#08090C',
    marginBottom: 8,
  },
  thresholdRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 6,
  },
  thresholdChip: {
    flex: 1,
    backgroundColor: 'rgba(8, 9, 12, 0.06)',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  thresholdChipActive: {
    backgroundColor: colors.primary,
  },
  thresholdText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
  },
  thresholdTextActive: {
    color: '#FFFFFF',
  },
  thresholdHelper: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 14,
  },
  activeCheckRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(8, 9, 12, 0.04)',
    padding: 12,
    borderRadius: 10,
    marginTop: 8,
    gap: 12,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#64748B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  activeCheckTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
  },
  activeCheckSub: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 1,
  },
});
