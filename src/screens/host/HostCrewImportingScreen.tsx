import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect } from 'react-native-svg';
import {
  colors,
  typography,
  spacing,
  radius,
} from '../../theme/headliner';

export interface HostCrewImportingScreenProps {
  username?: string;
  onComplete: () => void;
  onSkip: () => void;
}

export const HostCrewImportingScreen: React.FC<HostCrewImportingScreenProps> = ({
  username = 'yourcrew',
  onComplete,
  onSkip,
}) => {
  const [step, setStep] = useState<number>(1);
  const spinValue = useRef(new Animated.Value(0)).current;

  // Spin animation for loader circle
  useEffect(() => {
    Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 1200,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, [spinValue]);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  // Simulated progress sequence (matches the screenshot: step 1 Done, step 2 Done, step 3 Loading -> Done)
  useEffect(() => {
    const timer1 = setTimeout(() => {
      setStep(2);
    }, 800);

    const timer2 = setTimeout(() => {
      setStep(3);
    }, 1800);

    const timer3 = setTimeout(() => {
      onComplete();
    }, 2800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onComplete]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Spacer */}
        <View style={styles.topSpacer} />

        {/* Large Orange Checkered Brand Icon */}
        <View style={styles.logoWrapper}>
          <Svg width={96} height={96} viewBox="0 0 96 96">
            <Rect x="0" y="0" width={96} height={96} rx="24" fill={colors.orange} />
            {/* 3x3 checkered inner dark squares */}
            <Rect x="16" y="16" width="20" height="20" rx="4" fill={colors.black} />
            <Rect x="60" y="16" width="20" height="20" rx="4" fill={colors.black} />
            <Rect x="38" y="38" width="20" height="20" rx="4" fill={colors.black} />
            <Rect x="16" y="60" width="20" height="20" rx="4" fill={colors.black} />
            <Rect x="60" y="60" width="20" height="20" rx="4" fill={colors.black} />
          </Svg>
        </View>

        {/* Headline */}
        <View style={styles.headlineContainer}>
          <Text style={styles.headlineCream}>GETTING YOUR</Text>
          <Text style={styles.headlineOrange}>DETAILS</Text>
          <Text style={styles.subtitle}>
            From @{username}. This takes a few seconds.
          </Text>
        </View>

        {/* Progress Status Card */}
        <View style={styles.card}>
          {/* Item 1: Name and bio */}
          <View style={styles.cardRow}>
            <View style={styles.iconCircle}>
              <Ionicons name="checkmark" size={16} color={colors.cream} />
            </View>
            <Text style={styles.rowTitle}>Name and bio</Text>
            <Text style={styles.statusDone}>Done</Text>
          </View>

          {/* Item 2: Photos */}
          <View style={styles.cardRow}>
            <View style={styles.iconCircle}>
              <Ionicons name="checkmark" size={16} color={colors.cream} />
            </View>
            <Text style={styles.rowTitle}>Photos</Text>
            <Text style={styles.statusDone}>Done</Text>
          </View>

          {/* Item 3: Cover picture */}
          <View style={[styles.cardRow, styles.cardRowLast]}>
            <View style={styles.iconCircle}>
              {step >= 3 ? (
                <Ionicons name="checkmark" size={16} color={colors.cream} />
              ) : (
                <Animated.View style={{ transform: [{ rotate: spin }] }}>
                  <Ionicons name="compass-outline" size={18} color={colors.cream} />
                </Animated.View>
              )}
            </View>
            <Text style={styles.rowTitle}>Cover picture</Text>
            <Text style={step >= 3 ? styles.statusDone : styles.statusLoading}>
              {step >= 3 ? 'Done' : 'Loading'}
            </Text>
          </View>
        </View>

        {/* Bottom Spacer */}
        <View style={styles.bottomSpacer} />

        {/* Skip Link Footer */}
        <TouchableOpacity
          onPress={onSkip}
          activeOpacity={0.7}
          style={styles.skipBtn}
          accessibilityRole="button"
          accessibilityLabel="Skip importing details"
        >
          <Text style={styles.skipText}>TAKING TOO LONG? SKIP THIS</Text>
        </TouchableOpacity>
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
    paddingHorizontal: spacing.gutter,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 32,
  },
  topSpacer: {
    height: 40,
  },
  logoWrapper: {
    marginBottom: 28,
  },
  headlineContainer: {
    alignItems: 'center',
    marginBottom: 36,
  },
  headlineCream: {
    fontFamily: typography.posterLg.fontFamily,
    fontSize: 44,
    lineHeight: 44,
    letterSpacing: 0.2,
    textTransform: 'uppercase',
    color: colors.cream,
    textAlign: 'center',
  },
  headlineOrange: {
    fontFamily: typography.posterLg.fontFamily,
    fontSize: 44,
    lineHeight: 44,
    letterSpacing: 0.2,
    textTransform: 'uppercase',
    color: colors.orange,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.mutedOnBlack,
    marginTop: 10,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  cardRowLast: {
    paddingBottom: 4,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  rowTitle: {
    ...typography.bodyStrong,
    fontSize: 16,
    color: colors.black,
    flex: 1,
  },
  statusDone: {
    ...typography.meta,
    fontSize: 14,
    color: colors.black,
    fontWeight: '500',
  },
  statusLoading: {
    ...typography.meta,
    fontSize: 14,
    color: colors.black,
    fontWeight: '500',
  },
  bottomSpacer: {
    flex: 1,
  },
  skipBtn: {
    paddingVertical: 12,
  },
  skipText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 14,
    lineHeight: 16,
    letterSpacing: 0.6,
    color: colors.dimOnBlack,
    textTransform: 'uppercase',
  },
});
