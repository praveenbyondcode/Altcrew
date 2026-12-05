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
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  typography,
  spacing,
  radius,
  borders,
} from '../../theme/headliner';
import {
  StepHeader,
  Button,
  CyclistsHero,
} from '../../components/headliner';

export interface HostCrewCheckScreenProps {
  crewName?: string;
  crewSlug?: string;
  bio?: string;
  activities?: string[];
  onBack: () => void;
  onEdit?: () => void;
  onCreateMyCrew: () => void;
}

export const HostCrewCheckScreen: React.FC<HostCrewCheckScreenProps> = ({
  crewName = 'YOUR CREW',
  crewSlug = 'your-crew',
  bio = 'All speeds welcome. Community sessions and workouts.',
  activities = ['RUNNING'],
  onBack,
  onEdit,
  onCreateMyCrew,
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Step Header: 4/4 */}
        <StepHeader currentStep={4} totalSteps={4} onBack={onBack} />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Headline */}
          <View style={styles.headlineContainer}>
            <Text style={styles.headline}>
              CHECK YOUR <Text style={styles.headlineOrange}>CREW PAGE</Text>
            </Text>
          </View>

          {/* Crew Card Preview */}
          <View style={styles.card}>
            {/* Hero Cover Graphic */}
            <View style={styles.heroCoverWrapper}>
              <CyclistsHero height={150} />

              {/* Rotated Pink 'NEW CREW' Stamp/Sticker */}
              <View style={styles.newCrewBadgeContainer}>
                <View style={styles.newCrewBadge}>
                  <Text style={styles.newCrewBadgeText}>NEW CREW</Text>
                </View>
              </View>
            </View>

            {/* Card Body */}
            <View style={styles.cardBody}>
              {/* Crew Name & EDIT Link */}
              <View style={styles.titleRow}>
                <Text style={styles.crewName} numberOfLines={2}>
                  {crewName.toUpperCase()}
                </Text>
                <TouchableOpacity
                  onPress={onEdit}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                  accessibilityLabel="Edit crew details"
                >
                  <Text style={styles.editText}>EDIT</Text>
                </TouchableOpacity>
              </View>

              {/* Slug URL */}
              <Text style={styles.slugUrl}>
                altcrew.in/{crewSlug.toLowerCase()}
              </Text>

              {/* Bio */}
              <Text style={styles.bioText}>{bio}</Text>

              {/* Activity Chips */}
              <View style={styles.chipsRow}>
                {activities.map((act) => (
                  <View key={act} style={styles.activityChip}>
                    <Text style={styles.activityChipText}>
                      {act.toUpperCase()}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Dashed Rule Divider */}
              <View style={styles.dashedDivider} />

              {/* 3 Metrics Columns */}
              <View style={styles.statsRow}>
                <View style={styles.statCol}>
                  <Text style={styles.statNumber}>0</Text>
                  <Text style={styles.statLabel}>Members</Text>
                </View>

                <View style={styles.statCol}>
                  <Text style={styles.statNumber}>0</Text>
                  <Text style={styles.statLabel}>Events</Text>
                </View>

                <View style={styles.statCol}>
                  <Text style={styles.statNumber}>OCT</Text>
                  <Text style={styles.statLabel}>Since</Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Bottom CTA & Subtitle */}
        <View style={styles.bottomSection}>
          <Button
            title="CREATE CREW & FIRST EVENT →"
            onPress={onCreateMyCrew}
            variant="cream"
          />
          <Text style={styles.bottomNote}>
            Next, we'll set up your first event, membership perks, and payouts.
          </Text>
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
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 24,
  },
  headlineContainer: {
    marginBottom: 16,
  },
  headline: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 28,
    lineHeight: 32,
    color: colors.cream,
    letterSpacing: 0.4,
  },
  headlineOrange: {
    color: colors.orange,
  },
  card: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    borderWidth: borders.standard,
    borderColor: colors.black,
    overflow: 'hidden',
  },
  heroCoverWrapper: {
    height: 150,
    backgroundColor: colors.black,
    position: 'relative',
    overflow: 'hidden',
  },
  newCrewBadgeContainer: {
    position: 'absolute',
    top: 10,
    right: 8,
    transform: [{ rotate: '8deg' }],
  },
  newCrewBadge: {
    backgroundColor: '#FF9BB2',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.black,
  },
  newCrewBadgeText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 12,
    color: colors.black,
    letterSpacing: 0.5,
  },
  cardBody: {
    padding: 18,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  crewName: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 26,
    lineHeight: 28,
    color: colors.black,
    flex: 1,
    marginRight: 10,
  },
  editText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 13,
    color: colors.black,
    textDecorationLine: 'underline',
    letterSpacing: 0.5,
  },
  slugUrl: {
    ...typography.meta,
    fontSize: 13,
    color: '#666666',
    marginBottom: 10,
  },
  bioText: {
    ...typography.body,
    fontSize: 14,
    lineHeight: 20,
    color: '#222222',
    marginBottom: 14,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  activityChip: {
    backgroundColor: colors.cream,
    borderWidth: 1.5,
    borderColor: colors.black,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  activityChipText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 11,
    color: colors.black,
    letterSpacing: 0.4,
  },
  dashedDivider: {
    height: 1,
    borderWidth: 1,
    borderColor: '#D4C9B7',
    borderStyle: 'dashed',
    marginBottom: 14,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  statCol: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 26,
    color: colors.black,
  },
  statLabel: {
    ...typography.caption,
    fontSize: 11,
    color: '#777777',
    marginTop: 2,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
  bottomNote: {
    ...typography.caption,
    fontSize: 11,
    color: colors.mutedOnBlack,
    textAlign: 'center',
    marginTop: 10,
  },
});
