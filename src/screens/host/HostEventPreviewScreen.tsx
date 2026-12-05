import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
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
  Sticker,
} from '../../components/headliner';

export interface HostEventPreviewScreenProps {
  eventName?: string;
  crewName?: string;
  activityKind?: string;
  duration?: string;
  dateStr?: string;
  locationStr?: string;
  price?: number;
  capacity?: number;
  onBack: () => void;
  onEdit?: () => void;
  onPublish: () => void;
}

export const HostEventPreviewScreen: React.FC<HostEventPreviewScreenProps> = ({
  eventName = 'YOUR EVENT',
  crewName = 'YOUR CREW',
  activityKind = 'Running',
  duration = '1 hr',
  dateStr = '',
  locationStr = '',
  price = 0,
  capacity = 50,
  onBack,
  onEdit,
  onPublish,
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Header */}
        <View style={styles.topHeader}>
          <IconButton
            icon="back"
            onPress={onBack}
            size={44}
            iconSize={20}
            variant="cream"
            accessibilityLabel="Go back"
          />

          <Text style={styles.topLabel}>WHAT PEOPLE WILL SEE</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Card 1: Poster Preview with ALL SPEEDS WELCOME sticker */}
          <View style={styles.posterCard}>
            {/* Dotted sky pattern */}
            <View style={styles.skyDotsGrid}>
              {Array.from({ length: 40 }).map((_, i) => (
                <View key={i} style={styles.skyDot} />
              ))}
            </View>

            {/* Sticker: ALL SPEEDS WELCOME */}
            <View style={styles.stickerWrapper}>
              <Sticker
                text="ALL SPEEDS WELCOME"
                color="#A3C2CF"
                textColor={colors.black}
                rotation="-3deg"
              />
            </View>

            {/* Mountain Graphics */}
            <View style={styles.mountainGraphic}>
              <View style={styles.mountainPeakLeft} />
              <View style={styles.mountainPeakRight} />
            </View>

            {/* Event Name text across the mountain */}
            <View style={styles.posterTitleContainer}>
              <Text style={styles.posterTitleText}>{eventName}</Text>
            </View>
          </View>

          {/* Card 2: Details Card */}
          <View style={styles.detailsCard}>
            <Text style={styles.detailsTitle}>{eventName.replace('\n', ' ')}</Text>

            <View style={styles.hostActivityRow}>
              <Text style={styles.hostNameText}>{crewName}</Text>
              <Text style={styles.activityKindText}>{activityKind} · {duration}</Text>
            </View>

            <View style={styles.metaLinesContainer}>
              <Text style={styles.metaLine}>
                <Text style={styles.metaLabel}>Date: </Text>
                {dateStr}
              </Text>
              <Text style={styles.metaLine}>
                <Text style={styles.metaLabel}>Meet: </Text>
                {locationStr}
              </Text>
              <Text style={styles.metaLine}>
                <Text style={styles.metaLabel}>Price: </Text>
                {price === 0 ? 'FREE' : `₹${price}`}
              </Text>
              <Text style={styles.metaLine}>
                <Text style={styles.metaLabel}>Spots: </Text>
                {capacity}
              </Text>
            </View>

            {onEdit && (
              <TouchableOpacity onPress={onEdit} style={styles.editBtn} activeOpacity={0.7}>
                <Text style={styles.editText}>EDIT</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Status Pills Row */}
          <View style={styles.pillsRow}>
            <View style={styles.statusPill}>
              <Text style={styles.statusPillText}>WAIVER ON</Text>
            </View>
            <View style={styles.statusPill}>
              <Text style={styles.statusPillText}>REFUND TILL SAT 5 AM</Text>
            </View>
            <View style={styles.statusPill}>
              <Text style={styles.statusPillText}>PUBLIC</Text>
            </View>
          </View>

          {/* Subtext */}
          <Text style={styles.disclaimerText}>
            People can see it right away. They can buy tickets once your payment setup is approved.
          </Text>
        </ScrollView>

        {/* Bottom CTA */}
        <View style={styles.bottomSection}>
          <Button
            title="PUBLISH EVENT NOW 🚀"
            onPress={onPublish}
            variant="orange"
          />
        </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 16,
  },
  topLabel: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 12,
    letterSpacing: 1.5,
    color: '#8A8A8A',
    textTransform: 'uppercase',
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },
  posterCard: {
    height: 240,
    backgroundColor: colors.orange,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 16,
  },
  skyDotsGrid: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 140,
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
  stickerWrapper: {
    position: 'absolute',
    top: 10,
    right: 8,
    zIndex: 4,
  },
  mountainGraphic: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 180,
  },
  mountainPeakLeft: {
    position: 'absolute',
    bottom: 0,
    left: -20,
    width: 170,
    height: 170,
    backgroundColor: colors.black,
    transform: [{ rotate: '45deg' }],
  },
  mountainPeakRight: {
    position: 'absolute',
    bottom: 0,
    right: -25,
    width: 180,
    height: 150,
    backgroundColor: colors.black,
    transform: [{ rotate: '45deg' }],
  },
  posterTitleContainer: {
    position: 'absolute',
    bottom: 14,
    left: 16,
    right: 16,
    zIndex: 3,
  },
  posterTitleText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 34,
    lineHeight: 36,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  detailsCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    padding: 18,
    marginBottom: 16,
  },
  detailsTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 24,
    lineHeight: 26,
    color: colors.black,
    marginBottom: 6,
  },
  hostActivityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  hostNameText: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 13,
    color: colors.black,
  },
  activityKindText: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#666666',
  },
  metaLinesContainer: {
    gap: 6,
    marginBottom: 14,
  },
  metaLine: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13,
    color: colors.black,
  },
  metaLabel: {
    fontFamily: typography.bodyStrong.fontFamily,
    color: '#666666',
  },
  editBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
  },
  editText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    color: colors.black,
    letterSpacing: 0.5,
  },
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  statusPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    borderWidth: 1,
    borderColor: '#444444',
  },
  statusPillText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 12,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  disclaimerText: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    lineHeight: 18,
    color: '#8A8A8A',
    textAlign: 'center',
    paddingHorizontal: 12,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
});

export default HostEventPreviewScreen;
