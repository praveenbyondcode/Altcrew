import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AltEvent } from '../../types';
import { useApp } from '../../store/AppContext';
import { colors, fonts, radius, spacing } from '../../theme/headliner';

export interface Screen44WhoIsComingProps {
  event?: AltEvent;
  totalPrice?: number;
  ticketQuantity?: number;
  onBack: () => void;
  onContinue: (guestData: { name: string; phone: string }) => void;
}

export const Screen44WhoIsComing: React.FC<Screen44WhoIsComingProps> = ({
  event,
  totalPrice = 0,
  ticketQuantity = 2,
  onBack,
  onContinue,
}) => {
  const { user } = useApp();
  const [guestName, setGuestName] = useState('Rahul');
  const [guestPhone, setGuestPhone] = useState('+91 99667 88211');

  const handleContinue = () => {
    onContinue({ name: guestName, phone: guestPhone });
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity onPress={onBack} style={styles.circleBtn} activeOpacity={0.8}>
          <Ionicons name="chevron-back" size={20} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.topMiniLabel}>{ticketQuantity} TICKETS · ₹{totalPrice}</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollPad}
        showsVerticalScrollIndicator={false}
      >
        {/* Display Title: WHO'S COMING WITH YOU? */}
        <Text style={styles.displayHeadline}>
          WHO'S COMING{'\n'}
          <Text style={{ color: colors.orange }}>WITH YOU?</Text>
        </Text>

        {/* Card 1: TICKET 1 (Primary User) */}
        <View style={styles.primaryTicketCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.ticketNumHeading}>TICKET 1</Text>
            <Text style={styles.primaryUserName}>{user?.name || 'Priya Sharma'} (You)</Text>
          </View>
          <View style={styles.checkCircle}>
            <Ionicons name="checkmark" size={16} color={colors.black} />
          </View>
        </View>

        {/* Card 2: TICKET 2 (Guest Runner) */}
        <View style={styles.guestTicketCard}>
          <Text style={styles.guestTicketHeading}>TICKET 2</Text>

          {/* First Name Input */}
          <Text style={styles.inputFieldLabel}>FIRST NAME</Text>
          <TextInput
            style={styles.textInputBox}
            value={guestName}
            onChangeText={setGuestName}
            placeholder="e.g. Rahul"
            placeholderTextColor="#888888"
          />

          {/* WhatsApp Number Input */}
          <Text style={styles.inputFieldLabel}>WHATSAPP NUMBER</Text>
          <TextInput
            style={styles.textInputBox}
            value={guestPhone}
            onChangeText={setGuestPhone}
            placeholder="+91 99667 88211"
            placeholderTextColor="#888888"
            keyboardType="phone-pad"
          />
        </View>

        {/* Bullets */}
        <View style={styles.bulletsWrap}>
          <View style={styles.bulletRow}>
            <Ionicons name="link-outline" size={16} color={colors.orange} style={{ marginRight: 8, marginTop: 1 }} />
            <Text style={styles.bulletText}>
              {guestName || 'Rahul'} gets a WhatsApp link to pick his pace and sign his own waiver.
            </Text>
          </View>
          <View style={styles.bulletRow}>
            <Ionicons name="shield-checkmark-outline" size={16} color={colors.orange} style={{ marginRight: 8, marginTop: 1 }} />
            <Text style={styles.bulletText}>
              His ticket works once he signs. You can resend this link from your ticket.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar: CONTINUE → */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          onPress={handleContinue}
          style={styles.creamPillBtn}
          activeOpacity={0.85}
        >
          <Text style={styles.creamPillBtnText}>CONTINUE  →</Text>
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
    gap: 12,
  },
  circleBtn: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topMiniLabel: {
    fontFamily: fonts.display,
    fontSize: 13,
    color: colors.mutedOnBlack,
    letterSpacing: 0.5,
  },
  scrollPad: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },
  displayHeadline: {
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.2,
    marginTop: 8,
    marginBottom: 18,
  },

  /* Primary Ticket Card */
  primaryTicketCard: {
    backgroundColor: colors.cream,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  ticketNumHeading: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: colors.black,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  primaryUserName: {
    fontFamily: fonts.text600,
    fontSize: 13,
    color: '#333333',
  },
  checkCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(0,0,0,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Guest Ticket Card */
  guestTicketCard: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    padding: 16,
    marginBottom: 18,
  },
  guestTicketHeading: {
    fontFamily: fonts.display,
    fontSize: 16,
    color: colors.black,
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  inputFieldLabel: {
    fontFamily: fonts.display,
    fontSize: 11,
    color: '#666666',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  textInputBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(0,0,0,0.12)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontFamily: fonts.text600,
    fontSize: 14,
    color: colors.black,
    marginBottom: 12,
  },

  /* Bullets */
  bulletsWrap: {
    gap: 12,
    paddingHorizontal: 4,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bulletText: {
    fontFamily: fonts.text400,
    fontSize: 12,
    lineHeight: 17,
    color: '#999999',
    flex: 1,
  },

  /* Bottom Actions */
  bottomBar: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 28 : 16,
    backgroundColor: colors.black,
    borderTopWidth: 1,
    borderTopColor: '#1C1C1E',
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
});
