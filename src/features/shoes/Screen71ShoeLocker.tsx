import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { VectorSneakerGraphic } from '../../components/common/AltCrewGraphics';

export interface Screen71ShoeLockerProps {
  onBack?: () => void;
  onAddPair?: () => void;
  onSelectShoe?: (shoeId: string) => void;
  onNavigateBoard9Screen?: (screenId: string) => void;
}

export const Screen71ShoeLocker: React.FC<Screen71ShoeLockerProps> = ({
  onBack,
  onAddPair,
  onSelectShoe,
  onNavigateBoard9Screen,
}) => {
  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={onBack}
          activeOpacity={0.8}
        >
          <Ionicons name="chevron-back" size={20} color="#08090C" />
        </TouchableOpacity>

        {/* Title: SHOE LOCKER */}
        <View style={styles.headerTitleRow}>
          <Text style={styles.titleCream}>SHOE </Text>
          <Text style={styles.titleOrange}>LOCKER</Text>
        </View>

        {/* Subtitle */}
        <Text style={styles.subtitleText}>
          Runs you check into add km to your shoes. Runners only for now.
        </Text>

        {/* --- SHOE CARD 1: BLUE DAILY TRAINERS --- */}
        <TouchableOpacity
          style={styles.shoeCard}
          onPress={() => onSelectShoe ? onSelectShoe('shoe_blue') : (onNavigateBoard9Screen && onNavigateBoard9Screen('74_shoe_health'))}
          activeOpacity={0.88}
        >
          {/* Card Top: Sneaker Art + Title + Tag */}
          <View style={styles.cardHeaderRow}>
            <View style={styles.sneakerBox}>
              <VectorSneakerGraphic width={48} height={26} color="#08090C" soleColor="#FF6B00" />
            </View>
            <View style={styles.cardTitleCol}>
              <Text style={styles.shoeNameText}>BLUE DAILY TRAINERS</Text>
              <View style={styles.pillBadge}>
                <Text style={styles.pillBadgeText}>USED FOR ROAD RUNS</Text>
              </View>
            </View>
          </View>

          {/* Distance Numbers */}
          <View style={styles.statsRow}>
            <Text style={styles.mainDistanceNumber}>640 km</Text>
            <Text style={styles.targetDistanceText}>of about 800</Text>
          </View>

          {/* Progress Bar (Orange) */}
          <View style={styles.progressBarTrack}>
            <View style={[styles.progressBarFill, { width: '80%', backgroundColor: '#FF6B00' }]} />
          </View>

          {/* Status Note */}
          <Text style={styles.statusNoteOrange}>
            About 160 km left · Worth keeping for a few pairs
          </Text>
        </TouchableOpacity>

        {/* --- SHOE CARD 2: TRAIL PAIR --- */}
        <TouchableOpacity
          style={styles.shoeCard}
          onPress={() => onSelectShoe ? onSelectShoe('shoe_trail') : (onNavigateBoard9Screen && onNavigateBoard9Screen('74_shoe_health'))}
          activeOpacity={0.88}
        >
          {/* Card Top: Sneaker Art + Title + Tag */}
          <View style={styles.cardHeaderRow}>
            <View style={styles.sneakerBox}>
              <VectorSneakerGraphic width={48} height={26} color="#08090C" soleColor="#10B981" />
            </View>
            <View style={styles.cardTitleCol}>
              <Text style={styles.shoeNameText}>TRAIL PAIR</Text>
              <View style={styles.pillBadge}>
                <Text style={styles.pillBadgeText}>USED FOR TRAILS</Text>
              </View>
            </View>
          </View>

          {/* Distance Numbers */}
          <View style={styles.statsRow}>
            <Text style={styles.mainDistanceNumber}>120 km</Text>
            <Text style={styles.targetDistanceText}>of about 700</Text>
          </View>

          {/* Progress Bar (Green) */}
          <View style={styles.progressBarTrack}>
            <View style={[styles.progressBarFill, { width: '17%', backgroundColor: '#10B981' }]} />
          </View>

          {/* Status Note */}
          <Text style={styles.statusNoteGreen}>
            Plenty of life left.
          </Text>
        </TouchableOpacity>

        {/* --- DASHED BUTTON: + Add a pair --- */}
        <TouchableOpacity
          style={styles.dashedAddBtn}
          onPress={onAddPair}
          activeOpacity={0.8}
        >
          <Text style={styles.dashedAddBtnText}>+ Add a pair</Text>
        </TouchableOpacity>

        {/* --- RECENT RUNS SECTION --- */}
        <View style={styles.recentSection}>
          <Text style={styles.recentHeader}>RECENT</Text>

          {/* Run Row 1 */}
          <View style={styles.runCard}>
            <View style={styles.runRow}>
              <View style={styles.crewLogoCircle}>
                <Text style={styles.crewLogoLetter}>SC</Text>
              </View>
              <View style={styles.runInfoCol}>
                <Text style={styles.runTitleText}>Sunday Sunrise 10K</Text>
                <Text style={styles.runMetaText}>Sun, 12 Oct · Blue daily trainers</Text>
              </View>
              <Text style={styles.runKmText}>+10 km</Text>
            </View>
          </View>

          {/* Run Row 2 */}
          <View style={styles.runCard}>
            <View style={styles.runRow}>
              <View style={styles.crewLogoCircle}>
                <Text style={styles.crewLogoLetter}>SC</Text>
              </View>
              <View style={styles.runInfoCol}>
                <Text style={styles.runTitleText}>Ridge Trek 12K</Text>
                <Text style={styles.runMetaText}>Sun, 28 Sep · Trail pair</Text>
              </View>
              <Text style={styles.runKmText}>+12 km</Text>
            </View>
          </View>
        </View>

        {/* Board 9 Quick Switcher Strip */}
        <View style={styles.boardSwitcherSection}>
          <Text style={styles.boardSwitcherHeader}>BOARD 9 · SWITCH SCREEN</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.boardSwitcherScroll}>
            {[
              { id: '70_you_tab', label: '70 You' },
              { id: '71_shoe_locker', label: '71 Locker' },
              { id: '72_add_pair', label: '72 Add Pair' },
              { id: '73_after_session_prompt', label: '73 Prompt' },
              { id: '74_shoe_health', label: '74 Health' },
              { id: '75_edit_profile', label: '75 Edit' },
              { id: '76_logout', label: '76 Logout' },
              { id: '77_delete_account', label: '77 Delete' },
            ].map(btn => (
              <TouchableOpacity
                key={btn.id}
                style={[
                  styles.boardChip,
                  btn.id === '71_shoe_locker' && styles.boardChipActive,
                ]}
                onPress={() => onNavigateBoard9Screen && onNavigateBoard9Screen(btn.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.boardChipText,
                    btn.id === '71_shoe_locker' && styles.boardChipTextActive,
                  ]}
                >
                  {btn.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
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
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 14 : 18,
    paddingBottom: 110,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  titleCream: {
    fontFamily: 'Anton',
    fontSize: 28,
    color: '#FFF2DC',
    letterSpacing: 0.5,
  },
  titleOrange: {
    fontFamily: 'Anton',
    fontSize: 28,
    color: '#FF6B00',
    letterSpacing: 0.5,
  },
  subtitleText: {
    fontFamily: 'Archivo',
    fontSize: 12,
    color: '#E6A23C',
    fontWeight: '700',
    lineHeight: 17,
    marginBottom: 18,
  },

  /* Shoe Cards */
  shoeCard: {
    backgroundColor: '#FFF2DC',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sneakerBox: {
    width: 52,
    height: 34,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  cardTitleCol: {
    flex: 1,
  },
  shoeNameText: {
    fontFamily: 'Anton',
    fontSize: 17,
    color: '#08090C',
    letterSpacing: 0.4,
  },
  pillBadge: {
    backgroundColor: '#08090C',
    borderRadius: 10,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    marginTop: 4,
  },
  pillBadgeText: {
    fontFamily: 'Anton',
    fontSize: 9,
    color: '#FFF2DC',
    letterSpacing: 0.5,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 6,
  },
  mainDistanceNumber: {
    fontFamily: 'Anton',
    fontSize: 26,
    color: '#08090C',
    letterSpacing: 0.4,
  },
  targetDistanceText: {
    fontFamily: 'Archivo',
    fontSize: 11,
    color: '#64748B',
    fontWeight: '700',
  },
  progressBarTrack: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  statusNoteOrange: {
    fontFamily: 'Archivo',
    fontSize: 11,
    color: '#FF6B00',
    fontWeight: '700',
  },
  statusNoteGreen: {
    fontFamily: 'Archivo',
    fontSize: 11,
    color: '#10B981',
    fontWeight: '700',
  },

  /* Dashed Add Pair Button */
  dashedAddBtn: {
    borderWidth: 1.5,
    borderColor: '#FFF2DC',
    borderStyle: 'dashed',
    borderRadius: 22,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 4,
  },
  dashedAddBtnText: {
    fontFamily: 'Archivo',
    fontSize: 13,
    color: '#FFF2DC',
    fontWeight: '700',
  },

  /* Recent Section */
  recentSection: {
    marginBottom: 16,
  },
  recentHeader: {
    fontFamily: 'Anton',
    fontSize: 12,
    color: '#FFF2DC',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  runCard: {
    backgroundColor: '#FFF2DC',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 8,
  },
  runRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  crewLogoCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#08090C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  crewLogoLetter: {
    fontFamily: 'Anton',
    fontSize: 11,
    color: '#FF6B00',
  },
  runInfoCol: {
    flex: 1,
  },
  runTitleText: {
    fontFamily: 'Archivo',
    fontSize: 13,
    fontWeight: '800',
    color: '#08090C',
  },
  runMetaText: {
    fontFamily: 'Archivo',
    fontSize: 10.5,
    color: '#64748B',
    fontWeight: '600',
    marginTop: 1,
  },
  runKmText: {
    fontFamily: 'Anton',
    fontSize: 15,
    color: '#08090C',
    letterSpacing: 0.3,
  },

  /* Board Switcher */
  boardSwitcherSection: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#1E232F',
  },
  boardSwitcherHeader: {
    fontFamily: 'Anton',
    fontSize: 11,
    color: '#64748B',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  boardSwitcherScroll: {
    gap: 6,
    paddingBottom: 6,
  },
  boardChip: {
    backgroundColor: '#181B22',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2C3242',
  },
  boardChipActive: {
    backgroundColor: '#FF6B00',
    borderColor: '#FF6B00',
  },
  boardChipText: {
    fontFamily: 'Archivo',
    fontSize: 11,
    fontWeight: '700',
    color: '#CBD5E1',
  },
  boardChipTextActive: {
    color: '#FFF2DC',
  },
});
