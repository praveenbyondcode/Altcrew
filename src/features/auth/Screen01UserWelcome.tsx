import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Rect, Circle, Polygon, Path, Line, G } from "react-native-svg";
import { colors, fonts } from "../../theme/headliner";
import { AltCrewLogo, Button } from "../../components/headliner";

export interface Screen01UserWelcomeProps {
  onGetStarted: () => void;
  onAlreadyHaveAccount: () => void;
  onBack?: () => void;
  onTerms?: () => void;
  onPrivacy?: () => void;
}

/** 16-Point Orange Starburst: FREE TO JOIN */
const FreeToJoinStarburst: React.FC<{ size?: number }> = ({ size = 96 }) => {
  const center = size / 2;
  const outerR = center * 0.95;
  const innerR = outerR * 0.82;
  const numPoints = 16;
  const total = numPoints * 2;
  const pts: string[] = [];

  for (let i = 0; i < total; i++) {
    const angle = (i * Math.PI) / numPoints;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = center + r * Math.sin(angle);
    const y = center - r * Math.cos(angle);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return (
    <View
      style={[styles.starburstWrap, { width: size, height: size }]}
      pointerEvents="none"
    >
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Polygon points={pts.join(" ")} fill={colors.orange} />
      </Svg>
      <View style={[StyleSheet.absoluteFill, styles.starburstTextWrap]}>
        <Text style={styles.starburstText}>FREE TO</Text>
        <Text style={styles.starburstText}>JOIN</Text>
      </View>
    </View>
  );
};

/** Sawtooth Orange Tape Sticker: RUNS · RIDES · TREKS */
const RunsRidesTreksTape: React.FC<{ width?: number; height?: number }> = ({
  width = 205,
  height = 34,
}) => {
  const notch = 6;
  const w = width;
  const h = height;
  const step = h / 4;
  const points = `
    ${notch},0 ${w - notch},0
    ${w},${step} ${w - notch},${step * 2} ${w},${step * 3} ${w - notch},${h}
    ${notch},${h}
    0,${step * 3} ${notch},${step * 2} 0,${step} ${notch},0
  `
    .trim()
    .replace(/\s+/g, " ");

  return (
    <View style={[styles.tapeContainer, { width, height }]}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Polygon points={points} fill={colors.orange} />
      </Svg>
      <View style={styles.tapeTextOverlay}>
        <Text style={styles.tapeText}>RUNS · RIDES · TREKS</Text>
      </View>
    </View>
  );
};

export const Screen01UserWelcome: React.FC<Screen01UserWelcomeProps> = ({
  onGetStarted,
  onAlreadyHaveAccount,
  onBack,
  onTerms,
  onPrivacy,
}) => {
  const { width } = useWindowDimensions();
  const screenW = Math.min(width, 480);
  const heroH = Math.min(320, screenW * 0.74);
  // Shrink the display headline on narrow phones (design baseline: 390pt wide).
  const typeScale = Math.min(1, screenW / 390);
  const headlineLarge = {
    fontSize: 50 * typeScale,
    lineHeight: 52 * typeScale,
  };
  const headlineCrew = { fontSize: 58 * typeScale, lineHeight: 56 * typeScale };
  const glitchLineHeight = { height: 52 * typeScale };

  // Generate halftone dot grid for the sky
  const skyDots: Array<{ cx: number; cy: number; r: number }> = [];
  for (let y = 8; y < 190; y += 12) {
    for (let x = 8; x < screenW; x += 12) {
      const r = Math.max(0.8, 2.2 - (y / 190) * 1.1);
      skyDots.push({ cx: x, cy: y, r });
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top bar with AltCrew Logo & optional Back button */}
        <View style={styles.topBar}>
          <View style={styles.logoRow}>
            {onBack && (
              <TouchableOpacity
                onPress={onBack}
                style={styles.backBtn}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityLabel="Go back"
              >
                <Ionicons name="arrow-back" size={22} color={colors.cream} />
              </TouchableOpacity>
            )}
            <AltCrewLogo height={24} textColor={colors.cream} />
          </View>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.scrollContent, { width: screenW }]}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Halftone Hero Artwork with Moon, Mountain Peaks, Runners & Water Reflection Ripples */}
          <View style={[styles.heroWrapper, { width: screenW, height: heroH }]}>
            <Svg
              width={screenW}
              height={heroH}
              viewBox={`0 0 ${screenW} ${heroH}`}
            >
              {/* Black background */}
              <Rect
                x="0"
                y="0"
                width={screenW}
                height={heroH}
                fill={colors.black}
              />

              {/* Dotted sky pattern */}
              <G opacity={0.65}>
                {skyDots.map((d, i) => (
                  <Circle
                    key={`s-${i}`}
                    cx={d.cx}
                    cy={d.cy}
                    r={d.r}
                    fill={colors.cream}
                  />
                ))}
              </G>

              {/* Large Cream Moon */}
              <Circle
                cx={screenW * 0.62}
                cy={heroH * 0.44}
                r={heroH * 0.28}
                fill={colors.cream}
              />

              {/* Left Mountain Peak (Dark Grey) */}
              <Polygon
                points={`0,${heroH * 0.72} ${screenW * 0.28},${heroH * 0.38} ${screenW * 0.58},${heroH * 0.72}`}
                fill="#18191C"
              />

              {/* Right Mountain Peak */}
              <Polygon
                points={`${screenW * 0.38},${heroH * 0.72} ${screenW * 0.68},${heroH * 0.34} ${screenW},${heroH * 0.72}`}
                fill="#202126"
              />

              {/* Smooth Foreground Ridge / Hill where runners move */}
              <Path
                d={`M 0,${heroH * 0.64} Q ${screenW * 0.35},${heroH * 0.48} ${screenW * 0.72},${heroH * 0.52} T ${screenW},${heroH * 0.66} L ${screenW},${heroH} L 0,${heroH} Z`}
                fill={colors.black}
              />

              {/* Runner 1 (Entering from left on hill) */}
              <G
                transform={`translate(${screenW * 0.44}, ${heroH * 0.44}) scale(0.9)`}
              >
                <Circle cx="10" cy="5" r="4.5" fill={colors.black} />
                <Path
                  d="M 10 9 L 13 24"
                  stroke={colors.black}
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                <Path
                  d="M 5 13 L 12 16 L 19 12"
                  stroke={colors.black}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <Path
                  d="M 13 24 L 7 34 L 3 41"
                  stroke={colors.black}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <Path
                  d="M 13 24 L 19 32 L 23 37"
                  stroke={colors.black}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </G>

              {/* Runner 2 (Center Runner in stride) */}
              <G
                transform={`translate(${screenW * 0.56}, ${heroH * 0.41}) scale(1.05)`}
              >
                <Circle cx="10" cy="5" r="5" fill={colors.black} />
                <Path
                  d="M 10 10 L 14 26"
                  stroke={colors.black}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <Path
                  d="M 3 14 L 12 18 L 21 13"
                  stroke={colors.black}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <Path
                  d="M 14 26 L 7 36 L 2 45"
                  stroke={colors.black}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <Path
                  d="M 14 26 L 22 34 L 27 40"
                  stroke={colors.black}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </G>

              {/* Runner 3 (Leading Runner near crest) */}
              <G
                transform={`translate(${screenW * 0.7}, ${heroH * 0.45}) scale(0.85)`}
              >
                <Circle cx="10" cy="5" r="4.5" fill={colors.black} />
                <Path
                  d="M 10 9 L 13 24"
                  stroke={colors.black}
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                <Path
                  d="M 5 13 L 12 16 L 18 12"
                  stroke={colors.black}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <Path
                  d="M 13 24 L 9 34 L 5 41"
                  stroke={colors.black}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <Path
                  d="M 13 24 L 19 32 L 23 37"
                  stroke={colors.black}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </G>

              {/* Horizontal Water Reflection Ripples below the hill under the moon */}
              {Array.from({ length: 16 }).map((_, r) => {
                const y = heroH * 0.67 + r * 5.2;
                const spread = Math.min(screenW * 0.8, 90 + r * 15);
                const startX = screenW * 0.62 - spread / 2;
                const count = Math.floor(spread / 10);
                return Array.from({ length: count }).map((__, i) => (
                  <Line
                    key={`ripple-${r}-${i}`}
                    x1={startX + i * 10}
                    y1={y}
                    x2={startX + i * 10 + Math.max(2, 6 - r * 0.2)}
                    y2={y}
                    stroke={colors.cream}
                    strokeWidth={1.4}
                    opacity={Math.max(0.2, 0.88 - r * 0.045)}
                  />
                ));
              })}
            </Svg>

            {/* Orange Starburst Badge: FREE TO JOIN */}
            <View style={styles.starburstAbsolute}>
              <FreeToJoinStarburst size={94} />
            </View>
          </View>

          {/* Sawtooth Tape: RUNS · RIDES · TREKS */}
          <View style={styles.ribbonWrapper}>
            <RunsRidesTreksTape width={205} height={34} />
          </View>

          {/* Chromatic / Glitch Display Headline: FIND YOUR CREW */}
          <View style={styles.headlineSection}>
            {/* Line 1: FIND YOUR with 3D chromatic effect */}
            <View style={[styles.glitchLineWrapper, glitchLineHeight]}>
              <Text
                maxFontSizeMultiplier={1.1}
                style={[
                  styles.glitchShadowCyan,
                  styles.headlineTextLarge,
                  headlineLarge,
                ]}
              >
                FIND YOUR
              </Text>
              <Text
                maxFontSizeMultiplier={1.1}
                style={[
                  styles.glitchShadowRed,
                  styles.headlineTextLarge,
                  headlineLarge,
                ]}
              >
                FIND YOUR
              </Text>
              <Text
                maxFontSizeMultiplier={1.1}
                style={[
                  styles.headlineCream,
                  styles.headlineTextLarge,
                  headlineLarge,
                ]}
              >
                FIND YOUR
              </Text>
            </View>

            {/* Line 2: CREW with 3D chromatic effect */}
            <View style={[styles.glitchLineWrapper, glitchLineHeight]}>
              <Text
                maxFontSizeMultiplier={1.1}
                style={[
                  styles.glitchShadowCyan,
                  styles.headlineTextCrew,
                  headlineCrew,
                ]}
              >
                CREW
              </Text>
              <Text
                maxFontSizeMultiplier={1.1}
                style={[
                  styles.glitchShadowRed,
                  styles.headlineTextCrew,
                  headlineCrew,
                ]}
              >
                CREW
              </Text>
              <Text
                maxFontSizeMultiplier={1.1}
                style={[
                  styles.headlineOrange,
                  styles.headlineTextCrew,
                  headlineCrew,
                ]}
              >
                CREW
              </Text>
            </View>

            {/* Subtitle */}
            <Text style={styles.subtitle}>
              Events near you, run by real crews. Pick one, show up, meet
              people.
            </Text>
          </View>

          {/* Action CTAs */}
          <View style={[styles.actionsSection, { width: screenW }]}>
            {/* Primary CTA: GET STARTED -> */}
            <TouchableOpacity
              onPress={onGetStarted}
              activeOpacity={0.88}
              style={[styles.primaryPill, { width: screenW - 40 }]}
              accessibilityRole="button"
              accessibilityLabel="Get started"
            >
              <Text style={styles.primaryPillText}>GET STARTED →</Text>
            </TouchableOpacity>

            {/* Secondary CTA: I already have an account */}
            <TouchableOpacity
              onPress={onAlreadyHaveAccount}
              activeOpacity={0.85}
              style={[styles.secondaryPill, { width: screenW - 40 }]}
              accessibilityRole="button"
              accessibilityLabel="I already have an account"
            >
              <Text style={styles.secondaryPillText}>
                I already have an account
              </Text>
            </TouchableOpacity>

            {/* Terms and Privacy Policy Footer */}
            <View style={styles.termsRow}>
              <Text style={styles.termsText}>
                By going on you agree to the{" "}
              </Text>
              <TouchableOpacity onPress={onTerms} activeOpacity={0.7}>
                <Text style={styles.termsLink}>Terms</Text>
              </TouchableOpacity>
              <Text style={styles.termsText}> and </Text>
              <TouchableOpacity onPress={onPrivacy} activeOpacity={0.7}>
                <Text style={styles.termsLink}>Privacy Policy</Text>
              </TouchableOpacity>
            </View>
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
    alignItems: "center",
  },
  topBar: {
    width: "100%",
    maxWidth: 480,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 6,
    zIndex: 20,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  backBtn: {
    padding: 4,
    marginRight: 4,
  },
  // Stretch to the full screen width; without this the parent's
  // alignItems:'center' shrink-wraps the ScrollView to its content.
  scroll: {
    flex: 1,
    alignSelf: "stretch",
  },
  // Explicit width (screenW, set inline) centred in the ScrollView.
  scrollContent: {
    alignSelf: "center",
    paddingBottom: 28,
    alignItems: "center",
  },
  heroWrapper: {
    width: "100%",
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.black,
  },
  starburstAbsolute: {
    position: "absolute",
    top: 14,
    right: 14,
    zIndex: 15,
  },
  starburstWrap: {
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
    transform: [{ rotate: "-10deg" }],
  },
  starburstTextWrap: {
    justifyContent: "center",
    alignItems: "center",
  },
  starburstText: {
    fontFamily: fonts.display,
    fontSize: 16,
    lineHeight: 16,
    color: colors.black,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  ribbonWrapper: {
    alignSelf: "flex-start",
    marginLeft: 20,
    marginTop: -16,
    zIndex: 15,
  },
  tapeContainer: {
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
    transform: [{ rotate: "-2deg" }],
  },
  tapeTextOverlay: {
    ...StyleSheet.absoluteFill,
    justifyContent: "center",
    alignItems: "center",
  },
  tapeText: {
    fontFamily: fonts.display,
    fontSize: 15,
    color: colors.black,
    letterSpacing: 1.1,
    textAlign: "center",
  },
  headlineSection: {
    width: "100%",
    paddingHorizontal: 20,
    marginTop: 12,
  },
  glitchLineWrapper: {
    position: "relative",
    height: 52,
    justifyContent: "center",
  },
  glitchShadowCyan: {
    position: "absolute",
    left: -2,
    top: -1,
    color: "#00E5FF",
    opacity: 0.85,
  },
  glitchShadowRed: {
    position: "absolute",
    left: 2,
    top: 1,
    color: "#FF0055",
    opacity: 0.85,
  },
  headlineTextLarge: {
    fontFamily: fonts.display,
    fontSize: 50,
    lineHeight: 52,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  headlineTextCrew: {
    fontFamily: fonts.display,
    fontSize: 58,
    lineHeight: 56,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  headlineCream: {
    color: colors.cream,
  },
  headlineOrange: {
    color: colors.orange,
  },
  subtitle: {
    fontFamily: fonts.text400,
    fontSize: 14.5,
    lineHeight: 21,
    color: colors.cream,
    marginTop: 12,
    maxWidth: "92%",
  },
  actionsSection: {
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 22,
    gap: 12,
  },
  primaryPill: {
    height: 54,
    backgroundColor: colors.cream,
    borderRadius: 999,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.black,
  },
  primaryPillText: {
    fontFamily: fonts.display,
    fontSize: 19,
    color: colors.black,
    letterSpacing: 0.8,
    textAlign: "center",
    alignSelf: "center",
  },
  secondaryPill: {
    height: 52,
    backgroundColor: colors.black,
    borderRadius: 999,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: colors.cream,
  },
  secondaryPillText: {
    fontFamily: fonts.text500,
    fontSize: 15,
    color: colors.cream,
    letterSpacing: 0.2,
    textAlign: "center",
    alignSelf: "center",
  },
  termsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
    paddingHorizontal: 12,
  },
  termsText: {
    fontFamily: fonts.text400,
    fontSize: 11.5,
    color: "#8E8E93",
  },
  termsLink: {
    fontFamily: fonts.text500,
    fontSize: 11.5,
    color: "#8E8E93",
    textDecorationLine: "underline",
  },
});
