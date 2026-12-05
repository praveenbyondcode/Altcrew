import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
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

export interface Screen04NameProps {
  initialName?: string;
  onBack: () => void;
  onSubmit: (name: string) => void;
}

export const Screen04Name: React.FC<Screen04NameProps> = ({
  initialName = '',
  onBack,
  onSubmit,
}) => {
  const [name, setName] = useState(initialName);
  const [isFocused, setIsFocused] = useState(false);

  const isValid = name.trim().length > 0;

  const handleContinue = () => {
    if (!isValid) return;
    onSubmit(name.trim());
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <StepHeader
          currentStep={3}
          totalSteps={6}
          onBack={onBack}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Headline: WHAT SHOULD (cream) / WE CALL YOU? (orange) */}
          <View style={styles.titleContainer}>
            <Text style={styles.titleCream}>WHAT SHOULD</Text>
            <Text style={styles.titleOrange}>WE CALL YOU?</Text>
          </View>

          {/* Subtitle */}
          <Text style={styles.subtitle}>
            Just your first name. Hosts use it on their guest list.
          </Text>

          {/* Field Label */}
          <Text style={styles.fieldLabel}>FIRST NAME</Text>

          {/* Input Box (Cream Pill) */}
          <View
            style={[
              styles.inputContainer,
              isFocused && styles.inputFocused,
            ]}
          >
            <TextInput
              style={styles.textInput}
              placeholder="e.g. Riya"
              placeholderTextColor="#A69F91"
              value={name}
              onChangeText={setName}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              autoCapitalize="words"
              autoFocus
              returnKeyType="done"
              onSubmitEditing={handleContinue}
            />
          </View>

          {/* Bottom Spacer */}
          <View style={styles.bottomSpacer} />

          {/* Bottom Button */}
          <View style={styles.buttonWrapper}>
            <Button
              title="CONTINUE →"
              variant="cream"
              onPress={handleContinue}
              disabled={!isValid}
              size="lg"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.black,
  },
  keyboardView: {
    flex: 1,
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
    marginBottom: 28,
  },
  fieldLabel: {
    fontFamily: fonts.display,
    fontSize: 13,
    letterSpacing: 0.8,
    color: colors.cream,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  inputContainer: {
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    borderWidth: borders.ink,
    borderColor: colors.black,
    height: 56,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  inputFocused: {
    borderColor: colors.orange,
    borderWidth: 2.5,
  },
  textInput: {
    fontFamily: fonts.text700,
    fontSize: 20,
    color: colors.black,
    padding: 0,
  },
  bottomSpacer: {
    flex: 1,
    minHeight: 40,
  },
  buttonWrapper: {
    paddingTop: 16,
  },
});
