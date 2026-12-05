import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import {
  colors,
  typography,
  radius,
} from '../../theme/headliner';

export interface HostLogoutSheetProps {
  visible: boolean;
  onClose: () => void;
  onLogout: () => void;
}

export const HostLogoutSheet: React.FC<HostLogoutSheetProps> = ({
  visible,
  onClose,
  onLogout,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <Pressable
          style={styles.sheetContainer}
          onPress={(e) => e.stopPropagation()}
        >
          {/* Top Drag Handle Bar */}
          <View style={styles.handleBar} />

          {/* Header Title */}
          <Text style={styles.headerTitle}>LOG OUT?</Text>

          {/* Subtitle Explaining Events Continue Running */}
          <Text style={styles.subtitle}>
            Your events keep running. Log back in anytime with your phone number.
          </Text>

          {/* Primary Action Button: LOG OUT */}
          <TouchableOpacity
            onPress={onLogout}
            activeOpacity={0.85}
            style={styles.logoutBtn}
            accessibilityRole="button"
            accessibilityLabel="Log out"
          >
            <Text style={styles.logoutBtnText}>LOG OUT</Text>
          </TouchableOpacity>

          {/* Secondary Action Button: Stay logged in */}
          <TouchableOpacity
            onPress={onClose}
            activeOpacity={0.8}
            style={styles.stayLoggedInBtn}
            accessibilityRole="button"
            accessibilityLabel="Stay logged in"
          >
            <Text style={styles.stayLoggedInBtnText}>Stay logged in</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.78)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },
  handleBar: {
    width: 44,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#C5BBA7',
    alignSelf: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 34,
    lineHeight: 36,
    color: colors.black,
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14.5,
    lineHeight: 20,
    color: '#1A1A1A',
    marginBottom: 24,
  },
  logoutBtn: {
    backgroundColor: colors.black,
    borderRadius: radius.pill,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  logoutBtnText: {
    fontFamily: typography.button.fontFamily,
    fontSize: 19,
    letterSpacing: 0.8,
    color: colors.cream,
    textTransform: 'uppercase',
  },
  stayLoggedInBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.black,
    borderRadius: radius.pill,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  stayLoggedInBtnText: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.black,
  },
});
