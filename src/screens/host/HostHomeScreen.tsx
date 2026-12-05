import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  typography,
  spacing,
  radius,
  borders,
  rotations,
} from '../../theme/headliner';
import {
  Ribbon,
  TabBar,
  TabName,
} from '../../components/headliner';
import { HostCreateSheet } from './HostCreateSheet';
import { HostCrewTabScreen } from './HostCrewTabScreen';
import { HostEventsTabScreen } from './HostEventsTabScreen';
import { HostYouTabScreen } from './HostYouTabScreen';
import { AltEvent } from '../../types';

export interface HostHomeScreenProps {
  userName?: string;
  phone?: string;
  crewName?: string;
  crewSlug?: string;
  bio?: string;
  activities?: string[];
  events?: AltEvent[];
  initialMode?: 'first_time' | 'with_events';
  onBackToAttendee?: () => void;
  onManageEvent?: (event?: AltEvent) => void;
  onCreateEvent?: () => void;
  onSetupPayments?: () => void;
  onShareCrew?: () => void;
  onSwitchCrew?: () => void;
  onCreateMembership?: () => void;
  hasMembership?: boolean;
  hasSetupPayments?: boolean;
  paymentStatus?: 'not_setup' | 'checking' | 'verified' | 'mismatch';
  showSavedToast?: boolean;
  membershipName?: string;
  membershipPrice?: number;
  membershipPerks?: string[];
  onEditMembership?: () => void;
  onBroadcasts?: () => void;
  onCreateAnotherCrew?: () => void;
  onLogout?: () => void;
  onDeleteAccount?: () => void;
}

