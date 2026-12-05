import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Share,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Circle, Path, G, Polygon } from 'react-native-svg';
import { colors, fonts, spacing, radius, borders } from '../../theme/headliner';
import { AltEvent } from '../../types';

interface Screen15CrewDetailProps {
  onBack: () => void;
  onSelectEvent: (event: Partial<AltEvent>) => void;
  crewName?: string;
}

export const Screen15CrewDetail: React.FC<Screen15CrewDetailProps> = ({
  onBack,
  onSelectEvent,
  crewName = 'STRIDE COLLECTIVE',
}) => {
  const [isFollowing, setIsFollowing] = useState(true);
  const [followerCount, setFollowerCount] = useState(1204);

  const toggleFollow = () => {
    setIsFollowing((prev) => !prev);
    setFollowerCount((prev) => (isFollowing ? prev - 1 : prev + 1));
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Join ${crewName} on AltCrew! Weekend runs and treks for every pace: altcrew.app/crews/stride-collective`,
      });
    } catch {
      // Ignored
    }
  };

  const handleWhatsApp = () => {
    Alert.alert(
      'WhatsApp Community',
      'Opening Stride Collective dedicated WhatsApp group for weekly route drops and chat.'
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Header Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.iconCircle}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Back"
          >
            <Ionicons name="chevron-back" size={20} color={colors.cream} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleShare}
            style={styles.iconCircle}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Share crew"
          >
            <Ionicons name="share-outline" size={19} color={colors.cream} />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Hero Banner Illustration */}
          <View style={styles.heroBanner}>
            <Svg width="100%" height={120} viewBox="0 0 350 120">
              <Rect width="350" height="120" fill="#121316" />
              {/* Halftone dots in sky */}
              <G opacity={0.4}>
                {Array.from({ length: 6 }).map((_, r) =>
                  Array.from({ length: 28 }).map((__, c) => (
                    <Circle
                      key={`b-dot-${r}-${c}`}
                      cx={c * 12.5 + 6}
                      cy={r * 12.5 + 6}
                      r={Math.max(0.8, 2 - r * 0.25)}
                      fill={colors.cream}
                    />
                  ))
                )}
              </G>
              {/* Moon / Sun */}
              <Circle cx="175" cy="55" r="32" fill={colors.cream} />
              {/* Rolling hill */}
              <Path d="M 0 85 Q 175 60 350 85 L 350 120 L 0 120 Z" fill={colors.black} />
              {/* Runner Silhouettes */}
              <G transform="translate(145, 36) scale(0.65)">
                <Circle cx="12" cy="6" r="5" fill={colors.black} />
                <Path d="M 12 11 L 15 28" stroke={colors.black} strokeWidth="4" />
                <Path d="M 6 15 L 14 18 L 22 13" stroke={colors.black} strokeWidth="3" />
                <Path d="M 15 28 L 8 40 L 4 48" stroke={colors.black} strokeWidth="3.5" />
                <Path d="M 15 28 L 22 38 L 26 44" stroke={colors.black} strokeWidth="3.5" />
              </G>
              <G transform="translate(182, 38) scale(0.65)">
                <Circle cx="12" cy="6" r="5" fill={colors.black} />
                <Path d="M 12 11 L 16 30" stroke={colors.black} strokeWidth="4" />
                <Path d="M 4 16 L 14 20 L 24 14" stroke={colors.black} strokeWidth="3.5" />
                <Path d="M 16 30 L 8 42 L 2 52" stroke={colors.black} strokeWidth="3.5" />
                <Path d="M 16 30 L 25 40 L 30 46" stroke={colors.black} strokeWidth="3.5" />
              </G>
            </Svg>
          </View>

          {/* Avatar and Follow Row */}
          <View style={styles.profileHeaderRow}>
            <View style={styles.crewBadge}>
              <Text style={styles.crewBadgeText}>SC</Text>
            </View>

            <TouchableOpacity
              onPress={toggleFollow}
              activeOpacity={0.8}
              style={[
                styles.followBtn,
                isFollowing && styles.followingBtn,
              ]}
            >
              <Text
                style={[
                  styles.followBtnText,
                  isFollowing && styles.followingBtnText,
                ]}
              >
                {isFollowing ? '✓ FOLLOWING' : '+ FOLLOW'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Title: STRIDE COLLECTIVE */}
          <Text style={styles.crewTitle}>{crewName}</Text>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {followerCount.toLocaleString()}
              </Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>48</Text>
              <Text style={styles.statLabel}>Events</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>★ 4.9</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
          </View>

          {/* Bio - Exact copy */}
          <Text style={styles.bioText}>
            Weekend runs and treks for every pace. All welcome. Nobody runs alone, and there's always coffee after.
          </Text>

          {/* Activity Pills */}
          <View style={styles.pillsRow}>
            <View style={styles.activityPill}>
              <Text style={styles.activityPillText}>RUNNING</Text>
            </View>
            <View style={styles.activityPill}>
              <Text style={styles.activityPillText}>TREKKING</Text>
            </View>
          </View>

          {/* WhatsApp Banner */}
          <TouchableOpacity
            onPress={handleWhatsApp}
            activeOpacity={0.85}
            style={styles.whatsAppCard}
          >
            <View style={styles.waIconBox}>
              <Ionicons name="logo-whatsapp" size={24} color="#25D366" />
            </View>
            <View style={styles.waInfo}>
              <Text style={styles.waTitle}>Ask the crew on WhatsApp</Text>
              <Text style={styles.waSubtitle}>
                Dedicated community chat for Sunday morning runs
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.dimOnBlack} />
          </TouchableOpacity>

          {/* UPCOMING Section */}
          <Text style={styles.sectionTitle}>UPCOMING</Text>

          {/* Event Card */}
          <TouchableOpacity
            onPress={() =>
              onSelectEvent({
                id: 'evt-stride-10k',
                title: 'SUNDAY SUNRISE 10K',
                communityName: 'Stride Collective',
                meetingPoint: 'Church Road',
              })
            }
            activeOpacity={0.85}
            style={styles.eventCard}
          >
            <View style={styles.eventThumb}>
              <Ionicons name="image-outline" size={24} color="#666666" />
            </View>
            <View style={styles.eventInfo}>
              <Text style={styles.eventDate}>Sun 20 Oct · 6:30 AM</Text>
              <Text style={styles.eventHeading}>SUNDAY SUNRISE 10K</Text>
              <Text style={styles.eventLocation}>Stride Collective · Church Road</Text>
              <View style={styles.eventBottomRow}>
                <Text style={styles.eventPrice}>₹299</Text>
                <Text style={styles.eventSpots}>12 GOING</Text>
              </View>
            </View>
          </TouchableOpacity>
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
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 8,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: '#1C1C1E',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 110,
  },
  heroBanner: {
    borderRadius: radius.card,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: borders.ink,
    borderColor: '#24262E',
  },
  profileHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  crewBadge: {
    width: 54,
    height: 54,
    borderRadius: radius.pill,
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  crewBadgeText: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.black,
    fontWeight: '900',
  },
  followBtn: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.cream,
    backgroundColor: 'transparent',
  },
  followingBtn: {
    backgroundColor: colors.cream,
    borderColor: colors.cream,
  },
  followBtnText: {
    fontFamily: fonts.display,
    fontSize: 13,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  followingBtnText: {
    color: colors.black,
  },
  crewTitle: {
    fontFamily: fonts.display,
    fontSize: 34,
    lineHeight: 34,
    color: colors.cream,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 14,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121316',
    borderRadius: radius.card,
    borderWidth: borders.ink,
    borderColor: '#24262E',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.cream,
    marginBottom: 2,
  },
  statLabel: {
    fontFamily: fonts.text400,
    fontSize: 11,
    color: colors.dimOnBlack,
    textTransform: 'uppercase',
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#2A2D35',
  },
  bioText: {
    fontFamily: fonts.text400,
    fontSize: 14,
    lineHeight: 20,
    color: colors.mutedOnBlack,
    marginBottom: 14,
  },
  pillsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 18,
  },
  activityPill: {
    backgroundColor: '#1E2026',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: '#2E313D',
  },
  activityPillText: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  whatsAppCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F1A15',
    borderRadius: radius.card,
    borderWidth: borders.ink,
    borderColor: '#1D3B2E',
    padding: 14,
    marginBottom: 24,
  },
  waIconBox: {
    width: 42,
    height: 42,
    borderRadius: radius.pill,
    backgroundColor: '#122E22',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  waInfo: {
    flex: 1,
  },
  waTitle: {
    fontFamily: fonts.text700,
    fontSize: 14,
    color: colors.cream,
    marginBottom: 2,
  },
  waSubtitle: {
    fontFamily: fonts.text400,
    fontSize: 12,
    color: '#889E92',
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.cream,
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  eventCard: {
    flexDirection: 'row',
    backgroundColor: '#121316',
    borderRadius: radius.card,
    borderWidth: borders.ink,
    borderColor: '#24262E',
    padding: 12,
    alignItems: 'center',
  },
  eventThumb: {
    width: 68,
    height: 68,
    borderRadius: radius.miniPoster,
    backgroundColor: '#1C1E24',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  eventInfo: {
    flex: 1,
  },
  eventDate: {
    fontFamily: fonts.text700,
    fontSize: 11,
    color: colors.orange,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  eventHeading: {
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.cream,
    marginBottom: 2,
  },
  eventLocation: {
    fontFamily: fonts.text400,
    fontSize: 12,
    color: colors.dimOnBlack,
    marginBottom: 6,
  },
  eventBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eventPrice: {
    fontFamily: fonts.text700,
    fontSize: 14,
    color: colors.cream,
  },
  eventSpots: {
    fontFamily: fonts.text700,
    fontSize: 11,
    color: colors.orange,
    letterSpacing: 0.5,
  },
});
