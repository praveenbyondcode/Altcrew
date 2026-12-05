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
import Svg, { Rect, Circle, Defs, Pattern, Polygon } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  fonts,
  spacing,
} from '../../theme/headliner';

export interface HostEventManageScreenProps {
  eventName?: string;
  dateTimeStr?: string;
  daysToGo?: number;
  bookedCount?: number;
  capacity?: number;
  earnedAmount?: number;
  waiversCount?: number;
  coHostPhone?: string;
  onBack: () => void;
  onCheckIn?: () => void;
  onGuestList?: () => void;
  onShare?: () => void;
  onEditEvent?: () => void;
  onBroadcast?: () => void;
  onCoHost?: () => void;
  onWhatsAppGroup?: () => void;
  onFlashAlbum?: () => void;
  flashAlbumPendingRequests?: number;
  onCancelEvent?: () => void;
  onViewAsAttendee?: () => void;
}

/** Mountain halftone retro artwork matching the user's graphic */
const MountainThumbnail: React.FC = () => (
  <View style={styles.thumbnailWrapper}>
    <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
      <Defs>
        <Pattern id="manage-dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <Circle cx="3" cy="3" r="1.5" fill="#08090C" />
        </Pattern>
      </Defs>
      {/* Orange Background */}
      <Rect width="100" height="100" fill={colors.orange} />
      {/* Halftone dot pattern across sky */}
      <Rect width="100" height="100" fill="url(#manage-dots)" />
      {/* Black mountain peak silhouettes */}
      <Polygon points="0,100 0,68 28,34 56,66 84,28 100,58 100,100" fill="#08090C" />
      <Rect x="0" y="90" width="100" height="10" fill="#08090C" />
    </Svg>
  </View>
);

