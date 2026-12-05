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
import Svg, {
  Rect,
  Circle,
  Polygon,
  Path,
  Defs,
  Pattern,
  Line,
} from 'react-native-svg';
import {
  colors,
  fonts,
  spacing,
} from '../../theme/headliner';
import { StepHeader } from '../../components/headliner';

export type EventKind = 'RUN' | 'RIDE' | 'TREK' | 'YOGA' | 'TRACK RUN' | 'OTHER';

export interface HostEventKindScreenProps {
  initialKind?: EventKind;
  onClose: () => void;
  onNext: (kind: EventKind) => void;
}

/* -------------------------------------------------------------
   SVG Artwork for the 6 Event Cards
   Matching Neo-Brutalist Retro Halftone Graphic Language
------------------------------------------------------------- */

/** 1. RUN Graphic: Blue sky, halftone matrix, black sun, white geometric peaks */
const RunGraphic: React.FC = () => (
  <View style={styles.graphicInner}>
    <Svg width="100%" height="100%" viewBox="0 0 140 96" preserveAspectRatio="none">
      <Defs>
        <Pattern id="run-dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <Circle cx="4" cy="4" r="1.4" fill="#FFFFFF" opacity={0.65} />
        </Pattern>
      </Defs>
      {/* Cobalt Blue Sky */}
      <Rect width="140" height="96" fill="#2554EB" />
      {/* Halftone texture in upper sky */}
      <Rect x="20" y="0" width="120" height="60" fill="url(#run-dots)" />
      {/* Black sun disc in upper sky */}
      <Circle cx="94" cy="24" r="20" fill="#08090C" />
      {/* Geometric angular mountain peaks spanning edge-to-edge */}
      <Polygon points="0,96 0,64 36,36 78,72 106,44 140,68 140,96" fill="#FFF6E3" />
      {/* Bottom connecting base */}
      <Rect x="0" y="86" width="140" height="10" fill="#FFF6E3" />
    </Svg>
  </View>
);

/** 2. RIDE Graphic: Emerald green, dual black rings, bottom halftone dots */
const RideGraphic: React.FC = () => (
  <View style={styles.graphicInner}>
    <Svg width="100%" height="100%" viewBox="0 0 140 96" preserveAspectRatio="none">
      <Defs>
        <Pattern id="ride-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <Circle cx="3.5" cy="3.5" r="1.8" fill="#08090C" />
        </Pattern>
      </Defs>
      {/* Emerald Green Sky */}
      <Rect width="140" height="96" fill="#22C55E" />
      {/* Two bold black rings in top half */}
      <Circle cx="42" cy="28" r="20" stroke="#08090C" strokeWidth="6.5" fill="none" />
      <Circle cx="98" cy="28" r="20" stroke="#08090C" strokeWidth="6.5" fill="none" />
      {/* Halftone black dot grid in bottom half */}
      <Rect x="0" y="52" width="140" height="44" fill="url(#ride-dots)" />
    </Svg>
  </View>
);

/** 3. TREK Graphic: Orange sky, full halftone matrix, black mountain peaks */
const TrekGraphic: React.FC<{ isSelected?: boolean }> = ({ isSelected }) => (
  <View style={styles.graphicInner}>
    <Svg width="100%" height="100%" viewBox="0 0 140 96" preserveAspectRatio="none">
      <Defs>
        <Pattern id="trek-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <Circle cx="3.5" cy="3.5" r="1.6" fill="#08090C" />
        </Pattern>
      </Defs>
      {/* Orange Background */}
      <Rect width="140" height="96" fill="#F26B1D" />
      {/* Halftone dot pattern across sky */}
      <Rect width="140" height="96" fill="url(#trek-dots)" />
      {/* Black mountain peaks silhouette spanning edge to edge */}
      <Polygon points="0,96 0,64 34,32 68,62 104,26 140,68 140,96" fill="#08090C" />
      <Rect x="0" y="86" width="140" height="10" fill="#08090C" />
    </Svg>
  </View>
);

/** 4. YOGA Graphic: Pink background, halftone dots, black setting sun, curved horizon */
const YogaGraphic: React.FC = () => (
  <View style={styles.graphicInner}>
    <Svg width="100%" height="100%" viewBox="0 0 140 96" preserveAspectRatio="none">
      <Defs>
        <Pattern id="yoga-dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <Circle cx="3" cy="3" r="1.5" fill="#08090C" />
        </Pattern>
      </Defs>
      {/* Pink Background */}
      <Rect width="140" height="96" fill="#F472B6" />
      {/* Halftone dots in sky */}
      <Rect width="140" height="96" fill="url(#yoga-dots)" />
      {/* Black sun disc in center */}
      <Circle cx="70" cy="42" r="24" fill="#08090C" />
      {/* Black curved hill / wave silhouette spanning edge to edge */}
      <Path d="M0,96 L0,74 Q35,58 70,78 T140,70 L140,96 Z" fill="#08090C" />
    </Svg>
  </View>
);

/** 5. TRACK RUN Graphic: Black background, cream halftone dots, white sprinting athlete silhouette */
const TrackRunGraphic: React.FC = () => (
  <View style={styles.graphicInner}>
    <Svg width="100%" height="100%" viewBox="0 0 140 96" preserveAspectRatio="none">
      <Defs>
        <Pattern id="track-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <Circle cx="3.5" cy="3.5" r="1.3" fill="#FFF6E3" opacity={0.65} />
        </Pattern>
      </Defs>
      {/* Dark Pitch Black Ground */}
      <Rect width="140" height="96" fill="#08090C" />
      {/* Cream halftone dots */}
      <Rect width="140" height="96" fill="url(#track-dots)" />
      {/* Athletic sprinting runner stick figure in white/cream */}
      <Circle cx="76" cy="22" r="7" fill="#FFF6E3" />
      <Line x1="74" y1="29" x2="63" y2="52" stroke="#FFF6E3" strokeWidth="6" strokeLinecap="round" />
      <Path d="M72,32 L88,25 L96,32" stroke="#FFF6E3" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M70,36 L55,40 L48,54" stroke="#FFF6E3" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M63,52 L78,64 L72,82" stroke="#FFF6E3" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Path d="M63,52 L49,64 L36,72" stroke="#FFF6E3" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  </View>
);

