import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  fonts,
  spacing,
} from '../../theme/headliner';

export interface RefundRuleOption {
  id: string;
  title: string;
  subtitle: string;
}

export interface HostEventRefundsScreenProps {
  initialRule?: string;
  onBack: () => void;
  onSave?: (selectedRule: string) => void;
}

export const REFUND_RULES: RefundRuleOption[] = [
  {
    id: 'full_1_day',
    title: 'Full refund up to 1 day before',
    subtitle: 'Most popular. Fair for both sides.',
  },
  {
    id: 'full_3_days',
    title: 'Full refund up to 3 days before',
    subtitle: 'Good when you book things in advance',
  },
  {
    id: 'no_refunds',
    title: 'No refunds',
    subtitle: 'People can still pass their ticket to a friend',
  },
];

export const HostEventRefundsScreen: React.FC<HostEventRefundsScreenProps> = ({
  initialRule = 'full_1_day',
  onBack,
  onSave,
}) => {
  const [selectedRule, setSelectedRule] = useState<string>(initialRule);

  const handleSave = () => {
    if (onSave) {
      onSave(selectedRule);
    } else {
      onBack();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Header with Circular Cream Back Button */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={onBack}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backBtnCircle}
          >
            <Ionicons name="chevron-back" size={24} color={colors.black} />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Title & Subtitle */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleRow}>
              <Text style={styles.titleCream}>REFUND </Text>
              <Text style={styles.titleOrange}>RULES</Text>
            </Text>
            <Text style={styles.subtitle}>
              What happens if someone can't come.
            </Text>
          </View>

          {/* Refund Options List */}
          <View style={styles.optionsList}>
            {REFUND_RULES.map((rule) => {
              const isSelected = selectedRule === rule.id;
              return (
                <TouchableOpacity
                  key={rule.id}
                  activeOpacity={0.85}
                  onPress={() => setSelectedRule(rule.id)}
                  style={[
                    styles.ruleCard,
                    isSelected && styles.ruleCardSelected,
                  ]}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: isSelected }}
                >
                  <View style={styles.ruleTextContainer}>
                    <Text style={styles.ruleTitle}>{rule.title}</Text>
                    <Text style={styles.ruleSubtitle}>{rule.subtitle}</Text>
                  </View>

                  {/* Radio Indicator */}
                  <View style={styles.radioOuter}>
                    {isSelected && <View style={styles.radioInner} />}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Notice Banner */}
          <View style={styles.noticeBanner}>
            <View style={styles.checkIconWrapper}>
              <Ionicons name="checkmark" size={20} color={colors.black} />
            </View>
            <Text style={styles.noticeText}>
              If you cancel the event, everyone gets a full refund automatically, whatever you pick here.
            </Text>
          </View>
        </ScrollView>

        {/* Bottom CTA Button */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={styles.saveBtn}
            onPress={handleSave}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Save refund rules"
          >
            <Text style={styles.saveBtnText}>SAVE REFUND RULES</Text>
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
  headerRow: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtnCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
  },
  headlineContainer: {
    marginBottom: 24,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  titleCream: {
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  titleOrange: {
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 44,
    color: colors.orange,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontFamily: fonts.text400,
    fontSize: 15,
    lineHeight: 21,
    color: '#D4C9B7',
    marginTop: 8,
  },
  optionsList: {
    gap: 12,
  },
  ruleCard: {
    backgroundColor: colors.cream,
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2.5,
    borderColor: 'transparent',
  },
  ruleCardSelected: {
    borderColor: colors.orange,
  },
  ruleTextContainer: {
    flex: 1,
    paddingRight: 14,
  },
  ruleTitle: {
    fontFamily: fonts.text700,
    fontSize: 16.5,
    fontWeight: '700',
    color: colors.black,
    marginBottom: 4,
    letterSpacing: -0.2,
  },
  ruleSubtitle: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: '#666666',
  },
  radioOuter: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.orange,
  },
  noticeBanner: {
    backgroundColor: colors.blueGrey,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
  },
  checkIconWrapper: {
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noticeText: {
    flex: 1,
    fontFamily: fonts.text600,
    fontSize: 13.5,
    lineHeight: 18.5,
    color: colors.black,
    fontWeight: '600',
  },
  bottomSection: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 8,
  },
  saveBtn: {
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.cream,
    borderWidth: 2.5,
    borderColor: '#08090C',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  saveBtnText: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: '#08090C',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
});
