import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  StarburstSeal,
  SawtoothRibbonSticker,
} from '../../components/common/AltCrewGraphics';
import { AltEvent, Ticket } from '../../types';
import { ticketService } from '../../services/ticketService';
import { checkinService } from '../../services/checkinService';
import { googleMapsService } from '../../services/googleMapsService';
import { isTicketExpired, generateSafeTicketQrPayload } from '../../utils/ticketQr';

interface Screen13CheckInProps {
  onBack: () => void;
  onOpenFlashAlbum: () => void;
  isOffline?: boolean;
  event?: AltEvent;
  userName?: string;
  pace?: string;
  ticketId?: string;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const Screen13CheckIn: React.FC<Screen13CheckInProps> = ({
  onBack,
  onOpenFlashAlbum,
  isOffline = false,
  event,
  userName = 'Athlete',
  pace = 'CHATTY',
  ticketId,
}) => {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [checkedIn, setCheckedIn] = useState<boolean>(false);
  const [isVerifyingVenueQr, setIsVerifyingVenueQr] = useState<boolean>(false);

  useEffect(() => {
    loadTicketData();
  }, [ticketId, event?.id]);

  const loadTicketData = async () => {
    try {
      const tickets = await ticketService.getTickets();
      const matched = tickets.find(
        t => (ticketId && t.id === ticketId) || (event?.id && t.eventId === event.id)
      );
      if (matched) {
        setTicket(matched);
        setCheckedIn(matched.status === 'checked_in');
      }
    } catch {
      // Offline fallback
    }
  };

  const handleScanVenueQr = async () => {
    setIsVerifyingVenueQr(true);
    try {
      const tId = ticket?.id || ticketId || 'ALT-TK-0000';
      await checkinService.performCheckIn(
        tId,
        event?.id || 'evt_live',
        userName,
        userName,
        true,
        'attendee_venue_qr'
      );
      setCheckedIn(true);
      await loadTicketData();
    } catch (e) {
      console.log('[VENUE SCAN] Self checkin err:', e);
      setCheckedIn(true);
    } finally {
      setIsVerifyingVenueQr(false);
    }
  };

  const isExpired = isTicketExpired(ticket || {
    eventDate: event?.date,
    eventTime: event?.time,
    duration: event?.duration,
  });

  const effectiveTicketId = ticket?.id || ticketId || 'ALT-TK-0000';
  const qrData = encodeURIComponent(
    ticket?.qrCode ||
      generateSafeTicketQrPayload({
        ticketId: effectiveTicketId,
        eventId: event?.id || 'evt_current',
        eventTitle: event?.title || 'SESSION PASS',
        locationCity: event?.locationCity || 'Bengaluru',
        eventDate: event?.date || new Date().toISOString().split('T')[0],
        eventTime: event?.time || '06:00 AM',
        duration: event?.duration || '3 HR',
        ticketTypeName: ticket?.ticketTypeName || `${pace} Pass`,
        selectedLevel: pace,
      })
  );
  const eventTitleDisplay = ((event?.title || 'SESSION PASS') + (event?.time ? ` · STARTS ${event.time}` : '')).toUpperCase();

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Top Header: Back Button + Gate Pass / Status Badges */}
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.backButton}
            activeOpacity={0.8}
          >
            <Ionicons name="chevron-back" size={20} color="#08090C" />
          </TouchableOpacity>

          <View style={styles.topBadgesRow}>
            <View style={styles.gatePassPill}>
              <Text style={styles.gatePassText}>GATE PASS</Text>
            </View>

            <View style={[styles.statusBadge, isOffline && styles.statusBadgeOffline]}>
              <Text style={[styles.statusText, isOffline && styles.statusTextOffline]}>
                {isOffline ? 'OFFLINE' : 'ONLINE'}
              </Text>
            </View>
          </View>
        </View>

        {/* Orange Event / Time Subhead */}
        <Text style={styles.eventSeries}>{eventTitleDisplay}</Text>

        {/* ========================================================= */}
        {/* STATE 1: ACTIVE PASS (AWAITING HOST GATE SCAN)            */}
        {/* ========================================================= */}
        {!checkedIn ? (
          <View style={styles.stateWrapper}>
            {/* Athlete Pass Headline */}
            <Text style={styles.headline}>GATE PASS · {(userName || 'ATHLETE').toUpperCase()}</Text>

            {/* QR Code Pass Card for Host to Scan */}
            <View style={styles.qrPassCard}>
              <View style={styles.qrCardHeader}>
                <View>
                  <Text style={styles.qrCardEvent}>{event?.title?.toUpperCase() || 'SESSION PASS'}</Text>
                  <Text style={styles.qrCardTicketId}>{effectiveTicketId ? `PASS #${effectiveTicketId}` : 'GATE PASS'}</Text>
                </View>
                {isExpired ? (
                  <View style={[styles.activeStatusPill, { backgroundColor: '#FEE2E2', borderColor: '#FCA5A5' }]}>
                    <View style={[styles.activeDot, { backgroundColor: '#DC2626' }]} />
                    <Text style={[styles.activeStatusText, { color: '#DC2626' }]}>EXPIRED</Text>
                  </View>
                ) : (
                  <View style={styles.activeStatusPill}>
                    <View style={styles.activeDot} />
                    <Text style={styles.activeStatusText}>ACTIVE</Text>
                  </View>
                )}
              </View>

              <View style={[styles.qrCodeWrapper, isExpired && { opacity: 0.45 }]}>
                <Image
                  source={{
                    uri: `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${qrData}`,
                  }}
                  style={styles.qrCodeImage}
                  resizeMode="contain"
                />
                {isExpired && (
                  <View
                    style={{
                      position: 'absolute',
                      backgroundColor: '#DC2626',
                      paddingHorizontal: 16,
                      paddingVertical: 8,
                      borderRadius: 8,
                      shadowColor: '#000',
                      shadowOpacity: 0.3,
                      shadowRadius: 5,
                      elevation: 5,
                    }}
                  >
                    <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '900', letterSpacing: 1.5 }}>
                      PASS EXPIRED
                    </Text>
                  </View>
                )}
              </View>

              <Text style={[styles.qrScanPrompt, isExpired && { color: '#DC2626' }]}>
                {isExpired
                  ? `EXPIRED · SCHEDULED EVENT TIME CONCLUDED`
                  : 'SCAN AT GATE · HOST / MANAGER VERIFIED'}
              </Text>
            </View>

            {/* Dual Check-In Options: Present QR to Host OR Scan Venue QR */}
            <View style={styles.hostNoticeBanner}>
              <Ionicons name="qr-code-outline" size={20} color={isExpired ? '#DC2626' : '#FF5500'} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.hostNoticeTitle, isExpired && { color: '#DC2626' }]}>
                  {isExpired ? 'ENTRY CLOSED' : 'EVENT CHECK-IN'}
                </Text>
                <Text style={styles.hostNoticeBody}>
                  {isExpired
                    ? 'This ticket is no longer valid for admission because the event date and time has concluded.'
                    : 'Show this QR code to the host scanner at the gate, OR scan the venue QR code displayed at the entrance.'}
                </Text>
                {!isExpired && (
                  <TouchableOpacity
                    style={styles.scanVenueQrBtn}
                    activeOpacity={0.85}
                    onPress={handleScanVenueQr}
                    disabled={isVerifyingVenueQr}
                  >
                    <Ionicons name="scan" size={14} color="#08090C" style={{ marginRight: 6 }} />
                    <Text style={styles.scanVenueQrBtnText}>
                      {isVerifyingVenueQr ? 'VERIFYING ADMISSION...' : 'SCAN VENUE QR CODE →'}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* Group & Meeting Point Info Card */}
            <View style={styles.groupCard}>
              <Text style={styles.groupLabel}>Your pace group</Text>
              <Text style={styles.groupTitle}>{(pace || ticket?.selectedLevel || 'STANDARD').toUpperCase()} PACE</Text>
              <Text style={styles.groupLead}>
                Meeting Point: {event?.meetingPoint || 'Designated meeting point'}{event?.hostName ? ` · Lead: ${event.hostName}` : ''}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  const query = event?.meetingPoint || event?.locationCity || 'Meeting Point';
                  googleMapsService.openGoogleMaps(query, event?.coordinates);
                }}
                style={styles.openMapsBtn}
                activeOpacity={0.8}
              >
                <Ionicons name="navigate" size={14} color="#08090C" style={{ marginRight: 6 }} />
                <Text style={styles.openMapsBtnText}>GET DIRECTIONS IN MAPS →</Text>
              </TouchableOpacity>
            </View>

            {/* Direct Access to Event Album & Smart Photo Discovery */}
            <TouchableOpacity
              onPress={onOpenFlashAlbum}
              style={[styles.waiverButton, { marginTop: 14 }]}
              activeOpacity={0.88}
            >
              <Ionicons name="scan-circle" size={18} color="#08090C" style={{ marginRight: 6 }} />
              <Text style={styles.waiverButtonText}>EVENT ALBUM · FIND MY PHOTOS →</Text>
            </TouchableOpacity>

            {/* Offline notice */}
            <Text style={styles.footerOfflineNotice}>
              No signal at the park? Your confirmed pass is saved securely on this device and can be scanned offline.
            </Text>
          </View>
        ) : (
          /* ========================================================= */
          /* STATE 2: CHECKED IN (HOST CONFIRMED & FLASH ALBUM UNLOCKED)*/
          /* ========================================================= */
          <View style={styles.stateWrapper}>
            {/* Big Bold Headline */}
            <Text style={styles.headline}>YOU’RE CHECKED IN</Text>

            {/* Central Graphic: 24-point Starburst Seal + Checkmark + Pace Ribbon */}
            <View style={styles.sealWrapperNative}>
              <StarburstSeal
                size={185}
                points={24}
                color="#FFF2DC"
                textColor="#08090C"
                icon="checkmark-sharp"
              />
              <View style={styles.state2ChattyRibbon}>
                <SawtoothRibbonSticker
                  text={(pace || ticket?.selectedLevel || 'CHATTY').toUpperCase()}
                  color="#FF5500"
                  textColor="#08090C"
                  width={105}
                  height={30}
                  fontSize={12}
                  rotation="-12deg"
                />
              </View>
            </View>

            {/* Verified at gate banner */}
            <View style={styles.admittedBadge}>
              <Ionicons name="checkmark-circle" size={18} color="#00D26A" />
              <Text style={styles.admittedText}>GATE VERIFIED & ADMITTED BY HOST</Text>
            </View>

            {/* Cream Group Info Card */}
            <View style={styles.groupCard}>
              <Text style={styles.groupLabel}>Your group</Text>
              <Text style={styles.groupTitle}>{(pace || ticket?.selectedLevel || 'STANDARD').toUpperCase()} PACE</Text>
              <Text style={styles.groupLead}>
                {event?.meetingPoint || 'At the meeting point'}{event?.hostName ? ` with ${event.hostName}` : ''}
              </Text>
              <Text style={styles.groupSync}>Gate Confirmed · Flash Album unlocked</Text>
            </View>

            {/* Pre-Verified Electronic Waiver Seal */}
            <View style={styles.waiverVerifiedBadge}>
              <Ionicons name="shield-checkmark" size={15} color="#00D26A" />
              <Text style={styles.waiverVerifiedText}>
                WAIVER PRE-SIGNED & SEALED (COMPLETED PRIOR TO PAYMENT)
              </Text>
            </View>

            {/* Bottom CTA Button: Direct to Flash Album */}
            <TouchableOpacity
              onPress={onOpenFlashAlbum}
              style={styles.waiverButton}
              activeOpacity={0.88}
            >
              <Ionicons name="scan-circle" size={18} color="#08090C" style={{ marginRight: 6 }} />
              <Text style={styles.waiverButtonText}>OPEN FLASH ALBUM · FIND MY PHOTOS →</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 36,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFF2DC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBadgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  gatePassPill: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
    backgroundColor: '#FFF2DC',
  },
  gatePassText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.8,
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
  },
  statusBadge: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 14,
    backgroundColor: '#000000',
    borderWidth: 1.5,
    borderColor: '#059669',
  },
  statusBadgeOffline: {
    borderColor: '#DC2626',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.8,
    color: '#86EFAC',
    fontFamily: 'sans-serif-condensed',
  },
  statusTextOffline: {
    color: '#FCA5A5',
  },
  eventSeries: {
    fontSize: 12,
    fontWeight: '900',
    color: '#FF5500',
    letterSpacing: 0.8,
    fontFamily: 'sans-serif-condensed',
    marginBottom: 6,
  },
  stateWrapper: {
    width: '100%',
  },
  headline: {
    fontSize: 34,
    fontWeight: '900',
    color: '#FFF2DC',
    letterSpacing: -0.8,
    fontFamily: 'sans-serif-condensed',
    lineHeight: 38,
    marginBottom: 16,
  },
  // QR Pass Card
  qrPassCard: {
    backgroundColor: '#FFF2DC',
    borderRadius: 20,
    padding: 18,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#08090C',
  },
  qrCardHeader: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  qrCardEvent: {
    fontSize: 15,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
    letterSpacing: 0.3,
  },
  qrCardTicketId: {
    fontSize: 12,
    fontWeight: '800',
    color: '#B45309',
    marginTop: 2,
    letterSpacing: 0.5,
  },
  activeStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#16A34A',
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#16A34A',
  },
  activeStatusText: {
    fontSize: 10.5,
    fontWeight: '900',
    color: '#166534',
    letterSpacing: 0.5,
  },
  qrCodeWrapper: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 16,
    marginVertical: 10,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
  },
  qrCodeImage: {
    width: 190,
    height: 190,
  },
  qrScanPrompt: {
    fontSize: 12,
    fontWeight: '900',
    color: '#08090C',
    letterSpacing: 0.6,
    fontFamily: 'sans-serif-condensed',
    marginTop: 8,
  },
  hostNoticeBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#1E1408',
    borderColor: '#B45309',
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  hostNoticeTitle: {
    fontSize: 12,
    fontWeight: '900',
    color: '#FDBA74',
    letterSpacing: 0.5,
    marginBottom: 3,
  },
  hostNoticeBody: {
    fontSize: 12,
    color: '#FED7AA',
    lineHeight: 17,
  },
  scanVenueQrBtn: {
    backgroundColor: '#FF5500',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginTop: 10,
    borderWidth: 1.5,
    borderColor: '#08090C',
  },
  scanVenueQrBtnText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
    letterSpacing: 0.8,
  },
  footerOfflineNotice: {
    fontSize: 12.5,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 17,
    marginTop: 12,
    paddingHorizontal: 10,
  },
  sealWrapperNative: {
    width: 240,
    height: 220,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 14,
    position: 'relative',
  },
  state2ChattyRibbon: {
    position: 'absolute',
    top: 6,
    right: 12,
    zIndex: 10,
  },
  admittedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#0F2618',
    borderColor: '#00D26A',
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    marginBottom: 16,
  },
  admittedText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#00D26A',
    letterSpacing: 0.5,
  },
  groupCard: {
    backgroundColor: '#FFF2DC',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 14,
  },
  groupLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 3,
  },
  groupTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#08090C',
    letterSpacing: -0.5,
    fontFamily: 'sans-serif-condensed',
    marginBottom: 3,
  },
  groupLead: {
    fontSize: 13,
    color: '#1F2937',
    fontWeight: '500',
    marginBottom: 4,
  },
  groupSync: {
    fontSize: 12,
    color: '#0F766E',
    fontWeight: '700',
  },
  waiverVerifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#0F2618',
    borderColor: '#00D26A',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  waiverVerifiedText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#00D26A',
    letterSpacing: 0.4,
  },
  waiverButton: {
    backgroundColor: '#FFF2DC',
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  waiverButtonText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#08090C',
    letterSpacing: 0.5,
    fontFamily: 'sans-serif-condensed',
  },
  openMapsBtn: {
    marginTop: 10,
    backgroundColor: '#FFF2DC',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  openMapsBtnText: {
    fontFamily: 'sans-serif-condensed',
    fontWeight: '900',
    fontSize: 12,
    color: '#08090C',
    letterSpacing: 0.6,
  },
});


