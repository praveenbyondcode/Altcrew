import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Alert,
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
  IconButton,
  Button,
} from '../../components/headliner';

export interface HostPaymentsCheckingScreenProps {
  onClose: () => void;
  onGoHome: () => void;
  onGetHelp?: () => void;
  isVerified?: boolean;
  onVerifyNow?: () => void;
  onSimulateMismatch?: () => void;
  bankDetails?: {
    accountNumber?: string;
    ifsc?: string;
    accountHolderName?: string;
    bankName?: string;
  };
}

export const HostPaymentsCheckingScreen: React.FC<HostPaymentsCheckingScreenProps> = ({
  onClose,
  onGoHome,
  onGetHelp,
  isVerified: initialVerified = false,
  onVerifyNow,
  onSimulateMismatch,
  bankDetails,
}) => {
  const [verified, setVerified] = useState(initialVerified);
  const [checkingAnim, setCheckingAnim] = useState(false);

  const handleVerifyNow = () => {
    setCheckingAnim(true);
    setTimeout(() => {
      setCheckingAnim(false);
      setVerified(true);
      if (onVerifyNow) onVerifyNow();
    }, 450);
  };

  const handleHelp = () => {
    if (onGetHelp) {
      onGetHelp();
    } else {
      Alert.alert(
        'Host Support',
        'Need help with Razorpay verification? Contact our support team at host-support@altcrew.club or WhatsApp +91 98765 43210.',
        [{ text: 'OK' }]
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
            <Text style={styles.titleCream}>
              {verified ? 'DETAILS' : "WE'RE CHECKING"}
            </Text>
            <Text style={styles.titleOrange}>
              {verified ? 'VERIFIED' : 'YOUR DETAILS'}
            </Text>
            <Text style={styles.subtitle}>
              {verified
                ? 'Razorpay verified your bank account and ID. Ticket earnings will deposit directly to your bank.'
                : "Razorpay is checking your ID and bank account. We'll send you a notification when it's done."}
            </Text>
          </View>

          {/* Verification Status Card */}
          <View style={[styles.statusCard, verified && styles.statusCardVerified]}>
            {/* 1. Details sent */}
            <View style={styles.statusRow}>
              <View style={[styles.statusIconCircle, styles.statusIconCircleDone]}>
                <Ionicons name="checkmark" size={16} color={colors.black} />
              </View>
              <View style={styles.statusContent}>
                <Text style={styles.statusTitle}>Details sent</Text>
                <Text style={styles.statusSub}>
                  {bankDetails?.accountHolderName
                    ? `${bankDetails.accountHolderName} · ${bankDetails.bankName || 'Bank'}`
                    : 'Today, 2:14 PM'}
                </Text>
              </View>
            </View>

            {/* Connecting Line 1 */}
            <View style={[styles.connectingLine, verified && styles.connectingLineDone]} />

            {/* 2. Razorpay checking / verified */}
            <View style={styles.statusRow}>
              <View
                style={[
                  styles.statusIconCircle,
                  verified ? styles.statusIconCircleDone : styles.statusIconCircleOrange,
                ]}
              >
                {verified ? (
                  <Ionicons name="checkmark" size={16} color={colors.black} />
                ) : checkingAnim ? (
                  <Ionicons name="sync" size={16} color={colors.black} />
                ) : null}
              </View>
              <View style={styles.reqContent}>
                <Text style={styles.statusTitle}>
                  {verified ? 'Verified by Razorpay' : 'Razorpay is checking'}
                </Text>
                <Text style={styles.statusSub}>
                  {verified
                    ? 'Penny drop test successful · Account confirmed'
                    : "We'll let you know as soon as they reply"}
                </Text>
              </View>
            </View>

            {/* Connecting Line 2 */}
            <View style={[styles.connectingLine, verified && styles.connectingLineDone]} />

            {/* 3. Sell paid tickets */}
            <View style={styles.statusRow}>
              <View
                style={[
                  styles.statusIconCircle,
                  verified ? styles.statusIconCircleDone : styles.statusIconCircleDashed,
                ]}
              >
                {verified && <Ionicons name="checkmark" size={16} color={colors.black} />}
              </View>
              <View style={styles.reqContent}>
                <Text style={styles.statusTitle}>Sell paid tickets</Text>
                <Text style={styles.statusSub}>
                  {verified
                    ? 'Your paid events open for booking immediately'
                    : 'Your paid events open for booking'}
                </Text>
              </View>
            </View>
          </View>

          {/* Subtext notice */}
          <Text style={styles.noticeText}>
            {verified
              ? 'Payouts are sent directly to your linked bank account within 24-48 hours of each event.'
              : 'Meanwhile, free events and drafts work as normal.'}
          </Text>
        </ScrollView>

        {/* Bottom CTAs */}
        <View style={styles.bottomSection}>
          {verified ? (
            <Button
              title="CONTINUE TO DASHBOARD →"
              onPress={onGoHome}
              variant="cream"
              style={styles.mb}
            />
          ) : (
            <>
              <Button
                title={checkingAnim ? 'CHECKING RAZORPAY...' : 'CHECK STATUS NOW (VERIFY) →'}
                onPress={handleVerifyNow}
                variant="cream"
                style={styles.mb}
              />

              {onSimulateMismatch && (
                <TouchableOpacity
                  onPress={onSimulateMismatch}
                  style={styles.mismatchBtn}
                  activeOpacity={0.8}
                >
                  <Text style={styles.mismatchBtnText}>SIMULATE NAME MISMATCH</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                onPress={onGoHome}
                style={styles.doLaterBtn}
                activeOpacity={0.8}
              >
                <Text style={styles.doLaterText}>Go to Home</Text>
              </TouchableOpacity>
            </>
          )}

          <TouchableOpacity
            onPress={handleHelp}
            style={styles.helpTouch}
            activeOpacity={0.7}
          >
            <Text style={styles.helpLinkText}>Something wrong? Get help</Text>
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
    lineHeight: 22,
    color: colors.cream,
    opacity: 0.85,
    marginTop: 12,
  },
  statusCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    paddingHorizontal: 18,
    paddingVertical: 18,
    marginBottom: 20,
  },
  statusCardVerified: {
    borderColor: '#2DB56A',
    borderWidth: 2,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  statusIconCircleDone: {
    backgroundColor: '#2DB56A',
  },
  statusIconCircleOrange: {
    backgroundColor: colors.orange,
    borderWidth: borders.standard,
    borderColor: colors.black,
  },
  statusIconCircleDashed: {
    borderWidth: 1.5,
    borderColor: colors.black,
    borderStyle: 'dashed',
    backgroundColor: 'transparent',
  },
  statusContent: {
    flex: 1,
  },
  reqContent: {
    flex: 1,
  },
  statusTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 16,
    color: colors.black,
  },
  statusSub: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  connectingLine: {
    width: 2,
    height: 16,
    backgroundColor: 'rgba(0,0,0,0.12)',
    marginLeft: 15,
    marginVertical: 4,
  },
  connectingLineDone: {
    backgroundColor: '#2DB56A',
  },
  noticeText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13,
    color: colors.cream,
    opacity: 0.8,
    marginTop: 4,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
    alignItems: 'center',
  },
  mb: {
    marginBottom: 10,
    width: '100%',
  },
  mismatchBtn: {
    height: 44,
    width: '100%',
    borderRadius: radius.pill,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#E0362C',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  mismatchBtnText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 13,
    color: '#E0362C',
    letterSpacing: 0.5,
  },
  doLaterBtn: {
    height: 46,
    width: '100%',
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    borderWidth: 1.5,
    borderColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  doLaterText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 15,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  helpTouch: {
    paddingVertical: 6,
  },
  helpLinkText: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 14,
    color: '#8A8A8A',
    textDecorationLine: 'underline',
  },
});

export default HostPaymentsCheckingScreen;
