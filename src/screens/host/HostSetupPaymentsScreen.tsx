import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  TextInput,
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

export interface HostBankFormData {
  pan: string;
  accountNumber: string;
  ifsc: string;
  accountHolderName: string;
  bankName: string;
  simulateMismatch?: boolean;
}

export interface HostSetupPaymentsScreenProps {
  onClose: () => void;
  onDoLater: () => void;
  onContinueRazorpay: (data?: HostBankFormData) => void;
  initialPan?: string;
  initialAccountNumber?: string;
  initialIfsc?: string;
  initialHolderName?: string;
  initialBankName?: string;
  isFixMode?: boolean;
}

export const HostSetupPaymentsScreen: React.FC<HostSetupPaymentsScreenProps> = ({
  onClose,
  onDoLater,
  onContinueRazorpay,
  initialPan = 'ABCDE1234F',
  initialAccountNumber = '987654321098',
  initialIfsc = 'HDFC0001234',
  initialHolderName = 'Host Captain',
  initialBankName = 'HDFC Bank',
  isFixMode = false,
}) => {
  // Checkbox states for the 3 requirements
  const [panChecked, setPanChecked] = useState(true);
  const [bankChecked, setBankChecked] = useState(true);
  const [aadhaarChecked, setAadhaarChecked] = useState(true);

  // Form field states
  const [showFields, setShowFields] = useState(isFixMode);
  const [accountHolderName, setAccountHolderName] = useState(initialHolderName);
  const [pan, setPan] = useState(initialPan);
  const [accountNumber, setAccountNumber] = useState(initialAccountNumber);
  const [ifsc, setIfsc] = useState(initialIfsc);
  const [bankName, setBankName] = useState(initialBankName);

  const handleContinue = (mismatch = false) => {
    onContinueRazorpay({
      pan: pan.trim().toUpperCase(),
      accountNumber: accountNumber.trim(),
      ifsc: ifsc.trim().toUpperCase(),
      accountHolderName: accountHolderName.trim(),
      bankName: bankName.trim(),
      simulateMismatch: mismatch,
    });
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

          <Text style={styles.topDurationText}>ABOUT 5 MINUTES</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Headline */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleCream}>GET PAID FOR</Text>
            <Text style={styles.titleOrange}>TICKETS</Text>
            <Text style={styles.subtitle}>
              Our payment partner, Razorpay, checks your details once. Then ticket money goes straight to your bank.
            </Text>
          </View>

          {/* Section: KEEP THESE READY */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>KEEP THESE READY</Text>
            <TouchableOpacity
              onPress={() => setShowFields(!showFields)}
              activeOpacity={0.8}
            >
              <Text style={styles.editToggleText}>
                {showFields ? 'HIDE DETAILS' : 'EDIT DETAILS →'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Cream Requirements Card with Check Buttons */}
          <View style={styles.card}>
            {/* 1. PAN card */}
            <TouchableOpacity
              onPress={() => setPanChecked(!panChecked)}
              activeOpacity={0.85}
              style={styles.reqRow}
            >
              <View style={[styles.iconCircle, panChecked && styles.iconCircleChecked]}>
                <Ionicons
                  name={panChecked ? 'checkmark' : 'person'}
                  size={18}
                  color={panChecked ? colors.black : colors.cream}
                />
              </View>
              <View style={styles.reqContent}>
                <View style={styles.titleRow}>
                  <Text style={styles.reqTitle}>PAN card</Text>
                  <View style={[styles.checkBadge, panChecked && styles.checkBadgeActive]}>
                    <Text style={[styles.checkBadgeText, panChecked && styles.checkBadgeTextActive]}>
                      {panChecked ? 'READY' : 'CHECK'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.reqSub}>
                  {pan ? `${pan} (${accountHolderName})` : 'Your own, or your business PAN'}
                </Text>
              </View>
            </TouchableOpacity>

            {/* 2. Bank account */}
            <TouchableOpacity
              onPress={() => setBankChecked(!bankChecked)}
              activeOpacity={0.85}
              style={styles.reqRow}
            >
              <View style={[styles.iconCircle, bankChecked && styles.iconCircleChecked]}>
                <Ionicons
                  name={bankChecked ? 'checkmark' : 'card'}
                  size={18}
                  color={bankChecked ? colors.black : colors.cream}
                />
              </View>
              <View style={styles.reqContent}>
                <View style={styles.titleRow}>
                  <Text style={styles.reqTitle}>Bank account</Text>
                  <View style={[styles.checkBadge, bankChecked && styles.checkBadgeActive]}>
                    <Text style={[styles.checkBadgeText, bankChecked && styles.checkBadgeTextActive]}>
                      {bankChecked ? 'READY' : 'CHECK'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.reqSub}>
                  {accountNumber ? `${bankName} · A/C ${accountNumber} · ${ifsc}` : 'Account number and IFSC code'}
                </Text>
              </View>
            </TouchableOpacity>

            {/* 3. Aadhaar */}
            <TouchableOpacity
              onPress={() => setAadhaarChecked(!aadhaarChecked)}
              activeOpacity={0.85}
              style={[styles.reqRow, styles.reqRowLast]}
            >
              <View style={[styles.iconCircle, aadhaarChecked && styles.iconCircleChecked]}>
                <Ionicons
                  name="checkmark"
                  size={18}
                  color={aadhaarChecked ? colors.black : colors.cream}
                />
              </View>
              <View style={styles.reqContent}>
                <View style={styles.titleRow}>
                  <Text style={styles.reqTitle}>Aadhaar ID check</Text>
                  <View style={[styles.checkBadge, aadhaarChecked && styles.checkBadgeActive]}>
                    <Text style={[styles.checkBadgeText, aadhaarChecked && styles.checkBadgeTextActive]}>
                      {aadhaarChecked ? 'READY' : 'CHECK'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.reqSub}>For a quick ID check via OTP</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Form details section (expandable / editable) */}
          {showFields && (
            <View style={styles.formCard}>
              <Text style={styles.formCardTitle}>BANK & PAN DETAILS</Text>

              <Text style={styles.inputLabel}>ACCOUNT HOLDER NAME</Text>
              <TextInput
                style={styles.textInput}
                value={accountHolderName}
                onChangeText={setAccountHolderName}
                placeholder="Name as on Bank Account"
                placeholderTextColor="#777777"
              />

              <Text style={styles.inputLabel}>PAN NUMBER</Text>
              <TextInput
                style={styles.textInput}
                value={pan}
                onChangeText={(t) => setPan(t.toUpperCase())}
                placeholder="ABCDE1234F"
                placeholderTextColor="#777777"
                autoCapitalize="characters"
                maxLength={10}
              />

              <Text style={styles.inputLabel}>BANK ACCOUNT NUMBER</Text>
              <TextInput
                style={styles.textInput}
                value={accountNumber}
                onChangeText={setAccountNumber}
                placeholder="Account Number"
                placeholderTextColor="#777777"
                keyboardType="numeric"
              />

              <View style={styles.inlineInputs}>
                <View style={{ flex: 1, marginRight: 8 }}>
                  <Text style={styles.inputLabel}>IFSC CODE</Text>
                  <TextInput
                    style={styles.textInput}
                    value={ifsc}
                    onChangeText={(t) => setIfsc(t.toUpperCase())}
                    placeholder="HDFC0001234"
                    placeholderTextColor="#777777"
                    autoCapitalize="characters"
                  />
                </View>
                <View style={{ flex: 1, marginLeft: 8 }}>
                  <Text style={styles.inputLabel}>BANK NAME</Text>
                  <TextInput
                    style={styles.textInput}
                    value={bankName}
                    onChangeText={setBankName}
                    placeholder="HDFC Bank"
                    placeholderTextColor="#777777"
                  />
                </View>
              </View>
            </View>
          )}

          {/* Checkpoints Assurance List */}
          <View style={styles.assuranceList}>
            <View style={styles.assuranceItem}>
              <View style={styles.checkCircleWhite}>
                <Ionicons name="checkmark" size={14} color={colors.black} />
              </View>
              <Text style={styles.assuranceText}>Free events don't need this.</Text>
            </View>

            <View style={styles.assuranceItem}>
              <View style={styles.checkCircleWhite}>
                <Ionicons name="checkmark" size={14} color={colors.black} />
              </View>
              <Text style={styles.assuranceText}>We'll let you know when you're approved.</Text>
            </View>
          </View>
        </ScrollView>

        {/* Bottom CTAs */}
        <View style={styles.bottomSection}>
          <Button
            title="CONTINUE TO RAZORPAY →"
            onPress={() => handleContinue(false)}
            variant="cream"
            style={styles.mb}
          />

          <TouchableOpacity
            onPress={() => handleContinue(true)}
            style={styles.testMismatchBtn}
            activeOpacity={0.8}
          >
            <Text style={styles.testMismatchText}>TEST MISMATCH FLOW</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onDoLater}
            style={styles.doLaterBtn}
            activeOpacity={0.8}
          >
            <Text style={styles.doLaterText}>I'll do it later</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 16,
  },
  topDurationText: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 12,
    letterSpacing: 1.5,
    color: '#8A8A8A',
    textTransform: 'uppercase',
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionLabel: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 12,
    letterSpacing: 1.2,
    color: '#8A8A8A',
    textTransform: 'uppercase',
  },
  editToggleText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 12,
    color: colors.orange,
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 16,
  },
  reqRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  reqRowLast: {
    borderBottomWidth: 0,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  iconCircleChecked: {
    backgroundColor: '#2DB56A',
  },
  reqContent: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reqTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 16,
    color: colors.black,
  },
  checkBadge: {
    backgroundColor: 'rgba(0,0,0,0.08)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  checkBadgeActive: {
    backgroundColor: colors.black,
  },
  checkBadgeText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 10,
    color: '#666666',
    letterSpacing: 0.5,
  },
  checkBadgeTextActive: {
    color: colors.cream,
  },
  reqSub: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  formCard: {
    backgroundColor: '#161922',
    borderRadius: radius.card,
    borderWidth: 1.5,
    borderColor: '#30384D',
    padding: 16,
    marginBottom: 18,
  },
  formCardTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 15,
    color: colors.cream,
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  inputLabel: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 10.5,
    color: '#8A8A8A',
    letterSpacing: 0.6,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  textInput: {
    backgroundColor: '#08090C',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#333333',
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.cream,
    fontFamily: 'sans-serif-condensed',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 12,
  },
  inlineInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  assuranceList: {
    gap: 14,
    marginBottom: 16,
  },
  assuranceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkCircleWhite: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  assuranceText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14,
    color: colors.cream,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
  mb: {
    marginBottom: 10,
  },
  testMismatchBtn: {
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#E0362C',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  testMismatchText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 13,
    color: '#E0362C',
    letterSpacing: 0.5,
  },
  doLaterBtn: {
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    borderWidth: 1.5,
    borderColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doLaterText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 15,
    color: colors.cream,
    letterSpacing: 0.5,
  },
});

export default HostSetupPaymentsScreen;
