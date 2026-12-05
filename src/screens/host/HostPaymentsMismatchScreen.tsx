import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Linking,
  Alert,
} from 'react-native';
import {
  colors,
  typography,
  spacing,
  radius,
  borders,
} from '../../theme/headliner';
import {
  IconButton,
  Button,
} from '../../components/headliner';

export interface HostPaymentsMismatchScreenProps {
  onClose: () => void;
  onFix?: () => void;
  onChatWhatsApp?: () => void;
  panName?: string;
  bankName?: string;
}

export const HostPaymentsMismatchScreen: React.FC<HostPaymentsMismatchScreenProps> = ({
  onClose,
  onFix,
  onChatWhatsApp,
  panName = 'Account Holder',
  bankName = 'Bank Account Name',
}) => {
  const handleWhatsApp = async () => {
    if (onChatWhatsApp) {
      onChatWhatsApp();
      return;
    }

    const message = encodeURIComponent(
      `Hi AltCrew Team, I need help with my bank verification mismatch on Razorpay. My PAN name is ${panName} and Bank name is ${bankName}.`
    );
    const url = `https://wa.me/919876543210?text=${message}`;

    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(
          'AltCrew Support',
          'WhatsApp is not installed. You can email us at host-support@altcrew.club or call +91 98765 43210.',
          [{ text: 'OK' }]
        );
      }
    } catch {
      Alert.alert(
        'AltCrew Support',
        'Could not open WhatsApp. Please reach out to host-support@altcrew.club.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleFix = () => {
    if (onFix) {
      onFix();
    } else {
      Alert.alert(
        'Razorpay Verification',
        'Redirecting to Razorpay verification portal to update your bank account details or upload proof...',
        [{ text: 'Continue', onPress: onClose }]
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Header */}
        <View style={styles.topHeader}>
          <IconButton
            icon="close"
            onPress={onClose}
            size={44}
            iconSize={20}
            variant="cream"
            accessibilityLabel="Close"
          />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Headline */}
          <View style={styles.headlineContainer}>
            <View style={styles.titleInlineRow}>
              <Text style={styles.titleCream}>ONE DETAIL </Text>
              <Text style={styles.titleOrange}>DIDN'T</Text>
            </View>
            <Text style={styles.titleOrange}>MATCH</Text>
            <Text style={styles.subtitle}>
              Razorpay couldn't finish the check. It's usually a small fix.
            </Text>
          </View>

          {/* Issue Highlight (Pink Card) */}
          <View style={styles.pinkCard}>
            <Text style={styles.pinkCardTitle}>
              The name on your bank account is different from the name on your PAN.
            </Text>
            <Text style={styles.pinkCardDetails}>
              PAN: {panName} · Bank: {bankName}
            </Text>
          </View>

          {/* How to Fix It Section */}
          <View style={styles.fixSection}>
            <Text style={styles.fixSectionHeader}>HOW TO FIX IT</Text>

            {/* Step 1 */}
            <View style={styles.stepRow}>
              <Text style={styles.stepNumber}>1</Text>
              <Text style={styles.stepText}>
                Use a bank account in your full name, or
              </Text>
            </View>

            {/* Step 2 */}
            <View style={styles.stepRow}>
              <Text style={styles.stepNumber}>2</Text>
              <Text style={styles.stepText}>
                Upload a bank letter that shows your full name.
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Bottom CTAs */}
        <View style={styles.bottomSection}>
          <Button
            title="FIX ON RAZORPAY →"
            onPress={handleFix}
            variant="cream"
            style={styles.primaryButton}
          />

          <Button
            label="Chat with us on WhatsApp"
            onPress={handleWhatsApp}
            variant="outline-cream"
            style={styles.secondaryButton}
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
  },
  topHeader: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 8,
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },
  headlineContainer: {
    marginBottom: 24,
  },
  titleInlineRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
  },
  titleCream: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 44,
    lineHeight: 46,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  titleOrange: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 44,
    lineHeight: 46,
    color: colors.orange,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 15,
    lineHeight: 22,
    color: colors.cream,
    opacity: 0.85,
    marginTop: 12,
  },
  pinkCard: {
    backgroundColor: colors.pink,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    paddingHorizontal: 18,
    paddingVertical: 18,
    marginBottom: 28,
  },
  pinkCardTitle: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 16,
    lineHeight: 22,
    color: colors.black,
    fontWeight: '700',
  },
  pinkCardDetails: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 13,
    lineHeight: 18,
    color: '#222222',
    marginTop: 12,
  },
  fixSection: {
    marginBottom: 24,
  },
  fixSectionHeader: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 15,
    lineHeight: 18,
    color: '#7E8E98',
    letterSpacing: 0.6,
    marginBottom: 14,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  stepNumber: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 18,
    lineHeight: 22,
    color: colors.cream,
    width: 18,
    marginRight: 10,
  },
  stepText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 15,
    lineHeight: 22,
    color: colors.cream,
    flex: 1,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
  primaryButton: {
    marginBottom: 12,
    width: '100%',
  },
  secondaryButton: {
    width: '100%',
  },
});

export default HostPaymentsMismatchScreen;
