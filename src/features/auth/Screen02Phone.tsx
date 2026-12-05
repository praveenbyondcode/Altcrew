import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  fonts,
  typography,
  spacing,
  radius,
  borders,
} from '../../theme/headliner';
import { StepHeader, Button } from '../../components/headliner';

export interface Screen02PhoneProps {
  initialPhone?: string;
  onBack: () => void;
  onSubmit: (formattedPhone: string, rawDigits: string) => void;
}

export const Screen02Phone: React.FC<Screen02PhoneProps> = ({
  initialPhone = '',
  onBack,
  onSubmit,
}) => {
  const [phone, setPhone] = useState(initialPhone);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [hasUserTyped, setHasUserTyped] = useState(false);

  const cleanDigits = phone.replace(/[^0-9]/g, '');
  const isValid = cleanDigits.length === 10;

  const handleTextChange = (text: string) => {
    setHasUserTyped(true);
    const raw = text.replace(/[^0-9]/g, '').slice(0, 10);
    if (raw.length > 5) {
      setPhone(`${raw.slice(0, 5)} ${raw.slice(5)}`);
    } else {
      setPhone(raw);
    }
    if (errorMessage && raw.length === 10) {
      setErrorMessage(null);
    }
  };

  const handleContinue = () => {
    if (!isValid) {
      setErrorMessage('That number looks short. Indian mobile numbers have 10 digits.');
      return;
    }
    setErrorMessage(null);
    onSubmit(`+91 ${phone}`, cleanDigits);
  };

  // Auto-advance and generate OTP automatically when user enters a 10-digit number
  useEffect(() => {
    if (hasUserTyped && cleanDigits.length === 10) {
      const timer = setTimeout(() => {
        handleContinue();
      }, 450);
      return () => clearTimeout(timer);
    }
  }, [cleanDigits, hasUserTyped]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <StepHeader
          currentStep={1}
          totalSteps={6}
          onBack={onBack}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Headline: WHAT'S YOUR (cream) / NUMBER? (orange) */}
          <View style={styles.titleContainer}>
            <Text style={styles.titleCream}>WHAT'S YOUR</Text>
            <Text style={styles.titleOrange}>NUMBER?</Text>
          </View>

          {/* Subtitle */}
          <Text style={styles.subtitle}>
            We'll send you a 6-digit code. No passwords to remember.
          </Text>

          {/* Field Label */}
          <Text style={styles.fieldLabel}>MOBILE NUMBER</Text>

          {/* Input Box (Cream Pill) */}
          <View
            style={[
              styles.inputContainer,
              isFocused && styles.inputFocused,
              errorMessage ? styles.inputError : null,
            ]}
          >
            <View style={styles.prefixRow}>
              <Text style={styles.flagEmoji}>🇮🇳</Text>
              <Text style={styles.prefixText}>+91</Text>
            </View>

            <TextInput
              style={styles.textInput}
              keyboardType="number-pad"
              maxLength={11} // 10 digits + 1 space
              placeholder="98765 43210"
              placeholderTextColor="#A69F91"
              value={phone}
              onChangeText={handleTextChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              returnKeyType="done"
              onSubmitEditing={() => {
                if (isValid) {
                  handleContinue();
                }
              }}
              autoFocus
            />

            {isValid ? (
              <View style={styles.checkCircle}>
                <Ionicons name="checkmark" size={15} color="#FFFFFF" />
              </View>
            ) : null}
          </View>

          {/* Helper / Error Notice */}
          {errorMessage ? (
            <View style={styles.errorRow}>
              <View style={styles.errorIconCircle}>
                <Text style={styles.errorIconText}>!</Text>
              </View>
              <Text style={styles.errorText}>{errorMessage}</Text>
            </View>
          ) : (
            <View style={styles.footnoteRow}>
              <Ionicons name="lock-closed" size={13} color={colors.dimOnBlack} style={{ marginRight: 6 }} />
              <Text style={styles.footnoteText}>Only hosts of events you book can see it.</Text>
            </View>
          )}

          {/* Push CTA to bottom */}
          <View style={styles.bottomSpacer} />

          {/* Bottom Button */}
          <View style={styles.buttonWrapper}>
            <Button
              title="SEND CODE →"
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    borderWidth: borders.ink,
    borderColor: colors.black,
    height: 56,
    paddingHorizontal: 16,
  },
  inputFocused: {
    borderColor: colors.orange,
    borderWidth: 2.5,
  },
  inputError: {
    borderColor: colors.red,
    borderWidth: 2.5,
  },
  prefixRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
    borderRightWidth: 1,
    borderRightColor: '#D8CFBE',
    paddingRight: 10,
  },
  flagEmoji: {
    fontSize: 20,
    marginRight: 6,
  },
  prefixText: {
    fontFamily: fonts.text700,
    fontSize: 18,
    color: colors.black,
  },
  textInput: {
    flex: 1,
    fontFamily: fonts.text700,
    fontSize: 19,
    color: colors.black,
    letterSpacing: 0.5,
    padding: 0,
  },
  checkCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#15B76A',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  footnoteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  footnoteText: {
    ...typography.meta,
    color: colors.dimOnBlack,
    fontSize: 13,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  errorIconCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.red,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  errorIconText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
    lineHeight: 12,
  },
  errorText: {
    ...typography.meta,
    color: colors.red,
    fontSize: 13,
    flex: 1,
  },
  bottomSpacer: {
    flex: 1,
    minHeight: 40,
  },
  buttonWrapper: {
    paddingTop: 16,
  },
});