export const HostEventManageScreen: React.FC<HostEventManageScreenProps> = ({
  eventName = 'EVENT HUB',
  dateTimeStr = '',
  bookedCount = 0,
  capacity = 50,
  earnedAmount = 0,
  waiversCount = 0,
  coHostPhone = '',
  onBack,
  onCheckIn,
  onGuestList,
  onShare,
  onEditEvent,
  onBroadcast,
  onCoHost,
  onWhatsAppGroup,
  onFlashAlbum,
  flashAlbumPendingRequests = 0,
  onCancelEvent,
  onViewAsAttendee,
}) => {
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const handleShare = async () => {
    if (onShare) {
      onShare();
      return;
    }
    try {
      await Share.share({
        message: `Join our upcoming event: ${eventName} on ${dateTimeStr}!`,
      });
    } catch {
      // dismissed
    }
  };

  const handleCancel = () => {
    Alert.alert(
      'Cancel this event?',
      'If you cancel the event, all registered guests will automatically receive a full refund.',
      [
        { text: 'Keep Event', style: 'cancel' },
        {
          text: 'Yes, Cancel Event',
          style: 'destructive',
          onPress: () => {
            if (onCancelEvent) onCancelEvent();
            else onBack();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Header Row with Back Button and LIVE Badge */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={onBack}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backBtnCircle}
          >
            <Ionicons name="chevron-back" size={24} color={colors.black} />
          </TouchableOpacity>

          {/* Green LIVE Pill Badge */}
          <View style={styles.liveBadge}>
            <Text style={styles.liveBadgeText}>LIVE</Text>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Event Header Banner (Artwork + Title) */}
          <View style={styles.eventHeaderRow}>
            <MountainThumbnail />
            <View style={styles.eventInfoCol}>
              <Text style={styles.dateTimeText}>{dateTimeStr}</Text>
              <Text style={styles.eventTitleText}>{eventName}</Text>
            </View>
          </View>

          {/* 3 Metric Cards Row */}
          <View style={styles.metricsRow}>
            {/* Card 1: Booked */}
            <View style={styles.metricCard}>
              <Text style={styles.metricNumber}>
                {bookedCount}
                <Text style={styles.metricDenom}>/{capacity}</Text>
              </Text>
              <Text style={styles.metricLabel}>Booked</Text>
            </View>

            {/* Card 2: Earned */}
            <View style={styles.metricCard}>
              <Text style={styles.metricNumber}>₹{earnedAmount}</Text>
              <Text style={styles.metricLabel}>Earned</Text>
            </View>

            {/* Card 3: Waivers */}
            <View style={styles.metricCard}>
              <Text style={styles.metricNumber}>
                {waiversCount}
                <Text style={styles.metricDenom}>/{bookedCount}</Text>
              </Text>
              <Text style={styles.metricLabel}>Waivers</Text>
            </View>
          </View>

          {/* 2x2 Action Tiles Grid */}
          <View style={styles.actionGrid}>
            {/* Row 1: CHECK IN & GUEST LIST */}
            <View style={styles.gridRow}>
              {/* Tile 1: CHECK IN (Orange) */}
              <TouchableOpacity
                onPress={onCheckIn}
                activeOpacity={0.85}
                style={[styles.gridTile, styles.tileOrange]}
                accessibilityRole="button"
                accessibilityLabel="Check in attendees"
              >
                <Ionicons name="ticket-outline" size={26} color={colors.black} />
                <Text style={styles.tileText}>CHECK IN</Text>
              </TouchableOpacity>

              {/* Tile 2: GUEST LIST (Cream) */}
              <TouchableOpacity
                onPress={onGuestList}
                activeOpacity={0.85}
                style={[styles.gridTile, styles.tileCream]}
                accessibilityRole="button"
                accessibilityLabel="View guest list"
              >
                <Ionicons name="person-outline" size={26} color={colors.black} />
                <Text style={styles.tileText}>GUEST LIST</Text>
              </TouchableOpacity>
            </View>

            {/* Row 2: SHARE & EDIT EVENT */}
            <View style={styles.gridRow}>
              {/* Tile 3: SHARE (Cream) */}
              <TouchableOpacity
                onPress={handleShare}
                activeOpacity={0.85}
                style={[styles.gridTile, styles.tileCream]}
                accessibilityRole="button"
                accessibilityLabel="Share event"
              >
                <Ionicons name="share-outline" size={26} color={colors.black} />
                <Text style={styles.tileText}>SHARE</Text>
              </TouchableOpacity>

              {/* Tile 4: EDIT EVENT (Cream) */}
              <TouchableOpacity
                onPress={onEditEvent}
                activeOpacity={0.85}
                style={[styles.gridTile, styles.tileCream]}
                accessibilityRole="button"
                accessibilityLabel="Edit event"
              >
                <Ionicons name="menu-outline" size={26} color={colors.black} />
                <Text style={styles.tileText}>EDIT EVENT</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Direct CTA: View Event as Attendee in User Dashboard */}
          {onViewAsAttendee && (
            <TouchableOpacity
              onPress={onViewAsAttendee}
              activeOpacity={0.85}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: colors.orange,
                paddingVertical: 14,
                paddingHorizontal: 16,
                borderRadius: 12,
                marginTop: 14,
                borderWidth: 2,
                borderColor: colors.black,
              }}
              accessibilityRole="button"
              accessibilityLabel="View event in user dashboard"
            >
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: colors.black,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 12,
                }}
              >
                <Ionicons name="eye" size={20} color={colors.cream} />
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontFamily: fonts.display,
                    fontSize: 16,
                    color: colors.black,
                    letterSpacing: 0.5,
                  }}
                >
                  VIEW ON USER DASHBOARD 👁️
                </Text>
                <Text
                  style={{
                    fontFamily: fonts.text400,
                    fontSize: 12,
                    color: '#2A1805',
                    marginTop: 2,
                  }}
                >
                  See how athletes discover and book this event
                </Text>
              </View>
              <Ionicons name="arrow-forward" size={20} color={colors.black} />
            </TouchableOpacity>
          )}

          {/* Secondary Management Rows Card */}
          <View style={styles.managementCard}>
            {/* 1. Broadcast to guests */}
            <TouchableOpacity
              onPress={onBroadcast}
              activeOpacity={0.7}
              style={styles.mgmtRow}
              accessibilityRole="button"
              accessibilityLabel="Broadcast to guests"
            >
              <View style={styles.mgmtIconCircle}>
                <Ionicons name="notifications" size={17} color={colors.cream} />
              </View>
              <View style={styles.mgmtTextCol}>
                <Text style={styles.mgmtTitle}>Broadcast to guests</Text>
                <Text style={styles.mgmtSubtitle}>
                  Only people going to this event
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.black} />
            </TouchableOpacity>

            <View style={styles.mgmtDivider} />

            {/* 2. Flash album */}
            <TouchableOpacity
              onPress={onFlashAlbum}
              activeOpacity={0.7}
              style={styles.mgmtRow}
              accessibilityRole="button"
              accessibilityLabel="Flash album"
            >
              <View style={styles.mgmtIconCircle}>
                <Ionicons name="images" size={17} color={colors.cream} />
              </View>
              <View style={styles.mgmtTextCol}>
                <Text style={styles.mgmtTitle}>Flash album</Text>
                <Text style={styles.mgmtSubtitle}>
                  {flashAlbumPendingRequests > 0
                    ? `${flashAlbumPendingRequests} removal request${flashAlbumPendingRequests === 1 ? '' : 's'} to review`
                    : 'Remove photos and answer guest requests'}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.black} />
            </TouchableOpacity>

            <View style={styles.mgmtDivider} />

            {/* 3. Co-host */}
            <TouchableOpacity
              onPress={onCoHost}
              activeOpacity={0.7}
              style={styles.mgmtRow}
              accessibilityRole="button"
              accessibilityLabel="Co-host"
            >
              <View style={styles.mgmtIconCircle}>
                <Ionicons name="person" size={17} color={colors.cream} />
              </View>
              <View style={styles.mgmtTextCol}>
                <Text style={styles.mgmtTitle}>Co-host</Text>
                <Text style={styles.mgmtSubtitle}>
                  {coHostPhone
                    ? `1 invite sent: +91 ${coHostPhone}`
                    : 'None yet. Add someone to help'}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.black} />
            </TouchableOpacity>

            <View style={styles.mgmtDivider} />

            {/* 4. WhatsApp group */}
            <TouchableOpacity
              onPress={onWhatsAppGroup}
              activeOpacity={0.7}
              style={styles.mgmtRow}
              accessibilityRole="button"
              accessibilityLabel="WhatsApp group"
            >
              <View style={styles.mgmtIconCircle}>
                <Ionicons name="share-outline" size={17} color={colors.cream} />
              </View>
              <View style={styles.mgmtTextCol}>
                <Text style={styles.mgmtTitle}>WhatsApp group</Text>
                <Text style={styles.mgmtSubtitle}>
                  Add a link so guests can join
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.black} />
            </TouchableOpacity>
          </View>

          {/* Bottom Actions: Cancel this event & Disclaimer */}
          <View style={styles.cancelSection}>
            <TouchableOpacity
              onPress={handleCancel}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel="Cancel this event"
            >
              <Text style={styles.cancelLinkText}>Cancel this event</Text>
            </TouchableOpacity>

            <Text style={styles.cancelNoticeText}>
              Edits after people book send them a notification.
            </Text>
          </View>
        </ScrollView>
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
  headerRow: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtnCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  liveBadge: {
    backgroundColor: '#2DB56A',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveBadgeText: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: '#08090C',
    letterSpacing: 0.6,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 36,
  },
  eventHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  thumbnailWrapper: {
    width: 72,
    height: 72,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#08090C',
    marginRight: 14,
  },
  eventInfoCol: {
    flex: 1,
    justifyContent: 'center',
  },
  dateTimeText: {
    fontFamily: fonts.text400,
    fontSize: 13.5,
    color: '#C9C1AE',
    marginBottom: 4,
  },
  eventTitleText: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 30,
    color: colors.cream,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  metricCard: {
    flex: 1,
    backgroundColor: colors.cream,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 2,
    borderColor: '#08090C',
  },
  metricNumber: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 28,
    color: '#08090C',
    letterSpacing: 0.2,
  },
  metricDenom: {
    fontFamily: fonts.text700,
    fontSize: 15,
    color: '#71717A',
  },
  metricLabel: {
    fontFamily: fonts.text400,
    fontSize: 13,
    color: '#08090C',
    marginTop: 2,
  },
  actionGrid: {
    gap: 10,
    marginBottom: 16,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 10,
  },
  gridTile: {
    flex: 1,
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderWidth: 2,
    borderColor: '#08090C',
    justifyContent: 'space-between',
    minHeight: 90,
  },
  tileOrange: {
    backgroundColor: colors.orange,
  },
  tileCream: {
    backgroundColor: colors.cream,
  },
  tileText: {
    fontFamily: fonts.display,
    fontSize: 22,
    lineHeight: 24,
    color: '#08090C',
    letterSpacing: 0.6,
    marginTop: 10,
    textTransform: 'uppercase',
  },
  managementCard: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 2,
    borderColor: '#08090C',
    marginBottom: 26,
  },
  mgmtRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  mgmtIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#08090C',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  mgmtTextCol: {
    flex: 1,
    paddingRight: 8,
  },
  mgmtTitle: {
    fontFamily: fonts.text700,
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.black,
    lineHeight: 20,
  },
  mgmtSubtitle: {
    fontFamily: fonts.text400,
    fontSize: 12.5,
    lineHeight: 16,
    color: '#746D5F',
    marginTop: 2,
  },
  mgmtDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
    marginVertical: 4,
  },
  cancelSection: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  cancelLinkText: {
    fontFamily: fonts.text700,
    fontSize: 15,
    fontWeight: '700',
    color: '#FF443A',
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
  cancelNoticeText: {
    fontFamily: fonts.text400,
    fontSize: 12,
    lineHeight: 16,
    color: '#8A8A8E',
    textAlign: 'center',
    marginTop: 8,
  },
});
