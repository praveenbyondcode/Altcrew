import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AltEvent, Ticket } from '../../types';
import { colors, fonts, radius, spacing } from '../../theme/headliner';

export interface Screen48CancelRefundProps {
  ticket?: Ticket;
  event?: AltEvent;
  onBack: () => void;
  onCancelSuccess?: (ticketId: string) => void;
  onKeepTicket: () => void;
  onBackToTickets: () => void;
  onFindAnotherEvent: () => void;
  initialStep?: 'form' | 'confirmed';
}

export const Screen48CancelRefund: React.FC<Screen48CancelRefundProps> = ({
  ticket,
  event,
  onBack,
  onCancelSuccess,
  onKeepTicket,
  onBackToTickets,
  onFindAnotherEvent,
  initialStep = 'form',
}) => {
  const [step, setStep] = useState<'form' | 'confirmed'>(initialStep);
  const [selectedReason, setSelectedReason] = useState<string>("CAN'T MAKE IT");

  const ticketPrice = ticket?.price || 299;
  const ticketType = ticket?.ticketTypeName || 'General';

  const reasons = ["CAN'T MAKE IT", 'PLANS CHANGED', 'INJURED', 'OTHER'];

  const handleConfirmCancel = () => {
    if (onCancelSuccess && ticket?.id) {
      onCancelSuccess(ticket.id);
    }
    setStep('confirmed');
  };

  return (
    <View style={styles.container}>
      {step === 'form' ? (
        /* ============================================================ */
        /* SCREEN 48: CANCEL AND GET A REFUND?                          */
        /* ============================================================ */
        <View style={styles.screenInner}>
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
            {/* Display Title: CANCEL AND GET A REFUND? */}
            <Text style={styles.displayHeadline}>
              CANCEL AND GET A{'\n'}
              <Text style={{ color: colors.orange }}>REFUND?</Text>
            </Text>

            {/* Cream Refund Card */}
            <View style={styles.creamRefundCard}>
              <View style={styles.refundRow}>
                <Text style={styles.refundRowLabel}>Ticket</Text>
                <Text style={styles.refundRowVal}>{ticketType} · ₹{ticketPrice}</Text>
              </View>

              <View style={styles.refundRow}>
                <Text style={styles.refundRowLabel}>Refund</Text>
                <Text style={styles.refundRowVal}>₹{ticketPrice}, the full amount</Text>
              </View>

              <View style={styles.refundRow}>
                <Text style={styles.refundRowLabel}>Refund to card/UPI</Text>
                <Text style={styles.refundRowVal}>Netbanking / UPI</Text>
              </View>

              <View style={styles.cardDivider} />

              <Text style={styles.refundSubNotice}>
                Direct to the account it came from in 3 to 7 days.
              </Text>
            </View>

            {/* Section: WHY? OPTIONAL, HELPS US GROW */}
            <Text style={styles.sectionHeading}>WHY? OPTIONAL, HELPS US GROW</Text>
            <View style={styles.chipsRow}>
              {reasons.map((r) => {
                const isSelected = selectedReason === r;
                return (
                  <TouchableOpacity
                    key={r}
                    onPress={() => setSelectedReason(r)}
                    style={[styles.reasonChip, isSelected && styles.reasonChipSelected]}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.reasonChipText,
                        isSelected && styles.reasonChipTextSelected,
                      ]}
                    >
                      {r}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Transfer Hint Text */}
            <Text style={styles.transferHintText}>
              Just so you know: You can also pass it to a friend instead. Their waiver even auto-clears.
            </Text>
          </ScrollView>

          {/* Bottom Actions */}
          <View style={styles.bottomBar}>
            <TouchableOpacity
              onPress={handleConfirmCancel}
              style={styles.cancelTicketBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.cancelTicketBtnText}>CANCEL MY TICKET</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onKeepTicket}
              style={styles.keepTicketTouch}
              activeOpacity={0.7}
            >
              <Text style={styles.keepTicketText}>Keep my ticket</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        /* ============================================================ */
        /* SCREEN 48b: TICKET CANCELLED                                 */
        /* ============================================================ */
        <View style={styles.screenInner}>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={styles.scrollPadConfirmed}
            showsVerticalScrollIndicator={false}
          >
            {/* Big Green Circle with Black Checkmark */}
            <View style={styles.successIconWrap}>
              <View style={styles.successCircle}>
                <Ionicons name="checkmark" size={42} color={colors.black} />
              </View>
            </View>

            {/* Display Title: TICKET CANCELLED */}
            <Text style={styles.displayHeadlineCentered}>
              TICKET{'\n'}
              <Text style={{ color: colors.orange }}>CANCELLED</Text>
            </Text>

            {/* Subtext */}
            <Text style={styles.cancelledSubtext}>
              ₹{ticketPrice} is on its way back to your Google Pay UPI. It takes 3 to 7 days. Your spot went to the next person on the waitlist.
            </Text>
          </ScrollView>

          {/* Bottom Actions */}
          <View style={styles.bottomBar}>
            <TouchableOpacity
              onPress={onBackToTickets}
              style={styles.creamPillBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.creamPillBtnText}>BACK TO TICKETS  →</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onFindAnotherEvent}
              style={styles.keepTicketTouch}
              activeOpacity={0.7}
            >
              <Text style={styles.keepTicketText}>Find another event</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  screenInner: {
    flex: 1,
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
  scrollPadConfirmed: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 40,
    paddingBottom: 24,
    alignItems: 'center',
  },
  displayHeadline: {
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.2,
    marginTop: 8,
    marginBottom: 16,
  },
  displayHeadlineCentered: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 46,
    color: colors.cream,
    letterSpacing: 0.2,
    textAlign: 'center',
    marginBottom: 16,
  },
  successIconWrap: {
    alignItems: 'center',
    marginBottom: 24,
  },
  successCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelledSubtext: {
    fontFamily: fonts.text400,
    fontSize: 13.5,
    lineHeight: 19,
    color: '#999999',
    textAlign: 'center',
    paddingHorizontal: 16,
  },

  /* Cream Refund Card */
  creamRefundCard: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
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
  cardDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
    marginVertical: 8,
  },
  refundSubNotice: {
    fontFamily: fonts.text400,
    fontSize: 11.5,
    color: '#666666',
  },

  /* Reason Chips */
  sectionHeading: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: '#888888',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  reasonChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: '#333333',
    backgroundColor: 'transparent',
  },
  reasonChipSelected: {
    backgroundColor: colors.cream,
    borderColor: colors.cream,
  },
  reasonChipText: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: colors.cream,
    letterSpacing: 0.4,
  },
  reasonChipTextSelected: {
    color: colors.black,
  },
  transferHintText: {
    fontFamily: fonts.text400,
    fontSize: 12,
    lineHeight: 17,
    color: '#888888',
    paddingHorizontal: 4,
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
  cancelTicketBtn: {
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelTicketBtnText: {
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.black,
    letterSpacing: 0.5,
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
  keepTicketTouch: {
    alignSelf: 'center',
    paddingVertical: 4,
  },
  keepTicketText: {
    fontFamily: fonts.text500,
    fontSize: 12,
    color: '#888888',
    textDecorationLine: 'underline',
  },
});
