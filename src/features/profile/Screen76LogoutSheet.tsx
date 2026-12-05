import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface Screen76LogoutSheetProps {
  visible?: boolean;
  onClose?: () => void;
  onConfirmLogout?: () => void;
  isStandaloneScreen?: boolean;
  onNavigateBoard9Screen?: (screenId: string) => void;
}

export const Screen76LogoutSheet: React.FC<Screen76LogoutSheetProps> = ({
  visible = true,
  onClose,
  onConfirmLogout,
  isStandaloneScreen = false,
  onNavigateBoard9Screen,
}) => {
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

      {/* Headline: LOG OUT? */}
      <View style={styles.headlineRow}>
        <Text style={styles.titleBlack}>LOG </Text>
        <Text style={styles.titleOrange}>OUT?</Text>
      </View>

      {/* Description copy */}
      <Text style={styles.descText}>
        Your tickets stay safe. Log back in any time with your number.
      </Text>

      {/* Primary Action Button: LOG OUT */}
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={onConfirmLogout}
        activeOpacity={0.85}
      >
        <Text style={styles.logoutBtnText}>LOG OUT</Text>
      </TouchableOpacity>

      {/* Secondary Action Button: Stay logged in */}
      <TouchableOpacity
        style={styles.stayBtn}
        onPress={onClose}
        activeOpacity={0.8}
      >
        <Text style={styles.stayBtnText}>Stay logged in</Text>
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
                  btn.id === '76_logout' && styles.boardChipActive,
                ]}
                onPress={() => onNavigateBoard9Screen && onNavigateBoard9Screen(btn.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.boardChipText,
                    btn.id === '76_logout' && styles.boardChipTextActive,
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
        <View style={styles.dimmedBackdrop}>
          <Text style={styles.standaloneHint}>SCREEN 76 · LOG OUT SHEET</Text>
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
  dimmedBackdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.6,
  },
  standaloneHint: {
    fontFamily: 'Anton',
    fontSize: 16,
    color: '#64748B',
    letterSpacing: 1,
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
    paddingBottom: 32,
    alignItems: 'center',
  },
  dragHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#CBD5E1',
    marginBottom: 8,
  },
  topRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 6,
  },
  closeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#08090C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headlineRow: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  titleBlack: {
    fontFamily: 'Anton',
    fontSize: 26,
    color: '#08090C',
    letterSpacing: 0.4,
  },
  titleOrange: {
    fontFamily: 'Anton',
    fontSize: 26,
    color: '#FF6B00',
    letterSpacing: 0.4,
  },
  descText: {
    fontFamily: 'Archivo',
    fontSize: 13,
    lineHeight: 18,
    color: '#475569',
    fontWeight: '600',
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  logoutBtn: {
    width: '100%',
    backgroundColor: '#08090C',
    borderRadius: 24,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  logoutBtnText: {
    fontFamily: 'Anton',
    fontSize: 16,
    color: '#FFF2DC',
    letterSpacing: 0.8,
  },
  stayBtn: {
    width: '100%',
    backgroundColor: '#FFF2DC',
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#08090C',
    height: 46,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  stayBtnText: {
    fontFamily: 'Archivo',
    fontSize: 14,
    fontWeight: '700',
    color: '#08090C',
  },

  /* Board Switcher */
  boardSwitcherSection: {
    marginTop: 14,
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
