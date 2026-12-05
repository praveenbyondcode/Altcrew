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
  StepHeader,
  Button,
} from '../../components/headliner';

export type PriceType = 'FREE' | 'PAID' | 'DONATION';
export type PaymentGatewayType = 'razorpay' | 'direct_upi';
export type FeePayerType = 'host' | 'buyer';

export interface EventPriceData {
  priceType: PriceType;
  price: number;
  capacity: number;
  gateway?: PaymentGatewayType;
  feePayer?: FeePayerType;
}

export interface HostEventPriceScreenProps {
  initialPriceType?: PriceType;
  initialPrice?: number;
  initialCapacity?: number;
  initialGateway?: PaymentGatewayType;
  initialFeePayer?: FeePayerType;
  onBack: () => void;
  onNext: (data: EventPriceData) => void;
  onQuickPublish?: (data: EventPriceData) => void;
  onSetupPayments?: () => void;
  paymentStatus?: 'not_setup' | 'checking' | 'verified' | 'mismatch';
}

const PAID_PRICE_OPTIONS = [99, 199, 299, 499, 799, 999];
const DONATION_OPTIONS = [50, 100, 250, 500, 1000];
const CAPACITY_OPTIONS = [15, 30, 50, 75, 100];

export const HostEventPriceScreen: React.FC<HostEventPriceScreenProps> = ({
  initialPriceType = 'PAID',
  initialPrice = 299,
  initialCapacity = 50,
  initialGateway = 'razorpay',
  initialFeePayer = 'host',
  onBack,
  onNext,
  onQuickPublish,
  onSetupPayments,
  paymentStatus = 'not_setup',
}) => {
  const [priceType, setPriceType] = useState<PriceType>(initialPriceType);
  const [price, setPrice] = useState<number>(() => {
    if (initialPrice > 0) return initialPrice;
    if (initialPriceType === 'PAID') return 299;
    if (initialPriceType === 'DONATION') return 100;
    return 0;
  });
  const [customPriceInput, setCustomPriceInput] = useState<string>(() => {
    if (initialPrice > 0) return String(initialPrice);
    if (initialPriceType === 'PAID') return '299';
    if (initialPriceType === 'DONATION') return '100';
    return '';
  });
  const [capacity, setCapacity] = useState<number>(initialCapacity);
  const [gateway, setGateway] = useState<PaymentGatewayType>(initialGateway);
  const [feePayer, setFeePayer] = useState<FeePayerType>(initialFeePayer);

  // Fee calculation: 8% platform fee
  const platformFee = Math.round(price * 0.08);
  const earnings = feePayer === 'host' ? Math.max(0, price - platformFee) : price;
  const guestPays = feePayer === 'buyer' ? price + platformFee : price;

  const handlePriceTypeChange = (type: PriceType) => {
    setPriceType(type);
    if (type === 'FREE') {
      setPrice(0);
      setCustomPriceInput('');
    } else if (type === 'PAID') {
      const nextPrice = price > 0 ? price : 299;
      setPrice(nextPrice);
      setCustomPriceInput(String(nextPrice));
    } else if (type === 'DONATION') {
      const nextPrice = price > 0 ? price : 100;
      setPrice(nextPrice);
      setCustomPriceInput(String(nextPrice));
    }
  };

  const handleSelectPresetPrice = (amount: number) => {
    setPrice(amount);
    setCustomPriceInput(String(amount));
  };

  const handleCustomPriceChange = (text: string) => {
    const clean = text.replace(/\D/g, '');
    setCustomPriceInput(clean);
    const parsed = parseInt(clean, 10);
    setPrice(isNaN(parsed) ? 0 : parsed);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Step 7/8 Header */}
        <StepHeader
          currentStep={8}
          totalSteps={9}
          onBack={onBack}
          icon="back"
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Title */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleCream}>FREE OR</Text>
            <Text style={styles.titleOrange}>PAID?</Text>
          </View>

          {/* Pricing Model Tabs */}
          <View style={styles.priceTabsRow}>
            {(['FREE', 'PAID', 'DONATION'] as PriceType[]).map((type) => {
              const isSelected = priceType === type;
              return (
                <TouchableOpacity
                  key={type}
                  onPress={() => handlePriceTypeChange(type)}
                  style={[
                    styles.priceTabPill,
                    isSelected ? styles.priceTabActive : styles.priceTabInactive,
                  ]}
                  activeOpacity={0.85}
                  accessibilityRole="button"
                  accessibilityLabel={`Select ${type} pricing`}
                >
                  <Text
                    style={[
                      styles.priceTabText,
                      isSelected ? styles.priceTabTextActive : styles.priceTabTextInactive,
                    ]}
                  >
                    {type}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* ==================== 1. FREE STATE ==================== */}
          {priceType === 'FREE' && (
            <View style={styles.freeEventCard}>
              <View style={styles.freeCardHeader}>
                <View style={styles.freeIconCircle}>
                  <Ionicons name="checkmark-circle" size={24} color="#2DB56A" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.freeCardTitle}>FREE COMMUNITY RSVP</Text>
                  <Text style={styles.freeCardSub}>
                    Guests register for free with 1 tap. No checkout charges, payment gateway, or bank setup required.
                  </Text>
                </View>
              </View>
              <View style={styles.freeFeaturePillsRow}>
                <View style={styles.freeFeaturePill}>
                  <Text style={styles.freeFeaturePillText}>UNLIMITED RSVPS</Text>
                </View>
                <View style={styles.freeFeaturePill}>
                  <Text style={styles.freeFeaturePillText}>QR CHECK-IN</Text>
                </View>
                <View style={styles.freeFeaturePill}>
                  <Text style={styles.freeFeaturePillText}>ZERO CHARGES</Text>
                </View>
              </View>
            </View>
          )}

          {/* ==================== 2. PAID TICKET SECTION ==================== */}
          {priceType === 'PAID' && (
            <View style={styles.ticketPriceSection}>
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.fieldLabel}>TICKET PRICE</Text>
                <Text style={styles.fieldSubLabel}>SELECT PRESET OR TYPE</Text>
              </View>

              {/* Price Display */}
              <View style={styles.priceDisplayRow}>
                <Text style={styles.priceCurrency}>₹</Text>
                <Text style={styles.priceAmount}>{price}</Text>
                <Text style={styles.perPersonText}>per ticket</Text>
              </View>

              {/* Price Preset Chips */}
              <View style={styles.presetOptionsGrid}>
                {PAID_PRICE_OPTIONS.map((opt) => {
                  const isMatch = price === opt;
                  return (
                    <TouchableOpacity
                      key={opt}
                      onPress={() => handleSelectPresetPrice(opt)}
                      style={[
                        styles.presetPill,
                        isMatch ? styles.presetPillActive : styles.presetPillInactive,
                      ]}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.presetPillText,
                          isMatch ? styles.presetPillTextActive : styles.presetPillTextInactive,
                        ]}
                      >
                        ₹{opt}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Custom Price Input */}
              <View style={styles.customInputContainer}>
                <Text style={styles.customInputLabel}>CUSTOM PRICE</Text>
                <View style={styles.customInputRow}>
                  <Text style={styles.customInputCurrencyPrefix}>₹</Text>
                  <TextInput
                    value={customPriceInput}
                    onChangeText={handleCustomPriceChange}
                    placeholder="Enter custom amount"
                    placeholderTextColor="#777777"
                    keyboardType="number-pad"
                    maxLength={6}
                    style={styles.customTextInput}
                  />
                  {price > 0 && (
                    <TouchableOpacity
                      onPress={() => handleSelectPresetPrice(299)}
                      style={styles.clearPriceBtn}
                    >
                      <Text style={styles.clearPriceBtnText}>RESET</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>

              {/* Earnings Breakdown */}
              <View style={styles.earningsBreakdownCard}>
                <View style={styles.breakdownRow}>
                  <Text style={styles.breakdownLabel}>Ticket Price:</Text>
                  <Text style={styles.breakdownValue}>₹{price}</Text>
                </View>
                <View style={styles.breakdownRow}>
                  <Text style={styles.breakdownLabel}>Platform Fee (8%):</Text>
                  <Text style={styles.breakdownValue}>- ₹{platformFee}</Text>
                </View>
                <View style={styles.breakdownDivider} />
                <View style={styles.breakdownRow}>
                  <Text style={styles.breakdownTotalLabel}>You Receive:</Text>
                  <Text style={styles.breakdownTotalValue}>₹{earnings} / ticket</Text>
                </View>
                <Text style={styles.earningsPayoutNote}>
                  Payout deposits directly to your linked bank account within 24-48 hours.
                </Text>
              </View>
            </View>
          )}

          {/* ==================== 3. DONATION SECTION ==================== */}
          {priceType === 'DONATION' && (
            <View style={styles.ticketPriceSection}>
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.fieldLabel}>SUGGESTED BASE DONATION</Text>
                <Text style={styles.fieldSubLabel}>PAY WHAT YOU WANT</Text>
              </View>

              <View style={styles.priceDisplayRow}>
                <Text style={styles.priceCurrency}>₹</Text>
                <Text style={styles.priceAmount}>{price}</Text>
                <Text style={styles.perPersonText}>base suggestion</Text>
              </View>

              <Text style={styles.donationDescription}>
                Guests can choose to contribute this suggested amount or enter a higher donation to support your crew.
              </Text>

              {/* Donation Preset Chips */}
              <View style={styles.presetOptionsGrid}>
                {DONATION_OPTIONS.map((opt) => {
                  const isMatch = price === opt;
                  return (
                    <TouchableOpacity
                      key={opt}
                      onPress={() => handleSelectPresetPrice(opt)}
                      style={[
                        styles.presetPill,
                        isMatch ? styles.presetPillActive : styles.presetPillInactive,
                      ]}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.presetPillText,
                          isMatch ? styles.presetPillTextActive : styles.presetPillTextInactive,
                        ]}
                      >
                        ₹{opt}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Custom Donation Input */}
              <View style={styles.customInputContainer}>
                <Text style={styles.customInputLabel}>CUSTOM MINIMUM DONATION</Text>
                <View style={styles.customInputRow}>
                  <Text style={styles.customInputCurrencyPrefix}>₹</Text>
                  <TextInput
                    value={customPriceInput}
                    onChangeText={handleCustomPriceChange}
                    placeholder="e.g. 150"
                    placeholderTextColor="#777777"
                    keyboardType="number-pad"
                    maxLength={6}
                    style={styles.customTextInput}
                  />
                </View>
              </View>
            </View>
          )}

          {/* ==================== 4. PAYMENT GATEWAY OPTIONS (PAID & DONATION) ==================== */}
          {priceType !== 'FREE' && (
            <View style={styles.gatewaySection}>
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.fieldLabel}>PAYMENT GATEWAY OPTION</Text>
                <Text style={styles.fieldSubLabel}>COLLECTION METHOD</Text>
              </View>

              {/* Gateway Option 1: Razorpay Online Gateway */}
              <TouchableOpacity
                onPress={() => setGateway('razorpay')}
                activeOpacity={0.85}
                style={[
                  styles.gatewayCard,
                  gateway === 'razorpay' ? styles.gatewayCardSelected : styles.gatewayCardUnselected,
                ]}
              >
                <View style={styles.gatewayTopRow}>
                  <View style={styles.gatewayRadioCircle}>
                    {gateway === 'razorpay' && <View style={styles.gatewayRadioInner} />}
                  </View>
                  <View style={{ flex: 1 }}>
                    <View style={styles.gatewayTitleRow}>
                      <Text style={styles.gatewayTitle}>RAZORPAY PAYMENT GATEWAY</Text>
                      <View style={styles.gatewayBadgePill}>
                        <Text style={styles.gatewayBadgeText}>DEFAULT</Text>
                      </View>
                    </View>
                    <Text style={styles.gatewaySubtitle}>
                      UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, NetBanking
                    </Text>
                  </View>
                </View>

                <View style={styles.gatewayFeaturesRow}>
                  <View style={styles.gatewayTag}>
                    <Text style={styles.gatewayTagText}>INSTANT TICKETING</Text>
                  </View>
                  <View style={styles.gatewayTag}>
                    <Text style={styles.gatewayTagText}>AUTO-SETTLEMENT</Text>
                  </View>
                  <View style={styles.gatewayTag}>
                    <Text style={styles.gatewayTagText}>BUYER INVOICES</Text>
                  </View>
                </View>

                {/* Gateway Status Banner inside Card */}
                {gateway === 'razorpay' && (
                  <View
                    style={[
                      styles.gatewayStatusBanner,
                      paymentStatus === 'verified' && { backgroundColor: '#D1E7DD', borderColor: '#08090C' },
                      paymentStatus === 'checking' && { backgroundColor: '#FFF2DC', borderColor: '#F26B1D' },
                      paymentStatus === 'not_setup' && { backgroundColor: '#FFF6E3', borderColor: '#08090C' },
                    ]}
                  >
                    <View style={styles.gatewayStatusHeader}>
                      <Ionicons
                        name={paymentStatus === 'verified' ? 'checkmark-circle' : paymentStatus === 'checking' ? 'time' : 'alert-circle'}
                        size={18}
                        color={paymentStatus === 'verified' ? '#2DB56A' : paymentStatus === 'checking' ? '#F26B1D' : colors.black}
                      />
                      <Text style={styles.gatewayStatusTitle}>
                        {paymentStatus === 'verified'
                          ? 'RAZORPAY VERIFIED · BANK CONNECTED'
                          : paymentStatus === 'checking'
                          ? 'RAZORPAY VERIFICATION IN PROGRESS'
                          : 'BANK SETUP NEEDED FOR AUTOMATIC PAYOUTS'}
                      </Text>
                    </View>
                    <Text style={styles.gatewayStatusDesc}>
                      {paymentStatus === 'verified'
                        ? 'Your bank account is approved. Ticket payouts will deposit automatically.'
                        : paymentStatus === 'checking'
                        ? 'Verification is underway. You can publish now and ticket payouts will unlock once verified.'
                        : 'Connect your bank account once so ticket revenue can be deposited directly.'}
                    </Text>
                    {paymentStatus !== 'verified' && (
                      <TouchableOpacity
                        onPress={onSetupPayments}
                        style={styles.gatewayActionBtn}
                        activeOpacity={0.8}
                      >
                        <Text style={styles.gatewayActionBtnText}>
                          {paymentStatus === 'checking' ? 'CHECK VERIFICATION STATUS →' : 'CONNECT BANK & RAZORPAY →'}
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </TouchableOpacity>

              {/* Gateway Option 2: Direct UPI / Pay At Venue */}
              <TouchableOpacity
                onPress={() => setGateway('direct_upi')}
                activeOpacity={0.85}
                style={[
                  styles.gatewayCard,
                  gateway === 'direct_upi' ? styles.gatewayCardSelected : styles.gatewayCardUnselected,
                ]}
              >
                <View style={styles.gatewayTopRow}>
                  <View style={styles.gatewayRadioCircle}>
                    {gateway === 'direct_upi' && <View style={styles.gatewayRadioInner} />}
                  </View>
                  <View style={{ flex: 1 }}>
                    <View style={styles.gatewayTitleRow}>
                      <Text style={styles.gatewayTitle}>DIRECT UPI / PAY AT VENUE</Text>
                      <View style={[styles.gatewayBadgePill, { backgroundColor: '#2DB56A' }]}>
                        <Text style={[styles.gatewayBadgeText, { color: colors.black }]}>0% FEE</Text>
                      </View>
                    </View>
                    <Text style={styles.gatewaySubtitle}>
                      Show your personal UPI QR code or collect cash directly at event check-in.
                    </Text>
                  </View>
                </View>
                <View style={styles.gatewayFeaturesRow}>
                  <View style={styles.gatewayTag}>
                    <Text style={styles.gatewayTagText}>NO PLATFORM DEDUCTION</Text>
                  </View>
                  <View style={styles.gatewayTag}>
                    <Text style={styles.gatewayTagText}>MANUAL VERIFICATION</Text>
                  </View>
                </View>
              </TouchableOpacity>

              {/* Platform Fee Handling Selector (when Razorpay is selected) */}
              {gateway === 'razorpay' && priceType === 'PAID' && (
                <View style={styles.feePayerCard}>
                  <Text style={styles.feePayerTitle}>PLATFORM FEE (8%)</Text>
                  <View style={styles.feePayerRow}>
                    <TouchableOpacity
                      onPress={() => setFeePayer('host')}
                      style={[
                        styles.feePayerPill,
                        feePayer === 'host' ? styles.feePayerPillActive : styles.feePayerPillInactive,
                      ]}
                      activeOpacity={0.8}
                    >
                      <Text style={[styles.feePayerText, feePayer === 'host' ? styles.feePayerTextActive : styles.feePayerTextInactive]}>
                        HOST ABSORBS FEE
                      </Text>
                      <Text style={[styles.feePayerSub, feePayer === 'host' ? styles.feePayerTextActive : styles.feePayerTextInactive]}>
                        Guest pays ₹{price} · Host gets ₹{earnings}
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => setFeePayer('buyer')}
                      style={[
                        styles.feePayerPill,
                        feePayer === 'buyer' ? styles.feePayerPillActive : styles.feePayerPillInactive,
                      ]}
                      activeOpacity={0.8}
                    >
                      <Text style={[styles.feePayerText, feePayer === 'buyer' ? styles.feePayerTextActive : styles.feePayerTextInactive]}>
                        BUYER PAYS FEE
                      </Text>
                      <Text style={[styles.feePayerSub, feePayer === 'buyer' ? styles.feePayerTextActive : styles.feePayerTextInactive]}>
                        Guest pays ₹{guestPays} · Host gets ₹{price}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>
          )}

          {/* ==================== 5. CAPACITY CARD ==================== */}
          <View style={styles.capacityCard}>
            <View style={styles.capacityTopRow}>
              <View style={styles.capacityLeft}>
                <Text style={styles.capacityTitle}>How many people?</Text>
                <Text style={styles.capacitySub}>Booking closes automatically when full</Text>
              </View>

              <View style={styles.stepperContainer}>
                <TouchableOpacity
                  onPress={() => setCapacity((c) => Math.max(5, c - 5))}
                  style={styles.stepBtn}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                  accessibilityLabel="Decrease capacity"
                >
                  <Ionicons name="remove" size={20} color={colors.black} />
                </TouchableOpacity>

                <Text style={styles.capacityNumText}>{capacity}</Text>

                <TouchableOpacity
                  onPress={() => setCapacity((c) => c + 5)}
                  style={[styles.stepBtn, styles.stepBtnBlack]}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                  accessibilityLabel="Increase capacity"
                >
                  <Ionicons name="add" size={20} color={colors.cream} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Quick Capacity Preset Pills */}
            <View style={styles.capacityPillsRow}>
              {CAPACITY_OPTIONS.map((cap) => {
                const isSelected = capacity === cap;
                return (
                  <TouchableOpacity
                    key={cap}
                    onPress={() => setCapacity(cap)}
                    style={[
                      styles.capacityPill,
                      isSelected ? styles.capacityPillActive : styles.capacityPillInactive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.capacityPillText,
                        isSelected ? styles.capacityPillTextActive : styles.capacityPillTextInactive,
                      ]}
                    >
                      {cap} GUESTS
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </ScrollView>

        {/* Bottom CTA */}
        <View style={styles.bottomSection}>
          <Button
            title="CONTINUE TO DETAILS (8/8) →"
            onPress={() =>
              onNext({
                priceType,
                price: priceType === 'FREE' ? 0 : price,
                capacity,
                gateway,
                feePayer,
              })
            }
            variant="cream"
          />
          {onQuickPublish && (
            <TouchableOpacity
              onPress={() =>
                onQuickPublish({
                  priceType,
                  price: priceType === 'FREE' ? 0 : price,
                  capacity,
                  gateway,
                  feePayer,
                })
              }
              style={styles.quickPublishTouch}
              activeOpacity={0.8}
            >
              <Text style={styles.quickPublishText}>
                PUBLISH EVENT NOW ({priceType === 'FREE' ? 'FREE' : priceType === 'DONATION' ? `₹${price} DONATION` : `₹${price} / TICKET`})
              </Text>
            </TouchableOpacity>
          )}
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
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },
  headlineContainer: {
    marginBottom: 20,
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
  priceTabsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  priceTabPill: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  priceTabActive: {
    backgroundColor: colors.cream,
  },
  priceTabInactive: {
    backgroundColor: colors.black,
    borderWidth: 1.5,
    borderColor: '#4A4A4A',
  },
  priceTabText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    letterSpacing: 0.5,
  },
  priceTabTextActive: {
    color: colors.black,
  },
  priceTabTextInactive: {
    color: colors.cream,
  },

  // Free Event Card
  freeEventCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    padding: 16,
    marginBottom: 20,
  },
  freeCardHeader: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  freeIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#D1E7DD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  freeCardTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 16,
    color: colors.black,
    marginBottom: 4,
  },
  freeCardSub: {
    fontFamily: typography.body.fontFamily,
    fontSize: 12,
    lineHeight: 17,
    color: '#333333',
  },
  freeFeaturePillsRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  freeFeaturePill: {
    backgroundColor: colors.black,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  freeFeaturePillText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 10,
    color: colors.cream,
    letterSpacing: 0.5,
  },

  // Ticket Price Section
  ticketPriceSection: {
    marginBottom: 20,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  fieldLabel: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 12,
    letterSpacing: 1.2,
    color: '#8A8A8A',
    textTransform: 'uppercase',
  },
  fieldSubLabel: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 10,
    letterSpacing: 0.8,
    color: colors.orange,
    textTransform: 'uppercase',
  },
  priceDisplayRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  priceCurrency: {
    fontFamily: typography.posterLg.fontFamily,
    fontSize: 48,
    lineHeight: 52,
    color: colors.cream,
    marginRight: 4,
  },
  priceAmount: {
    fontFamily: typography.posterLg.fontFamily,
    fontSize: 60,
    lineHeight: 62,
    color: colors.cream,
  },
  perPersonText: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 13,
    color: '#8A8A8A',
    marginLeft: 10,
  },
  donationDescription: {
    fontFamily: typography.body.fontFamily,
    fontSize: 12,
    lineHeight: 17,
    color: '#AAAAAA',
    marginBottom: 12,
  },

  // Preset Pills Grid
  presetOptionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  presetPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    borderWidth: 1.5,
  },
  presetPillActive: {
    backgroundColor: colors.orange,
    borderColor: colors.orange,
  },
  presetPillInactive: {
    backgroundColor: '#16171B',
    borderColor: '#333333',
  },
  presetPillText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    letterSpacing: 0.5,
  },
  presetPillTextActive: {
    color: colors.black,
  },
  presetPillTextInactive: {
    color: colors.cream,
  },

  // Custom Input
  customInputContainer: {
    backgroundColor: '#16171B',
    borderRadius: radius.card,
    borderWidth: 1.5,
    borderColor: '#333333',
    padding: 12,
    marginBottom: 14,
  },
  customInputLabel: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 10,
    letterSpacing: 0.8,
    color: '#888888',
    marginBottom: 6,
  },
  customInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  customInputCurrencyPrefix: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 18,
    color: colors.cream,
    marginRight: 6,
  },
  customTextInput: {
    flex: 1,
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 18,
    color: colors.cream,
    padding: 0,
  },
  clearPriceBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#2A2C33',
    borderRadius: radius.pill,
  },
  clearPriceBtnText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 10,
    color: colors.cream,
    letterSpacing: 0.5,
  },

  // Earnings Breakdown
  earningsBreakdownCard: {
    backgroundColor: '#16171B',
    borderRadius: radius.card,
    borderWidth: 1.5,
    borderColor: '#333333',
    padding: 14,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  breakdownLabel: {
    fontFamily: typography.body.fontFamily,
    fontSize: 12,
    color: '#999999',
  },
  breakdownValue: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 12,
    color: colors.cream,
  },
  breakdownDivider: {
    height: 1,
    backgroundColor: '#2A2C33',
    marginVertical: 6,
  },
  breakdownTotalLabel: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    color: colors.cream,
  },
  breakdownTotalValue: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 15,
    color: '#2DB56A',
  },
  earningsPayoutNote: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 11,
    color: '#777777',
    marginTop: 6,
  },

  // Gateway Section
  gatewaySection: {
    marginBottom: 20,
  },
  gatewayCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    padding: 14,
    marginBottom: 10,
  },
  gatewayCardSelected: {
    borderColor: colors.orange,
    borderWidth: 2.5,
  },
  gatewayCardUnselected: {
    opacity: 0.85,
  },
  gatewayTopRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  gatewayRadioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  gatewayRadioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.black,
  },
  gatewayTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  gatewayTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 15,
    color: colors.black,
    letterSpacing: 0.4,
  },
  gatewayBadgePill: {
    backgroundColor: colors.black,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  gatewayBadgeText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 9,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  gatewaySubtitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 12,
    lineHeight: 16,
    color: '#333333',
  },
  gatewayFeaturesRow: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
    marginTop: 6,
  },
  gatewayTag: {
    backgroundColor: '#EAE1CE',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  gatewayTagText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 9,
    color: colors.black,
    letterSpacing: 0.4,
  },
  gatewayStatusBanner: {
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1.5,
  },
  gatewayStatusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  gatewayStatusTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 12,
    color: colors.black,
    letterSpacing: 0.3,
  },
  gatewayStatusDesc: {
    fontFamily: typography.body.fontFamily,
    fontSize: 11,
    lineHeight: 15,
    color: '#333333',
    marginBottom: 6,
  },
  gatewayActionBtn: {
    alignSelf: 'flex-start',
    backgroundColor: colors.black,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  gatewayActionBtnText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 10,
    color: colors.cream,
    letterSpacing: 0.4,
  },

  // Fee Payer Card
  feePayerCard: {
    backgroundColor: '#16171B',
    borderRadius: radius.card,
    borderWidth: 1.5,
    borderColor: '#333333',
    padding: 12,
    marginTop: 4,
  },
  feePayerTitle: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 11,
    letterSpacing: 0.8,
    color: '#888888',
    marginBottom: 8,
  },
  feePayerRow: {
    flexDirection: 'row',
    gap: 8,
  },
  feePayerPill: {
    flex: 1,
    padding: 10,
    borderRadius: radius.card,
    borderWidth: 1.5,
  },
  feePayerPillActive: {
    backgroundColor: colors.cream,
    borderColor: colors.cream,
  },
  feePayerPillInactive: {
    backgroundColor: '#0F1012',
    borderColor: '#2A2C33',
  },
  feePayerText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 12,
    letterSpacing: 0.3,
    marginBottom: 2,
  },
  feePayerTextActive: {
    color: colors.black,
  },
  feePayerTextInactive: {
    color: colors.cream,
  },
  feePayerSub: {
    fontFamily: typography.caption.fontFamily,
    fontSize: 10,
  },

  // Capacity Card
  capacityCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    padding: 16,
    marginBottom: 20,
  },
  capacityTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  capacityLeft: {
    flex: 1,
  },
  capacityTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 16,
    color: colors.black,
  },
  capacitySub: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: colors.black,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnBlack: {
    backgroundColor: colors.black,
    borderColor: colors.black,
  },
  capacityNumText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 26,
    lineHeight: 28,
    color: colors.black,
    minWidth: 32,
    textAlign: 'center',
  },
  capacityPillsRow: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  capacityPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
    borderWidth: 1.5,
  },
  capacityPillActive: {
    backgroundColor: colors.black,
    borderColor: colors.black,
  },
  capacityPillInactive: {
    backgroundColor: '#EAE1CE',
    borderColor: '#D4C9B7',
  },
  capacityPillText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 10,
    letterSpacing: 0.4,
  },
  capacityPillTextActive: {
    color: colors.cream,
  },
  capacityPillTextInactive: {
    color: colors.black,
  },

  // Bottom Section
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
  quickPublishTouch: {
    marginTop: 12,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E1E1E',
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.orange,
  },
  quickPublishText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 13,
    color: colors.orange,
    letterSpacing: 1.2,
  },
});

export default HostEventPriceScreen;


