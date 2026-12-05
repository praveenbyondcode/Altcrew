import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Svg, {
  Path,
  Line,
  Circle,
  G,
} from 'react-native-svg';
import {
  colors,
  fonts,
  typography,
  spacing,
  radius,
  borders,
} from '../../theme/headliner';
import { Button } from '../../components/headliner';

export interface Screen08OfflineProps {
  onOpenTickets: () => void;
  onTryAgain: () => void;
}

export const Screen08Offline: React.FC<Screen08OfflineProps> = ({
  onOpenTickets,
  onTryAgain,
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Top Spacing */}
          <View style={styles.topSpacer} />

          {/* Large Cream Circle with Wifi-Slash Icon */}
          <View style={styles.iconCircle}>
            <Svg width="72" height="72" viewBox="0 0 24 24" fill="none">
              {/* Wifi Arcs in Black */}
              <Path
                d="M1 9C5.4 4.8 11.8 3.5 17 5.5"
                stroke={colors.black}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <Path
                d="M5 13C8.2 10.2 12.8 9.5 16.5 11"
                stroke={colors.black}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <Path
                d="M8.5 16.5C10.5 14.8 13.5 14.5 15.5 15.5"
                stroke={colors.black}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <Circle cx="12" cy="19.5" r="1.5" fill={colors.black} />

              {/* Red Diagonal Slash */}
              <Line
                x1="2"
                y1="3"
                x2="22"
                y2="21"
                stroke={colors.red}
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </Svg>
          </View>

          {/* Headline: YOU'RE (cream) / OFFLINE (orange) */}
          <View style={styles.titleContainer}>
            <Text style={styles.titleCream}>YOU'RE</Text>
            <Text style={styles.titleOrange}>OFFLINE</Text>
          </View>

          {/* Subtitle */}
          <Text style={styles.subtitle}>
            No internet right now. Your tickets still work. We keep them on your phone, QR code and all.
          </Text>

          {/* Bottom Spacer */}
          <View style={styles.bottomSpacer} />

          {/* Buttons Stack */}
          <View style={styles.buttonsStack}>
            <Button
              title="OPEN MY TICKETS →"
              variant="cream"
              onPress={onOpenTickets}
              size="lg"
            />

            <TouchableOpacity
              onPress={onTryAgain}
              activeOpacity={0.85}
              style={styles.tryAgainBtn}
              accessibilityRole="button"
              accessibilityLabel="Try again"
            >
              <Text style={styles.tryAgainText}>Try again</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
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
    flexGrow: 1,
    paddingHorizontal: spacing.gutter,
    paddingBottom: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topSpacer: {
    flex: 1,
    minHeight: 40,
  },
  iconCircle: {
    width: 136,
    height: 136,
    borderRadius: 68,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: borders.ink,
    borderColor: colors.black,
    marginBottom: 28,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  titleCream: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 44,
    color: colors.cream,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  titleOrange: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 44,
    color: colors.orange,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.mutedOnBlack,
    textAlign: 'center',
    maxWidth: 320,
    marginBottom: 30,
  },
  bottomSpacer: {
    flex: 1,
    minHeight: 40,
  },
  buttonsStack: {
    width: '100%',
    gap: 12,
  },
  tryAgainBtn: {
    width: '100%',
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: 'transparent',
    borderWidth: borders.ink,
    borderColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tryAgainText: {
    fontFamily: fonts.display,
    fontSize: 18,
    letterSpacing: 0.5,
    color: colors.cream,
  },
});
