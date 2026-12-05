import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  typography,
  radius,
} from '../../theme/headliner';

export interface HostDeleteAccountSheetProps {
  visible: boolean;
  eventName?: string;
  ticketsSold?: number;
  pendingPayout?: string;
  onClose: () => void;
  onGoToEvent?: () => void;
  onConfirmDelete?: () => void;
}

export const HostDeleteAccountSheet: React.FC<HostDeleteAccountSheetProps> = ({
  visible,
  eventName = '',
  ticketsSold = 0,
  pendingPayout = '₹0',
  onClose,
  onGoToEvent,
  onConfirmDelete,
}) => {
  const hasPendingObligations = Boolean(
    (eventName && ticketsSold > 0) ||
    (pendingPayout && pendingPayout !== '₹0' && pendingPayout !== '₹0.00')
  );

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
          {/* Top Drag Handle */}
          <View style={styles.handleBar} />

          {hasPendingObligations ? (
            <>
              {/* Header Title in 2 lines */}
              <Text style={styles.headerTitle}>
                YOU CAN'T DELETE{'\n'}YOUR ACCOUNT YET
              </Text>

              {/* Subtitle description */}
              <Text style={styles.subtitle}>
                People have paid for your events. Sort these out first so nobody loses their money.
              </Text>

              {/* Blocking reasons list */}
              <View style={styles.reasonsList}>
                {/* Reason 1: Event with sold tickets */}
                {Boolean(eventName && ticketsSold > 0) && (
                  <TouchableOpacity
                    onPress={onGoToEvent}
                    activeOpacity={0.7}
                    style={styles.reasonRow}
                    accessibilityRole="button"
                    accessibilityLabel={`${eventName}. ${ticketsSold} ticket sold. Cancel it or hand it to a co-host`}
                  >
                    <View style={styles.iconCircle}>
                      <Ionicons name="ticket-outline" size={18} color={colors.cream} />
                    </View>
                    <View style={styles.reasonTextCol}>
                      <Text style={styles.reasonTitle}>{eventName}</Text>
                      <Text style={styles.reasonSubtitle}>
                        {ticketsSold} ticket sold · Cancel it or hand it to a co-host
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={colors.black} />
                  </TouchableOpacity>
                )}

                {/* Reason 2: Pending payout */}
                {Boolean(pendingPayout && pendingPayout !== '₹0' && pendingPayout !== '₹0.00') && (
                  <View style={styles.reasonRow}>
                    <View style={styles.iconCircle}>
                      <Ionicons name="cash-outline" size={18} color={colors.cream} />
                    </View>
                    <View style={styles.reasonTextCol}>
                      <Text style={styles.reasonTitle}>{pendingPayout} waiting to be paid out</Text>
                      <Text style={styles.reasonSubtitle}>Arrives after the event</Text>
                    </View>
                  </View>
                )}
              </View>

              {/* Primary Action Button: GO TO MY EVENT */}
              {onGoToEvent && (
                <TouchableOpacity
                  onPress={onGoToEvent}
                  activeOpacity={0.85}
                  style={styles.primaryBtn}
                  accessibilityRole="button"
                  accessibilityLabel="Go to my event"
                >
                  <Text style={styles.primaryBtnText}>GO TO MY EVENT</Text>
                </TouchableOpacity>
              )}

              {/* Secondary Action Button: Close */}
              <TouchableOpacity
                onPress={onClose}
                activeOpacity={0.8}
                style={styles.closeBtn}
                accessibilityRole="button"
                accessibilityLabel="Close"
              >
                <Text style={styles.closeBtnText}>Close</Text>
              </TouchableOpacity>

              {/* Footer note */}
              <Text style={styles.footerNote}>
                With no events or money left, deleting takes one tap and a code check.
              </Text>
            </>
          ) : (
            <>
              {/* Header Title */}
              <Text style={styles.headerTitle}>
                DELETE YOUR{'\n'}ACCOUNT?
              </Text>

              {/* Subtitle description */}
              <Text style={styles.subtitle}>
                This will remove your host account and deactivate your hosted crews. This cannot be undone.
              </Text>

              {/* Confirm Delete Button */}
              <TouchableOpacity
                onPress={onConfirmDelete || onClose}
                activeOpacity={0.85}
                style={styles.primaryBtn}
                accessibilityRole="button"
                accessibilityLabel="Confirm delete account"
              >
                <Text style={styles.primaryBtnText}>DELETE MY ACCOUNT</Text>
              </TouchableOpacity>

              {/* Cancel Button */}
              <TouchableOpacity
                onPress={onClose}
                activeOpacity={0.8}
                style={styles.closeBtn}
                accessibilityRole="button"
                accessibilityLabel="Keep my account"
              >
                <Text style={styles.closeBtnText}>Keep my account</Text>
              </TouchableOpacity>

              {/* Footer note */}
              <Text style={styles.footerNote}>
                All your past hosted event data will be permanently cleared.
              </Text>
            </>
          )}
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
    paddingBottom: 28,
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
    marginBottom: 16,
  },
  headerTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 32,
    lineHeight: 34,
    color: colors.black,
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  subtitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14.5,
    lineHeight: 20,
    color: '#1A1A1A',
    marginBottom: 20,
  },
  reasonsList: {
    marginBottom: 22,
    gap: 14,
  },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  reasonTextCol: {
    flex: 1,
  },
  reasonTitle: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 15,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 2,
  },
  reasonSubtitle: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12.5,
    color: '#746D5F',
  },
  primaryBtn: {
    backgroundColor: colors.black,
    borderRadius: radius.pill,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  primaryBtnText: {
    fontFamily: typography.button.fontFamily,
    fontSize: 19,
    letterSpacing: 0.8,
    color: colors.cream,
    textTransform: 'uppercase',
  },
  closeBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.black,
    borderRadius: radius.pill,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  closeBtnText: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.black,
  },
  footerNote: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12.5,
    lineHeight: 17,
    color: '#7E7769',
    textAlign: 'center',
    paddingHorizontal: 12,
  },
});
