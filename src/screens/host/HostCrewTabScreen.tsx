import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Share,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, {
  Rect,
  Circle,
  Polygon,
  Path,
  G,
} from 'react-native-svg';
import {
  colors,
  typography,
  spacing,
  radius,
  rotations,
} from '../../theme/headliner';
import {
  Ribbon,
  TabBar,
  TabName,
} from '../../components/headliner';
import { HostCreateSheet } from './HostCreateSheet';

export interface HostCrewTabScreenProps {
  crewName?: string;
  crewSlug?: string;
  membersCount?: number;
  eventsLiveCount?: number;
  membershipsCount?: number;
  currentTab?: TabName;
  broadcasts?: Array<{ id: string; title: string; subtitle: string }>;
  hasMembership?: boolean;
  showSavedToast?: boolean;
  membershipName?: string;
  membershipPrice?: number;
  membershipPerks?: string[];
  onDismissSavedToast?: () => void;
  onBackToAttendee?: () => void;
  onBroadcasts?: () => void;
  onNewBroadcast?: () => void;
  onEditCrewPage?: () => void;
  onCreateMembership?: () => void;
  onEditMembership?: () => void;
  onCreateEvent?: () => void;
  onTabPress: (tab: TabName) => void;
  onPlusPress?: () => void;
}

