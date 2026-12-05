import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  TouchableOpacity,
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

export interface HostPhoneScreenProps {
  onBack: () => void;
  onSendCode: (phone: string) => void;
  initialPhone?: string;
  isLoginMode?: boolean;
}

export const HostPhoneScreen: React.FC<HostPhoneScreenProps> = ({
  onBack,
  onSendCode,
  initialPhone = '',
  isLoginMode = false,
}) => {
  const [phone, setPhone] = useState(initialPhone);

  const cleanPhone = phone.replace(/\D/g, '').slice(0, 10);
  const isComplete = cleanPhone.length === 10;

  // Format 10 digits as "XXXXX XXXXX"
  const formattedPhone =
    cleanPhone.length > 5
      ? `${cleanPhone.slice(0, 5)} ${cleanPhone.slice(5)}`
      : cleanPhone;

  const handleTextChange = (text: string) => {
    const raw = text.replace(/\D/g, '').slice(0, 10);
    setPhone(raw);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <StepHeader currentStep={1} totalSteps={isLoginMode ? 2 : 4} onBack={onBack} />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            {/* Headline */}
            <View style={styles.headlineContainer}>
              {isLoginMode ? (
                <>
                  <Text style={styles.headlineCream}>HOST PORTAL</Text>
                  <Text style={styles.headlineOrange}>LOGIN</Text>
                  <Text style={styles.subtitle}>
                    Enter your mobile number to access your crew and events. We'll send a 6-digit code.
                  </Text>
                </>
              ) : (
                <>
                  <Text style={styles.headlineCream}>ENTER YOUR</Text>
                  <Text style={styles.headlineOrange}>PHONE NUMBER</Text>
                  <Text style={styles.subtitle}>
                    We'll send you a 6-digit code by SMS. No password needed.
                  </Text>
                </>
              )}
            </View>

            {/* Input Section */}
            <View style={styles.inputSection}>
              <Text style={styles.fieldLabel}>MOBILE NUMBER</Text>

              <View style={styles.phoneRow}>
                <Text style={styles.countryCode}>+91</Text>
                <TextInput
                  value={formattedPhone}
                  onChangeText={handleTextChange}
                  keyboardType="phone-pad"
                  returnKeyType="done"
                  onSubmitEditing={() => {
                    if (isComplete) {
                      onSendCode(cleanPhone);
                    }
                  }}
                  placeholder={isLoginMode ? '95152 33587' : '98765 43210'}
                  placeholderTextColor={colors.dimOnBlack}
                  style={styles.phoneInput}
                  autoFocus={true}
                  maxLength={11} // including space
                />

                {isComplete ? (
                  <View style={styles.checkCircle}>
                    <Ionicons name="checkmark" size={16} color={colors.black} />
                  </View>
                ) : null}
              </View>

              <View style={styles.underline} />

              <Text style={styles.helperText}>
                {isLoginMode
                  ? 'Your crew, live events, memberships, and payouts load automatically.'
                  : 'Already have an account? This logs you in.'}
              </Text>
            </View>

            {/* Spacer */}
            <View style={styles.flexSpacer} />

            {/* Bottom Action */}
            <View style={styles.bottomSection}>
              <Button
                label={isLoginMode ? 'SEND LOGIN CODE' : 'SEND CODE'}
                arrow={true}
                variant="cream"
                disabled={!isComplete}
                onPress={() => onSendCode(cleanPhone)}
                style={styles.sendBtn}
              />

              <Text style={styles.legalText}>
                By continuing, you agree to our terms and privacy policy.
              </Text>
            </View>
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
  keyboardContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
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
    maxWidth: 320,
  },
  inputSection: {
    marginTop: 32,
  },
  fieldLabel: {
    ...typography.chip,
    color: colors.dimOnBlack,
    fontSize: 14,
    marginBottom: 8,
    letterSpacing: 0.6,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
  },
  countryCode: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 38,
    lineHeight: 46,
    color: colors.labelOnCream,
    marginRight: 10,
    includeFontPadding: false,
    textAlignVertical: 'center',
    height: 48,
  },
  phoneInput: {
    flex: 1,
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 38,
    lineHeight: 46,
    color: colors.cream,
    paddingVertical: 0,
    paddingHorizontal: 0,
    margin: 0,
    height: 48,
    letterSpacing: 0.4,
    includeFontPadding: false,
    textAlignVertical: 'center',
    ...(Platform.OS === 'web'
      ? ({
          outlineStyle: 'none',
          outlineWidth: 0,
          borderStyle: 'none',
          borderWidth: 0,
        } as any)
      : {}),
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  underline: {
    height: 2,
    backgroundColor: colors.cream,
    marginTop: 4,
  },
  helperText: {
    ...typography.meta,
    color: colors.mutedOnBlack,
    marginTop: 12,
  },
  flexSpacer: {
    flex: 1,
    minHeight: 24,
  },
  bottomSection: {
    paddingBottom: 24,
    paddingTop: 16,
  },
  sendBtn: {
    marginBottom: 14,
  },
  legalText: {
    ...typography.caption,
    color: colors.dimOnBlack,
    textAlign: 'center',
  },
});
