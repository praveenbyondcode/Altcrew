import React from 'react';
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
import { SawtoothRibbonSticker } from '../../components/common/AltCrewGraphics';

export interface Screen47EventCancelledProps {
  event?: AltEvent;
  refundAmount?: number;
  paymentMethod?: string;
  utrRef?: string;
  onBack: () => void;
  onSeeNextEvent: () => void;
  onFindAnotherEvent: () => void;
}

export const Screen47EventCancelled: React.FC<Screen47EventCancelledProps> = ({
  event,
  refundAmount = 299,
  paymentMethod = 'Google Pay UPI',
  utrRef = '41144081078',
  onBack,
  onSeeNextEvent,
  onFindAnotherEvent,
}) => {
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
        {/* Pink Sawtooth Ribbon: CANCELLED */}
        <View style={styles.ribbonWrap}>
          <SawtoothRibbonSticker
            text="CANCELLED"
            color="#FFA1B2"
            textColor={colors.black}
            width={120}
            height={26}
            fontSize={11}
            rotation="-3deg"
          />
        </View>

        {/* Display Title: SUNDAY SUNRISE 10K IS OFF */}
        <Text style={styles.displayHeadline}>
          SUNDAY SUNRISE{'\n'}
          10K IS <Text style={{ color: colors.orange }}>OFF</Text>
        </Text>

        {/* Host cancellation quote note */}
        <Text style={styles.hostNoticeSub}>
          Stride Collective cancelled it: “Heavy rain warning for Sunday morning. Safety call. Next week promises!”
        </Text>

        {/* Cream Refund Details Card */}
        <View style={styles.creamRefundCard}>
          <Text style={styles.refundCardLabel}>YOUR REFUND</Text>
          <Text style={styles.refundAmountText}>₹{refundAmount}</Text>

          <View style={styles.refundDivider} />

          <View style={styles.refundRow}>
            <Text style={styles.refundRowLabel}>Going back to</Text>
            <Text style={styles.refundRowVal}>{paymentMethod}</Text>
          </View>

          <View style={styles.refundRow}>
            <Text style={styles.refundRowLabel}>UTR Ref</Text>
            <Text style={styles.refundRowVal}>{utrRef}</Text>
          </View>

          <View style={styles.refundRow}>
            <Text style={styles.refundRowLabel}>Lands in</Text>
            <Text style={styles.refundRowVal}>3 to 7 days</Text>
          </View>

          <View style={styles.refundDivider} />

          <Text style={styles.refundFooterNotice}>
            Nothing to do. It happens on its own.
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          onPress={onSeeNextEvent}
          style={styles.creamPillBtn}
          activeOpacity={0.85}
        >
          <Text style={styles.creamPillBtnText}>SEE THE CREW'S NEXT EVENT  →</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onFindAnotherEvent}
          style={styles.findAnotherTouch}
          activeOpacity={0.7}
        >
          <Text style={styles.findAnotherText}>Find another event</Text>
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
  ribbonWrap: {
    alignItems: 'flex-start',
    marginTop: 4,
    marginBottom: 8,
  },
  displayHeadline: {
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.2,
    marginBottom: 12,
  },
  hostNoticeSub: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: '#999999',
    marginBottom: 24,
  },

  /* Cream Refund Card */
  creamRefundCard: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    padding: 18,
  },
  refundCardLabel: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: '#666666',
    letterSpacing: 0.5,
  },
  refundAmountText: {
    fontFamily: fonts.display,
    fontSize: 38,
    color: colors.black,
    letterSpacing: 0.5,
    marginVertical: 4,
  },
  refundDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
    marginVertical: 8,
  },
  refundRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  refundRowLabel: {
    fontFamily: fonts.text400,
    fontSize: 12.5,
    color: '#666666',
  },
  refundRowVal: {
    fontFamily: fonts.text700,
    fontSize: 13,
    color: colors.black,
  },
  refundFooterNotice: {
    fontFamily: fonts.text500,
    fontSize: 11.5,
    color: '#777777',
    marginTop: 2,
  },

  /* Bottom Actions */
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
  findAnotherTouch: {
    alignSelf: 'center',
    paddingVertical: 4,
  },
  findAnotherText: {
    fontFamily: fonts.text500,
    fontSize: 12,
    color: '#888888',
    textDecorationLine: 'underline',
  },
});