export const HostCrewTabScreen: React.FC<HostCrewTabScreenProps> = ({
  crewName = 'YOUR CREW',
  crewSlug = 'your-crew',
  membersCount,
  eventsLiveCount = 0,
  membershipsCount,
  currentTab = 'CREW',
  broadcasts = [],
  hasMembership = false,
  showSavedToast = false,
  membershipName = 'CREW MEMBERSHIP',
  membershipPrice = 0,
  membershipPerks = [],
  onDismissSavedToast,
  onBackToAttendee,
  onBroadcasts,
  onNewBroadcast,
  onEditCrewPage,
  onCreateMembership,
  onEditMembership,
  onCreateEvent,
  onTabPress,
  onPlusPress,
}) => {
  const [createSheetVisible, setCreateSheetVisible] = useState(false);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out ${crewName} on AltCrew: https://altcrew.in/${crewSlug}`,
      });
    } catch {
      Alert.alert('Share', `https://altcrew.in/${crewSlug}`);
    }
  };

  // Halftone sky dots generation for the retro athletic cycling banner (empty state)
  const skyDots: Array<{ cx: number; cy: number; r: number }> = [];
  for (let y = 8; y < 110; y += 12) {
    for (let x = 8; x < 380; x += 12) {
      const r = Math.max(0.9, 2.8 - Math.abs(y - 50) / 35);
      skyDots.push({ cx: x, cy: y, r });
    }
  }

  // Dotted line separator dots under the hero
  const groundDots: Array<{ cx: number }> = [];
  for (let x = 6; x < 380; x += 8) {
    groundDots.push({ cx: x });
  }

  // Derive counts based on real state
  const resolvedMembersCount =
    membersCount !== undefined ? membersCount : hasMembership ? 1 : 0;
  const resolvedMembershipsCount =
    membershipsCount !== undefined ? membershipsCount : hasMembership ? 1 : 0;

  // Split crew name into two words for Anton styling
  const nameParts = (crewName || 'YOUR CREW').trim().split(' ');
  const crewLine1 = nameParts[0] || 'YOUR';
  const crewLine2 = nameParts.slice(1).join(' ') || (nameParts.length === 1 ? 'CREW' : '');

  // Format perks subtitle
  const perksDisplay =
    membershipPerks && membershipPerks.length > 0
      ? membershipPerks.join(' · ')
      : '20% off tickets · Book early';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {hasMembership ? (
            /* ======================================================= */
            /* STATE B: Published Membership View (Pixel-perfect match)  */
            /* ======================================================= */
            <>
              {/* Green Saved Toast Pill */}
              {showSavedToast && (
                <TouchableOpacity
                  onPress={onDismissSavedToast}
                  activeOpacity={0.9}
                  style={styles.savedBanner}
                  accessibilityRole="alert"
                  accessibilityLabel="Saved. Your crew is up to date."
                >
                  <Ionicons
                    name="checkmark"
                    size={20}
                    color={colors.black}
                    style={styles.savedBannerIcon}
                  />
                  <Text style={styles.savedBannerText}>
                    Saved. Your crew is up to date.
                  </Text>
                </TouchableOpacity>
              )}

              {/* Title: STRIDE (cream) COLLECTIVE (orange) */}
              <View style={styles.titleRow}>
                <Text style={styles.titleCream}>{crewLine1} </Text>
                <Text style={styles.titleOrange}>{crewLine2}</Text>
              </View>

              {/* 3 Metric Cards Row (128 Members | 2 Events live | 1 Membership) */}
              <View style={styles.statsRow}>
                {/* Card 1: Members */}
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>{resolvedMembersCount}</Text>
                  <Text style={styles.statLabel}>Members</Text>
                </View>

                {/* Card 2: Events live */}
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>{eventsLiveCount}</Text>
                  <Text style={styles.statLabel}>Events live</Text>
                </View>

                {/* Card 3: Membership (singular if 1) */}
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>
                    {resolvedMembershipsCount}
                  </Text>
                  <Text style={styles.statLabel}>
                    {resolvedMembershipsCount === 1
                      ? 'Membership'
                      : 'Memberships'}
                  </Text>
                </View>
              </View>

              {/* MEMBERSHIPS Header */}
              <Text style={styles.sectionHeader}>MEMBERSHIPS</Text>

              {/* Live Membership Card */}
              <View style={styles.liveMembershipCard}>
                {/* Pink Sawtooth LIVE Ribbon */}
                <View style={styles.liveRibbonPosition}>
                  <Ribbon
                    text="LIVE"
                    color="#F7A3B5"
                    textColor={colors.black}
                    width={76}
                    height={26}
                    rotation="-7deg"
                  />
                </View>

                {/* Card Header: STRIDE PLUS & Price */}
                <View style={styles.liveCardHeaderRow}>
                  <Text style={styles.liveCardTitle}>{membershipName}</Text>
                  <View style={styles.liveCardPriceWrapper}>
                    <Text style={styles.liveCardPrice}>₹{membershipPrice}</Text>
                    <Text style={styles.liveCardPriceUnit}>/mo</Text>
                  </View>
                </View>

                {/* Perks bullet line */}
                <Text style={styles.liveCardPerksText}>{perksDisplay}</Text>

                {/* Dashed line */}
                <View style={styles.cardDashedLine} />

                {/* Footer row: Members: count so far & EDIT */}
                <View style={styles.liveCardFooterRow}>
                  <Text style={styles.liveCardMembersText}>
                    Members:{' '}
                    <Text style={styles.liveCardMembersTextBold}>
                      {resolvedMembersCount} so far
                    </Text>
                  </Text>
                  <TouchableOpacity
                    onPress={
                      onEditMembership ||
                      (() =>
                        Alert.alert('Edit Membership', 'Opening membership editor.'))
                    }
                    activeOpacity={0.7}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    accessibilityRole="button"
                    accessibilityLabel="Edit membership"
                  >
                    <Text style={styles.liveCardEditText}>EDIT</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* BROADCASTS Header */}
              <Text style={styles.sectionHeader}>BROADCASTS</Text>

              {/* Broadcasts Card */}
              <View style={styles.broadcastsCard}>
                {broadcasts && broadcasts.length > 0 ? (
                  broadcasts.map((b, idx) => (
                    <TouchableOpacity
                      key={b.id || idx}
                      onPress={onNewBroadcast || onBroadcasts}
                      activeOpacity={0.7}
                      style={[styles.broadcastRow, idx > 0 && styles.broadcastRowSpaced]}
                      accessibilityRole="button"
                      accessibilityLabel={b.title}
                    >
                      <View style={styles.broadcastIconCircle}>
                        <Ionicons
                          name="notifications"
                          size={17}
                          color={colors.cream}
                        />
                      </View>
                      <View style={styles.broadcastTextCol}>
                        <Text style={styles.broadcastTitle}>{b.title}</Text>
                        <Text style={styles.broadcastSubtitle}>{b.subtitle}</Text>
                      </View>
                      <Ionicons
                        name="chevron-forward"
                        size={18}
                        color={colors.black}
                      />
                    </TouchableOpacity>
                  ))
                ) : null}

                {/* New broadcast action row */}
                <TouchableOpacity
                  onPress={onNewBroadcast || onBroadcasts}
                  activeOpacity={0.7}
                  style={[
                    styles.broadcastRow,
                    broadcasts && broadcasts.length > 0 && styles.broadcastRowSpaced,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="New broadcast"
                >
                  <View style={styles.broadcastIconCircle}>
                    <Ionicons
                      name="add"
                      size={17}
                      color={colors.cream}
                    />
                  </View>
                  <View style={styles.broadcastTextCol}>
                    <Text style={styles.broadcastTitle}>New broadcast</Text>
                    <Text style={styles.broadcastSubtitle}>
                      Message all members or one event
                    </Text>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={18}
                    color={colors.black}
                  />
                </TouchableOpacity>
              </View>
            </>
          ) : (
            /* ======================================================= */
            /* STATE A: Initial Empty / Draft State                     */
            /* ======================================================= */
            <>
              {/* Top Bar with HOST MODE Ribbon on left & Circular Share button on right */}
              <View style={styles.topBar}>
                <Ribbon text="HOST MODE" rotation={rotations.ribbon} />

                <TouchableOpacity
                  onPress={handleShare}
                  activeOpacity={0.8}
                  style={styles.shareBtnCircle}
                  accessibilityRole="button"
                  accessibilityLabel="Share crew page"
                >
                  <Ionicons name="share-outline" size={20} color={colors.black} />
                </TouchableOpacity>
              </View>

              {/* Cyclists Halftone Banner */}
              <View style={styles.bannerWrapper}>
                <Svg width="100%" height={135} viewBox="0 0 380 135">
                  <Rect x="0" y="0" width="380" height="135" fill={colors.black} />

                  {/* Halftone Dot Sky */}
                  <G opacity={0.65}>
                    {skyDots.map((dot, idx) => (
                      <Circle
                        key={idx}
                        cx={dot.cx}
                        cy={dot.cy}
                        r={dot.r}
                        fill={colors.cream}
                      />
                    ))}
                  </G>

                  {/* Big Cream Moon / Sun behind cyclists */}
                  <Circle cx="240" cy="65" r="46" fill={colors.cream} />

                  {/* Mountain silhouettes */}
                  <Polygon
                    points="0,95 70,62 150,90 250,52 380,100 380,135 0,135"
                    fill="#1C1C1E"
                  />

                  {/* Foreground black hill ridge */}
                  <Path
                    d="M 0 108 Q 160 90 280 98 T 380 108 L 380 135 L 0 135 Z"
                    fill={colors.black}
                  />

                  {/* Cyclist 1 (Left - Trailing Cyclist) */}
                  <G transform="translate(152, 60) scale(0.68)">
                    <Circle cx="12" cy="40" r="12" stroke={colors.black} strokeWidth="3" fill="none" />
                    <Circle cx="50" cy="40" r="12" stroke={colors.black} strokeWidth="3" fill="none" />
                    <Path d="M 12 40 L 30 40 L 46 26 L 30 26 Z" stroke={colors.black} strokeWidth="3.5" fill="none" />
                    <Path d="M 30 40 L 26 20" stroke={colors.black} strokeWidth="3.5" />
                    <Path d="M 50 40 L 44 20" stroke={colors.black} strokeWidth="3.5" />
                    <Circle cx="34" cy="6" r="5" fill={colors.black} />
                    <Path d="M 34 11 L 30 24 L 38 32" stroke={colors.black} strokeWidth="4" strokeLinecap="round" />
                    <Path d="M 30 18 L 44 20" stroke={colors.black} strokeWidth="3" strokeLinecap="round" />
                  </G>

                  {/* Cyclist 2 (Right - Lead Cyclist) */}
                  <G transform="translate(208, 46) scale(0.85)">
                    <Circle cx="14" cy="42" r="14" stroke={colors.black} strokeWidth="3.5" fill="none" />
                    <Circle cx="56" cy="42" r="14" stroke={colors.black} strokeWidth="3.5" fill="none" />
                    <Path d="M 14 42 L 34 42 L 52 26 L 34 26 Z" stroke={colors.black} strokeWidth="4" fill="none" />
                    <Path d="M 34 42 L 30 20" stroke={colors.black} strokeWidth="4" />
                    <Path d="M 56 42 L 50 18" stroke={colors.black} strokeWidth="4" />
                    <Circle cx="38" cy="4" r="5.5" fill={colors.black} />
                    <Path d="M 38 9 L 34 24 L 42 34" stroke={colors.black} strokeWidth="4.5" strokeLinecap="round" />
                    <Path d="M 34 18 L 50 20" stroke={colors.black} strokeWidth="3.5" strokeLinecap="round" />
                  </G>

                  {/* Bottom dotted pattern band */}
                  <G opacity={0.5}>
                    {groundDots.map((pt, idx) => (
                      <Circle key={idx} cx={pt.cx} cy={126} r={1.2} fill={colors.cream} />
                    ))}
                  </G>
                </Svg>
              </View>

              {/* Crew Name Title (STRIDE in Cream, COLLECTIVE in Orange) */}
              <View style={styles.titleRow}>
                <Text style={styles.titleCream}>{crewLine1} </Text>
                <Text style={styles.titleOrange}>{crewLine2}</Text>
              </View>

              {/* 3 Metric Cards Row (Members | Events live | Memberships) */}
              <View style={styles.statsRow}>
                {/* Card 1: Members */}
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>{resolvedMembersCount}</Text>
                  <Text style={styles.statLabel}>Members</Text>
                </View>

                {/* Card 2: Events live */}
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>{eventsLiveCount}</Text>
                  <Text style={styles.statLabel}>Events live</Text>
                </View>

                {/* Card 3: Memberships */}
                <View style={styles.statCard}>
                  <Text style={styles.statNumber}>
                    {resolvedMembershipsCount}
                  </Text>
                  <Text style={styles.statLabel}>Memberships</Text>
                </View>
              </View>

              {/* Management Card (Broadcasts & Edit crew page) */}
              <View style={styles.managementCard}>
                {/* Row 1: Broadcasts */}
                <TouchableOpacity
                  onPress={onBroadcasts}
                  activeOpacity={0.7}
                  style={styles.mgmtRow}
                  accessibilityRole="button"
                  accessibilityLabel="Broadcasts"
                >
                  <View style={styles.mgmtIconCircle}>
                    <Ionicons name="notifications" size={17} color={colors.cream} />
                  </View>
                  <View style={styles.mgmtTextCol}>
                    <Text style={styles.mgmtTitle}>Broadcasts</Text>
                    <Text style={styles.mgmtSubtitle}>
                      None sent yet. Send one when plans change.
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={colors.black} />
                </TouchableOpacity>

                <View style={styles.mgmtDivider} />

                {/* Row 2: Edit crew page */}
                <TouchableOpacity
                  onPress={onEditCrewPage}
                  activeOpacity={0.7}
                  style={styles.mgmtRow}
                  accessibilityRole="button"
                  accessibilityLabel="Edit crew page"
                >
                  <View style={styles.mgmtIconCircle}>
                    <Ionicons name="share-outline" size={17} color={colors.cream} />
                  </View>
                  <View style={styles.mgmtTextCol}>
                    <Text style={styles.mgmtTitle}>Edit crew page</Text>
                    <Text style={styles.mgmtSubtitle}>
                      Name, link, photo, about
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={colors.black} />
                </TouchableOpacity>
              </View>

              {/* MEMBERSHIPS Header with 3D Cyan Shadow */}
              <Text style={styles.membershipsHeader}>MEMBERSHIPS</Text>

              {/* Slate Blue-Gray Memberships Card */}
              <View style={styles.membershipsCard}>
                <Text style={styles.noneYetTitle}>NONE YET</Text>
                <Text style={styles.noneYetSubtitle}>
                  Offer a monthly plan with perks. You set the price.
                </Text>

                <TouchableOpacity
                  onPress={
                    onCreateMembership ||
                    (() =>
                      Alert.alert(
                        'Memberships',
                        'Membership plans creator opening soon.'
                      ))
                  }
                  activeOpacity={0.85}
                  style={styles.createMembershipBtn}
                  accessibilityRole="button"
                  accessibilityLabel="Create a membership"
                >
                  <Text style={styles.createMembershipBtnText}>
                    CREATE A MEMBERSHIP
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </ScrollView>

        {/* 5-Item TabBar with CREW tab active */}
        <TabBar
          currentTab={currentTab}
          onTabPress={onTabPress}
          onPlusPress={() => setCreateSheetVisible(true)}
        />

        {/* Create Bottom Sheet: Event, Membership, Broadcast */}
        <HostCreateSheet
          visible={createSheetVisible}
          onClose={() => setCreateSheetVisible(false)}
          onCreateEvent={() => {
            setCreateSheetVisible(false);
            if (onCreateEvent) onCreateEvent();
            else if (onPlusPress) onPlusPress();
          }}
          onCreateMembership={() => {
            setCreateSheetVisible(false);
            onCreateMembership?.();
          }}
          onBroadcast={() => {
            setCreateSheetVisible(false);
            if (onNewBroadcast) onNewBroadcast();
            else if (onBroadcasts) onBroadcasts();
          }}
          onAddCoHost={() => setCreateSheetVisible(false)}
          onCreateAnotherCrew={() => setCreateSheetVisible(false)}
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
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 130,
  },
  /* Top Bar (Draft mode) */
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingTop: 4,
  },
  shareBtnCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerWrapper: {
    width: '100%',
    height: 135,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: colors.black,
    marginBottom: 18,
  },
  /* Green Toast Banner */
  savedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#26AA63',
    borderRadius: radius.pill,
    paddingVertical: 12,
    paddingHorizontal: 18,
    marginBottom: 20,
    marginTop: 2,
  },
  savedBannerIcon: {
    marginRight: 10,
  },
  savedBannerText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 15,
    fontWeight: '700',
    color: colors.black,
    letterSpacing: 0.2,
  },
  /* Header Title */
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  titleCream: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 40,
    lineHeight: 42,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  titleOrange: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 40,
    lineHeight: 42,
    color: colors.orange,
    letterSpacing: 0.5,
  },
  /* 3 Stat Cards */
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.cream,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'flex-start',
    paddingLeft: 14,
  },
  statNumber: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 34,
    lineHeight: 36,
    color: colors.black,
    letterSpacing: 0.5,
  },
  statLabel: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13,
    color: '#555555',
    marginTop: 2,
  },
  /* Section Headers */
  sectionHeader: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 32,
    lineHeight: 34,
    color: colors.cream,
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  /* Live Membership Card */
  liveMembershipCard: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    padding: 18,
    marginBottom: 24,
    position: 'relative',
  },
  liveRibbonPosition: {
    position: 'absolute',
    top: -10,
    right: 12,
    zIndex: 10,
  },
  liveCardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
    paddingRight: 64, // leave room for the live sticker
  },
  liveCardTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 32,
    lineHeight: 34,
    color: colors.black,
    letterSpacing: 0.5,
  },
  liveCardPriceWrapper: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  liveCardPrice: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 24,
    lineHeight: 26,
    color: colors.black,
    letterSpacing: 0.5,
  },
  liveCardPriceUnit: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    fontWeight: '700',
    color: colors.black,
  },
  liveCardPerksText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    color: '#1A1A1A',
    letterSpacing: 0.2,
    marginBottom: 14,
  },
  cardDashedLine: {
    height: 1,
    borderWidth: 1,
    borderColor: '#DDD4C4',
    borderStyle: 'dashed',
    marginBottom: 14,
  },
  liveCardFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  liveCardMembersText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 13,
    color: '#666666',
  },
  liveCardMembersTextBold: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 13,
    color: '#1A1A1A',
    fontWeight: '700',
  },
  liveCardEditText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 16,
    letterSpacing: 0.8,
    color: colors.black,
  },
  /* Broadcasts Card */
  broadcastsCard: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 20,
  },
  broadcastRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  broadcastRowSpaced: {
    marginTop: 12,
  },
  broadcastIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  broadcastTextCol: {
    flex: 1,
    paddingRight: 8,
  },
  broadcastTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 15,
    fontWeight: '700',
    color: colors.black,
    letterSpacing: 0.2,
  },
  broadcastSubtitle: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  /* Management Card (Draft mode) */
  managementCard: {
    backgroundColor: colors.cream,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 24,
  },
  mgmtRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  mgmtIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  mgmtTextCol: {
    flex: 1,
    paddingRight: 8,
  },
  mgmtTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 15,
    color: colors.black,
    letterSpacing: 0.3,
  },
  mgmtSubtitle: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  mgmtDivider: {
    height: 1,
    backgroundColor: '#E5DCCE',
    marginVertical: 10,
  },
  /* Memberships Draft Card */
  membershipsHeader: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 32,
    lineHeight: 34,
    color: colors.cream,
    letterSpacing: 0.5,
    marginBottom: 14,
    textShadowColor: '#00C2FF',
    textShadowOffset: { width: 1.5, height: 1.5 },
    textShadowRadius: 0,
  },
  membershipsCard: {
    backgroundColor: '#BAC8D3',
    borderRadius: 18,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  noneYetTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 36,
    lineHeight: 38,
    color: colors.black,
    letterSpacing: 0.5,
    marginBottom: 10,
    textAlign: 'center',
  },
  noneYetSubtitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14,
    lineHeight: 20,
    color: '#1A1A1A',
    textAlign: 'center',
    maxWidth: 280,
    marginBottom: 22,
  },
  createMembershipBtn: {
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    paddingVertical: 15,
    paddingHorizontal: 28,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 300,
  },
  createMembershipBtnText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 17,
    letterSpacing: 0.6,
    color: colors.black,
    textTransform: 'uppercase',
  },
});
