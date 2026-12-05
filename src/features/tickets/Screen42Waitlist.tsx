import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AltEvent } from '../../types';
import { colors, fonts, radius, spacing } from '../../theme/headliner';

export interface Screen42WaitlistProps {
  event?: AltEvent;
  queuePosition?: number;
  onBack: () => void;
  onBackToDiscover: () => void;
  onLeaveWaitlist?: () => void;
}

export const Screen42Waitlist: React.FC<Screen42WaitlistProps> = ({
  event,
  queuePosition = 7,
  onBack,
  onBackToDiscover,
  onLeaveWaitlist,
}) => {
  const eventTitle = event?.title || 'Sunday Sunrise 10K';

  const handleLeaveWaitlist = () => {
    Alert.alert(
      'Leave Waitlist',
      'Are you sure you want to give up your spot in line?',
      [
        { text: 'Keep My Spot', style: 'cancel' },
        {
          text: 'Leave',
          style: 'destructive',
          onPress: () => {
            if (onLeaveWaitlist) onLeaveWaitlist();
            else onBackToDiscover();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity onPress={onBack} style={styles.circleBtn} activeOpacity={0.8}>
          <Ionicons name="chevron-back" size={20} color={colors.black} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollPad}
        showsVerticalScrollIndicator={false}
      >
        {/* Angled Orange Tape Sticker: NO. 7 IN LINE */}
        <View style={styles.stickerWrap}>
          <View style={styles.orangeTapeSticker}>
            <Text style={styles.orangeTapeStickerText}>NO. {queuePosition} IN LINE</Text>
          </View>
        </View>

        {/* Display Title: YOU'RE ON THE WAITLIST */}
        <Text style={styles.displayHeadline}>
          YOU'RE ON THE{'\n'}
          <Text style={{ color: colors.orange }}>WAITLIST</Text>
        </Text>

        {/* Subtext */}
        <Text style={styles.subtext}>
          If someone cancels their ticket, we hold the spot for you for 4 hours and text you. You pay only then. No spot, no charge.
        </Text>

        {/* Cream Summary Card */}
        <View style={styles.creamSummaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Event</Text>
            <Text style={styles.summaryValue}>{eventTitle}</Text>
          </View>

          <View style={styles.cardDivider} />

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Spots open so far</Text>
            <Text style={styles.summaryValue}>0</Text>
          </View>

          <View style={styles.cardDivider} />

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Waitlist closes</Text>
            <Text style={styles.summaryValue}>Sun 3:30 AM</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          onPress={onBackToDiscover}
          style={styles.creamPillBtn}
          activeOpacity={0.85}
        >
          <Text style={styles.creamPillBtnText}>BACK TO DISCOVER  →</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleLeaveWaitlist}
          style={styles.leaveWaitlistTouch}
          activeOpacity={0.7}
        >
          <Text style={styles.leaveWaitlistText}>Leave the waitlist</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.gutter,
    paddingTop: Platform.OS === 'ios' ? 44 : 14,
    paddingBottom: 8,
  },
  circleBtn: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollPad: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },
  stickerWrap: {
    alignItems: 'flex-end',
    marginTop: 4,
    marginBottom: -10,
    zIndex: 10,
  },
  orangeTapeSticker: {
    backgroundColor: colors.orange,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 3,
    transform: [{ rotate: '4deg' }],
  },
  orangeTapeStickerText: {
    fontFamily: fonts.display,
    fontSize: 13,
    color: colors.black,
    letterSpacing: 0.5,
  },
  displayHeadline: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 46,
    color: colors.cream,
    letterSpacing: 0.2,
    marginTop: 12,
    marginBottom: 12,
  },
  subtext: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: '#999999',
    marginBottom: 24,
  },
  creamSummaryCard: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    padding: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  summaryLabel: {
    fontFamily: fonts.text400,
    fontSize: 13,
    color: '#666666',
  },
  summaryValue: {
    fontFamily: fonts.text700,
    fontSize: 14,
    color: colors.black,
  },
  cardDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  bottomBar: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 28 : 16,
    backgroundColor: colors.black,
    borderTopWidth: 1,
    borderTopColor: '#1C1C1E',
    gap: 12,
  },
  creamPillBtn: {
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  creamPillBtnText: {
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.black,
    letterSpacing: 0.5,
  },
  leaveWaitlistTouch: {
    alignSelf: 'center',
    paddingVertical: 4,
  },
  leaveWaitlistText: {
    fontFamily: fonts.text600,
    fontSize: 12.5,
    color: '#E0362C',
    textDecorationLine: 'underline',
  },
});
