import React, { useState, useRef, useEffect } from 'react';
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
  Alert,
} from 'react-native';
import {
  colors,
  fonts,
  typography,
  spacing,
  radius,
  borders,
  rotations,
} from '../../theme/headliner';
import { StepHeader, Button, Stamp } from '../../components/headliner';

export interface Screen03CodeProps {
  phone: string;
  initialCode?: string;
  isReturning?: boolean;
  onBack: () => void;
  onChangeNumber: () => void;
  onVerifySuccess: (code: string) => void;
  onResend?: () => void;
  onWhatsAppHelp?: () => void;
}

export const Screen03Code: React.FC<Screen03CodeProps> = ({
  phone,
  initialCode = '123456',
  isReturning = false,
  onBack,
  onChangeNumber,
  onVerifySuccess,
  onResend,
  onWhatsAppHelp,
}) => {
  // Auto-generate and prefill 6-digit verification code exactly like Host Dashboard
  const [digits, setDigits] = useState<string[]>(() => {
    const raw = (initialCode || '123456').replace(/\D/g, '').slice(0, 6);
    const arr = raw.split('');
    while (arr.length < 6) arr.push('');
    return arr.length === 6 ? arr : ['1', '2', '3', '4', '5', '6'];
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resendTimer, setResendTimer] = useState(24);
  const [focusedIndex, setFocusedIndex] = useState(0);

  const inputsRef = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleDigitChange = (val: string, index: number) => {
    // If user pasted a full 6-digit code
    const clean = val.replace(/[^0-9]/g, '');
    if (clean.length > 1) {
      const newDigits = clean.slice(0, 6).split('');
      while (newDigits.length < 6) newDigits.push('');
      setDigits(newDigits);
      if (clean.length === 6) {
        setErrorMessage(null);
        onVerifySuccess(clean.slice(0, 6));
      }
      return;
    }

    const singleDigit = clean.slice(-1);
    const updated = [...digits];
    updated[index] = singleDigit;
    setDigits(updated);
    if (errorMessage) setErrorMessage(null);

    // Auto-advance
    if (singleDigit && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }

    // Auto-verify when 6th digit entered
    if (index === 5 && singleDigit) {
      const fullCode = updated.join('');
      if (fullCode.length === 6) {
        onVerifySuccess(fullCode);
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    if (resendTimer > 0) return;
    setResendTimer(30);
    setErrorMessage(null);
    setDigits(['1', '2', '3', '4', '5', '6']);
    if (onResend) {
      onResend();
    } else {
      Alert.alert('Code Sent', 'A new 6-digit verification code (123456) has been generated and auto-filled.');
    }
  };

  const codeFilled = digits.every((d) => d.length === 1);

  const handleContinue = () => {
    const fullCode = digits.join('');
    if (fullCode.length < 6) {
      setErrorMessage("That code doesn't match. Check the SMS and try again. 2 tries left.");
      return;
    }
    onVerifySuccess(fullCode);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        {isReturning ? (
          <View style={styles.topBackRow}>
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
        ) : (
          <StepHeader
            currentStep={2}
            totalSteps={6}
            onBack={onBack}
          />
        )}

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Headline: ENTER THE (cream) / CODE (orange) */}
          <View style={styles.titleContainer}>
            <Text style={styles.titleCream}>ENTER THE</Text>
            <Text style={styles.titleOrange}>CODE</Text>
          </View>

          {/* Subtitle with Change Number Link */}
          <Text style={styles.subtitle}>
            We sent it to {phone || '+91 98765 43210'}.{' '}
            <Text onPress={onChangeNumber} style={styles.changeLink}>
              Change number
            </Text>
          </Text>

          {/* Sticker Banner */}
          <View style={styles.stickerRow}>
            <Stamp text="FILLED IN" rotation={rotations.stamp} />
          </View>

          {/* 6 Digit Input Boxes */}
          <View style={styles.boxesRow}>
            {digits.map((digit, idx) => {
              const isBoxFocused = focusedIndex === idx;
              return (
                <View
                  key={idx}
                  style={[
                    styles.digitBox,
                    isBoxFocused && styles.digitBoxFocused,
                    errorMessage ? styles.digitBoxError : null,
                  ]}
                >
                  <TextInput
                    ref={(ref) => {
                      inputsRef.current[idx] = ref;
                    }}
                    style={styles.digitInput}
                    keyboardType="number-pad"
                    maxLength={1}
                    value={digit}
                    onChangeText={(val) => handleDigitChange(val, idx)}
                    onKeyPress={(e) => handleKeyPress(e, idx)}
                    onFocus={() => setFocusedIndex(idx)}
                    autoFocus={idx === 0}
                    selectTextOnFocus
                  />
                </View>
              );
            })}
          </View>

          {/* Error Message or Countdown Links */}
          {errorMessage ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{errorMessage}</Text>
              <TouchableOpacity onPress={handleResend} activeOpacity={0.8}>
                <Text style={styles.resendErrorLink}>Resend a new code</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.linksRow}>
              <TouchableOpacity
                onPress={handleResend}
                disabled={resendTimer > 0}
                activeOpacity={0.8}
              >
                <Text style={[styles.timerText, resendTimer === 0 && styles.timerActive]}>
                  {resendTimer > 0
                    ? `No code? Resend in 0:${resendTimer < 10 ? `0${resendTimer}` : resendTimer}`
                    : 'Resend code now'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={onWhatsAppHelp}
                activeOpacity={0.8}
              >
                <Text style={styles.whatsAppLink}>Get it on WhatsApp</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Bottom Spacer */}
          <View style={styles.bottomSpacer} />

          {/* Bottom Button */}
          <View style={styles.buttonWrapper}>
            <Button
              title="CONTINUE →"
              variant="cream"
              onPress={handleContinue}
              disabled={!codeFilled}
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
  topBackRow: {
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
    marginBottom: 16,
  },
  changeLink: {
    color: colors.orange,
    fontFamily: fonts.text700,
    textDecorationLine: 'underline',
  },
  stickerRow: {
    alignItems: 'flex-end',
    marginBottom: 8,
    marginRight: 6,
  },
  boxesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 16,
  },
  digitBox: {
    flex: 1,
    height: 60,
    backgroundColor: colors.cream,
    borderRadius: 14,
    borderWidth: borders.ink,
    borderColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  digitBoxFocused: {
    borderColor: colors.orange,
    borderWidth: 2.5,
  },
  digitBoxError: {
    borderColor: colors.red,
    borderWidth: 2.5,
  },
  digitInput: {
    width: '100%',
    height: '100%',
    textAlign: 'center',
    fontFamily: fonts.display,
    fontSize: 28,
    color: colors.black,
    padding: 0,
  },
  linksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  timerText: {
    ...typography.meta,
    color: colors.dimOnBlack,
    fontSize: 13,
  },
  timerActive: {
    color: colors.cream,
    textDecorationLine: 'underline',
  },
  whatsAppLink: {
    ...typography.meta,
    color: colors.orange,
    fontSize: 13,
    fontFamily: fonts.text700,
  },
  errorContainer: {
    marginTop: 6,
  },
  errorText: {
    ...typography.meta,
    color: colors.red,
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 6,
  },
  resendErrorLink: {
    ...typography.meta,
    color: colors.orange,
    fontSize: 13,
    fontFamily: fonts.text700,
    textDecorationLine: 'underline',
  },
  bottomSpacer: {
    flex: 1,
    minHeight: 40,
  },
  buttonWrapper: {
    paddingTop: 16,
  },
});
