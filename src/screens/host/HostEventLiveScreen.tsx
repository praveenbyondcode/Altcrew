import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Share,
} from 'react-native';
import {
  colors,
  typography,
  spacing,
  radius,
  borders,
} from '../../theme/headliner';
import {
  IconButton,
  Button,
  Starburst,
} from '../../components/headliner';

export interface HostEventLiveScreenProps {
  eventName?: string;
  dateTime?: string;
  onClose: () => void;
  onManageEvent: () => void;
  onShare?: () => void;
  onViewAsAttendee?: () => void;
  onNextStep?: () => void;
  nextStepLabel?: string;
}

export const HostEventLiveScreen: React.FC<HostEventLiveScreenProps> = ({
  eventName = 'YOUR EVENT',
  dateTime = 'Upcoming',
  onClose,
  onManageEvent,
  onShare,
  onViewAsAttendee,
  onNextStep,
  nextStepLabel,
}) => {
  const handleShare = async () => {
    if (onShare) {
      onShare();
      return;
    }
    try {
      await Share.share({
        message: `Join our upcoming event: ${eventName.replace('\n', ' ')} on ${dateTime}!`,
      });
    } catch {
      // User cancelled share
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Close Button */}
        <View style={styles.topHeader}>
          <IconButton
            icon="close"
            onPress={onClose}
            size={44}
            iconSize={20}
            variant="cream"
            accessibilityLabel="Close"
          />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Centered Poster Visual with LIVE! Starburst */}
          <View style={styles.visualContainer}>
            <View style={styles.posterCard}>
              {/* Dotted sky pattern */}
              <View style={styles.skyDotsGrid}>
                {Array.from({ length: 36 }).map((_, i) => (
                  <View key={i} style={styles.skyDot} />
                ))}
              </View>

              {/* Date pill badge */}
              <View style={styles.dateTimeBadge}>
                <Text style={styles.dateTimeText}>{dateTime}</Text>
              </View>

              {/* Mountain silhouettes */}
              <View style={styles.mountainGraphic}>
                <View style={styles.mountainPeakLeft} />
                <View style={styles.mountainPeakRight} />
              </View>

              {/* Title across mountain */}
              <View style={styles.posterTitleContainer}>
                <Text style={styles.posterTitleText}>{eventName}</Text>
              </View>
            </View>

            {/* LIVE! Starburst badge */}
            <View style={styles.liveStarburstWrapper}>
              <Starburst
                text="LIVE!"
                size={84}
                color={colors.orange}
                textColor={colors.black}
              />
            </View>
          </View>

          {/* Huge Celebration Headline */}
          <View style={styles.headlineSection}>
            <Text style={styles.titleCream}>YOUR EVENT</Text>
            <View style={styles.isLiveRow}>
              <Text style={styles.titleCream}>IS </Text>
              <Text style={styles.titleOrange}>LIVE</Text>
            </View>

            <Text style={styles.subtitleText}>
              Your members got a notification. Share the link so more people can join.
            </Text>
          </View>

          {/* Sharing & Discovery CTAs */}
          <View style={styles.actionSection}>
            {onNextStep && (
              <Button
                title={nextStepLabel || "NEXT: SET UP MEMBERSHIP →"}
                onPress={onNextStep}
                variant="cream"
                style={styles.mb}
              />
            )}

            {onViewAsAttendee && (
              <Button
                title="VIEW IN ATTENDEE FEED 👁️ →"
                onPress={onViewAsAttendee}
                variant="orange"
                style={styles.mb}
              />
            )}

            <Button
              title="SHARE ON INSTAGRAM →"
              onPress={handleShare}
              variant="cream"
              style={styles.mb}
            />

            <View style={styles.secondaryShareRow}>
              <TouchableOpacity
                onPress={handleShare}
                style={styles.sharePill}
                activeOpacity={0.8}
              >
                <Text style={styles.sharePillText}>Copy link</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleShare}
                style={styles.sharePill}
                activeOpacity={0.8}
              >
                <Text style={styles.sharePillText}>WhatsApp</Text>
              </TouchableOpacity>
            </View>

            {/* Manage This Event Link */}
            <TouchableOpacity
              onPress={onManageEvent}
              style={styles.manageTouch}
              activeOpacity={0.7}
            >
              <Text style={styles.manageText}>MANAGE THIS EVENT</Text>
            </TouchableOpacity>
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
  },
  topHeader: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 8,
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 32,
    alignItems: 'center',
  },
  visualContainer: {
    position: 'relative',
    marginVertical: 18,
  },
  posterCard: {
    width: 220,
    height: 290,
    borderRadius: 16,
    borderWidth: borders.standard,
    borderColor: colors.black,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: colors.orange,
  },
  skyDotsGrid: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 160,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    padding: 12,
    opacity: 0.8,
  },
  skyDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.black,
  },
  dateTimeBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
    zIndex: 2,
  },
  dateTimeText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 11,
    color: colors.black,
    letterSpacing: 0.5,
  },
  mountainGraphic: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 190,
  },
  mountainPeakLeft: {
    position: 'absolute',
    bottom: 0,
    left: -20,
    width: 150,
    height: 170,
    backgroundColor: colors.black,
    transform: [{ rotate: '45deg' }],
  },
  mountainPeakRight: {
    position: 'absolute',
    bottom: 0,
    right: -25,
    width: 160,
    height: 150,
    backgroundColor: colors.black,
    transform: [{ rotate: '45deg' }],
  },
  posterTitleContainer: {
    position: 'absolute',
    bottom: 14,
    left: 14,
    right: 14,
    zIndex: 3,
  },
  posterTitleText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 28,
    lineHeight: 30,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  liveStarburstWrapper: {
    position: 'absolute',
    top: -15,
    right: -25,
    zIndex: 5,
  },
  headlineSection: {
    alignItems: 'center',
    marginVertical: 16,
    paddingHorizontal: 12,
  },
  titleCream: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 46,
    lineHeight: 48,
    color: colors.cream,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  titleOrange: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 46,
    lineHeight: 48,
    color: colors.orange,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  isLiveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subtitleText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14,
    lineHeight: 20,
    color: colors.cream,
    opacity: 0.85,
    textAlign: 'center',
    marginTop: 12,
  },
  actionSection: {
    width: '100%',
    marginTop: 16,
  },
  mb: {
    marginBottom: 12,
  },
  secondaryShareRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  sharePill: {
    flex: 1,
    height: 50,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    borderWidth: 1.5,
    borderColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sharePillText: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 14,
    color: colors.cream,
  },
  manageTouch: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  manageText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    color: '#8A8A8A',
    letterSpacing: 1.2,
    textDecorationLine: 'underline',
  },
});

export default HostEventLiveScreen;
