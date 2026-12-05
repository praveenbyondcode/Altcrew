import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  Alert,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AltEvent, Ticket } from '../../types';
import { colors, fonts, radius, spacing } from '../../theme/headliner';
import { VectorQRCode } from '../../components/common/AltCrewGraphics';

export interface Screen45MultiTicketsProps {
  event?: AltEvent;
  primaryTicket?: Ticket;
  friendName?: string;
  friendPhone?: string;
  onBack: () => void;
  onOpenMyTickets: () => void;
  onResendLink?: () => void;
}

export const Screen45MultiTickets: React.FC<Screen45MultiTicketsProps> = ({
  event,
  primaryTicket,
  friendName = 'Rahul',
  friendPhone = '+91 99667 88211',
  onBack,
  onOpenMyTickets,
  onResendLink,
}) => {
  const eventTitle = (event?.title || 'SUNDAY SUNRISE 10K').toUpperCase();
  const dateStr = event?.dateDisplay || 'Sun 18 Oct · 5:30 to 7:30 AM';
  const venueStr = event?.meetingPoint || 'Beach Road, Gate 3';

  const handleShareLink = () => {
    const text = `Hey ${friendName}, here is your pass for ${eventTitle}: https://altcrew.club/pass/${primaryTicket?.id || 'tkt_20413'}`;
    const url = `whatsapp://send?phone=${friendPhone}&text=${encodeURIComponent(text)}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Notice', `Share link copied for ${friendName}: ${text}`);
    });
  };

  return (
    <View style={styles.container}>
      {/* Top Header */}
      <View style={styles.topHeader}>
        <TouchableOpacity onPress={onBack} style={styles.circleBtn} activeOpacity={0.8}>
          <Ionicons name="chevron-back" size={20} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.topMiniLabel}>{eventTitle}</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollPad}
        showsVerticalScrollIndicator={false}
      >
        {/* Display Title: 2 TICKETS */}
        <Text style={styles.displayHeadline}>
          2 <Text style={{ color: colors.orange }}>TICKETS</Text>
        </Text>

        {/* Ticket 1: Primary Holographic Iridescent Pass */}
        <View style={styles.holographicPassCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.holoEventHeading}>{eventTitle}</Text>
            <Text style={styles.holoMetaText}>{dateStr}</Text>
            <Text style={styles.holoMetaText}>{venueStr}</Text>
            <Text style={styles.holoPaceTag}>MEDIUM PACE · YOU</Text>
          </View>
          <View style={styles.holoQrBox}>
            <VectorQRCode code={`ALT-${primaryTicket?.id || '20413'}`} size={62} />
          </View>
        </View>

        {/* Ticket 2: Friend Pass (Waiting for Sign) */}
        <View style={styles.friendTicketCard}>
          <View style={styles.friendHeaderRow}>
            <Text style={styles.friendNameHeading}>{friendName.toUpperCase()}</Text>
            <View style={styles.waitingBadge}>
              <Text style={styles.waitingBadgeText}>WAITING FOR SIGN</Text>
            </View>
          </View>

          <Text style={styles.friendNoticeText}>
            His ticket works once he signs. Link sent on WhatsApp. Resend link via chat.
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomBar}>
        {/* Dark Outline: Send link on Instagram / WhatsApp */}
        <TouchableOpacity
          onPress={handleShareLink}
          style={styles.darkOutlineBtn}
          activeOpacity={0.85}
        >
          <Ionicons name="logo-whatsapp" size={17} color={colors.cream} style={{ marginRight: 8 }} />
          <Text style={styles.darkOutlineBtnText}>Resend link to {friendName}</Text>
        </TouchableOpacity>

        {/* Cream Pill: OPEN MY TICKETS → */}
        <TouchableOpacity
          onPress={onOpenMyTickets}
          style={styles.creamPillBtn}
          activeOpacity={0.85}
        >
          <Text style={styles.creamPillBtnText}>OPEN MY TICKETS  →</Text>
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
    fontSize: 44,
    lineHeight: 46,
    color: colors.cream,
    letterSpacing: 0.2,
    marginTop: 8,
    marginBottom: 18,
  },

  /* Holographic Pass Card */
  holographicPassCard: {
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    backgroundColor: '#FF739D',
    borderWidth: 1.5,
    borderColor: '#FFA5C2',
  },
  holoEventHeading: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.black,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  holoMetaText: {
    fontFamily: fonts.text500,
    fontSize: 11,
    color: '#2A0815',
    lineHeight: 15,
  },
  holoPaceTag: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: '#750B37',
    marginTop: 6,
    letterSpacing: 0.5,
  },
  holoQrBox: {
    backgroundColor: '#FFFFFF',
    padding: 6,
    borderRadius: 12,
    marginLeft: 10,
  },

  /* Friend Ticket Card */
  friendTicketCard: {
    backgroundColor: '#141416',
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#2A2A2E',
    padding: 16,
    marginBottom: 20,
  },
  friendHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  friendNameHeading: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  waitingBadge: {
    backgroundColor: colors.orange,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  waitingBadgeText: {
    fontFamily: fonts.display,
    fontSize: 10,
    color: colors.black,
    letterSpacing: 0.5,
  },
  friendNoticeText: {
    fontFamily: fonts.text400,
    fontSize: 12,
    lineHeight: 17,
    color: '#999999',
  },

  /* Bottom Actions */
  bottomBar: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 28 : 16,
    backgroundColor: colors.black,
    borderTopWidth: 1,
    borderTopColor: '#1C1C1E',
    gap: 10,
  },
  darkOutlineBtn: {
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#333333',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  darkOutlineBtnText: {
    fontFamily: fonts.text600,
    fontSize: 14,
    color: colors.cream,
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
