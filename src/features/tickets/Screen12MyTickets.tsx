import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Platform,
  Modal,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Circle, Path, G, Line } from 'react-native-svg';
import {
  AltCrewLogo,
  SawtoothRibbonSticker,
  VectorBarcode,
  VectorQRCode,
} from '../../components/common/AltCrewGraphics';
import {
  HolographicHorizontalPass,
} from '../../components/common/HolographicTicket';
import { ticketService } from '../../services/ticketService';
import { checkinService } from '../../services/checkinService';
import { googleMapsService } from '../../services/googleMapsService';
import { Ticket } from '../../types';
import { isTicketExpired, parseEventEndDateTime } from '../../utils/ticketQr';

import { Screen40PaymentFailed } from './Screen40PaymentFailed';
import { Screen41SoldOut } from './Screen41SoldOut';
import { Screen42Waitlist } from './Screen42Waitlist';
import { Screen44WhoIsComing } from './Screen44WhoIsComing';
import { Screen45MultiTickets } from './Screen45MultiTickets';
import { Screen47EventCancelled } from './Screen47EventCancelled';
import { Screen48CancelRefund } from './Screen48CancelRefund';
import { Screen49PassItOn } from './Screen49PassItOn';
import { Screen51TicketPass } from './Screen51TicketPass';
import { Screen54FlashAlbumOpen } from './Screen54FlashAlbumOpen';

