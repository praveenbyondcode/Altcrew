import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AltEvent, Ticket } from '../../types';
import { colors, fonts, radius, spacing } from '../../theme/headliner';

export interface Screen49PassItOnProps {
  ticket?: Ticket;
  event?: AltEvent;
  onBack: () => void;
  onTransferSuccess?: (friendData: { name: string; phone: string }) => void;
  onKeepTicket: () => void;
  onDone: () => void;
  onCancelTransfer?: () => void;
  initialStep?: 'form' | 'sent';
}

export const Screen49PassItOn: React.FC<Screen49PassItOnProps> = ({
  ticket,
  event,
  onBack,
  onTransferSuccess,
  onKeepTicket,
  onDone,
  onCancelTransfer,
  initialStep = 'form',
}) => {
  const [step, setStep] = useState<'form' | 'sent'>(initialStep);
  const [friendName, setFriendName] = useState('Kabir');
  const [friendPhone, setFriendPhone] = useState('+91 99000 12345');
  const [policyAgreed, setPolicyAgreed] = useState(true);

  const handleSendTicket = () => {
    if (!friendName.trim()) {
      Alert.alert('Notice', "Please enter your friend's name.");
      return;
    }
    if (!policyAgreed) {
      Alert.alert('Notice', 'Please confirm the ticket transfer terms.');
      return;
    }

    if (onTransferSuccess) {
      onTransferSuccess({ name: friendName, phone: friendPhone });
    }
    setStep('sent');
  };

  const handleCancelTransfer = () => {
    Alert.alert(
      'Cancel Transfer',
      `Take back your pass from ${friendName}? The transfer link will be deactivated immediately.`,
      [
        { text: 'Keep Waiting', style: 'cancel' },
        {
          text: 'Take Back Ticket',
          style: 'destructive',
          onPress: () => {
            if (onCancelTransfer) onCancelTransfer();
            else onDone();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {step === 'form' ? (
        /* ============================================================ */
        /* SCREEN 49: PASS IT ON                                        */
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
            {/* Display Title: PASS IT ON */}
            <Text style={styles.displayHeadline}>
              PASS IT <Text style={{ color: colors.orange }}>ON</Text>
            </Text>

            <Text style={styles.subtext}>
              Your ticket moves to them. They pick a pace group and sign the waiver.
            </Text>

            {/* Input 1: Friend's Name */}
            <Text style={styles.inputFieldLabel}>YOUR FRIEND'S NAME</Text>
            <TextInput
              style={styles.textInputBox}
              value={friendName}
              onChangeText={setFriendName}
              placeholder="e.g. Kabir"
              placeholderTextColor="#888888"
            />

            {/* Input 2: Friend's Phone */}
            <Text style={styles.inputFieldLabel}>THEIR WHATSAPP NUMBER</Text>
            <TextInput
              style={styles.textInputBox}
              value={friendPhone}
              onChangeText={setFriendPhone}
              placeholder="+91 99000 12345"
              placeholderTextColor="#888888"
              keyboardType="phone-pad"
            />

            {/* Checkbox Notice Card with Orange Border */}
            <TouchableOpacity
              onPress={() => setPolicyAgreed(!policyAgreed)}
              style={styles.noticeCard}
              activeOpacity={0.85}
            >
              <View style={[styles.checkboxSquare, policyAgreed && styles.checkboxSquareActive]}>
                {policyAgreed && <Ionicons name="checkmark" size={16} color={colors.black} />}
              </View>
              <Text style={styles.noticeText}>
                Once {friendName || 'Kabir'} accepts, your QR code stops working. No money changes hands through altcrew.
              </Text>
            </TouchableOpacity>
          </ScrollView>

          {/* Bottom Actions */}
          <View style={styles.bottomBar}>
            <TouchableOpacity
              onPress={handleSendTicket}
              style={[
                styles.creamPillBtn,
                !policyAgreed && { opacity: 0.6 },
              ]}
              activeOpacity={0.85}
            >
              <Text style={styles.creamPillBtnText}>
                SEND TICKET TO {(friendName || 'KABIR').toUpperCase()}  →
              </Text>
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
        /* SCREEN 49b: SENT TO KABIR                                    */
        /* ============================================================ */
        <View style={styles.screenInner}>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={styles.scrollPadSent}
            showsVerticalScrollIndicator={false}
          >
            {/* Big Cream Circle with Black Right Arrow */}
            <View style={styles.sentIconWrap}>
              <View style={styles.sentCircle}>
                <Ionicons name="arrow-forward" size={38} color={colors.black} />
              </View>
            </View>

            {/* Display Title: SENT TO KABIR */}
            <Text style={styles.displayHeadlineCentered}>
              SENT TO{'\n'}
              <Text style={{ color: colors.orange }}>{(friendName || 'KABIR').toUpperCase()}</Text>
            </Text>

            <Text style={styles.sentSubtext}>
              He has a WhatsApp link. Until he accepts, the ticket is still yours and you can take it back.
            </Text>

            {/* Cream Status Card */}
            <View style={styles.creamStatusCard}>
              <View style={styles.statusRow}>
                <Text style={styles.statusLabel}>Status</Text>
                <Text style={styles.statusVal}>Waiting for {friendName || 'Kabir'}</Text>
              </View>

              <View style={styles.cardDivider} />

              <View style={styles.statusRow}>
                <Text style={styles.statusLabel}>Sent</Text>
                <Text style={styles.statusVal}>14:24 Sun, 11:42 AM</Text>
              </View>
            </View>
          </ScrollView>

          {/* Bottom Actions */}
          <View style={styles.bottomBar}>
            <TouchableOpacity
              onPress={onDone}
              style={styles.creamPillBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.creamPillBtnText}>DONE  →</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleCancelTransfer}
              style={styles.keepTicketTouch}
              activeOpacity={0.7}
            >
              <Text style={styles.cancelTransferText}>Cancel transfer</Text>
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
  scrollPadSent: {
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
    marginBottom: 8,
  },
  displayHeadlineCentered: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 46,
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
    marginBottom: 20,
  },
  inputFieldLabel: {
    fontFamily: fonts.display,
    fontSize: 11,
    color: '#888888',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  textInputBox: {
    backgroundColor: colors.cream,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontFamily: fonts.text600,
    fontSize: 14,
    color: colors.black,
    marginBottom: 16,
  },

  /* Notice Card */
  noticeCard: {
    backgroundColor: '#141416',
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: colors.orange,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 6,
  },
  checkboxSquare: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#666666',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  checkboxSquareActive: {
    backgroundColor: colors.orange,
    borderColor: colors.orange,
  },
  noticeText: {
    fontFamily: fonts.text400,
    fontSize: 12,
    lineHeight: 17,
    color: colors.cream,
    flex: 1,
  },

  /* Sent State */
  sentIconWrap: {
    alignItems: 'center',
    marginBottom: 24,
  },
  sentCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sentSubtext: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: '#999999',
    textAlign: 'center',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  creamStatusCard: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    padding: 16,
    width: '100%',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  statusLabel: {
    fontFamily: fonts.text400,
    fontSize: 12.5,
    color: '#666666',
  },
  statusVal: {
    fontFamily: fonts.text700,
    fontSize: 13,
    color: colors.black,
  },
  cardDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
    marginVertical: 4,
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
  cancelTransferText: {
    fontFamily: fonts.text600,
    fontSize: 12.5,
    color: '#E0362C',
    textDecorationLine: 'underline',
  },
});
