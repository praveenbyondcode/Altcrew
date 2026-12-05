import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TextInput,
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
  Ribbon,
} from '../../components/headliner';

export interface HostMembershipPriceScreenProps {
  initialPrice?: number;
  initialYearlyPrice?: number;
  initialCycle?: 'MONTHLY' | 'YEARLY';
  onBack: () => void;
  onNext: (priceData: {
    price: number;
    yearlyPrice: number;
    cycle: 'MONTHLY' | 'YEARLY';
  }) => void;
}

export const HostMembershipPriceScreen: React.FC<HostMembershipPriceScreenProps> = ({
  initialPrice = 499,
  initialYearlyPrice = 4990,
  initialCycle = 'MONTHLY',
  onBack,
  onNext,
}) => {
  const [cycle, setCycle] = useState<'MONTHLY' | 'YEARLY'>(initialCycle);
  const [price, setPrice] = useState<number>(initialPrice);
  const [yearlyPrice, setYearlyPrice] = useState<number>(initialYearlyPrice);

  const hostPayout = Math.round(price * 0.92);

  const handlePriceChange = (text: string) => {
    const numeric = parseInt(text.replace(/[^0-9]/g, ''), 10) || 0;
    setPrice(numeric);
    setYearlyPrice(numeric * 10);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Step 2/3 Header */}
        <StepHeader
          currentStep={2}
          totalSteps={3}
          onBack={onBack}
          icon="back"
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Main Title */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleCream}>SET THE </Text>
            <Text style={styles.titleOrange}>PRICE</Text>
          </View>

          {/* Billing Cycle Toggle Pills (MONTHLY / YEARLY) */}
          <View style={styles.cycleToggleRow}>
            <TouchableOpacity
              onPress={() => setCycle('MONTHLY')}
              activeOpacity={0.85}
              style={[
                styles.cyclePill,
                cycle === 'MONTHLY' ? styles.cyclePillActive : styles.cyclePillInactive,
              ]}
              accessibilityRole="tab"
              accessibilityState={{ selected: cycle === 'MONTHLY' }}
            >
              <Text
                style={[
                  styles.cycleText,
                  cycle === 'MONTHLY' ? styles.cycleTextActive : styles.cycleTextInactive,
                ]}
              >
                MONTHLY
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setCycle('YEARLY')}
              activeOpacity={0.85}
              style={[
                styles.cyclePill,
                cycle === 'YEARLY' ? styles.cyclePillActive : styles.cyclePillInactive,
              ]}
              accessibilityRole="tab"
              accessibilityState={{ selected: cycle === 'YEARLY' }}
            >
              <Text
                style={[
                  styles.cycleText,
                  cycle === 'YEARLY' ? styles.cycleTextActive : styles.cycleTextInactive,
                ]}
              >
                YEARLY
              </Text>
            </TouchableOpacity>
          </View>

          {/* Large Price Display Row */}
          <View style={styles.priceContainer}>
            <View style={styles.priceRow}>
              <Text style={styles.rupeeSymbol}>₹</Text>
              <Text style={styles.priceAmount}>{price}</Text>
              <Text style={styles.perMonthText}>a month</Text>
            </View>

            {/* Payout Notice */}
            <Text style={styles.payoutNotice}>
              You get ₹{hostPayout} per member a month. altcrew keeps 8%.
            </Text>
          </View>

          {/* Yearly Price Card with Pink 'SAVE 2 MONTHS' Ribbon */}
          <View style={styles.yearlyCard}>
            <View style={styles.ribbonWrapper}>
              <Ribbon
                text="SAVE 2 MONTHS"
                color="#FF9BB2"
                textColor={colors.black}
                width={134}
                height={26}
                rotation="-8deg"
              />
            </View>

            <View style={styles.yearlyLeftCol}>
              <Text style={styles.yearlyTitle}>Yearly price</Text>
              <Text style={styles.yearlySubtitle}>
                We set this for you. Tap to change.
              </Text>
            </View>

            <Text style={styles.yearlyAmount}>
              ₹{yearlyPrice.toLocaleString('en-IN')}
            </Text>
          </View>

          {/* Benefit Checkmarks */}
          <View style={styles.benefitsSection}>
            <View style={styles.benefitRow}>
              <View style={styles.checkCircle}>
                <Ionicons name="checkmark" size={14} color={colors.black} />
              </View>
              <Text style={styles.benefitText}>
                Members cancel anytime from their profile.
              </Text>
            </View>

            <View style={styles.benefitRow}>
              <View style={styles.checkCircle}>
                <Ionicons name="checkmark" size={14} color={colors.black} />
              </View>
              <Text style={styles.benefitText}>
                Money comes to your bank with your ticket money.
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Bottom CTA Button */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            onPress={() => onNext({ price, yearlyPrice, cycle })}
            style={styles.nextBtn}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Next step"
          >
            <Text style={styles.nextBtnText}>NEXT →</Text>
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
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },
  headlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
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
  cycleToggleRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 28,
  },
  cyclePill: {
    flex: 1,
    height: 48,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cyclePillActive: {
    backgroundColor: colors.cream,
  },
  cyclePillInactive: {
    backgroundColor: colors.black,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  cycleText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 14,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  cycleTextActive: {
    color: colors.black,
    fontWeight: '700',
  },
  cycleTextInactive: {
    color: colors.cream,
  },
  priceContainer: {
    marginBottom: 26,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 10,
  },
  rupeeSymbol: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 68,
    lineHeight: 74,
    color: colors.cream,
    marginRight: 2,
  },
  priceAmount: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 72,
    lineHeight: 76,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  perMonthText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 16,
    color: colors.cream,
    opacity: 0.9,
    marginLeft: 8,
  },
  payoutNotice: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14,
    lineHeight: 20,
    color: colors.cream,
    opacity: 0.85,
  },
  yearlyCard: {
    backgroundColor: colors.cream,
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
    marginTop: 12,
    marginBottom: 28,
  },
  ribbonWrapper: {
    position: 'absolute',
    top: -14,
    right: 12,
    zIndex: 5,
  },
  yearlyLeftCol: {
    flex: 1,
    paddingRight: 10,
  },
  yearlyTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 17,
    color: colors.black,
    letterSpacing: 0.3,
  },
  yearlySubtitle: {
    fontFamily: typography.info.fontFamily,
    fontSize: 13,
    color: '#666666',
    marginTop: 3,
  },
  yearlyAmount: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 34,
    color: colors.black,
    letterSpacing: 0.5,
  },
  benefitsSection: {
    gap: 16,
    marginBottom: 20,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14,
    lineHeight: 20,
    color: colors.cream,
    flex: 1,
    opacity: 0.95,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
  nextBtn: {
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtnText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 18,
    letterSpacing: 0.8,
    color: colors.black,
    textTransform: 'uppercase',
  },
});