export interface Screen12MyTicketsProps {
  ticketsListProp?: Ticket[];
  onSelectSundayRun: (ticket?: Ticket) => void;
  onSelectTrek: (ticket?: Ticket) => void;
  onOpenDiscover: () => void;
  onBack?: () => void;
  onOpenPaymentFailed?: () => void;
  onOpenSoldOut?: () => void;
  onOpenWaitlist?: () => void;
  onOpenWhoIsComing?: () => void;
  onOpenMultiTickets?: () => void;
  onOpenEventCancelled?: () => void;
  onOpenCancelRefund?: (ticket?: Ticket) => void;
  onOpenPassItOn?: (ticket?: Ticket) => void;
  onOpenTicketPass?: (ticket?: Ticket) => void;
  onOpenTicketDayOf?: (ticket?: Ticket) => void;
  onOpenFlashAlbumOpen?: (ticket?: Ticket) => void;
  onOpenAlbumLocked?: () => void;
  onOpenAlbumClosed?: () => void;
  onOpenAfterSessionPrompt?: () => void;
  onOpenCrews?: () => void;
  onOpenProfile?: () => void;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const Screen12MyTickets: React.FC<Screen12MyTicketsProps> = ({
  ticketsListProp,
  onSelectSundayRun,
  onSelectTrek,
  onOpenDiscover,
  onBack,
  onOpenPaymentFailed,
  onOpenSoldOut,
  onOpenWaitlist,
  onOpenWhoIsComing,
  onOpenMultiTickets,
  onOpenEventCancelled,
  onOpenCancelRefund,
  onOpenPassItOn,
  onOpenTicketPass,
  onOpenTicketDayOf,
  onOpenFlashAlbumOpen,
  onOpenAlbumLocked,
  onOpenAlbumClosed,
  onOpenAfterSessionPrompt,
  onOpenCrews,
  onOpenProfile,
}) => {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const [ticketsList, setTicketsList] = useState<Ticket[]>(ticketsListProp || []);
  const [shoeKmAdded, setShoeKmAdded] = useState(false);

  // Active modal or screen
  const [activeBoard7Screen, setActiveBoard7Screen] = useState<
    null | '51_ticket_pass' | '53_ticket_day_of' | '54_flash_album_open'
  >(null);

  const [activeProblemModal, setActiveProblemModal] = useState<
    | null
    | 'payment_failed'
    | 'sold_out'
    | 'waitlist'
    | 'who_is_coming'
    | 'multi_tickets'
    | 'event_cancelled'
    | 'cancel_refund'
    | 'pass_it_on'
  >(null);

  const [venueModalVisible, setVenueModalVisible] = useState(false);
  const [selectedTicketForVenue, setSelectedTicketForVenue] = useState<Ticket | null>(null);
  const [venueCheckInSuccess, setVenueCheckInSuccess] = useState(false);

  useEffect(() => {
    loadTickets();
  }, [ticketsListProp]);

  const loadTickets = async () => {
    try {
      const list = await ticketService.getTickets();
      if (ticketsListProp && ticketsListProp.length > 0) {
        const map = new Map<string, Ticket>();
        list.forEach((t) => map.set(t.id, t));
        ticketsListProp.forEach((t) => map.set(t.id, t));
        setTicketsList(Array.from(map.values()));
      } else {
        setTicketsList(list);
      }
    } catch (e) {
      console.log('[TICKETS] Load tickets note:', e);
      if (ticketsListProp) setTicketsList(ticketsListProp);
    }
  };

  const isTicketPast = (ticket: Ticket): boolean => {
    return isTicketExpired(ticket);
  };

  const upcomingTickets = useMemo(() => {
    return ticketsList
      .filter((t) => !isTicketPast(t))
      .sort((a, b) => {
        const timeA = a.eventDate
          ? parseEventEndDateTime(a.eventDate, a.eventTime, a.duration).getTime()
          : new Date(a.purchaseDate).getTime();
        const timeB = b.eventDate
          ? parseEventEndDateTime(b.eventDate, b.eventTime, b.duration).getTime()
          : new Date(b.purchaseDate).getTime();
        return timeA - timeB;
      });
  }, [ticketsList]);

  const pastTickets = useMemo(() => {
    return ticketsList
      .filter((t) => isTicketPast(t))
      .sort((a, b) => {
        const timeA = a.eventDate
          ? parseEventEndDateTime(a.eventDate, a.eventTime, a.duration).getTime()
          : new Date(a.purchaseDate).getTime();
        const timeB = b.eventDate
          ? parseEventEndDateTime(b.eventDate, b.eventTime, b.duration).getTime()
          : new Date(b.purchaseDate).getTime();
        return timeB - timeA;
      });
  }, [ticketsList]);

  // Primary Ticket Pass for Sunday Sunrise 10K
  const sundaySunriseTicket: Ticket = upcomingTickets[0] || {
    id: 'tkt_sc_sunday_sunrise',
    eventId: 'evt_sunday_sunrise_10k',
    eventTitle: 'Sunday Sunrise 10K',
    eventDate: '2026-10-18',
    eventDateDisplay: 'SUN 18 OCT',
    eventTime: '5:30 AM',
    eventLocation: 'Gate 3',
    ticketTypeId: 'tkt_gen',
    ticketTypeName: 'ADMIT ONE · GENERAL',
    price: 299,
    selectedLevel: 'Medium',
    qrCode: 'SC-SUNRISE-10K-PRIYA-7701',
    purchaseDate: '2026-10-12',
    status: 'active',
    waiverSigned: true,
    nameVisibility: true,
    userName: 'PRIYA S.',
    eventCoverImage: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800',
  };

  // Secondary Ticket Pass for Ridge Trek 12K
  const ridgeTrekTicket: Ticket = upcomingTickets[1] || {
    id: 'tkt_sc_ridge_trek',
    eventId: 'evt_ridge_trek_12k',
    eventTitle: 'Ridge Trek 12K',
    eventDate: '2026-10-25',
    eventDateDisplay: 'SUN 25 OCT',
    eventTime: '5:45 AM',
    eventLocation: 'Ridge Base Camp',
    ticketTypeId: 'tkt_gen',
    ticketTypeName: 'ADMIT ONE · GENERAL',
    price: 349,
    selectedLevel: 'Challenging',
    qrCode: 'SC-RIDGETREK-12K-PRIYA-9902',
    purchaseDate: '2026-10-14',
    status: 'active',
    waiverSigned: true,
    nameVisibility: true,
    userName: 'PRIYA S.',
    eventCoverImage: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800',
  };

  // If a subscreen is active, render it directly
  if (activeBoard7Screen === '51_ticket_pass') {
    return (
      <Screen51TicketPass
        ticket={sundaySunriseTicket}
        isDayOf={false}
        onBack={() => setActiveBoard7Screen(null)}
        onPassToFriend={() => {
          setActiveBoard7Screen(null);
          if (onOpenPassItOn) onOpenPassItOn(sundaySunriseTicket);
          else setActiveProblemModal('pass_it_on');
        }}
        onCancelRefund={() => {
          setActiveBoard7Screen(null);
          if (onOpenCancelRefund) onOpenCancelRefund(sundaySunriseTicket);
          else setActiveProblemModal('cancel_refund');
        }}
        onOpenEventPage={() => {
          setActiveBoard7Screen(null);
          onSelectSundayRun(sundaySunriseTicket);
        }}
        onHostScanSuccess={() => {
          setActiveBoard7Screen('54_flash_album_open');
        }}
      />
    );
  }

  if (activeBoard7Screen === '53_ticket_day_of') {
    return (
      <Screen51TicketPass
        ticket={sundaySunriseTicket}
        isDayOf={true}
        onBack={() => setActiveBoard7Screen(null)}
        onPassToFriend={() => {
          setActiveBoard7Screen(null);
          if (onOpenPassItOn) onOpenPassItOn(sundaySunriseTicket);
          else setActiveProblemModal('pass_it_on');
        }}
        onCancelRefund={() => {
          setActiveBoard7Screen(null);
          if (onOpenCancelRefund) onOpenCancelRefund(sundaySunriseTicket);
          else setActiveProblemModal('cancel_refund');
        }}
        onOpenEventPage={() => {
          setActiveBoard7Screen(null);
          onSelectSundayRun(sundaySunriseTicket);
        }}
        onHostScanSuccess={() => {
          setActiveBoard7Screen('54_flash_album_open');
        }}
      />
    );
  }

  if (activeBoard7Screen === '54_flash_album_open') {
    return (
      <Screen54FlashAlbumOpen
        ticket={sundaySunriseTicket}
        onBack={() => setActiveBoard7Screen(null)}
        onOpenFlashAlbum={() => {
          Alert.alert('Flash Album', 'Opening live attendee album for Sunday Sunrise 10K');
        }}
        onSeeMyTicket={() => {
          setActiveBoard7Screen('51_ticket_pass');
        }}
      />
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Top Header: TICKETS + AltCrew Brand Logo */}
        <View style={styles.topHeader}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {onBack && (
              <TouchableOpacity
                onPress={onBack}
                style={styles.backCircleBtn}
                activeOpacity={0.7}
                accessibilityLabel="Back"
              >
                <Ionicons name="chevron-back" size={20} color="#08090C" />
              </TouchableOpacity>
            )}
            <Text style={styles.headerTitle}>TICKETS</Text>
          </View>
          <AltCrewLogo size={22} showText={true} textColor="#FFF2DC" />
        </View>

        {/* Tab Switcher: UPCOMING · 2 | PAST · 3 */}
        <View style={styles.tabSwitcher}>
          <TouchableOpacity
            onPress={() => setTab('upcoming')}
            style={[
              styles.tabPill,
              tab === 'upcoming' ? styles.tabPillActive : styles.tabPillInactive,
            ]}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.tabPillText,
                tab === 'upcoming' ? styles.tabPillTextActive : styles.tabPillTextInactive,
              ]}
            >
              UPCOMING · {upcomingTickets.length}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setTab('past')}
            style={[
              styles.tabPill,
              tab === 'past' ? styles.tabPillActive : styles.tabPillInactive,
            ]}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.tabPillText,
                tab === 'past' ? styles.tabPillTextActive : styles.tabPillTextInactive,
              ]}
            >
              PAST · {pastTickets.length}
            </Text>
          </TouchableOpacity>
        </View>

        {/* ============================================================== */}
        {/* SCREEN 50: TICKETS TAB (UPCOMING DYNAMIC)                     */}
        {/* ============================================================== */}
        {tab === 'upcoming' && (
          <View style={styles.tabContentWrap}>
            {upcomingTickets.length === 0 ? (
              <View style={styles.emptyStateContainer}>
                <View style={styles.emptyIconCircle}>
                  <Ionicons name="ticket-outline" size={32} color="#FF6B00" />
                </View>
                <Text style={styles.emptyStateTitle}>NO UPCOMING TICKETS</Text>
                <Text style={styles.emptyStateSub}>
                  You don't have any upcoming session passes yet. Book a session or join an athletic crew to get started!
                </Text>
                <TouchableOpacity
                  style={styles.discoverBtn}
                  onPress={onOpenDiscover}
                  activeOpacity={0.85}
                >
                  <Text style={styles.discoverBtnText}>DISCOVER SESSIONS  →</Text>
                </TouchableOpacity>
              </View>
            ) : (
              upcomingTickets.map((t, idx) => (
                <View key={t.id || `up_${idx}`} style={{ marginBottom: 18 }}>
                  <Text style={styles.sectionHeading}>
                    {idx === 0 ? 'NEXT UPCOMING SESSION' : `UPCOMING SESSION · ${t.eventDateDisplay || t.eventDate || ''}`}
                  </Text>
                  <HolographicHorizontalPass
                    crewName={(t.communityName || 'ALT CREW ATHLETICS').toUpperCase()}
                    title={(t.eventTitle || 'SESSION PASS').toUpperCase()}
                    meta={`${t.eventDateDisplay || t.eventDate || 'UPCOMING'}${t.eventTime ? ` · ${t.eventTime}` : ''}${t.eventLocation ? ` · ${t.eventLocation.toUpperCase()}` : ''}`}
                    qrValue={t.qrCode || t.id}
                    onPress={() => {
                      if (onSelectSundayRun) onSelectSundayRun(t);
                      else if (onOpenTicketPass) onOpenTicketPass(t);
                      else setActiveBoard7Screen('51_ticket_pass');
                    }}
                  />
                  {t.waiverSigned ? (
                    <View style={styles.verifiedSubCard}>
                      <Ionicons name="shield-checkmark" size={14} color="#10B981" />
                      <Text style={styles.verifiedSubCardText}>
                        Verified Waiver Signed · Gate Check-in Ready
                      </Text>
                    </View>
                  ) : (
                    <TouchableOpacity
                      onPress={() => {
                        if (onOpenWhoIsComing) onOpenWhoIsComing();
                        else setActiveProblemModal('who_is_coming');
                      }}
                      style={styles.dashedGuestCard}
                      activeOpacity={0.8}
                    >
                      <View style={styles.guestIconCircle}>
                        <Ionicons name="person-outline" size={14} color="#FFF2DC" />
                      </View>
                      <Text style={styles.dashedGuestText} numberOfLines={1}>
                        Waiver required before check-in · Tap to verify
                      </Text>
                      <Ionicons name="chevron-forward" size={16} color="#FF6B00" />
                    </TouchableOpacity>
                  )}
                </View>
              ))
            )}
          </View>
        )}

        {/* ============================================================== */}
        {/* SCREEN 55: TICKETS TAB (PAST DYNAMIC)                         */}
        {/* ============================================================== */}
        {tab === 'past' && (
          <View style={styles.tabContentWrap}>
            {pastTickets.length === 0 ? (
              <View style={styles.emptyStateContainer}>
                <View style={styles.emptyIconCircle}>
                  <Ionicons name="time-outline" size={32} color="#8E8E93" />
                </View>
                <Text style={styles.emptyStateTitle}>NO PAST SESSIONS</Text>
                <Text style={styles.emptyStateSub}>
                  Your completed sessions, verified check-ins, and Flash Photo Albums will appear here once attended.
                </Text>
              </View>
            ) : (
              pastTickets.map((t, idx) => (
                <View key={t.id || `past_${idx}`} style={styles.pastCardContainer}>
                  <TouchableOpacity
                    onPress={() => {
                      if (onOpenFlashAlbumOpen) onOpenFlashAlbumOpen(t);
                      else setActiveBoard7Screen('54_flash_album_open');
                    }}
                    activeOpacity={0.8}
                    style={styles.pastCardTopRow}
                  >
                    <View style={styles.pastThumbnail}>
                      <Svg width="100%" height="100%" viewBox="0 0 56 56">
                        <Rect width="56" height="56" fill="#18191E" rx="8" />
                        <Circle cx="44" cy="16" r="8" fill="#FFF2DC" opacity="0.8" />
                        <Path d="M0,38 Q28,30 56,38 L56,56 L0,56 Z" fill="#08090C" />
                        <Circle cx="26" cy="30" r="3" fill="#FFF" />
                        <Path d="M25,33 L27,41 L32,46" stroke="#FFF" strokeWidth="1.5" />
                      </Svg>
                    </View>

                    <View style={styles.pastCardDetails}>
                      <Text style={styles.pastCardTitle}>{(t.eventTitle || 'SESSION').toUpperCase()}</Text>
                      <Text style={styles.pastCardSub}>
                        {t.eventDateDisplay || t.eventDate || 'Past session'} · {t.status === 'checked_in' ? 'Checked in' : 'Completed'}
                      </Text>
                    </View>

                    <Ionicons name="chevron-forward" size={18} color="#08090C" />
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => {
                      if (onOpenFlashAlbumOpen) onOpenFlashAlbumOpen(t);
                      else setActiveBoard7Screen('54_flash_album_open');
                    }}
                    style={styles.albumOpenPill}
                    activeOpacity={0.8}
                  >
                    <View style={styles.albumDotWhite} />
                    <Text style={styles.albumOpenText}>Flash Album · View Photos</Text>
                  </TouchableOpacity>
                </View>
              ))
            )}
          </View>
        )}

        {/* Board 7 Interactive Shortcuts Strip */}
        <View style={styles.board7NavSection}>
          <Text style={styles.board7NavHeader}>7 · TICKETS & THE TICKET (BOARD SCREENS)</Text>
          <View style={styles.board7PillsGrid}>
            <TouchableOpacity
              onPress={() => setTab('upcoming')}
              style={[styles.board7Pill, tab === 'upcoming' && styles.board7PillActive]}
            >
              <Text style={styles.board7PillText}>50 · Upcoming</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setTab('past')}
              style={[styles.board7Pill, tab === 'past' && styles.board7PillActive]}
            >
              <Text style={styles.board7PillText}>55 · Past</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveBoard7Screen('51_ticket_pass')}
              style={styles.board7Pill}
            >
              <Text style={styles.board7PillText}>51 · Holographic Pass</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveBoard7Screen('53_ticket_day_of')}
              style={styles.board7Pill}
            >
              <Text style={styles.board7PillText}>53 · Day of Event (Live)</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveBoard7Screen('54_flash_album_open')}
              style={styles.board7Pill}
            >
              <Text style={styles.board7PillText}>54 · Scanned Album Open</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Board 6 Problems Gallery Section */}
        <View style={styles.problemsGallerySection}>
          <View style={styles.problemsGalleryHeader}>
            <Text style={styles.problemsGalleryTitle}>6 · BOOKING PROBLEMS & CHANGES</Text>
            <Text style={styles.problemsGallerySub}>
              Attendee edge cases & cancellation / refund / transfer flows
            </Text>
          </View>

          <View style={styles.problemsGrid}>
            <TouchableOpacity
              style={styles.problemCard}
              onPress={() => {
                if (onOpenPaymentFailed) onOpenPaymentFailed();
                else setActiveProblemModal('payment_failed');
              }}
              activeOpacity={0.85}
            >
              <View style={[styles.problemIconWrap, { backgroundColor: '#EF4444' }]}>
                <Ionicons name="close" size={16} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.problemCardTitle}>40 · Payment Didn't Go Through</Text>
                <Text style={styles.problemCardSub}>Spot hold timer 9:24, retry & pay another way</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#FFF2DC" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.problemCard}
              onPress={() => {
                if (onOpenSoldOut) onOpenSoldOut();
                else setActiveProblemModal('sold_out');
              }}
              activeOpacity={0.85}
            >
              <View style={[styles.problemIconWrap, { backgroundColor: '#8DB7D2' }]}>
                <Ionicons name="people" size={16} color="#08090C" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.problemCardTitle}>41 · Sold Out (Full 50)</Text>
                <Text style={styles.problemCardSub}>Halftone graphic, 9 waiting, join waitlist</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#FFF2DC" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.problemCard}
              onPress={() => {
                if (onOpenWaitlist) onOpenWaitlist();
                else setActiveProblemModal('waitlist');
              }}
              activeOpacity={0.85}
            >
              <View style={[styles.problemIconWrap, { backgroundColor: '#F26B1D' }]}>
                <Ionicons name="hourglass" size={16} color="#08090C" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.problemCardTitle}>42 · You're on the Waitlist</Text>
                <Text style={styles.problemCardSub}>No. 7 in line, 4hr text notice, leave waitlist</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#FFF2DC" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.problemCard}
              onPress={() => {
                if (onOpenWhoIsComing) onOpenWhoIsComing();
                else setActiveProblemModal('who_is_coming');
              }}
              activeOpacity={0.85}
            >
              <View style={[styles.problemIconWrap, { backgroundColor: '#FFF6E3', borderWidth: 1, borderColor: '#08090C' }]}>
                <Ionicons name="person-add" size={16} color="#08090C" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.problemCardTitle}>44 · Who's Coming With You?</Text>
                <Text style={styles.problemCardSub}>Ticket 1 + Ticket 2 Rahul guest registration</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#FFF2DC" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.problemCard}
              onPress={() => {
                if (onOpenMultiTickets) onOpenMultiTickets();
                else setActiveProblemModal('multi_tickets');
              }}
              activeOpacity={0.85}
            >
              <View style={[styles.problemIconWrap, { backgroundColor: '#FF739D' }]}>
                <Ionicons name="ticket" size={16} color="#08090C" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.problemCardTitle}>45 · 2 Tickets Friend Pass</Text>
                <Text style={styles.problemCardSub}>Holo pass + Rahul waiting for waiver sign</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#FFF2DC" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.problemCard}
              onPress={() => {
                if (onOpenEventCancelled) onOpenEventCancelled();
                else setActiveProblemModal('event_cancelled');
              }}
              activeOpacity={0.85}
            >
              <View style={[styles.problemIconWrap, { backgroundColor: '#FFA1B2' }]}>
                <Ionicons name="alert-circle" size={16} color="#08090C" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.problemCardTitle}>47 · Sunday Sunrise 10K Is Off</Text>
                <Text style={styles.problemCardSub}>Heavy rain warning cancellation, auto-refund</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#FFF2DC" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.problemCard}
              onPress={() => {
                if (onOpenCancelRefund) onOpenCancelRefund();
                else setActiveProblemModal('cancel_refund');
              }}
              activeOpacity={0.85}
            >
              <View style={[styles.problemIconWrap, { backgroundColor: '#EF4444' }]}>
                <Ionicons name="card" size={16} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.problemCardTitle}>48 · Cancel and Get a Refund?</Text>
                <Text style={styles.problemCardSub}>Reason chips, refund review & confirmation</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#FFF2DC" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.problemCard}
              onPress={() => {
                if (onOpenPassItOn) onOpenPassItOn();
                else setActiveProblemModal('pass_it_on');
              }}
              activeOpacity={0.85}
            >
              <View style={[styles.problemIconWrap, { backgroundColor: '#22C55E' }]}>
                <Ionicons name="arrow-forward" size={16} color="#08090C" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.problemCardTitle}>49 · Pass It On (Transfer)</Text>
                <Text style={styles.problemCardSub}>Transfer pass to Kabir & sent confirmation</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#FFF2DC" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom App Navigation Bar: [DISCOVER] [TICKETS] [CREWS] [YOU] */}
      <View style={styles.bottomTabBar}>
        <TouchableOpacity
          onPress={onOpenDiscover}
          style={styles.bottomTabPill}
          activeOpacity={0.7}
        >
          <Text style={styles.bottomTabInactiveText}>DISCOVER</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => { }}
          style={[styles.bottomTabPill, styles.bottomTabPillActive]}
          activeOpacity={0.9}
        >
          <Text style={styles.bottomTabActiveText}>TICKETS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onOpenCrews || onOpenDiscover}
          style={styles.bottomTabPill}
          activeOpacity={0.7}
        >
          <Text style={styles.bottomTabInactiveText}>CREWS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onOpenProfile || onOpenDiscover}
          style={styles.bottomTabPill}
          activeOpacity={0.7}
        >
          <Text style={styles.bottomTabInactiveText}>YOU</Text>
        </TouchableOpacity>
      </View>

      {/* Board 6 Edge Case Modals */}
      <Modal
        visible={activeProblemModal === 'payment_failed'}
        animationType="slide"
        onRequestClose={() => setActiveProblemModal(null)}
      >
        <Screen40PaymentFailed
          onClose={() => setActiveProblemModal(null)}
          onRetry={() => {
            setActiveProblemModal(null);
            Alert.alert('Payment Successful', 'Spot confirmed!');
          }}
          onPayAnotherWay={() => {
            setActiveProblemModal(null);
            Alert.alert('Other Methods', 'Opening UPI / Net Banking options');
          }}
          onBackToEvent={() => setActiveProblemModal(null)}
        />
      </Modal>

      <Modal
        visible={activeProblemModal === 'sold_out'}
        animationType="slide"
        onRequestClose={() => setActiveProblemModal(null)}
      >
        <Screen41SoldOut
          onBack={() => setActiveProblemModal(null)}
          onJoinWaitlist={() => {
            setActiveProblemModal(null);
            setTimeout(() => setActiveProblemModal('waitlist'), 300);
          }}
        />
      </Modal>

      <Modal
        visible={activeProblemModal === 'waitlist'}
        animationType="slide"
        onRequestClose={() => setActiveProblemModal(null)}
      >
        <Screen42Waitlist
          onBack={() => setActiveProblemModal(null)}
          onBackToDiscover={() => setActiveProblemModal(null)}
          onLeaveWaitlist={() => {
            setActiveProblemModal(null);
            Alert.alert('Waitlist', 'You have left the waitlist for Sunday Sunrise 10K.');
          }}
        />
      </Modal>

      <Modal
        visible={activeProblemModal === 'who_is_coming'}
        animationType="slide"
        onRequestClose={() => setActiveProblemModal(null)}
      >
        <Screen44WhoIsComing
          onBack={() => setActiveProblemModal(null)}
          onContinue={() => {
            setActiveProblemModal(null);
            setActiveProblemModal('multi_tickets');
          }}
        />
      </Modal>

      <Modal
        visible={activeProblemModal === 'multi_tickets'}
        animationType="slide"
        onRequestClose={() => setActiveProblemModal(null)}
      >
        <Screen45MultiTickets
          onBack={() => setActiveProblemModal(null)}
          onOpenMyTickets={() => setActiveProblemModal(null)}
        />
      </Modal>

      <Modal
        visible={activeProblemModal === 'event_cancelled'}
        animationType="slide"
        onRequestClose={() => setActiveProblemModal(null)}
      >
        <Screen47EventCancelled
          onBack={() => setActiveProblemModal(null)}
          onSeeNextEvent={() => {
            setActiveProblemModal(null);
            onOpenDiscover();
          }}
          onFindAnotherEvent={() => {
            setActiveProblemModal(null);
            onOpenDiscover();
          }}
        />
      </Modal>

      <Modal
        visible={activeProblemModal === 'cancel_refund'}
        animationType="slide"
        onRequestClose={() => setActiveProblemModal(null)}
      >
        <Screen48CancelRefund
          onBack={() => setActiveProblemModal(null)}
          onCancelSuccess={() => {
            setActiveProblemModal(null);
            loadTickets();
          }}
          onKeepTicket={() => setActiveProblemModal(null)}
          onBackToTickets={() => setActiveProblemModal(null)}
          onFindAnotherEvent={() => {
            setActiveProblemModal(null);
            onOpenDiscover();
          }}
        />
      </Modal>

      <Modal
        visible={activeProblemModal === 'pass_it_on'}
        animationType="slide"
        onRequestClose={() => setActiveProblemModal(null)}
      >
        <Screen49PassItOn
          onBack={() => setActiveProblemModal(null)}
          onTransferSuccess={() => {
            setActiveProblemModal(null);
            loadTickets();
          }}
          onKeepTicket={() => setActiveProblemModal(null)}
          onDone={() => setActiveProblemModal(null)}
          onCancelTransfer={() => setActiveProblemModal(null)}
        />
      </Modal>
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
    paddingTop: 52,
    paddingBottom: 88,
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  backCircleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  headerTitle: {
    fontFamily: 'Anton_400Regular',
    fontSize: 34,
    color: '#FFF2DC',
    letterSpacing: 0.6,
  },

  // Segment Pill Switcher
  tabSwitcher: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    gap: 8,
  },
  tabPill: {
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabPillActive: {
    backgroundColor: '#FFF2DC',
  },
  tabPillInactive: {
    backgroundColor: '#141519',
    borderWidth: 1.2,
    borderColor: '#24252B',
  },
  tabPillText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 12.5,
    letterSpacing: 0.5,
  },
  tabPillTextActive: {
    color: '#08090C',
  },
  tabPillTextInactive: {
    color: '#FFF2DC',
  },

  tabContentWrap: {
    width: '100%',
  },
  sectionHeading: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11,
    color: '#8E8E93',
    letterSpacing: 0.8,
    marginBottom: 8,
    marginTop: 4,
  },

  // Screen 50: Dashed Guest Card
  dashedGuestCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1.2,
    borderColor: '#FF6B00',
    borderStyle: 'dashed',
    backgroundColor: '#0F1014',
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginTop: 6,
  },
  guestIconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#1C1D24',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  dashedGuestText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11,
    color: '#FFF2DC',
    flex: 1,
    marginRight: 6,
  },

  // Screen 50: Cancelled Status Sub-card
  cancelledStatusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    backgroundColor: '#141519',
    borderWidth: 1,
    borderColor: '#22232A',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 6,
  },
  cancelledRedPill: {
    backgroundColor: '#FF453A',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginRight: 10,
  },
  cancelledRedPillText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 9.5,
    color: '#08090C',
    letterSpacing: 0.4,
  },
  cancelledCardText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11,
    color: '#E0E0E0',
    flex: 1,
  },

  // Screen 55: Past Event Cards
  pastCardContainer: {
    backgroundColor: '#FFF2DC',
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  pastCardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  pastThumbnail: {
    width: 48,
    height: 48,
    borderRadius: 8,
    overflow: 'hidden',
    marginRight: 12,
  },
  pastCardDetails: {
    flex: 1,
  },
  pastCardTitle: {
    fontFamily: 'Anton_400Regular',
    fontSize: 16,
    color: '#08090C',
    letterSpacing: 0.3,
  },
  pastCardSub: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10.5,
    color: '#666666',
    marginTop: 2,
  },

  // Past Status Tags
  albumOpenPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FF6B00',
    paddingHorizontal: 10,
    paddingVertical: 4.5,
    borderRadius: 12,
    marginBottom: 12,
  },
  albumDotWhite: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#08090C',
    marginRight: 6,
  },
  albumOpenText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10,
    color: '#08090C',
    letterSpacing: 0.2,
  },
  albumLockedPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#B9D5E8',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  albumLockedText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10,
    color: '#08090C',
    letterSpacing: 0.2,
  },
  albumClosedPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#E2DDD5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  albumClosedText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10,
    color: '#08090C',
    letterSpacing: 0.2,
  },

  // Past Item 1: Shoe Prompt Card
  shoePromptCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#08090C',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  shoeIconBox: {
    width: 30,
    height: 30,
    borderRadius: 6,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  shoePromptText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11,
    color: '#FFF2DC',
  },
  addShoeBtn: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: '#FF6B00',
  },
  addShoeBtnDone: {
    backgroundColor: '#22C55E',
  },
  addShoeBtnText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 10.5,
    color: '#08090C',
    letterSpacing: 0.4,
  },

  // Bottom Navigation Bar
  bottomTabBar: {
    position: 'absolute',
    bottom: 14,
    left: 16,
    right: 16,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#000000',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#1C1D24',
  },
  bottomTabPill: {
    flex: 1,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomTabPillActive: {
    backgroundColor: '#FFF2DC',
  },
  bottomTabActiveText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 11.5,
    color: '#08090C',
    letterSpacing: 0.6,
  },
  bottomTabInactiveText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 11.5,
    color: '#8E8E93',
    letterSpacing: 0.6,
  },

  // Board 7 Shortcuts
  board7NavSection: {
    marginTop: 28,
    padding: 14,
    backgroundColor: '#0F1014',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1E2028',
  },
  board7NavHeader: {
    fontFamily: 'Anton_400Regular',
    fontSize: 13,
    color: '#FF6B00',
    letterSpacing: 0.6,
    marginBottom: 10,
  },
  board7PillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  board7Pill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: '#1A1C24',
    borderWidth: 1,
    borderColor: '#2A2D3A',
  },
  board7PillActive: {
    backgroundColor: '#FFF2DC',
    borderColor: '#FFF2DC',
  },
  board7PillText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10,
    color: '#FFF2DC',
  },

  // Board 6 Gallery Section
  problemsGallerySection: {
    marginTop: 24,
    marginBottom: 20,
    backgroundColor: '#0F1014',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1E2028',
  },
  problemsGalleryHeader: {
    marginBottom: 14,
  },
  problemsGalleryTitle: {
    fontFamily: 'Anton_400Regular',
    fontSize: 16,
    color: '#FFF2DC',
    letterSpacing: 0.5,
  },
  problemsGallerySub: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10.5,
    color: '#8E8E93',
    marginTop: 2,
  },
  problemsGrid: {
    gap: 8,
  },
  problemCard: {
    backgroundColor: '#161820',
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#242734',
  },
  problemIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  problemCardTitle: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 12,
    color: '#FFF2DC',
  },
  problemCardSub: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 9.5,
    color: '#777777',
    marginTop: 1,
  },
  emptyStateContainer: {
    backgroundColor: '#0F1014',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1E2028',
    padding: 24,
    alignItems: 'center',
    marginVertical: 12,
  },
  emptyIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1A1C24',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#2A2D3A',
  },
  emptyStateTitle: {
    fontFamily: 'Anton_400Regular',
    fontSize: 18,
    color: '#FFF2DC',
    letterSpacing: 0.6,
    marginBottom: 6,
    textAlign: 'center',
  },
  emptyStateSub: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 12,
    color: '#8E8E93',
    lineHeight: 18,
    textAlign: 'center',
    marginBottom: 18,
    maxWidth: 280,
  },
  discoverBtn: {
    backgroundColor: '#FFF2DC',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  discoverBtnText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 13,
    color: '#08090C',
    letterSpacing: 0.6,
  },
  verifiedSubCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 6,
  },
  verifiedSubCardText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11,
    color: '#10B981',
    marginLeft: 8,
  },
});
