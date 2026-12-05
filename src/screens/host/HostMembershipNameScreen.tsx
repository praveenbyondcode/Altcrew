import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TextInput,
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
  StepHeader,
} from '../../components/headliner';

export interface HostMembershipNameScreenProps {
  initialName?: string;
  onClose: () => void;
  onNext: (membershipName: string) => void;
}

export const HostMembershipNameScreen: React.FC<HostMembershipNameScreenProps> = ({
  initialName = '',
  onClose,
  onNext,
}) => {
  const [membershipName, setMembershipName] = useState(initialName);

  const ideas = [
    'REGULARS',
    'INNER CIRCLE',
    'EARLY BIRDS',
    'DAY ONES',
  ];

  const isValid = membershipName.trim().length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Step 1/3 Header with close icon */}
        <StepHeader
          currentStep={1}
          totalSteps={3}
          onBack={onClose}
          icon="close"
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Main Title */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleCream}>NAME YOUR</Text>
            <Text style={styles.titleOrange}>MEMBERSHIP</Text>
            <Text style={styles.subtitle}>
              Members see this name on their ticket. Keep it short.
            </Text>
          </View>

          {/* Membership Name Input Section */}
          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>MEMBERSHIP NAME</Text>
            <TextInput
              style={styles.nameInput}
              value={membershipName}
              onChangeText={setMembershipName}
              placeholder="e.g. REGULARS"
              placeholderTextColor="rgba(255, 246, 227, 0.3)"
              multiline
              autoCapitalize="characters"
              returnKeyType="done"
            />
            <View style={styles.inputUnderline} />

            {/* Ideas Section */}
            <Text style={[styles.fieldLabel, { marginTop: 12 }]}>IDEAS</Text>
            <View style={styles.ideasRow}>
              {ideas.map((idea) => (
                <TouchableOpacity
                  key={idea}
                  onPress={() => setMembershipName(idea)}
                  style={styles.ideaChip}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityLabel={`Idea: ${idea}`}
                >
                  <Text style={styles.ideaText}>{idea}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

        {/* Bottom CTA Button */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            onPress={() => onNext(membershipName)}
            style={styles.nextBtn}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Next step"
          >
            <Text style={styles.nextBtnText}>NEXT →</Text>
          </TouchableOpacity>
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
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },
  headlineContainer: {
    marginBottom: 28,
  },
  titleCream: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 42,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  titleOrange: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 42,
    lineHeight: 44,
    color: colors.orange,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 15,
    color: colors.cream,
    opacity: 0.85,
    marginTop: 8,
    lineHeight: 21,
  },
  fieldSection: {
    marginBottom: 32,
  },
  fieldLabel: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 12,
    letterSpacing: 1.2,
    color: '#6B8B9B',
    textTransform: 'uppercase',
    marginBottom: 10,
    fontWeight: '700',
  },
  nameInput: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 42,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.5,
    paddingVertical: 6,
    paddingHorizontal: 0,
    outlineStyle: 'none' as any,
  },
  inputUnderline: {
    height: 1.5,
    backgroundColor: colors.cream,
    opacity: 0.7,
    marginTop: 4,
    marginBottom: 16,
  },
  ideasRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  ideaChip: {
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ideaText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 15,
    color: colors.black,
    letterSpacing: 0.6,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
  nextBtn: {
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtnText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 18,
    letterSpacing: 0.8,
    color: colors.black,
    textTransform: 'uppercase',
  },
});
