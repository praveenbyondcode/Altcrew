import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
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
  MiniPoster,
} from '../../components/headliner';

export type HostGoalChoice = 'crew' | 'event';

export interface HostChoiceScreenProps {
  userName?: string;
  initialChoice?: HostGoalChoice;
  onBack: () => void;
  onNext: (choice: HostGoalChoice) => void;
}

export const HostChoiceScreen: React.FC<HostChoiceScreenProps> = ({
  userName = '',
  initialChoice = 'crew',
  onBack,
  onNext,
}) => {
  const [selectedChoice, setSelectedChoice] = useState<HostGoalChoice>(initialChoice);
  const displayName = userName.trim().toUpperCase();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        <StepHeader currentStep={4} totalSteps={4} onBack={onBack} />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Headline */}
          <View style={styles.headlineContainer}>
            <Text style={styles.headlineCream}>WHAT DO YOU WANT</Text>
            <Text style={styles.headlineCream}>
              {displayName ? (
                <>
                  TO HOST, <Text style={styles.headlineOrange}>{displayName}?</Text>
                </>
              ) : (
                <Text style={styles.headlineOrange}>TO HOST?</Text>
              )}
            </Text>
            <Text style={styles.subtitle}>
              Pick one. You can change this later.
            </Text>
          </View>

          {/* Cards Section */}
          <View style={styles.optionsSection}>
            {/* Option 1: A CREW */}
            <TouchableOpacity
              onPress={() => setSelectedChoice('crew')}
              activeOpacity={0.85}
              accessibilityRole="radio"
              accessibilityState={{ selected: selectedChoice === 'crew' }}
              accessibilityLabel="Host a crew: A group that meets again and again"
              style={[
                styles.optionCard,
                selectedChoice === 'crew' ? styles.optionCardOrange : styles.optionCardCream,
              ]}
            >
              <View style={styles.cardHeaderRow}>
                <MiniPoster color="cobalt" width={74} height={78} />

                <View style={styles.cardTextCol}>
                  <Text style={styles.cardTitle}>A CREW</Text>
                  <Text style={styles.cardDesc}>
                    A group that meets again and again, like every Sunday. Add members and send them broadcasts.
                  </Text>
                </View>

                {selectedChoice === 'crew' ? (
                  <View style={styles.checkCircle}>
                    <Ionicons name="checkmark" size={16} color={colors.cream} />
                  </View>
                ) : null}
              </View>
            </TouchableOpacity>

            {/* Option 2: ONE EVENT */}
            <TouchableOpacity
              onPress={() => {
                setSelectedChoice('event');
                onNext('event');
              }}
              activeOpacity={0.85}
              accessibilityRole="radio"
              accessibilityState={{ selected: selectedChoice === 'event' }}
              accessibilityLabel="Host one event: Just one event, like a trek or a ride"
              style={[
                styles.optionCard,
                selectedChoice === 'event' ? styles.optionCardOrange : styles.optionCardCream,
              ]}
            >
              <View style={styles.cardHeaderRow}>
                <MiniPoster color="orange" width={74} height={78} />

                <View style={styles.cardTextCol}>
                  <Text style={styles.cardTitle}>ONE EVENT</Text>
                  <Text style={styles.cardDesc}>
                    Just one event, like a trek or a ride. You can make a crew later.
                  </Text>
                </View>

                {selectedChoice === 'event' ? (
                  <View style={styles.checkCircle}>
                    <Ionicons name="checkmark" size={16} color={colors.cream} />
                  </View>
                ) : null}
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Bottom Action */}
        <View style={styles.bottomSection}>
          <Button
            label="NEXT"
            arrow={true}
            variant="cream"
            onPress={() => onNext(selectedChoice)}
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
  },
  optionsSection: {
    marginTop: 36,
    gap: 16,
  },
  optionCard: {
    borderRadius: radius.card,
    padding: 16,
    borderWidth: borders.standard,
    borderColor: colors.black,
  },
  optionCardOrange: {
    backgroundColor: colors.orange,
  },
  optionCardCream: {
    backgroundColor: colors.cream,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  cardTextCol: {
    flex: 1,
    marginLeft: 14,
    marginRight: 8,
  },
  cardTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 26,
    lineHeight: 28,
    color: colors.black,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  cardDesc: {
    ...typography.body,
    fontSize: 14,
    lineHeight: 19,
    color: colors.black,
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
  },
  nextBtn: {
    marginBottom: 8,
  },
});
