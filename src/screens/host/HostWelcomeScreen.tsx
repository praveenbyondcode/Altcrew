import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import { colors, typography, spacing, rotations } from "../../theme/headliner";
import {
  AltCrewLogo,
  Ribbon,
  HalftoneHero,
  Button,
} from "../../components/headliner";

export interface HostWelcomeScreenProps {
  onGetStarted: () => void;
  onAlreadyHaveAccount: () => void;
  onBackToGuest?: () => void;
}

export const HostWelcomeScreen: React.FC<HostWelcomeScreenProps> = ({
  onGetStarted,
  onAlreadyHaveAccount,
  onBackToGuest,
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar with AltCrew Logo and HOST MODE Ribbon */}
        <View style={styles.topBar}>
          <AltCrewLogo height={26} />
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            {onBackToGuest && (
              <TouchableOpacity
                onPress={onBackToGuest}
                activeOpacity={0.8}
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 5,
                  borderRadius: 999,
                  borderWidth: 1,
                  borderColor: "#FFFFFF",
                }}
                accessibilityRole="button"
                accessibilityLabel="Guest view"
              >
                <Text
                  style={{
                    color: "#FFF2DC",
                    fontSize: 11,
                    fontWeight: "700",
                    fontFamily: "sans-serif-condensed",
                    letterSpacing: 0.5,
                  }}
                >
                  GUEST VIEW
                </Text>
              </TouchableOpacity>
            )}
            <Ribbon text="HOST MODE" rotation={rotations.ribbon} />
          </View>
        </View>

        {/* Halftone Hero illustration with Starburst */}
        <View style={styles.heroWrapper}>
          <HalftoneHero width={390} height={320} />
        </View>

        {/* Headline Section */}
        <View style={styles.headlineSection}>
          <Text style={styles.headlineCream}>HOST</Text>
          <Text style={styles.headlineCream}>YOUR OWN</Text>
          <Text style={styles.headlineOrange}>EVENTS</Text>

          <Text style={styles.subtitle}>
            Make a group, post events and sell tickets. It takes about 10
            minutes.
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsSection}>
          <Button
            label="GET STARTED"
            arrow={true}
            variant="cream"
            onPress={onGetStarted}
            style={styles.primaryBtn}
          />

          <Button
            label="I already have an account"
            variant="outline-cream"
            onPress={onAlreadyHaveAccount}
            style={styles.secondaryBtn}
            textStyle={{
              fontFamily: "Archivo_500Medium",
              textTransform: "none" as const,
              fontSize: 15,
              letterSpacing: 0.2,
            }}
          />

          <Text style={styles.footerNote}>
            Coming back? Just enter your phone number, no password needed.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.black,
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: colors.black,
    paddingBottom: 24,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 8,
  },
  heroWrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  headlineSection: {
    paddingHorizontal: spacing.gutter,
    marginTop: 16,
  },
  headlineCream: {
    fontFamily: typography.posterLg.fontFamily,
    fontSize: typography.posterLg.fontSize,
    lineHeight: typography.posterLg.lineHeight,
    letterSpacing: typography.posterLg.letterSpacing,
    textTransform: "uppercase",
    color: colors.cream,
  },
  headlineOrange: {
    fontFamily: typography.posterLg.fontFamily,
    fontSize: typography.posterLg.fontSize,
    lineHeight: typography.posterLg.lineHeight,
    letterSpacing: typography.posterLg.letterSpacing,
    textTransform: "uppercase",
    color: colors.orange,
  },
  subtitle: {
    ...typography.body,
    color: colors.mutedOnBlack,
    marginTop: 12,
    maxWidth: 340,
  },
  actionsSection: {
    paddingHorizontal: spacing.gutter,
    marginTop: 24,
  },
  primaryBtn: {
    marginBottom: 12,
  },
  secondaryBtn: {
    marginBottom: 14,
  },
  footerNote: {
    ...typography.caption,
    color: colors.dimOnBlack,
    textAlign: "center",
    marginTop: 4,
  },
});
