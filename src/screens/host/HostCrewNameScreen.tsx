import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  colors,
  typography,
  spacing,
  radius,
  borders,
  rotations,
} from '../../theme/headliner';
import {
  StepHeader,
  Button,
  Stamp,
} from '../../components/headliner';

export interface HostCrewNameScreenProps {
  initialCrewName?: string;
  initialSlug?: string;
  isFromInstagram?: boolean;
  onBack: () => void;
  onNext: (crewName: string, slug: string) => void;
}

export const HostCrewNameScreen: React.FC<HostCrewNameScreenProps> = ({
  initialCrewName = '',
  initialSlug = '',
  isFromInstagram = false,
  onBack,
  onNext,
}) => {
  const [crewName, setCrewName] = useState(initialCrewName);
  const [slug, setSlug] = useState(initialSlug);

  const cleanSlug = slug.toLowerCase().replace(/[^a-z0-9._-]/g, '');
  const isComplete = crewName.trim().length > 0 && cleanSlug.trim().length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <StepHeader currentStep={2} totalSteps={4} onBack={onBack} />

        <View style={styles.content}>
          {/* Headline */}
          <View style={styles.headlineContainer}>
            <Text style={styles.headlineCream}>WHAT'S YOUR</Text>
            <Text style={styles.headlineCream}>
              CREW <Text style={styles.headlineOrange}>CALLED?</Text>
            </Text>
            <Text style={styles.subtitle}>
              This name shows on all your events and tickets.
            </Text>
          </View>

          {/* Input 1: CREW NAME */}
          <View style={styles.inputSection}>
            <View style={styles.labelRow}>
              <Text style={styles.fieldLabel}>CREW NAME</Text>

              {isFromInstagram ? (
                <View style={styles.stampWrapper}>
                  <Stamp text="FROM INSTAGRAM" rotation={rotations.stamp} width={124} />
                </View>
              ) : null}
            </View>

            <TextInput
              value={crewName}
              onChangeText={(text) => setCrewName(text.toUpperCase())}
              placeholder="STRIDE COLLECTIVE"
              placeholderTextColor={colors.dimOnBlack}
              style={styles.nameInput}
              autoFocus={true}
              autoCapitalize="characters"
            />

            <View style={styles.underline} />
          </View>

          {/* Input 2: YOUR CREW'S LINK */}
          <View style={styles.slugSection}>
            <Text style={styles.fieldLabel}>YOUR CREW'S LINK</Text>

            <View style={styles.slugPill}>
              <Text style={styles.slugPrefix}>altcrew.in/ </Text>
              <TextInput
                value={slug}
                onChangeText={(text) => setSlug(text.toLowerCase().replace(/[^a-z0-9._-]/g, ''))}
                placeholder="stride.collective"
                placeholderTextColor={colors.labelOnCream}
                style={styles.slugInput}
                autoCapitalize="none"
              />
            </View>

            <View style={styles.slugStatusRow}>
              <View style={styles.availableBadge}>
                <Text style={styles.availableText}>AVAILABLE</Text>
              </View>
              <Text style={styles.slugHint}>Small letters, no spaces.</Text>
            </View>
          </View>

          {/* Spacer */}
          <View style={styles.flexSpacer} />

          {/* Bottom Action */}
          <View style={styles.bottomSection}>
            <Button
              label="NEXT"
              arrow={true}
              variant="cream"
              disabled={!isComplete}
              onPress={() => onNext(crewName.trim(), cleanSlug)}
              style={styles.nextBtn}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.black,
  },
  keyboardContainer: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.gutter,
    justifyContent: 'space-between',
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
  inputSection: {
    marginTop: 40,
    position: 'relative',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  fieldLabel: {
    ...typography.chip,
    color: colors.dimOnBlack,
    fontSize: 14,
    letterSpacing: 0.6,
  },
  stampWrapper: {
    position: 'absolute',
    right: 0,
    top: -12,
    zIndex: 10,
  },
  nameInput: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 38,
    lineHeight: 42,
    color: colors.cream,
    padding: 0,
    letterSpacing: 0.4,
  },
  underline: {
    height: 2,
    backgroundColor: colors.cream,
    marginTop: 8,
  },
  slugSection: {
    marginTop: 36,
  },
  slugPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    height: 52,
    paddingHorizontal: 18,
    marginTop: 10,
  },
  slugPrefix: {
    ...typography.body,
    fontSize: 15,
    color: colors.labelOnCream,
    fontWeight: '500',
  },
  slugInput: {
    ...typography.bodyStrong,
    fontSize: 15,
    color: colors.black,
    flex: 1,
    padding: 0,
  },
  slugStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 10,
  },
  availableBadge: {
    backgroundColor: colors.green,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  availableText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 12,
    lineHeight: 14,
    color: colors.black,
    letterSpacing: 0.4,
  },
  slugHint: {
    ...typography.meta,
    fontSize: 13,
    color: colors.dimOnBlack,
  },
  flexSpacer: {
    flex: 1,
  },
  bottomSection: {
    paddingBottom: 24,
  },
  nextBtn: {
    marginBottom: 8,
  },
});
