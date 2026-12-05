import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { borderRadius } from '../../theme';
import { locationService, POPULAR_LOCATIONS, UserLocation } from '../../services/locationService';

interface LocationSelectorModalProps {
  visible: boolean;
  onClose?: () => void;
  onSelectLocation: (location: UserLocation) => void;
  currentSelected?: UserLocation | null;
  compulsory?: boolean;
}

export const LocationSelectorModal: React.FC<LocationSelectorModalProps> = ({
  visible,
  onClose,
  onSelectLocation,
  currentSelected,
  compulsory = false,
}) => {
  const [isDetectingGPS, setIsDetectingGPS] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [tempLocation, setTempLocation] = useState<UserLocation | null>(currentSelected || null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (currentSelected) {
      setTempLocation(currentSelected);
      setCustomInput(currentSelected.address || '');
    }
  }, [currentSelected, visible]);

  const handleUseCurrentLocation = async () => {
    setIsDetectingGPS(true);
    setStatusMessage('Acquiring satellite GPS fix...');
    try {
      const loc = await locationService.getCurrentLocation();
      setTempLocation(loc);
      setStatusMessage(`Detected: ${loc.address}`);
      onSelectLocation(loc);
      if (onClose) onClose();
    } catch {
      setStatusMessage('Using local region fallback');
    } finally {
      setIsDetectingGPS(false);
    }
  };

  const handleSelectMentioned = (mention: string) => {
    const loc = locationService.fromMentionedLocation(mention);
    setTempLocation(loc);
    setCustomInput(mention);
    setStatusMessage(`Location set: ${loc.address}`);
    onSelectLocation(loc);
    if (onClose) onClose();
  };

  const handleConfirm = () => {
    if (tempLocation) {
      onSelectLocation(tempLocation);
      if (onClose) onClose();
    } else if (customInput.trim().length > 0) {
      const loc = locationService.fromMentionedLocation(customInput);
      onSelectLocation(loc);
      if (onClose) onClose();
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={compulsory ? undefined : onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 12 : 0}
        style={styles.overlay}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={styles.card}>
            {/* Header */}
            <View style={styles.header}>
              <View style={{ flex: 1 }}>
                <View style={styles.badgeRow}>
                  {compulsory && (
                    <View style={styles.compulsoryBadge}>
                      <Text style={styles.compulsoryBadgeText}>COMPULSORY</Text>
                    </View>
                  )}
                  <Text style={styles.title}>CHOOSE YOUR LOCATION</Text>
                </View>
                <Text style={styles.subtitle}>
                  We use your location to calculate real distances and show nearby athletic crews.
                </Text>
              </View>

              {!compulsory && onClose && (
                <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                  <Ionicons name="close" size={20} color="#08090C" />
                </TouchableOpacity>
              )}
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.content}
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode="on-drag"
            >
            {/* OPTION 1: Use Current Location */}
            <TouchableOpacity
              onPress={handleUseCurrentLocation}
              disabled={isDetectingGPS}
              style={[
                styles.optionBox,
                tempLocation?.isCurrentLocation && styles.optionBoxActive,
              ]}
              activeOpacity={0.85}
            >
              <View style={styles.optionTopRow}>
                <View style={styles.iconCircle}>
                  <Ionicons name="navigate" size={18} color="#FF5500" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.optionTitle}>USE CURRENT LOCATION</Text>
                  <Text style={styles.optionDesc}>
                    Auto-detect via GPS for live proximity sorting
                  </Text>
                </View>
                {isDetectingGPS ? (
                  <ActivityIndicator size="small" color="#FF5500" />
                ) : tempLocation?.isCurrentLocation ? (
                  <Ionicons name="checkmark-circle" size={22} color="#FF5500" />
                ) : (
                  <Ionicons name="chevron-forward" size={18} color="#71717A" />
                )}
              </View>

              {tempLocation?.isCurrentLocation && (
                <View style={styles.detectedBanner}>
                  <Ionicons name="radio" size={14} color="#10B981" />
                  <Text style={styles.detectedText} numberOfLines={1}>
                    {tempLocation.address}
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            <View style={styles.orDivider}>
              <View style={styles.dividerLine} />
              <Text style={styles.orText}>OR MENTION YOUR LOCATION</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* OPTION 2: Mention custom location */}
            <View style={styles.mentionBox}>
              <Text style={styles.inputLabel}>TYPE AREA, NEIGHBORHOOD OR CITY</Text>
              <View style={styles.inputRow}>
                <Ionicons name="search" size={16} color="#71717A" style={{ marginLeft: 12 }} />
                <TextInput
                  value={customInput}
                  onChangeText={(txt) => {
                    setCustomInput(txt);
                    if (txt.trim().length > 2) {
                      setTempLocation(locationService.fromMentionedLocation(txt));
                    }
                  }}
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    if (customInput.trim().length > 0) {
                      handleSelectMentioned(customInput);
                    }
                  }}
                  placeholder="e.g. Indiranagar, Koramangala, Bandra..."
                  placeholderTextColor="#71717A"
                  style={styles.textInput}
                />
                {customInput.length > 0 && (
                  <TouchableOpacity
                    onPress={() => handleSelectMentioned(customInput)}
                    style={styles.applyBtn}
                  >
                    <Text style={styles.applyBtnText}>SET</Text>
                  </TouchableOpacity>
                )}
              </View>

              {/* Quick Select Chips */}
              <Text style={styles.chipsLabel}>POPULAR HUBS:</Text>
              <View style={styles.chipsRow}>
                {POPULAR_LOCATIONS.map((loc) => {
                  const isSelected =
                    tempLocation && !tempLocation.isCurrentLocation && tempLocation.address.includes(loc.name.split(',')[0]);

                  return (
                    <TouchableOpacity
                      key={loc.name}
                      onPress={() => handleSelectMentioned(loc.name)}
                      style={[styles.chip, isSelected && styles.chipSelected]}
                      activeOpacity={0.75}
                    >
                      <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
                        {loc.name.split(',')[0]}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Status Message */}
            {statusMessage && (
              <View style={styles.statusBox}>
                <Ionicons name="information-circle-outline" size={16} color="#08090C" />
                <Text style={styles.statusBoxText}>{statusMessage}</Text>
              </View>
            )}
          </ScrollView>

          {/* Confirm Footer */}
          <View style={styles.footer}>
            <TouchableOpacity
              onPress={handleConfirm}
              disabled={!tempLocation}
              style={[styles.confirmBtn, !tempLocation && styles.confirmBtnDisabled]}
              activeOpacity={0.88}
            >
              <Text style={[styles.confirmBtnText, !tempLocation && styles.confirmBtnTextDisabled]}>
                {tempLocation
                  ? `CONFIRM: ${tempLocation.address.split(',')[0].toUpperCase()} →`
                  : 'SELECT LOCATION TO CONTINUE'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'flex-end',
  },
  card: {
    backgroundColor: '#FFF2DC',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
    maxHeight: '90%',
    borderWidth: 2,
    borderColor: '#08090C',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1.5,
    borderColor: '#D4C9B7',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  compulsoryBadge: {
    backgroundColor: '#FF5500',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  compulsoryBadgeText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
  },
  title: {
    fontSize: 19,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 12,
    color: '#475569',
    fontWeight: '600',
    lineHeight: 16,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  optionBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1.5,
    borderColor: '#08090C',
    marginBottom: 14,
  },
  optionBoxActive: {
    borderColor: '#FF5500',
    backgroundColor: '#FFF8EE',
  },
  optionTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFF2DC',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FF5500',
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
    letterSpacing: 0.4,
  },
  optionDesc: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
    marginTop: 2,
  },
  detectedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0F2FE',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginTop: 10,
    gap: 6,
  },
  detectedText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#0284C7',
    flex: 1,
  },
  orDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#D4C9B7',
  },
  orText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#64748B',
    paddingHorizontal: 10,
    letterSpacing: 0.5,
    fontFamily: 'sans-serif-condensed',
  },
  mentionBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1.5,
    borderColor: '#08090C',
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
    marginBottom: 8,
    letterSpacing: 0.4,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    marginBottom: 12,
  },
  textInput: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 10,
    fontSize: 13,
    color: '#08090C',
    fontWeight: '600',
  },
  applyBtn: {
    backgroundColor: '#FF5500',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    marginRight: 6,
  },
  applyBtnText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
  },
  chipsLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#64748B',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    backgroundColor: '#F1F5F9',
    borderRadius: borderRadius.full,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  chipSelected: {
    backgroundColor: '#FF5500',
    borderColor: '#08090C',
  },
  chipText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#334155',
  },
  chipTextSelected: {
    color: '#08090C',
    fontWeight: '900',
  },
  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FDE68A',
    borderRadius: 10,
    padding: 10,
    marginTop: 12,
    gap: 8,
  },
  statusBoxText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#08090C',
    flex: 1,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1.5,
    borderColor: '#D4C9B7',
    backgroundColor: '#FFF2DC',
  },
  confirmBtn: {
    backgroundColor: '#FF5500',
    height: 52,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#08090C',
  },
  confirmBtnDisabled: {
    backgroundColor: '#CBD5E1',
    borderColor: '#94A3B8',
  },
  confirmBtnText: {
    fontSize: 15,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
    letterSpacing: 0.6,
  },
  confirmBtnTextDisabled: {
    color: '#64748B',
  },
});
