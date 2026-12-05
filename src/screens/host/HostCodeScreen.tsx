import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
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

export interface HostCodeScreenProps {
  phone?: string;
  onBack: () => void;
  onChangeNumber: () => void;
  onVerifySuccess: (code?: string) => void;
  onWhatsAppPress?: () => void;
}

export const HostCodeScreen: React.FC<HostCodeScreenProps> = ({
  phone = '98765 43210',
  onBack,
  onChangeNumber,
  onVerifySuccess,
  onWhatsAppPress,
}) => {
  const [code, setCode] = useState('123456');
  const [countdown, setCountdown] = useState(24);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const digits = code.split('').slice(0, 6);
  while (digits.length < 6) {
    digits.push('');
  }

  const isComplete = code.length === 6;

  const handleBoxPress = () => {
    inputRef.current?.focus();
  };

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
            <Text style={styles.headlineCream}>ENTER THE</Text>
            <Text style={styles.headlineOrange}>CODE</Text>

            <Text style={styles.subtitle}>
              We sent it to +91 {phone}.{' '}
              <Text style={styles.changeNumberLink} onPress={onChangeNumber}>
                Change number
              </Text>
            </Text>
          </View>

          {/* Code Boxes Section */}
          <View style={styles.codeSection}>
            {/* Pink Stamp rotated on top right of boxes */}
            <View style={styles.stampWrapper}>
              <Stamp text="FILLED IN" rotation={rotations.stamp} />
            </View>

            {/* Hidden TextInput for native keyboard handling */}
            <TextInput
              ref={inputRef}
              value={code}
              onChangeText={(text) => setCode(text.replace(/\D/g, '').slice(0, 6))}
              keyboardType="number-pad"
              maxLength={6}
              style={styles.hiddenInput}
              autoFocus={true}
            />

            {/* 6 Digit Cards */}
            <TouchableOpacity
              activeOpacity={1}
              onPress={handleBoxPress}
              style={styles.boxesRow}
            >
              {digits.map((digit, index) => {
                const isFilled = Boolean(digit);
                return (
                  <View
                    key={index}
                    style={[
                      styles.digitBox,
                      isFilled ? styles.digitBoxFilled : styles.digitBoxEmpty,
                    ]}
                  >
                    <Text style={styles.digitText}>{digit}</Text>
                  </View>
                );
              })}
            </TouchableOpacity>

            {/* Timer & WhatsApp Row */}
            <View style={styles.helperRow}>
              <Text style={styles.timerText}>
                No code? Send again in 0:{countdown < 10 ? `0${countdown}` : countdown}
              </Text>

              <TouchableOpacity
                onPress={onWhatsAppPress}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityLabel="Get verification code on WhatsApp"
              >
                <Text style={styles.whatsAppText}>Get it on WhatsApp</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Spacer */}
          <View style={styles.flexSpacer} />

          {/* Bottom Action */}
          <View style={styles.bottomSection}>
            <Button
              label="CONTINUE"
              arrow={true}
              variant="cream"
              disabled={!isComplete}
              onPress={() => onVerifySuccess(code)}
              style={styles.continueBtn}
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
  },
  changeNumberLink: {
    color: colors.orange,
    fontWeight: '700',
  },
  codeSection: {
    marginTop: 44,
    position: 'relative',
  },
  stampWrapper: {
    position: 'absolute',
    top: -24,
    right: 4,
    zIndex: 10,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  boxesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  digitBox: {
    flex: 1,
    height: 64,
    borderRadius: radius.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: borders.standard,
    borderColor: colors.black,
  },
  digitBoxFilled: {
    backgroundColor: colors.cream,
  },
  digitBoxEmpty: {
    backgroundColor: '#1E1E1E',
    borderColor: colors.dimOnBlack,
  },
  digitText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 34,
    lineHeight: 38,
    color: colors.black,
  },
  helperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  timerText: {
    ...typography.meta,
    color: colors.mutedOnBlack,
  },
  whatsAppText: {
    ...typography.meta,
    fontFamily: typography.bodyStrong.fontFamily,
    color: colors.orange,
    fontWeight: '700',
  },
  flexSpacer: {
    flex: 1,
  },
  bottomSection: {
    paddingBottom: 24,
  },
  continueBtn: {
    marginBottom: 8,
  },
});
