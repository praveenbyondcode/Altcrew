import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AltEvent } from '../../types';
import { colors, fonts, radius, spacing } from '../../theme/headliner';

export interface Screen40PaymentFailedProps {
  event?: AltEvent;
  onRetry: () => void;
  onPayAnotherWay?: () => void;
  onBackToEvent: () => void;
  onClose?: () => void;
}

export const Screen40PaymentFailed: React.FC<Screen40PaymentFailedProps> = ({
  event,
  onRetry,
  onPayAnotherWay,
  onBackToEvent,
  onClose,
}) => {
  // 10-minute hold countdown timer (starts at 9:24 matching Figma screen)
  const [secondsLeft, setSecondsLeft] = useState(564); // 9 mins 24 secs

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const timerStr = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

  return (
    <View style={styles.container}>
      {/* Top Header with Close Button */}
      <View style={styles.topHeader}>
        <TouchableOpacity
          onPress={onClose || onBackToEvent}
          style={styles.circleBtn}
          activeOpacity={0.8}
        >
          <Ionicons name="close" size={20} color={colors.black} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollPad}
        showsVerticalScrollIndicator={false}
      >
        {/* Large Red Circle with Black Cross */}
        <View style={styles.errorIconWrap}>
          <View style={styles.errorCircle}>
            <Ionicons name="close" size={38} color={colors.black} />
          </View>
        </View>

        {/* Display Title: PAYMENT DIDN'T GO THROUGH */}
        <Text style={styles.displayHeadline}>
          PAYMENT DIDN'T{'\n'}
          <Text style={{ color: colors.orange }}>GO THROUGH</Text>
        </Text>

        {/* Subtext */}
        <Text style={styles.subtext}>
          No money was taken. If your bank shows a debit, it comes back on its own in 3 to 7 days.
        </Text>

        {/* Spot Holding Timer Card */}
        <View style={styles.spotHoldingCard}>
          <View style={styles.spotHoldingLeft}>
            <Ionicons name="time-outline" size={18} color={colors.cream} style={{ marginRight: 8 }} />
            <Text style={styles.spotHoldingText}>We are holding your spot for</Text>
          </View>
          <Text style={styles.timerDigits}>{timerStr}</Text>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomBar}>
        {/* Orange Pill: TRY AGAIN → */}
        <TouchableOpacity
          onPress={onRetry}
          style={styles.orangePillBtn}
          activeOpacity={0.85}
        >
          <Text style={styles.orangePillBtnText}>TRY AGAIN  →</Text>
        </TouchableOpacity>

        {/* Dark Outline Pill: Pay another way */}
        <TouchableOpacity
          onPress={onPayAnotherWay || onRetry}
          style={styles.darkOutlineBtn}
          activeOpacity={0.85}
        >
          <Text style={styles.darkOutlineBtnText}>Pay another way</Text>
        </TouchableOpacity>

        {/* Text link: Back to the event */}
        <TouchableOpacity
          onPress={onBackToEvent}
          style={styles.backLinkTouch}
          activeOpacity={0.7}
        >
          <Text style={styles.backLinkText}>Back to the event</Text>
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
    paddingTop: 16,
    paddingBottom: 24,
  },
  errorIconWrap: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  errorCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  displayHeadline: {
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.2,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtext: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: '#999999',
    textAlign: 'center',
    paddingHorizontal: 12,
    marginBottom: 28,
  },
  spotHoldingCard: {
    backgroundColor: '#141416',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2A2A2E',
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  spotHoldingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  spotHoldingText: {
    fontFamily: fonts.text500,
    fontSize: 12.5,
    color: colors.cream,
  },
  timerDigits: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: colors.orange,
    letterSpacing: 1,
  },
  bottomBar: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 28 : 16,
    backgroundColor: colors.black,
    borderTopWidth: 1,
    borderTopColor: '#1C1C1E',
    gap: 10,
  },
  orangePillBtn: {
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orangePillBtnText: {
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.black,
    letterSpacing: 0.5,
  },
  darkOutlineBtn: {
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#333333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  darkOutlineBtnText: {
    fontFamily: fonts.text600,
    fontSize: 14,
    color: colors.cream,
  },
  backLinkTouch: {
    alignSelf: 'center',
    paddingVertical: 4,
  },
  backLinkText: {
    fontFamily: fonts.text500,
    fontSize: 12,
    color: '#888888',
    textDecorationLine: 'underline',
  },
});
