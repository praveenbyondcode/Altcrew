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
  borders,
} from '../../theme/headliner';

export interface HostCreateSheetProps {
  visible: boolean;
  onClose: () => void;
  onCreateEvent: () => void;
  onCreateMembership: () => void;
  onBroadcast: () => void;
  onAddCoHost: () => void;
  onCreateAnotherCrew: () => void;
}

export const HostCreateSheet: React.FC<HostCreateSheetProps> = ({
  visible,
  onClose,
  onCreateEvent,
  onCreateMembership,
  onBroadcast,
  onAddCoHost,
  onCreateAnotherCrew,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.sheetContainer} onPress={(e) => e.stopPropagation()}>
          {/* Drag Handle */}
          <View style={styles.handleBar} />

          {/* Header Row */}
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.headerTitle}>WHAT DO YOU</Text>
              <Text style={styles.headerTitle}>WANT TO CREATE?</Text>
            </View>

            <TouchableOpacity
              onPress={onClose}
              style={styles.closeBtn}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Close create sheet"
            >
              <Ionicons name="close" size={20} color={colors.cream} />
            </TouchableOpacity>
          </View>

          {/* Two Big Action Cards */}
          <View style={styles.cardsRow}>
            {/* 1. EVENT Card (Black) */}
            <TouchableOpacity
              onPress={() => {
                onClose();
                onCreateEvent();
              }}
              activeOpacity={0.85}
              style={styles.eventCard}
            >
              <View style={styles.eventIconBox}>
                <Ionicons name="image" size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.eventCardTitle}>EVENT</Text>
              <Text style={styles.eventCardSub}>
                Run, ride, trek, yoga. Free or paid.
              </Text>
            </TouchableOpacity>

            {/* 2. MEMBERSHIP Card (Cream) */}
            <TouchableOpacity
              onPress={() => {
                onClose();
                onCreateMembership();
              }}
              activeOpacity={0.85}
              style={styles.membershipCard}
            >
              <View style={styles.membershipIconBox}>
                <Ionicons name="ticket" size={24} color={colors.black} />
              </View>
              <Text style={styles.membershipCardTitle}>MEMBERSHIP</Text>
              <Text style={styles.membershipCardSub}>
                A monthly plan with perks for regulars.
              </Text>
            </TouchableOpacity>
          </View>

          {/* List of 3 Actions */}
          <View style={styles.actionList}>
            {/* Broadcast */}
            <TouchableOpacity
              onPress={() => {
                onClose();
                onBroadcast();
              }}
              activeOpacity={0.8}
              style={styles.actionRow}
            >
              <View style={styles.actionIconCircle}>
                <Ionicons name="notifications" size={17} color={colors.cream} />
              </View>
              <View style={styles.actionTextCol}>
                <Text style={styles.actionTitle}>BROADCAST</Text>
                <Text style={styles.actionSub}>One message to all your members</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.black} />
            </TouchableOpacity>

            {/* Add Co-Host */}
            <TouchableOpacity
              onPress={() => {
                onClose();
                onAddCoHost();
              }}
              activeOpacity={0.8}
              style={styles.actionRow}
            >
              <View style={styles.actionIconCircle}>
                <Ionicons name="person" size={17} color={colors.cream} />
              </View>
              <View style={styles.actionTextCol}>
                <Text style={styles.actionTitle}>ADD A CO-HOST</Text>
                <Text style={styles.actionSub}>Let someone help run your events</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.black} />
            </TouchableOpacity>

            {/* Create Another Crew */}
            <TouchableOpacity
              onPress={() => {
                onClose();
                onCreateAnotherCrew();
              }}
              activeOpacity={0.8}
              style={styles.actionRow}
            >
              <View style={styles.actionIconCircle}>
                <Ionicons name="compass" size={17} color={colors.cream} />
              </View>
              <View style={styles.actionTextCol}>
                <Text style={styles.actionTitle}>CREATE ANOTHER CREW</Text>
                <Text style={styles.actionSub}>Switch between crews from Home</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.black} />
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: borders.standard,
    borderLeftWidth: borders.standard,
    borderRightWidth: borders.standard,
    borderColor: colors.black,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 36,
  },
  handleBar: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#C5BBA7',
    alignSelf: 'center',
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  headerTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 26,
    lineHeight: 28,
    color: colors.black,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  eventCard: {
    flex: 1,
    backgroundColor: colors.black,
    borderRadius: radius.card,
    padding: 14,
    borderWidth: borders.standard,
    borderColor: colors.black,
  },
  eventIconBox: {
    width: 52,
    height: 52,
    borderRadius: 10,
    backgroundColor: colors.cobalt,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  eventCardTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 20,
    color: colors.cream,
    marginBottom: 4,
  },
  eventCardSub: {
    ...typography.caption,
    fontSize: 11,
    lineHeight: 15,
    color: colors.mutedOnBlack,
  },
  membershipCard: {
    flex: 1,
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    padding: 14,
    borderWidth: borders.standard,
    borderColor: colors.black,
  },
  membershipIconBox: {
    width: 52,
    height: 52,
    borderRadius: 10,
    backgroundColor: '#FF9BB2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  membershipCardTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 20,
    color: colors.black,
    marginBottom: 4,
  },
  membershipCardSub: {
    ...typography.caption,
    fontSize: 11,
    lineHeight: 15,
    color: '#555555',
  },
  actionList: {
    borderTopWidth: 1,
    borderTopColor: '#D8CEBC',
    paddingTop: 12,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  actionIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  actionTextCol: {
    flex: 1,
  },
  actionTitle: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 14,
    color: colors.black,
    letterSpacing: 0.5,
  },
  actionSub: {
    ...typography.caption,
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
});
