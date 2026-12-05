import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { colors, borderRadius } from '../../theme';
import { Ionicons } from '@expo/vector-icons';

interface Screen19MembershipProps {
  onBack: () => void;
  onJoinSuccess: () => void;
}

export const Screen19Membership: React.FC<Screen19MembershipProps> = ({
  onBack,
  onJoinSuccess,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'pass'>('monthly');

  const handleJoin = () => {
    alert(
      selectedPlan === 'monthly'
        ? '✓ Joined Stride Collective Monthly Membership for ₹999/mo. UPI autopay active.'
        : '✓ Purchased 8-run pass for ₹1,299. Valid for 60 days.'
    );
    onJoinSuccess();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn} activeOpacity={0.7}>
          <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.subhead}>STRIDE COLLECTIVE</Text>
        <Text style={styles.title}>Run with us every week</Text>
        <Text style={styles.subtitle}>
          Members still book each run, so you get your pace group and photos every time.
        </Text>

        {/* Plan 1: Monthly */}
        <TouchableOpacity
          onPress={() => setSelectedPlan('monthly')}
          activeOpacity={0.85}
          style={[styles.planCard, selectedPlan === 'monthly' && styles.planCardActive]}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.planName}>Monthly</Text>
            <Text style={styles.planSub}>Renews monthly by UPI autopay</Text>
          </View>
          <Text style={styles.planPrice}>₹999/mo</Text>
        </TouchableOpacity>

        {/* Plan 2: 8-run pass */}
        <TouchableOpacity
          onPress={() => setSelectedPlan('pass')}
          activeOpacity={0.85}
          style={[styles.planCard, selectedPlan === 'pass' && styles.planCardActive]}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.planName}>8-run pass</Text>
            <Text style={styles.planSub}>Use within 60 days • no renewal</Text>
          </View>
          <Text style={styles.planPrice}>₹1,299</Text>
        </TouchableOpacity>

        {/* Feature Checkmarks List */}
        <View style={styles.featuresList}>
          <View style={styles.featureRow}>
            <Ionicons name="checkmark" size={18} color="#10B981" />
            <Text style={styles.featureText}>Every Sunday long run included</Text>
          </View>

          <View style={styles.featureRow}>
            <Ionicons name="checkmark" size={18} color="#10B981" />
            <Text style={styles.featureText}>Member price on special events</Text>
          </View>

          <View style={styles.featureRow}>
            <Ionicons name="checkmark" size={18} color="#10B981" />
            <Text style={styles.featureText}>Pause or cancel in the app, any time</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity onPress={handleJoin} activeOpacity={0.88} style={styles.ctaButton}>
          <Text style={styles.ctaButtonText}>
            {selectedPlan === 'monthly' ? 'Join for ₹999 a month' : 'Buy 8-run pass for ₹1,299'}
          </Text>
        </TouchableOpacity>
        <Text style={styles.ctaHelperText}>
          We'll remind you 3 days before each renewal.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0E12',
    paddingTop: 50,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1E212B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  subhead: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: 1,
    marginBottom: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: '#94A3B8',
    lineHeight: 18,
    marginBottom: 24,
  },
  planCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#161820',
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    borderColor: '#262A37',
    padding: 18,
    marginBottom: 12,
  },
  planCardActive: {
    borderColor: colors.primary,
    backgroundColor: 'rgba(255, 79, 23, 0.05)',
  },
  planName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  planSub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  planPrice: {
    fontSize: 18,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  featuresList: {
    marginTop: 14,
    gap: 12,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  featureText: {
    fontSize: 13,
    color: '#E2E8F0',
    fontWeight: '500',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#14161D',
    borderTopWidth: 1,
    borderTopColor: '#262A37',
    paddingHorizontal: 20,
    paddingVertical: 14,
    alignItems: 'center',
  },
  ctaButton: {
    width: '100%',
    backgroundColor: colors.primary,
    height: 52,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  ctaHelperText: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 8,
  },
});
