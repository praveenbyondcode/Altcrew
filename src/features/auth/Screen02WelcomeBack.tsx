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
  Linking,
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
import { Button } from '../../components/headliner';

export interface Screen02WelcomeBackProps {
  initialPhone?: string;
  onBack: () => void;
  onSubmit: (formattedPhone: string, rawDigits: string) => void;
  onWhatsAppHelp?: () => void;
}

export const Screen02WelcomeBack: React.FC<Screen02WelcomeBackProps> = ({
  initialPhone = '',
  onBack,
  onSubmit,
  onWhatsAppHelp,
}) => {
  const [phone, setPhone] = useState(initialPhone);
  const [isFocused, setIsFocused] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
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
        {/* Top Bar with Circular Back Button */}
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.backBtnCircle}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Text style={styles.backBtnArrow}>‹</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Headline: WELCOME (cream) / BACK (orange) */}
          <View style={styles.titleContainer}>
            <Text style={styles.titleCream}>WELCOME</Text>
            <Text style={styles.titleOrange}>BACK</Text>
          </View>

          {/* Subtitle */}
          <Text style={styles.subtitle}>
            Enter the number you signed up with. We'll send a code.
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
              maxLength={11}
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

          {/* Error Message if short */}
          {errorMessage && (
            <View style={styles.errorRow}>
              <View style={styles.errorIconCircle}>
                <Text style={styles.errorIconText}>!</Text>
              </View>
              <Text style={styles.errorText}>{errorMessage}</Text>
            </View>
          )}

          {/* Bottom Spacer */}
          <View style={styles.bottomSpacer} />

          {/* Bottom CTA Button */}
          <View style={styles.buttonsStack}>
            <Button
              title="SEND CODE →"
              variant="cream"
              onPress={handleContinue}
              disabled={!isValid}
              size="lg"
            />

            {/* Footer WhatsApp Link */}
            <TouchableOpacity
              onPress={onWhatsAppHelp || (() => Linking.openURL('https://wa.me/919876543210'))}
              activeOpacity={0.8}
              style={styles.helpFooter}
            >
              <Text style={styles.helpFooterText}>
                Need help?{' '}
                <Text style={styles.helpOrangeLink}>Reach us on WhatsApp</Text>
              </Text>
            </TouchableOpacity>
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
  topBar: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 20,
  },
  backBtnCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: borders.ink,
    borderColor: colors.black,
  },
  backBtnArrow: {
    fontFamily: fonts.text700,
    fontSize: 28,
    color: colors.black,
    marginTop: -2,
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
  buttonsStack: {
    gap: 16,
    paddingTop: 16,
  },
  helpFooter: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
  },
  helpFooterText: {
    ...typography.meta,
    color: colors.dimOnBlack,
    fontSize: 13,
  },
  helpOrangeLink: {
    color: colors.orange,
    fontFamily: fonts.text700,
    textDecorationLine: 'underline',
  },
});
