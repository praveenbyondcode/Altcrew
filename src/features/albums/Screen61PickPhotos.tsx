import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Circle, Path, Line, G } from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GRID_COLS = 3;
const ITEM_SIZE = (SCREEN_WIDTH - 32 - (GRID_COLS - 1) * 6) / GRID_COLS;

export interface PickerMediaItem {
  id: string;
  type: 'photo' | 'video';
  duration?: string;
  badgeLabel?: string;
  bgType: 'runners' | 'pink_stick' | 'blue_mountain' | 'green_stick' | 'orange_trail' | 'runners_dark';
}

export interface Screen61PickPhotosProps {
  onBack: () => void;
  onProceedToAdd: (selectedIds: string[]) => void;
}

/**
 * Screen 61: Pick Photos (Today)
 * Media picker allowing attendees to select up to 10 photos and 3 videos from session day.
 */
export const Screen61PickPhotos: React.FC<Screen61PickPhotosProps> = ({
  onBack,
  onProceedToAdd,
}) => {
  // Pre-selected IDs matching Figma Screen 61 (4 picked)
  const [selectedIds, setSelectedIds] = useState<string[]>(['1', '3', '7', '8']);

  const mediaItems: PickerMediaItem[] = [
    { id: '1', type: 'photo', bgType: 'runners' },
    { id: '2', type: 'photo', bgType: 'runners_dark' },
    { id: '3', type: 'photo', bgType: 'pink_stick' },
    { id: '4', type: 'video', duration: '▶ 0:18', badgeLabel: '14s Fast', bgType: 'runners' },
    { id: '5', type: 'photo', bgType: 'blue_mountain' },
    { id: '6', type: 'photo', bgType: 'runners_dark' },
    { id: '7', type: 'photo', bgType: 'runners' },
    { id: '8', type: 'video', duration: '▶ 0:42', bgType: 'orange_trail' },
    { id: '9', type: 'photo', bgType: 'green_stick' },
    { id: '10', type: 'photo', bgType: 'orange_trail' },
    { id: '11', type: 'photo', bgType: 'runners' },
    { id: '12', type: 'photo', bgType: 'runners_dark' },
    { id: '13', type: 'photo', bgType: 'green_stick' },
    { id: '14', type: 'photo', bgType: 'runners' },
    { id: '15', type: 'photo', bgType: 'runners_dark' },
  ];

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      if (selectedIds.length >= 10) return;
      setSelectedIds([...selectedIds, id]);
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Header Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={onBack}
          style={styles.circleBackBtn}
          activeOpacity={0.8}
          accessibilityLabel="Back"
        >
          <Ionicons name="chevron-back" size={20} color="#08090C" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>ADD TO FLASH ALBUM</Text>

        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Title Stack: TODAY + Count */}
        <View style={styles.titleRow}>
          <Text style={styles.titleToday}>TODAY</Text>
          <Text style={styles.titlePickedCount}>
            {selectedIds.length > 0 ? `${selectedIds.length} PICKED` : '0 PICKED'}
          </Text>
        </View>

        {/* Subtitle */}
        <Text style={styles.subtitleText}>
          Photos and videos from this morning. Select up to 10 photos and 3 videos.
        </Text>

        {/* Media Grid */}
        <View style={styles.mediaGrid}>
          {mediaItems.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            const selectionIndex = selectedIds.indexOf(item.id) + 1;

            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => toggleSelect(item.id)}
                activeOpacity={0.85}
                style={[
                  styles.mediaGridItem,
                  isSelected && styles.mediaGridItemSelected,
                ]}
              >
                {/* Visual Content based on bgType */}
                <Svg width={ITEM_SIZE} height={ITEM_SIZE} viewBox="0 0 100 100">
                  {item.bgType === 'pink_stick' && (
                    <>
                      <Rect width="100" height="100" fill="#FFA1B2" />
                      <Circle cx="38" cy="35" r="7" stroke="#08090C" strokeWidth="2.5" fill="none" />
                      <Line x1="38" y1="42" x2="38" y2="70" stroke="#08090C" strokeWidth="3" />
                      <Line x1="38" y1="52" x2="26" y2="44" stroke="#08090C" strokeWidth="2.5" />
                      <Line x1="38" y1="52" x2="50" y2="46" stroke="#08090C" strokeWidth="2.5" />
                      <Line x1="38" y1="70" x2="28" y2="90" stroke="#08090C" strokeWidth="3" />
                      <Line x1="38" y1="70" x2="48" y2="90" stroke="#08090C" strokeWidth="3" />

                      <Circle cx="68" cy="36" r="7" stroke="#08090C" strokeWidth="2.5" fill="none" />
                      <Path d="M62,32 L76,32" stroke="#08090C" strokeWidth="3" />
                      <Line x1="68" y1="43" x2="68" y2="72" stroke="#08090C" strokeWidth="3" />
                      <Line x1="68" y1="72" x2="60" y2="90" stroke="#08090C" strokeWidth="3" />
                      <Line x1="68" y1="72" x2="76" y2="90" stroke="#08090C" strokeWidth="3" />
                    </>
                  )}

                  {item.bgType === 'blue_mountain' && (
                    <>
                      <Rect width="100" height="100" fill="#2563EB" />
                      <Circle cx="50" cy="30" r="14" fill="#08090C" />
                      <Path d="M-10,75 L45,45 L75,65 L100,50 L110,100 L-10,100 Z" fill="#FFF2DC" />
                    </>
                  )}

                  {item.bgType === 'green_stick' && (
                    <>
                      <Rect width="100" height="100" fill="#22C55E" />
                      <Circle cx="50" cy="50" r="18" stroke="#08090C" strokeWidth="3" fill="none" />
                    </>
                  )}

                  {item.bgType === 'orange_trail' && (
                    <>
                      <Rect width="100" height="100" fill="#D97706" />
                      <Path d="M0,70 L50,45 L100,70 L100,100 L0,100 Z" fill="#08090C" />
                    </>
                  )}

                  {(item.bgType === 'runners' || item.bgType === 'runners_dark') && (
                    <>
                      <Rect width="100" height="100" fill="#181920" />
                      <Circle cx="70" cy="30" r="14" fill="#FFF2DC" opacity="0.8" />
                      <Path d="M0,64 Q50,54 100,64 L100,100 L0,100 Z" fill="#08090C" />
                      <Circle cx="44" cy="54" r="3.5" fill="#FFF" />
                      <Path d="M43,58 L46,68 L50,76" stroke="#FFF" strokeWidth="1.8" />
                    </>
                  )}
                </Svg>

                {/* Selection Circle Badge on Top Right */}
                <View
                  style={[
                    styles.selectionCircle,
                    isSelected ? styles.selectionCircleActive : styles.selectionCircleInactive,
                  ]}
                >
                  {isSelected && (
                    <Text style={styles.selectionIndexText}>{selectionIndex}</Text>
                  )}
                </View>

                {/* Video Duration / Badge Label */}
                {item.duration && (
                  <View style={styles.videoDurationPill}>
                    <Text style={styles.videoDurationText}>{item.duration}</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Floating Bottom Action Pill: ADD 4 → */}
      <View style={styles.bottomBarContainer}>
        <TouchableOpacity
          onPress={() => onProceedToAdd(selectedIds)}
          style={[styles.addBtn, selectedIds.length === 0 && styles.addBtnDisabled]}
          activeOpacity={0.88}
          disabled={selectedIds.length === 0}
        >
          <Text style={styles.addBtnText}>
            ADD {selectedIds.length}  →
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090C',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 10,
  },
  circleBackBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontFamily: 'Anton_400Regular',
    fontSize: 14,
    color: '#FFF2DC',
    letterSpacing: 0.8,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 96,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 6,
  },
  titleToday: {
    fontFamily: 'Anton_400Regular',
    fontSize: 34,
    color: '#FFF2DC',
    letterSpacing: 0.6,
  },
  titlePickedCount: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 12,
    color: '#FF6B00',
    letterSpacing: 0.5,
  },
  subtitleText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11.5,
    color: '#8E8E93',
    lineHeight: 16,
    marginBottom: 16,
  },
  mediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  mediaGridItem: {
    width: ITEM_SIZE,
    height: ITEM_SIZE,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#161820',
  },
  mediaGridItemSelected: {
    borderWidth: 2.5,
    borderColor: '#FF6B00',
  },
  selectionCircle: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectionCircleActive: {
    backgroundColor: '#FF6B00',
  },
  selectionCircleInactive: {
    backgroundColor: 'rgba(8, 9, 12, 0.4)',
    borderWidth: 1.5,
    borderColor: '#FFF2DC',
  },
  selectionIndexText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 11,
    color: '#08090C',
  },
  videoDurationPill: {
    position: 'absolute',
    bottom: 5,
    left: 5,
    backgroundColor: 'rgba(8, 9, 12, 0.75)',
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderRadius: 6,
  },
  videoDurationText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 9,
    color: '#FFF2DC',
    letterSpacing: 0.3,
  },
  bottomBarContainer: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  addBtn: {
    width: '100%',
    height: 52,
    backgroundColor: '#FFF2DC',
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  addBtnDisabled: {
    opacity: 0.5,
  },
  addBtnText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 16,
    color: '#08090C',
    letterSpacing: 0.8,
  },
});