/** 6. OTHER Graphic: Dashed box with bold centered plus symbol */
const OtherGraphic: React.FC = () => (
  <View style={styles.otherGraphicBox}>
    <Text style={styles.plusSymbol}>+</Text>
  </View>
);

/* -------------------------------------------------------------
   HostEventKindScreen Component
------------------------------------------------------------- */
export const HostEventKindScreen: React.FC<HostEventKindScreenProps> = ({
  initialKind = 'TREK',
  onClose,
  onNext,
}) => {
  const [selectedKind, setSelectedKind] = useState<EventKind>(initialKind);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Progress Header: Step 1/8 with (X) close button */}
        <StepHeader
          currentStep={1}
          totalSteps={9}
          onBack={onClose}
          icon="close"
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Title: Big bold condensed Anton font */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleCream}>WHAT KIND OF</Text>
            <Text style={styles.titleOrange}>EVENT?</Text>
          </View>

          {/* 6 Cards Grid (2 columns) */}
          <View style={styles.gridContainer}>
            {/* 1. RUN */}
            <TouchableOpacity
              onPress={() => setSelectedKind('RUN')}
              activeOpacity={0.85}
              style={[
                styles.card,
                selectedKind === 'RUN' ? styles.cardSelected : styles.cardDefault,
              ]}
            >
              <RunGraphic />
              <Text style={styles.cardTitle}>RUN</Text>
            </TouchableOpacity>

            {/* 2. RIDE */}
            <TouchableOpacity
              onPress={() => setSelectedKind('RIDE')}
              activeOpacity={0.85}
              style={[
                styles.card,
                selectedKind === 'RIDE' ? styles.cardSelected : styles.cardDefault,
              ]}
            >
              <RideGraphic />
              <Text style={styles.cardTitle}>RIDE</Text>
            </TouchableOpacity>

            {/* 3. TREK */}
            <TouchableOpacity
              onPress={() => setSelectedKind('TREK')}
              activeOpacity={0.85}
              style={[
                styles.card,
                selectedKind === 'TREK' ? styles.cardSelected : styles.cardDefault,
              ]}
            >
              <TrekGraphic isSelected={selectedKind === 'TREK'} />
              <Text style={styles.cardTitle}>TREK</Text>
            </TouchableOpacity>

            {/* 4. YOGA */}
            <TouchableOpacity
              onPress={() => setSelectedKind('YOGA')}
              activeOpacity={0.85}
              style={[
                styles.card,
                selectedKind === 'YOGA' ? styles.cardSelected : styles.cardDefault,
              ]}
            >
              <YogaGraphic />
              <Text style={styles.cardTitle}>YOGA</Text>
            </TouchableOpacity>

            {/* 5. TRACK RUN */}
            <TouchableOpacity
              onPress={() => setSelectedKind('TRACK RUN')}
              activeOpacity={0.85}
              style={[
                styles.card,
                selectedKind === 'TRACK RUN' ? styles.cardSelected : styles.cardDefault,
              ]}
            >
              <TrackRunGraphic />
              <Text style={styles.cardTitle}>TRACK RUN</Text>
            </TouchableOpacity>

            {/* 6. OTHER */}
            <TouchableOpacity
              onPress={() => setSelectedKind('OTHER')}
              activeOpacity={0.85}
              style={[
                styles.card,
                selectedKind === 'OTHER' ? styles.cardSelected : styles.cardDefault,
              ]}
            >
              <OtherGraphic />
              <Text style={styles.cardTitle}>OTHER</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Bottom CTA Button: NEXT → */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={styles.nextBtn}
            onPress={() => onNext(selectedKind)}
            activeOpacity={0.85}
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
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 24,
  },
  headlineContainer: {
    marginTop: 6,
    marginBottom: 20,
  },
  titleCream: {
    fontFamily: fonts.display,
    fontSize: 54,
    lineHeight: 50,
    color: colors.cream,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  titleOrange: {
    fontFamily: fonts.display,
    fontSize: 54,
    lineHeight: 50,
    color: colors.orange,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
  },
  card: {
    width: '47.8%',
    borderRadius: 18,
    borderWidth: 2.5,
    borderColor: '#08090C',
    padding: 10,
    justifyContent: 'space-between',
    minHeight: 154,
  },
  cardDefault: {
    backgroundColor: colors.cream,
  },
  cardSelected: {
    backgroundColor: colors.orange,
  },
  graphicInner: {
    height: 96,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  otherGraphicBox: {
    height: 96,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#08090C',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  plusSymbol: {
    fontFamily: fonts.display,
    fontSize: 38,
    lineHeight: 40,
    color: '#08090C',
    textAlign: 'center',
  },
  cardTitle: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 28,
    color: '#08090C',
    marginTop: 8,
    marginBottom: 2,
    paddingHorizontal: 2,
    letterSpacing: 0.3,
  },
  bottomSection: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 10,
  },
  nextBtn: {
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.cream,
    borderWidth: 2.5,
    borderColor: '#08090C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtnText: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: '#08090C',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
});
