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
} from '../../components/headliner';

export interface HostCrewInstagramScreenProps {
  initialUsername?: string;
  onBack: () => void;
  onContinue: (username: string) => void;
  onSkip: () => void;
}

export const HostCrewInstagramScreen: React.FC<HostCrewInstagramScreenProps> = ({
  initialUsername = '',
  onBack,
  onContinue,
  onSkip,
}) => {
  const [username, setUsername] = useState(initialUsername);

  const cleanUsername = username.replace(/[@\s]/g, '').toLowerCase();
  const isComplete = cleanUsername.trim().length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <StepHeader currentStep={1} totalSteps={4} onBack={onBack} />

        <View style={styles.content}>
          {/* Headline */}
          <View style={styles.headlineContainer}>
            <Text style={styles.headlineCream}>IS YOUR CREW ON</Text>
            <Text style={styles.headlineOrange}>INSTAGRAM?</Text>
            <Text style={styles.subtitle}>
              Type its Instagram username. We'll copy the name, bio and photos for you.
            </Text>
          </View>

          {/* Input Section */}
          <View style={styles.inputSection}>
            <Text style={styles.fieldLabel}>INSTAGRAM USERNAME</Text>

            <View style={styles.inputRow}>
              <Text style={styles.atSign}>@</Text>
              <TextInput
                value={username}
                onChangeText={(text) => setUsername(text.replace(/[@\s]/g, '').toLowerCase())}
                placeholder="yourcrew"
                placeholderTextColor={colors.dimOnBlack}
                style={styles.usernameInput}
                autoFocus={true}
                autoCapitalize="none"
              />
            </View>

            <View style={styles.underline} />

            {/* Checklist items */}
            <View style={styles.checkList}>
              <View style={styles.checkItem}>
                <View style={styles.checkCircle}>
                  <Ionicons name="checkmark" size={14} color={colors.black} />
                </View>
                <Text style={styles.checkText}>
                  We only read public posts. We never post for you.
                </Text>
              </View>

              <View style={styles.checkItem}>
                <View style={styles.checkCircle}>
                  <Ionicons name="checkmark" size={14} color={colors.black} />
                </View>
                <Text style={styles.checkText}>
                  You can change anything before it goes live.
                </Text>
              </View>
            </View>
          </View>

          {/* Spacer */}
          <View style={styles.flexSpacer} />

          {/* Bottom Actions */}
          <View style={styles.bottomSection}>
            <Button
              label="CONTINUE"
              arrow={true}
              variant="cream"
              disabled={!isComplete}
              onPress={() => onContinue(cleanUsername)}
              style={styles.continueBtn}
            />

            <Button
              label="Skip, I'll fill it in myself"
              variant="outline-cream"
              onPress={onSkip}
              style={styles.skipBtn}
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
    fontFamily: typography.posterLg.fontFamily,
    fontSize: 44,
    lineHeight: 44,
    letterSpacing: 0.2,
    textTransform: 'uppercase',
    color: colors.orange,
  },
  subtitle: {
    ...typography.body,
    color: colors.mutedOnBlack,
    marginTop: 10,
    maxWidth: 340,
  },
  inputSection: {
    marginTop: 44,
  },
  fieldLabel: {
    ...typography.chip,
    color: colors.dimOnBlack,
    fontSize: 14,
    marginBottom: 8,
    letterSpacing: 0.6,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  atSign: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 40,
    lineHeight: 42,
    color: colors.labelOnCream,
    marginRight: 6,
  },
  usernameInput: {
    flex: 1,
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 40,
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
  checkList: {
    marginTop: 22,
    gap: 14,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkText: {
    ...typography.body,
    fontSize: 14,
    lineHeight: 18,
    color: colors.cream,
    flex: 1,
  },
  flexSpacer: {
    flex: 1,
  },
  bottomSection: {
    paddingBottom: 24,
  },
  continueBtn: {
    marginBottom: 12,
  },
  skipBtn: {
    marginBottom: 4,
  },
});
