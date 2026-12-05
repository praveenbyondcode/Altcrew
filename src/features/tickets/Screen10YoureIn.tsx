import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  Switch,
  Linking,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AltEvent, Ticket } from '../../types';
import { useApp } from '../../store/AppContext';
import { colors, fonts, radius, spacing } from '../../theme/headliner';
import { StarburstSeal, VectorQRCode } from '../../components/common/AltCrewGraphics';

export interface Screen10YoureInProps {
  event: AltEvent;
  userName?: string;
  selectedPace?: string;
  price?: number;
  ticketId?: string;
  ticket?: Ticket;
  userPhone?: string;
  signatureSvgD?: string;
  onOpenEventChat?: () => void;
  onOpenGroupSeats?: () => void;
  onOpenPacePals?: () => void;
  onPreviewSundayMorning?: () => void;
  onDone: () => void;
  onBack?: () => void;
  onOpenWaiver?: () => void;
  onOpenProfile?: () => void;
}

export const Screen10YoureIn: React.FC<Screen10YoureInProps> = ({
  event,
  userName = 'Athlete',
  selectedPace = 'Medium',
  price = 299,
  ticketId = 'TKT-20413',
  ticket,
  onDone,
  onBack,
}) => {
  const { user } = useApp();
  const [currentView, setCurrentView] = useState<'see_you_sunday' | 'pace_pals'>('see_you_sunday');
  const [showNameInGroup, setShowNameInGroup] = useState(true);

  const eventTitle = (event?.title || 'SUNDAY SUNRISE 10K').toUpperCase();
  const venueStr = event?.meetingPoint || 'Beach Road, Gate 3';
  const dateStr = event?.dateDisplay || 'Sun 18 Oct · 5:30 to 7:30 AM';
  const resolvedTicketId = ticket?.id || ticketId;
  const paceLabel = (selectedPace || 'Medium').toUpperCase();

  return (
    <View style={styles.container}>
      {/* ============================================================ */}
      {/* SCREEN 36: SEE YOU SUNDAY                                     */}
      {/* ============================================================ */}
      {currentView === 'see_you_sunday' ? (
        <View style={styles.screenInner}>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={styles.scrollPad}
            showsVerticalScrollIndicator={false}
          >
            {/* Top Starburst Badge */}
            <View style={styles.starburstTopWrap}>
              <StarburstSeal
                size={74}
                points={20}
                color={colors.orange}
                textColor={colors.black}
                text="YOU'RE IN"
                rotation="-8deg"
              />
            </View>

            {/* Display Title: SEE YOU SUNDAY */}
            <Text style={styles.twoColorDisplayTitle}>
              SEE YOU{'\n'}
              <Text style={{ color: colors.orange }}>SUNDAY</Text>
            </Text>
            <Text style={styles.screenSubtitleMuted}>
              Ticket saved to your Tickets tab. It works offline too.
            </Text>

            {/* Holographic Iridescent Pass Card */}
            <View style={styles.holographicPassCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.holoEventHeading}>{eventTitle}</Text>
                <Text style={styles.holoMetaText}>{dateStr}</Text>
                <Text style={styles.holoMetaText}>{venueStr}</Text>
                <Text style={styles.holoPaceTag}>{paceLabel} PACE</Text>
              </View>
              <View style={styles.holoQrBox}>
                <VectorQRCode code={`ALT-${resolvedTicketId}`} size={64} />
              </View>
            </View>

            {/* Cream Actions Card */}
            <View style={styles.confirmedActionsCard}>
              {/* WhatsApp Group */}
              <TouchableOpacity
                onPress={() => {
                  const url = 'https://chat.whatsapp.com/sample-altcrew-link';
                  Linking.openURL(url).catch(() => Alert.alert('Notice', 'Unable to open WhatsApp.'));
                }}
                style={styles.confirmedActionRow}
                activeOpacity={0.75}
              >
                <Ionicons name="logo-whatsapp" size={20} color="#25D366" style={{ marginRight: 12 }} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.confirmedActionTitle}>Join the WhatsApp group</Text>
                  <Text style={styles.confirmedActionSub}>Reminders, updates and map pin</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#999999" />
              </TouchableOpacity>

              <View style={styles.cardDivider} />

              {/* Pace Group Roster -> Opens Screen 37: YOUR PACE PALS */}
              <TouchableOpacity
                onPress={() => setCurrentView('pace_pals')}
                style={styles.confirmedActionRow}
                activeOpacity={0.75}
              >
                <Ionicons name="people-outline" size={20} color={colors.black} style={{ marginRight: 12 }} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.confirmedActionTitle}>Your pace group: {selectedPace}</Text>
                  <Text style={styles.confirmedActionSub}>See who else is in your group</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#999999" />
              </TouchableOpacity>

              <View style={styles.cardDivider} />

              {/* Add to Calendar */}
              <TouchableOpacity
                onPress={() => {
                  const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                    eventTitle
                  )}&dates=20261018T000000Z/20261018T020000Z&details=${encodeURIComponent(
                    `Stride Collective ${selectedPace} group`
                  )}&location=${encodeURIComponent(venueStr)}`;
                  Linking.openURL(googleUrl);
                }}
                style={styles.confirmedActionRow}
                activeOpacity={0.75}
              >
                <Ionicons name="calendar-outline" size={20} color={colors.black} style={{ marginRight: 12 }} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.confirmedActionTitle}>Add to calendar</Text>
                  <Text style={styles.confirmedActionSub}>Download meeting invite</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#999999" />
              </TouchableOpacity>
            </View>
          </ScrollView>

          {/* Bottom Actions */}
          <View style={styles.bottomBarConfirmed}>
            <TouchableOpacity
              onPress={onDone}
              style={styles.fullPillCreamBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.fullPillCreamBtnText}>VIEW TICKET  →</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onBack || onDone}
              style={{ marginTop: 10, alignSelf: 'center' }}
            >
              <Text style={styles.backToDiscoverText}>Back to Discover</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        /* ============================================================ */
        /* SCREEN 37: YOUR PACE PALS                                    */
        /* ============================================================ */
        <View style={styles.screenInner}>
          <View style={styles.topHeaderSimple}>
            <TouchableOpacity
              onPress={() => setCurrentView('see_you_sunday')}
              style={styles.circleBtn}
              activeOpacity={0.8}
            >
              <Ionicons name="chevron-back" size={20} color={colors.cream} />
            </TouchableOpacity>
            <Text style={styles.topMiniLabel}>{paceLabel} PACE</Text>
          </View>

          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={styles.scrollPad}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.twoColorDisplayTitle}>
              YOUR <Text style={{ color: colors.orange }}>PACE PALS</Text>
            </Text>
            <Text style={styles.screenSubtitleMuted}>
              You won't be the only one here. Say hi at Gate 3.
            </Text>

            {/* Privacy Toggle Card */}
            <View style={styles.privacyToggleCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.privacyToggleHeading}>Show my name</Text>
                <Text style={styles.privacyToggleSubtext}>Others in your pace group can see your name</Text>
              </View>
              <Switch
                value={showNameInGroup}
                onValueChange={setShowNameInGroup}
                trackColor={{ false: '#333333', true: colors.orange }}
                thumbColor="#FFFFFF"
              />
            </View>

            {/* Pace Group Roster List */}
            <View style={styles.creamRosterCard}>
              {[
                { name: 'Arjun', color: '#F26B1D' },
                { name: 'Priya', color: '#38BDF8' },
                { name: 'Ram', color: '#2DB56A' },
                { name: 'Sneha', color: '#F7A3B5' },
                { name: 'Karthik', color: '#A855F7' },
                { name: 'Ana', color: '#EAB308' },
                { name: `YOU (${userName || user?.name || 'Priya'})`, color: colors.orange, isYou: true },
              ].map((member, idx) => (
                <View key={`pal-${idx}`} style={styles.rosterMemberRow}>
                  <View style={[styles.palAvatarDot, { backgroundColor: member.color }]}>
                    <Text style={styles.palAvatarInitial}>{member.name.charAt(0)}</Text>
                  </View>
                  <Text style={[styles.palMemberName, member.isYou && { fontWeight: '800' }]}>
                    {member.name}
                  </Text>
                </View>
              ))}
            </View>

            <Text style={styles.pacePalsDisclaimer}>
              Your name is shown to everyone in this pace group. Only first names, never contacts.
            </Text>
          </ScrollView>

          <View style={styles.bottomBarSingle}>
            <TouchableOpacity
              onPress={onDone}
              style={styles.fullPillCreamBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.fullPillCreamBtnText}>OPEN MY TICKET  →</Text>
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
  scrollPad: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },

  /* Navigation Headers */
  topHeaderSimple: {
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
    backgroundColor: '#1C1C1E',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  topMiniLabel: {
    fontFamily: fonts.display,
    fontSize: 13,
    color: colors.mutedOnBlack,
    letterSpacing: 0.5,
  },

  /* Titles */
  twoColorDisplayTitle: {
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.2,
    marginTop: 8,
    marginBottom: 6,
  },
  screenSubtitleMuted: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: '#999999',
    marginBottom: 16,
  },
  starburstTopWrap: {
    alignItems: 'flex-end',
    marginTop: Platform.OS === 'ios' ? 36 : 10,
    marginBottom: -26,
    zIndex: 10,
  },

  /* Holographic Pass Card */
  holographicPassCard: {
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    backgroundColor: '#FF739D',
    borderWidth: 1.5,
    borderColor: '#FFA5C2',
  },
  holoEventHeading: {
    fontFamily: fonts.display,
    fontSize: 22,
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
    fontSize: 13,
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

  /* Confirmed Actions Card */
  confirmedActionsCard: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    padding: 14,
    marginBottom: 16,
  },
  confirmedActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  confirmedActionTitle: {
    fontFamily: fonts.text700,
    fontSize: 14,
    color: colors.black,
    marginBottom: 2,
  },
  confirmedActionSub: {
    fontFamily: fonts.text400,
    fontSize: 11,
    color: '#777777',
  },
  cardDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
    marginVertical: 4,
  },

  /* Privacy Toggle */
  privacyToggleCard: {
    backgroundColor: '#141416',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#222224',
  },
  privacyToggleHeading: {
    fontFamily: fonts.text600,
    fontSize: 14,
    color: colors.cream,
    marginBottom: 2,
  },
  privacyToggleSubtext: {
    fontFamily: fonts.text400,
    fontSize: 11,
    color: '#888888',
  },

  /* Roster Card */
  creamRosterCard: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    padding: 14,
    marginBottom: 12,
  },
  rosterMemberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  palAvatarDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  palAvatarInitial: {
    fontFamily: fonts.display,
    fontSize: 13,
    color: '#FFFFFF',
  },
  palMemberName: {
    fontFamily: fonts.text500,
    fontSize: 14,
    color: colors.black,
  },
  pacePalsDisclaimer: {
    fontFamily: fonts.text400,
    fontSize: 11,
    lineHeight: 16,
    color: '#777777',
    marginBottom: 20,
    paddingHorizontal: 4,
  },

  /* Bottom Actions */
  bottomBarConfirmed: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 28 : 16,
    backgroundColor: colors.black,
  },
  bottomBarSingle: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 28 : 16,
    backgroundColor: colors.black,
    borderTopWidth: 1,
    borderTopColor: '#1C1C1E',
  },
  fullPillCreamBtn: {
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullPillCreamBtnText: {
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.black,
    letterSpacing: 0.5,
  },
  backToDiscoverText: {
    fontFamily: fonts.text600,
    fontSize: 12,
    color: '#999999',
    textDecorationLine: 'underline',
  },
});
