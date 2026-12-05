import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
  ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { VectorSneakerGraphic } from '../../components/common/AltCrewGraphics';

export interface Screen73AfterSessionPromptProps {
  visible?: boolean;
  eventName?: string;
  checkInTime?: string;
  distanceKm?: number;
  onClose?: () => void;
  onAddKmToShoe?: (shoeId: string) => void;
  onNotToday?: () => void;
  onStopAsking?: () => void;
  isStandaloneScreen?: boolean;
  onNavigateBoard9Screen?: (screenId: string) => void;
}

export const Screen73AfterSessionPrompt: React.FC<Screen73AfterSessionPromptProps> = ({
  visible = true,
  eventName = 'Sunday Sunrise 10K',
  checkInTime = '7:11 AM',
  distanceKm = 10,
  onClose,
  onAddKmToShoe,
  onNotToday,
  onStopAsking,
  isStandaloneScreen = false,
  onNavigateBoard9Screen,
}) => {
  const [selectedShoeId, setSelectedShoeId] = useState<string>('shoe_blue');

  const handleConfirm = () => {
    if (onAddKmToShoe) {
      onAddKmToShoe(selectedShoeId);
    } else if (onClose) {
      onClose();
    }
  };

  const handleDismiss = () => {
    if (onNotToday) {
      onNotToday();
    } else if (onClose) {
      onClose();
    }
  };

  const content = (
    <View style={styles.sheetContainer}>
      {/* Drag handle */}
      <View style={styles.dragHandle} />

      {/* Top row with close button */}
      <View style={styles.topRow}>
        <View style={{ flex: 1 }} />
        <TouchableOpacity
          style={styles.closeBtn}
          onPress={onClose}
          activeOpacity={0.7}
        >
          <Ionicons name="close" size={18} color="#FFF2DC" />
        </TouchableOpacity>
      </View>

      {/* Headline: ADD TODAY'S 10 KM TO YOUR SHOES? */}
      <View style={styles.headlineBlock}>
        <Text style={styles.titleBlack}>ADD TODAY'S {distanceKm} KM TO</Text>
        <Text style={styles.titleOrange}>YOUR SHOES?</Text>
      </View>

      {/* Subtitle */}
      <Text style={styles.subtitleText}>
        {eventName}, checked in {checkInTime}.
      </Text>

      {/* --- SHOE OPTION 1: Blue daily trainers --- */}
      <TouchableOpacity
        style={[
          styles.shoeOptionCard,
          selectedShoeId === 'shoe_blue' && styles.shoeOptionCardSelected,
        ]}
        onPress={() => setSelectedShoeId('shoe_blue')}
        activeOpacity={0.8}
      >
        <View style={styles.shoeIconBox}>
          <VectorSneakerGraphic width={42} height={22} color="#08090C" soleColor="#FF6B00" />
        </View>
        <View style={styles.shoeTextCol}>
          <Text style={styles.shoeNameText}>Blue daily trainers</Text>
          <Text style={styles.shoeStatsText}>640 of 800 km</Text>
        </View>
        <View
          style={[
            styles.radioCircle,
            selectedShoeId === 'shoe_blue' && styles.radioCircleSelected,
          ]}
        >
          {selectedShoeId === 'shoe_blue' && (
            <Ionicons name="checkmark" size={14} color="#FFF2DC" />
          )}
        </View>
      </TouchableOpacity>

      {/* --- SHOE OPTION 2: Trail pair --- */}
      <TouchableOpacity
        style={[
          styles.shoeOptionCard,
          selectedShoeId === 'shoe_trail' && styles.shoeOptionCardSelected,
        ]}
        onPress={() => setSelectedShoeId('shoe_trail')}
        activeOpacity={0.8}
      >
        <View style={styles.shoeIconBox}>
          <VectorSneakerGraphic width={42} height={22} color="#08090C" soleColor="#10B981" />
        </View>
        <View style={styles.shoeTextCol}>
          <Text style={styles.shoeNameText}>Trail pair</Text>
          <Text style={styles.shoeStatsText}>120 of 700 km</Text>
        </View>
        <View
          style={[
            styles.radioCircle,
            selectedShoeId === 'shoe_trail' && styles.radioCircleSelected,
          ]}
        >
          {selectedShoeId === 'shoe_trail' && (
            <Ionicons name="checkmark" size={14} color="#FFF2DC" />
          )}
        </View>
      </TouchableOpacity>

      {/* Primary Action Button: ADD 10 KM  → */}
      <TouchableOpacity
        style={styles.addKmBtn}
        onPress={handleConfirm}
        activeOpacity={0.85}
      >
        <Text style={styles.addKmBtnText}>ADD {distanceKm} KM  →</Text>
      </TouchableOpacity>

      {/* Secondary Button: Not today */}
      <TouchableOpacity
        style={styles.notTodayBtn}
        onPress={handleDismiss}
        activeOpacity={0.8}
      >
        <Text style={styles.notTodayBtnText}>Not today</Text>
      </TouchableOpacity>

      {/* Footer link: Stop asking after runs */}
      <TouchableOpacity
        style={styles.stopAskingLink}
        onPress={onStopAsking || onClose}
        activeOpacity={0.7}
      >
        <Text style={styles.stopAskingText}>Stop asking after runs</Text>
      </TouchableOpacity>

      {/* Board 9 Quick Switcher if viewed standalone */}
      {isStandaloneScreen && (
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
                  btn.id === '73_after_session_prompt' && styles.boardChipActive,
                ]}
                onPress={() => onNavigateBoard9Screen && onNavigateBoard9Screen(btn.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.boardChipText,
                    btn.id === '73_after_session_prompt' && styles.boardChipTextActive,
                  ]}
                >
                  {btn.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );

  if (isStandaloneScreen) {
    return (
      <View style={styles.standaloneContainer}>
        {/* Mock background representing Tickets screen from Board 9 Screen 73 */}
        <View style={styles.mockTicketsBackdrop}>
          <Text style={styles.mockTicketsHeader}>TICKETS</Text>
          <View style={styles.mockTabRow}>
            <View style={styles.mockTabPill}><Text style={styles.mockTabText}>UPCOMING · 2</Text></View>
            <View style={styles.mockTabPill}><Text style={styles.mockTabText}>PAST · 3</Text></View>
          </View>
          <View style={styles.mockTicketCard}>
            <Text style={styles.mockTicketTitle}>SUNDAY SUNRISE 10K</Text>
            <Text style={styles.mockTicketMeta}>Sun, 12 Oct · Checked in 7:11 AM</Text>
            <View style={styles.mockOrangeBanner}>
              <Text style={styles.mockOrangeBannerText}>Add today's 10 km to your shoes? [YES]</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomWrapper}>{content}</View>
      </View>
    );
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback>
            <View style={styles.bottomWrapper}>{content}</View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  standaloneContainer: {
    flex: 1,
    backgroundColor: '#08090C',
    justifyContent: 'flex-end',
  },
  mockTicketsBackdrop: {
    flex: 1,
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    opacity: 0.35,
  },
  mockTicketsHeader: {
    fontFamily: 'Anton',
    fontSize: 26,
    color: '#FFF2DC',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  mockTabRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  mockTabPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: '#1E232F',
  },
  mockTabText: {
    fontFamily: 'Anton',
    fontSize: 11,
    color: '#CBD5E1',
  },
  mockTicketCard: {
    backgroundColor: '#141822',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#242938',
  },
  mockTicketTitle: {
    fontFamily: 'Anton',
    fontSize: 16,
    color: '#FFF2DC',
  },
  mockTicketMeta: {
    fontFamily: 'Archivo',
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
    marginBottom: 8,
  },
  mockOrangeBanner: {
    backgroundColor: '#FF6B00',
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  mockOrangeBannerText: {
    fontFamily: 'Anton',
    fontSize: 10,
    color: '#FFF2DC',
  },

  bottomWrapper: {
    width: '100%',
  },
  sheetContainer: {
    backgroundColor: '#FFF2DC',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 28,
  },
  dragHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#CBD5E1',
    alignSelf: 'center',
    marginBottom: 8,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 4,
  },
  closeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#08090C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headlineBlock: {
    marginBottom: 6,
  },
  titleBlack: {
    fontFamily: 'Anton',
    fontSize: 22,
    color: '#08090C',
    letterSpacing: 0.4,
    lineHeight: 26,
  },
  titleOrange: {
    fontFamily: 'Anton',
    fontSize: 22,
    color: '#FF6B00',
    letterSpacing: 0.4,
    lineHeight: 26,
  },
  subtitleText: {
    fontFamily: 'Archivo',
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
    marginBottom: 16,
  },

  /* Shoe Selection Cards */
  shoeOptionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF2DC',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  shoeOptionCardSelected: {
    borderColor: '#08090C',
    backgroundColor: '#FFF9EE',
  },
  shoeIconBox: {
    width: 44,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  shoeTextCol: {
    flex: 1,
  },
  shoeNameText: {
    fontFamily: 'Archivo',
    fontSize: 13,
    fontWeight: '800',
    color: '#08090C',
  },
  shoeStatsText: {
    fontFamily: 'Archivo',
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
    marginTop: 1,
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#94A3B8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioCircleSelected: {
    borderColor: '#FF6B00',
    backgroundColor: '#FF6B00',
  },

  /* Buttons */
  addKmBtn: {
    backgroundColor: '#08090C',
    borderRadius: 24,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 10,
  },
  addKmBtnText: {
    fontFamily: 'Anton',
    fontSize: 16,
    color: '#FFF2DC',
    letterSpacing: 0.8,
  },
  notTodayBtn: {
    backgroundColor: '#FFF2DC',
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#08090C',
    height: 46,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  notTodayBtnText: {
    fontFamily: 'Archivo',
    fontSize: 14,
    fontWeight: '700',
    color: '#08090C',
  },
  stopAskingLink: {
    alignSelf: 'center',
    paddingVertical: 4,
    marginBottom: 4,
  },
  stopAskingText: {
    fontFamily: 'Archivo',
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },

  /* Board Switcher */
  boardSwitcherSection: {
    marginTop: 12,
    width: '100%',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(8, 9, 12, 0.1)',
  },
  boardSwitcherHeader: {
    fontFamily: 'Anton',
    fontSize: 10,
    color: '#64748B',
    letterSpacing: 0.6,
    marginBottom: 6,
  },
  boardSwitcherScroll: {
    gap: 6,
  },
  boardChip: {
    backgroundColor: '#08090C',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 7,
  },
  boardChipActive: {
    backgroundColor: '#FF6B00',
  },
  boardChipText: {
    fontFamily: 'Archivo',
    fontSize: 10,
    fontWeight: '700',
    color: '#FFF2DC',
  },
  boardChipTextActive: {
    color: '#FFF2DC',
  },
});
