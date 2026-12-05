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
import {
  colors,
  fonts,
  typography,
  spacing,
  radius,
  borders,
} from '../../theme/headliner';
import { StepHeader, Button } from '../../components/headliner';

export interface Screen06ActivitiesProps {
  initialSelected?: string[];
  onBack: () => void;
  onSubmit: (activities: string[]) => void;
}

const ACTIVITIES = [
  'RUNNING',
  'CYCLING',
  'TREKKING',
  'YOGA',
  'FOOTBALL',
  'SWIMMING',
  'PICKLEBALL',
  'CLIMBING',
  'SURFING',
  'DODGEBALL',
  'BADMINTON',
  'CAMPING',
];

export const Screen06Activities: React.FC<Screen06ActivitiesProps> = ({
  initialSelected = ['RUNNING', 'TREKKING'],
  onBack,
  onSubmit,
}) => {
  const [selected, setSelected] = useState<string[]>(initialSelected);

  const toggleActivity = (act: string) => {
    if (selected.includes(act)) {
      setSelected(selected.filter((item) => item !== act));
    } else {
      setSelected([...selected, act]);
    }
  };

  const handleContinue = () => {
    if (selected.length === 0) return;
    onSubmit(selected);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        <StepHeader
          currentStep={5}
          totalSteps={6}
          onBack={onBack}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Headline: WHAT (cream) / MOVES YOU? (orange) */}
          <View style={styles.titleContainer}>
            <Text style={styles.titleCream}>WHAT</Text>
            <Text style={styles.titleOrange}>MOVES YOU?</Text>
          </View>

          {/* Subtitle */}
          <Text style={styles.subtitle}>
            Pick as many as you like. We'll show these first on Discover.
          </Text>

          {/* Activity Chips Grid */}
          <View style={styles.chipsWrap}>
            {ACTIVITIES.map((act) => {
              const isSelected = selected.includes(act);
              return (
                <TouchableOpacity
                  key={act}
                  onPress={() => toggleActivity(act)}
                  activeOpacity={0.85}
                  style={[
                    styles.chip,
                    isSelected ? styles.chipSelected : styles.chipUnselected,
                  ]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                >
                  <Text
                    style={[
                      styles.chipText,
                      isSelected ? styles.chipTextSelected : styles.chipTextUnselected,
                    ]}
                  >
                    {act}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Bottom Spacer */}
          <View style={styles.bottomSpacer} />

          {/* Picked Counter */}
          <View style={styles.counterRow}>
            <Text style={styles.counterText}>
              {selected.length} PICKED
            </Text>
          </View>

          {/* Bottom Button */}
          <View style={styles.buttonWrapper}>
            <Button
              title="CONTINUE →"
              variant="cream"
              onPress={handleContinue}
              disabled={selected.length === 0}
              size="lg"
            />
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
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.gutter,
    paddingBottom: 28,
  },
  titleContainer: {
    marginBottom: 8,
  },
  titleCream: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 44,
    color: colors.cream,
    textTransform: 'uppercase',
  },
  titleOrange: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 44,
    color: colors.orange,
    textTransform: 'uppercase',
  },
  subtitle: {
    ...typography.body,
    color: colors.mutedOnBlack,
    marginBottom: 24,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: radius.pill,
    borderWidth: borders.ink,
    borderColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipSelected: {
    backgroundColor: colors.orange,
  },
  chipUnselected: {
    backgroundColor: colors.cream,
  },
  chipText: {
    fontFamily: fonts.display,
    fontSize: 16,
    letterSpacing: 0.6,
    color: colors.black,
    textTransform: 'uppercase',
  },
  chipTextSelected: {
    color: colors.black,
  },
  chipTextUnselected: {
    color: colors.black,
  },
  bottomSpacer: {
    flex: 1,
    minHeight: 30,
  },
  counterRow: {
    alignItems: 'center',
    marginBottom: 12,
  },
  counterText: {
    fontFamily: fonts.display,
    fontSize: 14,
    letterSpacing: 1,
    color: colors.cream,
    textTransform: 'uppercase',
  },
  buttonWrapper: {
    paddingTop: 4,
  },
});