export const HostHomeScreen: React.FC<HostHomeScreenProps> = ({
  userName = 'Host',
  phone = '',
  crewName = 'YOUR CREW',
  crewSlug = 'your-crew',
  bio = '',
  activities = [],
  events = [],
  initialMode,
  onBackToAttendee,
  onManageEvent,
  onCreateEvent,
  onSetupPayments,
  onShareCrew,
  onSwitchCrew,
  onCreateMembership,
  hasMembership,
  hasSetupPayments = false,
  paymentStatus = 'not_setup',
  showSavedToast,
  membershipName,
  membershipPrice,
  membershipPerks,
  onEditMembership,
  onBroadcasts,
  onCreateAnotherCrew,
  onLogout,
  onDeleteAccount,
}) => {
  const [currentTab, setCurrentTab] = useState<TabName>('HOME');
  const [createSheetVisible, setCreateSheetVisible] = useState(false);

  // Dynamically derive hasEvents so new events display immediately on the Home page
  const hasEvents = (events && events.length > 0) || initialMode === 'with_events';

  // If user tapped EVENTS tab, render the Events Tab page with active host events
  if (currentTab === 'EVENTS') {
    return (
      <HostEventsTabScreen
        currentTab="EVENTS"
        events={events.map((e) => ({
          id: e.id,
          title: e.title.toUpperCase(),
          dateStr: `${e.dateDisplay || e.date} · ${e.time}`,
          bookedStr: `${e.attendeeCount || 0} of ${e.capacity || 50} booked`,
          priceStr: e.eventPrice && e.eventPrice > 0 ? `₹${e.eventPrice}` : 'Free',
          status: (e.status === 'cancelled' || e.status === 'completed') ? 'PAST' : ((e.status as string) === 'draft' ? 'DRAFT' : 'LIVE'),
          theme: e.activity?.toLowerCase().includes('trek') ? 'orange' : e.activity?.toLowerCase().includes('yoga') ? 'pink' : 'cobalt',
        }))}
        onTabPress={(tab) => setCurrentTab(tab)}
        onCreateEvent={() => {
          if (onCreateEvent) onCreateEvent();
          else setCreateSheetVisible(true);
        }}
        onCreateMembership={onCreateMembership}
        onBroadcast={onBroadcasts}
        onManageEvent={(eventId) => {
          const found = events.find(e => e.id === eventId);
          if (onManageEvent) onManageEvent(found);
        }}
      />
    );
  }

  // If user tapped CREW tab, render the full Crew Tab page
  if (currentTab === 'CREW') {
    return (
      <HostCrewTabScreen
        crewName={crewName}
        crewSlug={crewSlug}
        hasMembership={hasMembership}
        showSavedToast={showSavedToast}
        membershipName={membershipName}
        membershipPrice={membershipPrice}
        membershipPerks={membershipPerks}
        onEditMembership={onEditMembership}
        onBroadcasts={onBroadcasts}
        onBackToAttendee={onBackToAttendee}
        onTabPress={(tab) => setCurrentTab(tab)}
        onPlusPress={() => setCreateSheetVisible(true)}
        onCreateMembership={onCreateMembership}
        currentTab="CREW"
      />
    );
  }

  // If user tapped YOU tab, render the You Tab page
  if (currentTab === 'YOU') {
    return (
      <HostYouTabScreen
        userName={userName}
        phone={phone}
        currentTab="YOU"
        paymentStatus={paymentStatus}
        onTabPress={(tab) => setCurrentTab(tab)}
        onSwitchToGuestView={onBackToAttendee}
        onPayments={onSetupPayments}
        onMyCrews={onSwitchCrew}
        onCreateAnotherCrew={onCreateAnotherCrew}
        onCreateEvent={onCreateEvent}
        onCreateMembership={onCreateMembership}
        onBroadcast={onBroadcasts}
        onLogout={onLogout}
        onDeleteAccount={onDeleteAccount}
      />
    );
  }

  const formattedName = userName && userName.trim()
    ? userName.trim().charAt(0).toUpperCase() + userName.trim().slice(1).toLowerCase()
    : 'Host';

  const crewParts = (crewName || 'YOUR CREW').trim().split(' ');
  const crewLine1 = crewParts[0] || 'YOUR';
  const crewLine2 = crewParts.slice(1).join(' ') || (crewParts.length === 1 ? 'CREW' : '');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Top Bar: HOST MODE Ribbon on Left, GUEST VIEW on Right */}
          <View style={styles.topBar}>
            <Ribbon text="HOST MODE" rotation={rotations.ribbon} />

            {onBackToAttendee ? (
              <TouchableOpacity
                onPress={onBackToAttendee}
                style={styles.guestViewBtn}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel="Switch to guest view"
              >
                <Text style={styles.guestViewText}>GUEST VIEW</Text>
              </TouchableOpacity>
            ) : null}
          </View>

          {!hasEvents ? (
            /* ========================================================= */
            /* MODE A: Home, first time (0 events)                       */
            /* ========================================================= */
            <View>
              {/* Greeting */}
              <Text style={styles.welcomeText}>
                Welcome, {formattedName}. Your crew is live.
              </Text>

              {/* Huge Crew Name (Two lines) */}
              <TouchableOpacity
                onPress={() => setCurrentTab('CREW')}
                activeOpacity={0.85}
                style={styles.crewNameHeaderContainer}
                accessibilityRole="button"
                accessibilityLabel="View crew profile"
              >
                <Text style={styles.crewNameTitleText} numberOfLines={1} ellipsizeMode="tail">{crewLine1.toUpperCase()}</Text>
                <Text style={styles.crewNameTitleText} numberOfLines={2} ellipsizeMode="tail">{crewLine2.toUpperCase()}</Text>
              </TouchableOpacity>

              {/* Sub-headline: START HERE: 3 STEPS */}
              <View style={styles.stepsHeaderRow}>
                <Text style={styles.stepsHeaderCream}>START HERE: </Text>
                <Text style={styles.stepsHeaderOrange}>3 STEPS</Text>
              </View>

              {/* Step Card 1: CREATE YOUR FIRST EVENT (Orange) */}
              <TouchableOpacity
                onPress={() => {
                  if (onCreateEvent) {
                    onCreateEvent();
                  } else {
                    setCreateSheetVisible(true);
                  }
                }}
                activeOpacity={0.85}
                style={styles.stepCardOrange}
              >
                <View style={styles.stepNumberCircleBlack}>
                  <Text style={styles.stepNumberWhite}>1</Text>
                </View>

                <View style={styles.stepCardContent}>
                  <Text style={styles.step1Title}>CREATE YOUR FIRST EVENT</Text>
                  <Text style={styles.step1Sub}>Takes about 3 minutes</Text>
                </View>

                <Ionicons name="arrow-forward" size={22} color={colors.black} />
              </TouchableOpacity>

              {/* Step Card 2: Set up payments (Cream) */}
              <TouchableOpacity
                onPress={onSetupPayments}
                activeOpacity={0.85}
                style={[
                  styles.stepCardCream,
                  paymentStatus === 'verified' && { borderColor: '#2DB56A', borderWidth: 2 },
                  paymentStatus === 'checking' && { borderColor: '#F26B1D', borderWidth: 2 },
                ]}
              >
                <View
                  style={[
                    styles.stepNumberCircleWhite,
                    paymentStatus === 'verified' && { backgroundColor: '#2DB56A', borderColor: '#2DB56A' },
                    paymentStatus === 'checking' && { backgroundColor: '#F26B1D', borderColor: '#F26B1D' },
                  ]}
                >
                  {paymentStatus === 'verified' ? (
                    <Ionicons name="checkmark" size={20} color={colors.black} />
                  ) : paymentStatus === 'checking' ? (
                    <Ionicons name="time" size={18} color={colors.black} />
                  ) : (
                    <Text style={styles.stepNumberBlack}>2</Text>
                  )}
                </View>

                <View style={styles.stepCardContent}>
                  <Text style={styles.step2Title}>
                    {paymentStatus === 'verified'
                      ? 'Bank & Razorpay Verified'
                      : paymentStatus === 'checking'
                      ? 'Razorpay Verification In Progress'
                      : paymentStatus === 'mismatch'
                      ? 'Action Needed: Detail Mismatch'
                      : 'Set up payments'}
                  </Text>
                  <Text style={styles.step2Sub}>
                    {paymentStatus === 'verified'
                      ? 'Payouts active for paid tickets'
                      : paymentStatus === 'checking'
                      ? 'Details sent · Waiting for Razorpay'
                      : paymentStatus === 'mismatch'
                      ? 'Fix name on PAN vs Bank account'
                      : 'Only needed for paid tickets'}
                  </Text>
                </View>

                <Ionicons name="chevron-forward" size={20} color={colors.black} />
              </TouchableOpacity>

              {/* Step Card 3: Share your crew page (Cream) */}
              <TouchableOpacity
                onPress={onShareCrew}
                activeOpacity={0.85}
                style={styles.stepCardCream}
              >
                <View style={styles.stepNumberCircleWhite}>
                  <Text style={styles.stepNumberBlack}>3</Text>
                </View>

                <View style={styles.stepCardContent}>
                  <Text style={styles.step3Title}>Share your crew page</Text>
                  <Text style={styles.step3Sub}>So people can follow and join</Text>
                </View>

                <Ionicons name="chevron-forward" size={20} color={colors.black} />
              </TouchableOpacity>

              {/* Dashed Earnings Box */}
              <View style={styles.dashedEarningsBox}>
                <View style={styles.dashedEarningsTopRow}>
                  <Text style={styles.dashedEarningsLabel}>
                    Your earnings will show here
                  </Text>
                  <Text style={styles.dashedEarningsStatus}>No events yet</Text>
                </View>
                <Text style={styles.dashedEarningsAmount}>₹0</Text>
              </View>
            </View>
          ) : (
            /* ========================================================= */
            /* MODE B: Home, with events (Active Stride Collective Home) */
            /* ========================================================= */
            <View>
              {/* Crew Headline with Dropdown Chevron */}
              <View style={styles.crewNameHeaderContainer}>
                <TouchableOpacity
                  onPress={() => setCurrentTab('CREW')}
                  activeOpacity={0.85}
                  accessibilityRole="button"
                  accessibilityLabel="View crew profile"
                >
                  <Text style={styles.crewNameTitleText} numberOfLines={1} ellipsizeMode="tail">
                    {crewLine1.toUpperCase()}
                  </Text>
                </TouchableOpacity>
                <View style={styles.crewNameLine2Row}>
                  <TouchableOpacity
                    onPress={() => setCurrentTab('CREW')}
                    activeOpacity={0.85}
                    style={{ flexShrink: 1 }}
                    accessibilityRole="button"
                    accessibilityLabel="View crew profile"
                  >
                    <Text style={styles.crewNameTitleText} numberOfLines={2} ellipsizeMode="tail">
                      {crewLine2.toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      if (onSwitchCrew) onSwitchCrew();
                    }}
                    style={styles.dropdownCircleBtn}
                    activeOpacity={0.8}
                    accessibilityRole="button"
                    accessibilityLabel="Switch crew"
                  >
                    <Ionicons name="chevron-down" size={18} color={colors.black} />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Earnings Card (Cream) */}
              <View style={styles.activeEarningsCard}>
                <View style={styles.activeEarningsLeft}>
                  <Text style={styles.activeEarningsLabel}>Earned in October</Text>
                  <Text style={styles.activeEarningsAmount}>
                    ₹{events && events.length > 0
                      ? events.reduce((acc, e) => acc + ((e.attendeeCount || 0) * (e.eventPrice || 0)), 0).toLocaleString('en-IN')
                      : '0'}
                  </Text>
                  <Text style={styles.activeEarningsSub}>
                    {events && events.length > 0
                      ? `${events.length} event${events.length === 1 ? '' : 's'} • ${events.reduce((acc, e) => acc + (e.attendeeCount || 0), 0)} ticket${events.reduce((acc, e) => acc + (e.attendeeCount || 0), 0) === 1 ? '' : 's'} sold`
                      : '0 events • 0 tickets sold'}
                  </Text>
                </View>

                {/* Vertical Bar Chart Indicator */}
                <View style={styles.chartBarsContainer}>
                  <View style={[styles.chartBar, { height: events.length > 0 ? 16 : 8 }]} />
                  <View style={[styles.chartBar, { height: events.length > 0 ? 28 : 8 }]} />
                  <View style={[styles.chartBar, { height: events.length > 0 ? 22 : 8 }]} />
                  <View style={[styles.chartBar, { height: events.length > 0 ? 34 : 8 }]} />
                  <View style={[styles.chartBar, styles.chartBarOrange, { height: events.length > 0 ? 46 : 8 }]} />
                </View>
              </View>

              {/* Alert Card: Set up payments / Verified Bank Status */}
              <View
                style={[
                  styles.alertCard,
                  paymentStatus === 'verified' && { backgroundColor: '#D1E7DD', borderColor: '#08090C', borderWidth: 2 },
                  paymentStatus === 'checking' && { backgroundColor: '#FFF2DC', borderColor: '#F26B1D', borderWidth: 2 },
                  paymentStatus === 'mismatch' && { backgroundColor: '#F8D7DA', borderColor: '#E0362C', borderWidth: 2 },
                ]}
              >
                <View
                  style={[
                    styles.alertIconCircle,
                    paymentStatus === 'verified' && { backgroundColor: '#08090C' },
                    paymentStatus === 'checking' && { backgroundColor: '#F26B1D' },
                    paymentStatus === 'mismatch' && { backgroundColor: '#E0362C' },
                  ]}
                >
                  {paymentStatus === 'verified' ? (
                    <Ionicons name="checkmark" size={18} color="#2DB56A" />
                  ) : paymentStatus === 'checking' ? (
                    <Ionicons name="time" size={18} color={colors.black} />
                  ) : (
                    <Text style={[styles.alertExclamation, paymentStatus === 'mismatch' && { color: '#FFFFFF' }]}>!</Text>
                  )}
                </View>

                <View style={styles.alertContent}>
                  <Text style={styles.alertTitle}>
                    {paymentStatus === 'verified'
                      ? 'Bank & Razorpay Verified'
                      : paymentStatus === 'checking'
                      ? 'Checking ID and bank details'
                      : paymentStatus === 'mismatch'
                      ? 'One detail didn\'t match'
                      : 'Set up payments to sell tickets'}
                  </Text>
                  <Text style={styles.alertBody}>
                    {paymentStatus === 'verified'
                      ? 'Your bank account is linked. Ticket payouts will deposit directly to your bank account.'
                      : paymentStatus === 'checking'
                      ? 'Razorpay is checking your details. We\'ll let you know as soon as approval completes.'
                      : paymentStatus === 'mismatch'
                      ? 'The name on your bank account didn\'t match your PAN. Fix it to enable payouts.'
                      : 'Add your ID and bank details once. Free events can go live now.'}
                  </Text>
                  <TouchableOpacity onPress={onSetupPayments} activeOpacity={0.8}>
                    <Text style={styles.alertLink}>
                      {paymentStatus === 'verified'
                        ? 'VIEW BANK / PAYOUT DETAILS →'
                        : paymentStatus === 'checking'
                        ? 'CHECK STATUS NOW →'
                        : paymentStatus === 'mismatch'
                        ? 'FIX ON RAZORPAY →'
                        : 'SET UP PAYMENTS →'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Section Header: UPCOMING + SEE ALL */}
              <View style={styles.upcomingHeaderRow}>
                <Text style={styles.upcomingHeading}>UPCOMING</Text>
                <TouchableOpacity onPress={() => setCurrentTab('EVENTS')} activeOpacity={0.7}>
                  <Text style={styles.seeAllText}>SEE ALL</Text>
                </TouchableOpacity>
              </View>

              {/* Event Cards */}
              {events && events.length > 0 ? (
                events.map((evt, idx) => {
                  const booked = evt.attendeeCount || 0;
                  const cap = evt.capacity || 50;
                  const price = evt.eventPrice || 0;
                  const earned = booked * price;
                  return (
                    <View key={evt.id || idx} style={[styles.eventCard, idx > 0 && { marginTop: 14 }]}>
                      {/* Top Row: Date & MANAGE / VIEW GUEST pills */}
                      <View style={styles.eventTopRow}>
                        <Text style={styles.eventDateText}>{evt.dateDisplay || evt.date} • {evt.time}</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                          {onBackToAttendee && (
                            <TouchableOpacity
                              onPress={onBackToAttendee}
                              style={[styles.manageBtn, { backgroundColor: colors.cream, borderColor: colors.black }]}
                              activeOpacity={0.8}
                              accessibilityRole="button"
                              accessibilityLabel="View in guest mode"
                            >
                              <Text style={[styles.manageBtnText, { color: colors.black }]}>VIEW GUEST</Text>
                            </TouchableOpacity>
                          )}
                          <TouchableOpacity
                            onPress={() => onManageEvent && onManageEvent(evt)}
                            style={styles.manageBtn}
                            activeOpacity={0.8}
                          >
                            <Text style={styles.manageBtnText}>MANAGE</Text>
                          </TouchableOpacity>
                        </View>
                      </View>

                      {/* Event Title & Ratio */}
                      <View style={styles.eventTitleRow}>
                        <Text style={styles.eventTitleText}>{evt.title.toUpperCase()}</Text>
                        <Text style={styles.eventRatioText}>{booked}/{cap}</Text>
                      </View>

                      {/* Seat Squares Visualization */}
                      <View style={styles.seatSquaresRow}>
                        <View style={booked > 0 ? styles.seatSquareFilled : styles.seatSquareEmpty} />
                        {[...Array(Math.min(13, Math.max(1, Math.floor(cap / 3))))].map((_, i) => (
                          <View key={i} style={styles.seatSquareEmpty} />
                        ))}
                      </View>

                      {/* Dashed Line */}
                      <View style={styles.eventDashedDivider} />

                      {/* Bottom Stats */}
                      <View style={styles.eventBottomRow}>
                        <Text style={styles.eventWaiversText}>Waivers: {booked} signed</Text>
                        <Text style={styles.eventEarnedText}>Earned: ₹{earned.toLocaleString('en-IN')}</Text>
                      </View>
                    </View>
                  );
                })
              ) : (
                <View style={styles.eventCard}>
                  <View style={{ paddingVertical: 18, alignItems: 'center' }}>
                    <Text style={[styles.eventTitleText, { fontSize: 20 }]}>NO UPCOMING EVENTS</Text>
                    <Text style={[styles.step2Sub, { marginTop: 6, marginBottom: 14, textAlign: 'center' }]}>
                      Publish your first event to start accepting attendees.
                    </Text>
                    <TouchableOpacity
                      onPress={onCreateEvent}
                      style={[styles.stepCardOrange, { width: '100%', justifyContent: 'center' }]}
                      activeOpacity={0.85}
                    >
                      <Text style={[styles.step1Title, { textAlign: 'center' }]}>+ CREATE AN EVENT</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>
          )}
        </ScrollView>

        {/* 5-Item Headliner TabBar */}
        <TabBar
          currentTab={currentTab}
          onTabPress={(tab) => setCurrentTab(tab)}
          onPlusPress={() => setCreateSheetVisible(true)}
        />

        {/* Bottom Create Sheet */}
        <HostCreateSheet
          visible={createSheetVisible}
          onClose={() => setCreateSheetVisible(false)}
          onCreateEvent={() => {
            setCreateSheetVisible(false);
            if (onCreateEvent) onCreateEvent();
          }}
          onCreateMembership={() => {
            setCreateSheetVisible(false);
            if (onCreateMembership) onCreateMembership();
          }}
          onBroadcast={() => {
            setCreateSheetVisible(false);
            if (onBroadcasts) onBroadcasts();
          }}
          onAddCoHost={() => {}}
          onCreateAnotherCrew={() => {
            setCreateSheetVisible(false);
            if (onCreateAnotherCrew) onCreateAnotherCrew();
          }}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.black,
  },
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 24,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  topRightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  devToggleBtn: {
    backgroundColor: '#1E1E1E',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
  },
  devToggleText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 9,
    color: colors.orange,
  },
  guestViewBtn: {
    backgroundColor: colors.black,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
  },
  guestViewText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 12,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  welcomeText: {
    ...typography.body,
    fontSize: 15,
    color: colors.cream,
    marginBottom: 6,
  },
  crewNameHeaderContainer: {
    marginBottom: 18,
  },
  crewNameTitleText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 44,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.2,
  },
  crewNameLine2Row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  stepsHeaderCream: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 22,
    color: colors.cream,
  },
  stepsHeaderOrange: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 22,
    color: colors.orange,
  },
  stepCardOrange: {
    backgroundColor: colors.orange,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  stepNumberCircleBlack: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  stepNumberWhite: {
    fontFamily: typography.button.fontFamily,
    fontSize: 18,
    color: colors.cream,
  },
  stepCardContent: {
    flex: 1,
  },
  step1Title: {
    fontFamily: typography.button.fontFamily,
    fontSize: 18,
    lineHeight: 20,
    color: colors.black,
  },
  step1Sub: {
    ...typography.caption,
    fontSize: 12,
    color: colors.black,
    marginTop: 2,
  },
  stepCardCream: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  stepNumberCircleWhite: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.cream,
    borderWidth: 1.5,
    borderColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  stepNumberBlack: {
    fontFamily: typography.button.fontFamily,
    fontSize: 18,
    color: colors.black,
  },
  step2Title: {
    ...typography.bodyStrong,
    fontSize: 16,
    color: colors.black,
  },
  step2Sub: {
    ...typography.caption,
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  step3Title: {
    ...typography.bodyStrong,
    fontSize: 16,
    color: colors.black,
  },
  step3Sub: {
    ...typography.caption,
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  dashedEarningsBox: {
    borderRadius: radius.card,
    borderWidth: 1.5,
    borderColor: '#444444',
    borderStyle: 'dashed',
    padding: 16,
    marginTop: 8,
  },
  dashedEarningsTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  dashedEarningsLabel: {
    ...typography.meta,
    fontSize: 13,
    color: '#CCCCCC',
  },
  dashedEarningsStatus: {
    ...typography.caption,
    fontSize: 12,
    color: '#888888',
  },
  dashedEarningsAmount: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 36,
    color: colors.cream,
  },
  crewNameDropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 10,
  },
  dropdownCircleBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -16,
  },
  activeEarningsCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 14,
  },
  activeEarningsLeft: {
    flex: 1,
  },
  activeEarningsLabel: {
    ...typography.meta,
    fontSize: 13,
    color: '#555555',
    marginBottom: 4,
  },
  activeEarningsAmount: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 48,
    lineHeight: 48,
    color: colors.black,
    marginBottom: 4,
  },
  activeEarningsSub: {
    ...typography.caption,
    fontSize: 12,
    color: '#555555',
  },
  chartBarsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
    height: 48,
  },
  chartBar: {
    width: 8,
    backgroundColor: colors.black,
    borderRadius: 4,
  },
  chartBarOrange: {
    backgroundColor: colors.orange,
  },
  alertCard: {
    backgroundColor: '#B4C4D0',
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  alertIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  alertExclamation: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 18,
    color: '#B4C4D0',
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    ...typography.bodyStrong,
    fontSize: 14,
    color: colors.black,
    marginBottom: 4,
  },
  alertBody: {
    ...typography.caption,
    fontSize: 12,
    lineHeight: 16,
    color: colors.black,
    marginBottom: 8,
  },
  alertLink: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 12,
    color: colors.black,
    textDecorationLine: 'underline',
    letterSpacing: 0.5,
  },
  upcomingHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  upcomingHeading: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 24,
    color: colors.cream,
    letterSpacing: 0.4,
  },
  seeAllText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 13,
    color: colors.orange,
    letterSpacing: 0.4,
  },
  eventCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    padding: 16,
    marginBottom: 20,
  },
  eventTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  eventDateText: {
    ...typography.bodyStrong,
    fontSize: 13,
    color: colors.black,
  },
  manageBtn: {
    backgroundColor: colors.black,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  manageBtnText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 11,
    color: colors.cream,
    letterSpacing: 0.4,
  },
  eventTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  eventTitleText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 22,
    color: colors.black,
    flex: 1,
  },
  eventRatioText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 22,
    color: '#666666',
  },
  seatSquaresRow: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 12,
  },
  seatSquareFilled: {
    width: 12,
    height: 12,
    backgroundColor: colors.black,
    borderRadius: 2,
  },
  seatSquareEmpty: {
    width: 12,
    height: 12,
    borderWidth: 1.5,
    borderColor: colors.black,
    borderRadius: 2,
  },
  eventDashedDivider: {
    height: 1,
    borderWidth: 1,
    borderColor: '#D4C9B7',
    borderStyle: 'dashed',
    marginBottom: 10,
  },
  eventBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eventWaiversText: {
    ...typography.caption,
    fontSize: 12,
    color: '#333333',
  },
  eventEarnedText: {
    ...typography.caption,
    fontSize: 12,
    color: '#333333',
  },
});
