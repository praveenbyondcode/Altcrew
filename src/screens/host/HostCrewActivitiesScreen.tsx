import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import {
  colors,
  typography,
  spacing,
} from '../../theme/headliner';
import {
  StepHeader,
  Button,
  Chip,
} from '../../components/headliner';

const ACTIVITIES: string[] = [
  'RUNNING',
  'TREKKING',
  'CYCLING',
  'YOGA & MOBILITY',
  'SWIMMING',
  'STRENGTH',
  'HIIT',
  'PICKLEBALL',
  'FOOTBALL',
  'WALKING',
  'DANCE',
  'MARTIAL ARTS',
  'CLIMBING',
  'OTHER',
];

export interface HostCrewActivitiesScreenProps {
  initialActivities?: string[];
  onBack: () => void;
  onNext: (selectedActivities: string[]) => void;
}

export const HostCrewActivitiesScreen: React.FC<HostCrewActivitiesScreenProps> = ({
  initialActivities = ['RUNNING', 'TREKKING'],
  onBack,
  onNext,
}) => {
  const [selected, setSelected] = useState<string[]>(initialActivities);

  const toggleActivity = (activity: string) => {
    if (selected.includes(activity)) {
      setSelected(selected.filter((item) => item !== activity));
    } else {
      setSelected([...selected, activity]);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        <StepHeader currentStep={3} totalSteps={4} onBack={onBack} />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Headline */}
          <View style={styles.headlineContainer}>
            <Text style={styles.headlineCream}>WHAT DOES THE</Text>
            <Text style={styles.headlineCream}>
              CREW <Text style={styles.headlineOrange}>DO?</Text>
            </Text>
            <Text style={styles.subtitle}>
              Pick all that apply. This helps the right people find you.
            </Text>
          </View>

          {/* Chips Matrix */}
          <View style={styles.chipsWrapper}>
            {ACTIVITIES.map((activity) => {
              const isSelected = selected.includes(activity);
              return (
                <Chip
                  key={activity}
                  label={activity}
                  selected={isSelected}
                  onPress={() => toggleActivity(activity)}
                  style={styles.chipItem}
                />
              );
            })}
          </View>
        </ScrollView>

        {/* Counter & Next Button */}
        <View style={styles.bottomSection}>
          <Text style={styles.counterText}>
            {selected.length} SELECTED
          </Text>

          <Button
            label="NEXT"
            arrow={true}
            variant="cream"
            disabled={selected.length === 0}
            onPress={() => onNext(selected)}
            style={styles.nextBtn}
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
    justifyContent: 'space-between',
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
  },
  headlineContainer: {
    marginTop: 8,
  },
  headlineCream: {
    fontFamily: typography.posterLg.fontFamily,
    fontSize: 44,
    lineHeight: 44,
    letterSpacing: 0.2,
    textTransform: 'uppercase',
    color: colors.cream,
  },
  headlineOrange: {
    color: colors.orange,
  },
  subtitle: {
    ...typography.body,
    color: colors.mutedOnBlack,
    marginTop: 10,
    maxWidth: 340,
  },
  chipsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 36,
  },
  chipItem: {
    height: 42,
    paddingHorizontal: 18,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    alignItems: 'center',
  },
  counterText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 13,
    lineHeight: 15,
    letterSpacing: 0.6,
    color: colors.dimOnBlack,
    textTransform: 'uppercase',
    marginBottom: 16,
  },
  nextBtn: {
    width: '100%',
    marginBottom: 8,
  },
});
