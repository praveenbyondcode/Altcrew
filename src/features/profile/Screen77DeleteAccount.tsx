import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Defs, LinearGradient as SvgLinearGradient, Stop, Rect } from 'react-native-svg';
import QRCode from 'react-native-qrcode-svg';
import { AltCrewIcon } from '../../components/common/AltCrewGraphics';

export interface Screen77DeleteAccountProps {
  onBack?: () => void;
  onGoToTickets?: () => void;
  onConfirmDelete?: () => void;
  onNavigateBoard9Screen?: (screenId: string) => void;
}

export const Screen77DeleteAccount: React.FC<Screen77DeleteAccountProps> = ({
  onBack,
  onGoToTickets,
  onConfirmDelete,
  onNavigateBoard9Screen,
}) => {
  const handleDeletePress = () => {
    Alert.alert(
      'Tickets Still Active',
      'You have 2 active tickets. Please cancel them or transfer them to friends before deleting your account.',
      [
        { text: 'Go to Tickets', onPress: onGoToTickets },
        {
          text: 'Force Delete Anyway',
          style: 'destructive',
          onPress: () => {
            if (onConfirmDelete) onConfirmDelete();
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={onBack}
          activeOpacity={0.8}
        >
          <Ionicons name="chevron-back" size={20} color="#08090C" />
        </TouchableOpacity>

        {/* Title: DELETE YOUR ACCOUNT? */}
        <View style={styles.headerTitleRow}>
          <Text style={styles.titleCream}>DELETE YOUR </Text>
          <Text style={styles.titleOrange}>ACCOUNT?</Text>
        </View>

        {/* Warning Subtitle */}
        <Text style={styles.warningSubtitle}>
          First, sort out your 2 upcoming tickets. Cancel them for a refund or pass them to a friend.
        </Text>

        {/* --- TICKET CARD 1: SUNDAY SUNRISE 10K --- */}
        <View style={styles.ticketCard}>
          <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
            <Defs>
              <SvgLinearGradient id="ticketGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#EC4899" />
                <Stop offset="50%" stopColor="#F97316" />
                <Stop offset="100%" stopColor="#06B6D4" />
              </SvgLinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#ticketGrad1)" rx="16" />
          </Svg>

          <View style={styles.ticketLeftCol}>
            <View style={styles.crewBadgeRow}>
              <View style={styles.orangeDot}>
                <Ionicons name="ellipse" size={8} color="#FF6B00" />
              </View>
              <Text style={styles.crewNameText}>STRIDE COLLECTIVE</Text>
            </View>
            <Text style={styles.ticketTitleText}>SUNDAY SUNRISE 10K</Text>
            <Text style={styles.ticketMetaText}>SUN, 12 OCT · 5:30 AM · GATE 2</Text>
          </View>

          {/* Perforation divider */}
          <View style={styles.ticketDivider}>
            <View style={styles.notchTop} />
            <View style={styles.dashedLine} />
            <View style={styles.notchBottom} />
          </View>

          {/* Ticket Right: QR */}
          <View style={styles.ticketRightCol}>
            <View style={styles.qrWhiteBox}>
              <QRCode value="ALTCREW-TKT-10K" size={40} color="#08090C" backgroundColor="transparent" />
            </View>
            <AltCrewIcon size={14} style={{ marginTop: 4 }} />
          </View>
        </View>

        {/* --- TICKET CARD 2: RIDGE TREK 12K --- */}
        <View style={styles.ticketCard}>
          <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
            <Defs>
              <SvgLinearGradient id="ticketGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#A855F7" />
                <Stop offset="50%" stopColor="#EC4899" />
                <Stop offset="100%" stopColor="#06B6D4" />
              </SvgLinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill="url(#ticketGrad2)" rx="16" />
          </Svg>

          <View style={styles.ticketLeftCol}>
            <View style={styles.crewBadgeRow}>
              <View style={styles.orangeDot}>
                <Ionicons name="ellipse" size={8} color="#FF6B00" />
              </View>
              <Text style={styles.crewNameText}>STRIDE COLLECTIVE</Text>
            </View>
            <Text style={styles.ticketTitleText}>RIDGE TREK 12K</Text>
            <Text style={styles.ticketMetaText}>SUN, 26 OCT · 5:00 AM</Text>
          </View>

          {/* Perforation divider */}
          <View style={styles.ticketDivider}>
            <View style={styles.notchTop} />
            <View style={styles.dashedLine} />
            <View style={styles.notchBottom} />
          </View>

          {/* Ticket Right: QR */}
          <View style={styles.ticketRightCol}>
            <View style={styles.qrWhiteBox}>
              <QRCode value="ALTCREW-TKT-12K" size={40} color="#08090C" backgroundColor="transparent" />
            </View>
            <AltCrewIcon size={14} style={{ marginTop: 4 }} />
          </View>
        </View>


        {/* Explanatory Consequence Copy */}
        <Text style={styles.consequenceText}>
          After that, deleting removes your name, number, photo and shoe locker. Photos you added to open flash albums are removed too.
        </Text>

        {/* Spacer */}
        <View style={{ flex: 1, minHeight: 30 }} />

        {/* --- PRIMARY CTA: GO TO MY TICKETS  → --- */}
        <TouchableOpacity
          style={styles.goToTicketsBtn}
          onPress={onGoToTickets}
          activeOpacity={0.85}
        >
          <Text style={styles.goToTicketsBtnText}>GO TO MY TICKETS  →</Text>
        </TouchableOpacity>

        {/* --- SECONDARY LINK: Delete my account --- */}
        <TouchableOpacity
          style={styles.deleteLink}
          onPress={handleDeletePress}
          activeOpacity={0.7}
        >
          <Text style={styles.deleteLinkText}>Delete my account</Text>
        </TouchableOpacity>

        {/* Board 9 Quick Switcher Strip */}
        <View style={styles.boardSwitcherSection}>
          <Text style={styles.boardSwitcherHeader}>BOARD 9 · SWITCH SCREEN</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.boardSwitcherScroll}>
            {[
              { id: '70_you_tab', label: '70 You' },
              { id: '71_shoe_locker', label: '71 Locker' },
              { id: '72_add_pair', label: '72 Add Pair' },
              { id: '73_after_session_prompt', label: '73 Prompt' },
              { id: '74_shoe_health', label: '74 Health' },
              { id: '75_edit_profile', label: '75 Edit' },
              { id: '76_logout', label: '76 Logout' },
              { id: '77_delete_account', label: '77 Delete' },
            ].map(btn => (
              <TouchableOpacity
                key={btn.id}
                style={[
                  styles.boardChip,
                  btn.id === '77_delete_account' && styles.boardChipActive,
                ]}
                onPress={() => onNavigateBoard9Screen && onNavigateBoard9Screen(btn.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.boardChipText,
                    btn.id === '77_delete_account' && styles.boardChipTextActive,
                  ]}
                >
                  {btn.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090C',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 14 : 18,
    paddingBottom: 110,
    flexGrow: 1,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 6,
  },
  titleCream: {
    fontFamily: 'Anton',
    fontSize: 28,
    color: '#FFF2DC',
    letterSpacing: 0.5,
  },
  titleOrange: {
    fontFamily: 'Anton',
    fontSize: 28,
    color: '#FF6B00',
    letterSpacing: 0.5,
  },
  warningSubtitle: {
    fontFamily: 'Archivo',
    fontSize: 12,
    lineHeight: 18,
    color: '#F59E0B',
    fontWeight: '700',
    marginBottom: 20,
  },

  /* Gradient Ticket Cards */
  ticketCard: {
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 14,
    overflow: 'hidden',
  },
  ticketLeftCol: {
    flex: 1,
  },
  crewBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  orangeDot: {
    marginRight: 4,
  },
  crewNameText: {
    fontFamily: 'Anton',
    fontSize: 9,
    color: '#08090C',
    letterSpacing: 0.4,
  },
  ticketTitleText: {
    fontFamily: 'Anton',
    fontSize: 16,
    color: '#08090C',
    letterSpacing: 0.4,
    marginBottom: 4,
  },
  ticketMetaText: {
    fontFamily: 'Archivo',
    fontSize: 10,
    fontWeight: '800',
    color: '#08090C',
    letterSpacing: 0.2,
  },

  /* Ticket Perforation */
  ticketDivider: {
    width: 20,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 4,
  },
  notchTop: {
    width: 14,
    height: 7,
    borderBottomLeftRadius: 7,
    borderBottomRightRadius: 7,
    backgroundColor: '#08090C',
  },
  dashedLine: {
    width: 1,
    flex: 1,
    borderWidth: 0.5,
    borderColor: 'rgba(8, 9, 12, 0.4)',
    borderStyle: 'dashed',
    marginVertical: 4,
  },
  notchBottom: {
    width: 14,
    height: 7,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    backgroundColor: '#08090C',
  },

  /* Ticket Right Column */
  ticketRightCol: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 6,
  },
  qrWhiteBox: {
    backgroundColor: '#FFF',
    padding: 4,
    borderRadius: 6,
  },

  /* Consequence Copy */
  consequenceText: {
    fontFamily: 'Archivo',
    fontSize: 11.5,
    lineHeight: 18,
    color: '#94A3B8',
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 16,
  },

  /* CTAs */
  goToTicketsBtn: {
    backgroundColor: '#FFF2DC',
    borderRadius: 24,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  goToTicketsBtnText: {
    fontFamily: 'Anton',
    fontSize: 16,
    color: '#08090C',
    letterSpacing: 0.8,
  },
  deleteLink: {
    alignSelf: 'center',
    paddingVertical: 6,
    marginBottom: 14,
  },
  deleteLinkText: {
    fontFamily: 'Archivo',
    fontSize: 12,
    color: '#EF4444',
    fontWeight: '700',
    textDecorationLine: 'underline',
  },

  /* Board Switcher */
  boardSwitcherSection: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#1E232F',
  },
  boardSwitcherHeader: {
    fontFamily: 'Anton',
    fontSize: 11,
    color: '#64748B',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  boardSwitcherScroll: {
    gap: 6,
    paddingBottom: 6,
  },
  boardChip: {
    backgroundColor: '#181B22',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2C3242',
  },
  boardChipActive: {
    backgroundColor: '#FF6B00',
    borderColor: '#FF6B00',
  },
  boardChipText: {
    fontFamily: 'Archivo',
    fontSize: 11,
    fontWeight: '700',
    color: '#CBD5E1',
  },
  boardChipTextActive: {
    color: '#FFF2DC',
  },
});
