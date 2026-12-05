import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
  useWindowDimensions,
  Image,
  Platform,
} from 'react-native';
import Svg, {
  Rect,
  Circle,
  Path,
  G,
  Defs,
  LinearGradient,
  Stop,
  Line,
} from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';

const RunnerLocalImg = require('../../../assets/runner_sunrise_bg.jpg');

export interface Screen01WelcomeProps {
  onGetStarted: () => void;
  onAlreadyHaveAccount: () => void;
  onHostEvents?: () => void;
  onTerms?: () => void;
  onPrivacy?: () => void;
}

export const Screen01Welcome: React.FC<Screen01WelcomeProps> = ({
  onGetStarted,
  onAlreadyHaveAccount,
  onHostEvents,
}) => {
  const { width, height } = useWindowDimensions();
  const screenW = Math.min(width, 500);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header Bar: Clean White with ALTCREW Brand Logo (Vibrant & Clearly Visible) */}
      <View style={styles.whiteHeader}>
        <View style={styles.logoRow}>
          {/* Authentic AltCrew Orange Pebble Emblem */}
          <Svg width={30} height={30} viewBox="0 0 100 100" fill="none">
            <Path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M 50 10 C 66 10 77 26 86 48 C 95 68 94 82 80 88 C 66 94 53 84 46 84 C 39 84 26 94 13 86 C 0 78 4 62 14 42 C 24 22 36 10 50 10 Z M 56 32 C 64 35 68 46 64 58 C 60 70 50 77 43 75 C 35 73 33 62 37 50 C 41 38 48 30 56 32 Z"
              fill="#EB5A28"
            />
          </Svg>
          <Text style={styles.brandTitleText}>ALTCREW</Text>
        </View>
      </View>

      {/* Main Screen Body with Vertical Sunset Gradient */}
      <View
        style={[
          styles.mainContainer,
          Platform.OS === 'web' && ({
            background: 'linear-gradient(180deg, #E2629A 0%, #EA7479 24%, #F28C47 48%, #F7A828 68%, #FAB71C 100%)',
          } as any),
        ]}
      >
        {/* Full-bleed Sunset Gradient (Pink -> Coral -> Golden Yellow) */}
        <Svg
          width="100%"
          height="100%"
          style={StyleSheet.absoluteFill}
          preserveAspectRatio="none"
          pointerEvents="none"
        >
          <Defs>
            <LinearGradient id="bgSunsetGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#DE629A" />
              <Stop offset="25%" stopColor="#EA7479" />
              <Stop offset="48%" stopColor="#F28C47" />
              <Stop offset="68%" stopColor="#F7A828" />
              <Stop offset="88%" stopColor="#FAB81E" />
              <Stop offset="100%" stopColor="#FBB91B" />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#bgSunsetGrad)" />
        </Svg>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* 1. Top Polaroids Zone (Isolated so pictures have breathing space and never merge with text) */}
          <View style={styles.topPolaroidsArea}>
            {/* Left Tilted Polaroid */}
            <View style={[styles.polaroidFrame, styles.polaroidTopLeft]}>
              <View style={styles.polaroidInner}>
                <Image
                  source={RunnerLocalImg}
                  style={styles.polaroidImage}
                  resizeMode="cover"
                />
              </View>
            </View>

            {/* Sparkle Star 1 under left polaroid (White) */}
            <View style={styles.starLeftPos}>
              <Svg width={22} height={22} viewBox="0 0 24 24">
                <Path
                  d="M 12 0 Q 12 12 0 12 Q 12 12 12 24 Q 12 12 24 12 Q 12 12 12 0 Z"
                  fill="#FFFFFF"
                  stroke="#000000"
                  strokeWidth="2.4"
                />
              </Svg>
            </View>

            {/* Right Tilted Polaroid */}
            <View style={[styles.polaroidFrame, styles.polaroidTopRight]}>
              <View style={styles.polaroidInner}>
                <Image
                  source={RunnerLocalImg}
                  style={styles.polaroidImage}
                  resizeMode="cover"
                />
              </View>
            </View>

            {/* Sparkle Star 2 under right polaroid (Cyan) */}
            <View style={styles.starRightPos}>
              <Svg width={24} height={24} viewBox="0 0 24 24">
                <Path
                  d="M 12 0 Q 12 12 0 12 Q 12 12 12 24 Q 12 12 24 12 Q 12 12 12 0 Z"
                  fill="#66E5E8"
                  stroke="#000000"
                  strokeWidth="2.4"
                />
              </Svg>
            </View>
          </View>

          {/* 2. Middle Hero Section: YOUR NEXT CREW RUN AWAITS + Action Pills (Placed in vertical middle) */}
          <View style={styles.middleHeroSection}>
            {/* Giant Center Headline */}
            <View style={styles.headlineContainer}>
              <Text style={styles.headlineLine}>YOUR NEXT</Text>
              <Text style={styles.headlineLine}>CREW RUN</Text>
              <Text style={styles.headlineLine}>AWAITS</Text>
            </View>

            {/* Action Pills: LOGIN AS USER & LOGIN AS HOST */}
            <View style={styles.pillsContainer}>
              {/* Pill 1: LOGIN AS USER */}
              <TouchableOpacity
                style={styles.actionPill}
                onPress={onGetStarted}
                activeOpacity={0.88}
              >
                <View style={styles.pillIconWrapper}>
                  <Ionicons name="flash" size={24} color="#FF6014" />
                </View>
                <View style={styles.pillTextColumn}>
                  <Text style={styles.pillTitleText}>LOGIN AS USER</Text>
                  <Text style={styles.pillSubtitleText}>Login as User · Join the crew</Text>
                </View>
                <View style={styles.pillArrowCircle}>
                  <Ionicons name="arrow-forward" size={22} color="#000000" />
                </View>
              </TouchableOpacity>

              {/* Pill 2: LOGIN AS HOST */}
              <TouchableOpacity
                style={styles.actionPill}
                onPress={onHostEvents || onGetStarted}
                activeOpacity={0.88}
              >
                <View style={styles.pillIconWrapper}>
                  <Ionicons name="home-outline" size={25} color="#FF6BB5" />
                </View>
                <View style={styles.pillTextColumn}>
                  <Text style={styles.pillTitleText}>LOGIN AS HOST</Text>
                  <Text style={styles.pillSubtitleText}>Create events & run your crew</Text>
                </View>
                <View style={styles.pillArrowCircle}>
                  <Ionicons name="arrow-forward" size={22} color="#000000" />
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* 3. Bottom Illustration Section: Crew of Runners + Floating Polaroids + Globe */}
          <View style={styles.bottomIllustrationSection}>
            {/* Left Lower Floating Polaroid */}
            <View style={[styles.polaroidFrame, styles.polaroidBottomLeft]}>
              <View style={styles.polaroidInner}>
                <Image
                  source={RunnerLocalImg}
                  style={styles.polaroidImage}
                  resizeMode="cover"
                />
              </View>
            </View>

            {/* Right Lower Floating Polaroid */}
            <View style={[styles.polaroidFrame, styles.polaroidBottomRight]}>
              <View style={styles.polaroidInner}>
                <Image
                  source={RunnerLocalImg}
                  style={styles.polaroidImage}
                  resizeMode="cover"
                />
              </View>
            </View>

            {/* Graphic Ball / Globe Wireframe at upper right */}
            <View style={styles.globeGraphic}>
              <Svg width={76} height={76} viewBox="0 0 76 76">
                <Circle cx="38" cy="38" r="34" fill="#FFFFFF" stroke="#000000" strokeWidth="3" />
                <Line x1="4" y1="38" x2="72" y2="38" stroke="#000000" strokeWidth="2.5" />
                <Line x1="38" y1="4" x2="38" y2="72" stroke="#000000" strokeWidth="2.5" />
                <Path d="M 14 20 Q 38 30 62 20" stroke="#000000" strokeWidth="2.5" fill="none" />
                <Path d="M 14 56 Q 38 46 62 56" stroke="#000000" strokeWidth="2.5" fill="none" />
              </Svg>
            </View>

            {/* Stylized Diverse Running Crew (Cutout sticker vector style with thick white borders) */}
            <View style={styles.runnersVectorWrap}>
              <Svg width={screenW} height={250} viewBox="0 0 400 250">
                {/* Unified thick white outer sticker silhouette behind all runners */}
                <G>
                  {/* Runner 1 (Far Left: Orange jersey, Black running legs) */}
                  <Path d="M 32 205 L 10 238" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" />
                  <Path d="M 32 205 L 10 238" stroke="#101115" strokeWidth="18" strokeLinecap="round" />
                  <Path d="M 58 190 L 84 230" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" />
                  <Path d="M 58 190 L 84 230" stroke="#101115" strokeWidth="18" strokeLinecap="round" />
                  <Path
                    d="M 44 140 L 80 144 L 86 198 L 42 198 Z"
                    fill="#FF6014"
                    stroke="#FFFFFF"
                    strokeWidth="6"
                    strokeLinejoin="round"
                  />
                  <Path d="M 46 148 L 22 170 L 36 182" stroke="#C68662" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
                  <Circle cx="62" cy="114" r="16" fill="#8D5538" stroke="#FFFFFF" strokeWidth="5" />
                </G>

                {/* Runner 2 (Cyan Top, Royal Blue Shorts) */}
                <G>
                  <Path d="M 118 190 L 94 236" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" />
                  <Path d="M 118 190 L 94 236" stroke="#254EF6" strokeWidth="18" strokeLinecap="round" />
                  <Path d="M 136 190 L 164 236" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" />
                  <Path d="M 136 190 L 164 236" stroke="#254EF6" strokeWidth="18" strokeLinecap="round" />
                  <Path
                    d="M 104 135 L 148 135 L 142 194 L 98 194 Z"
                    fill="#60E2ED"
                    stroke="#FFFFFF"
                    strokeWidth="6"
                    strokeLinejoin="round"
                  />
                  <Path d="M 98 144 L 72 165 L 104 178" stroke="#DDA888" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
                  <Path d="M 144 144 L 166 165" stroke="#DDA888" strokeWidth="13" strokeLinecap="round" />
                  <Circle cx="126" cy="110" r="17" fill="#C68662" stroke="#FFFFFF" strokeWidth="5" />
                  <Path d="M 109 110 A 17 17 0 0 1 143 110 Z" fill="#58311B" />
                </G>

                {/* Runner 3 (Center Foreground: Cream Tank, Orange Trousers) */}
                <G>
                  <Path d="M 190 190 L 170 245" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" />
                  <Path d="M 190 190 L 170 245" stroke="#FF6014" strokeWidth="18" strokeLinecap="round" />
                  <Path d="M 216 190 L 234 245" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" />
                  <Path d="M 216 190 L 234 245" stroke="#101115" strokeWidth="18" strokeLinecap="round" />
                  <Path
                    d="M 172 130 L 224 130 L 216 198 L 176 198 Z"
                    fill="#FFF4E0"
                    stroke="#FFFFFF"
                    strokeWidth="6"
                    strokeLinejoin="round"
                  />
                  <Path d="M 172 142 L 146 116 L 132 88" stroke="#523226" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
                  <Path d="M 224 142 L 250 116 L 264 88" stroke="#523226" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
                  <Circle cx="198" cy="104" r="17" fill="#523226" stroke="#FFFFFF" strokeWidth="5" />
                  <Path d="M 181 104 A 17 17 0 0 1 215 104 Z" fill="#1C100B" />
                </G>

                {/* Runner 4 (Pink Jersey, Black Tights with Celebratory Raised Arms) */}
                <G>
                  <Path d="M 254 185 L 242 236" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" />
                  <Path d="M 254 185 L 242 236" stroke="#101115" strokeWidth="18" strokeLinecap="round" />
                  <Path d="M 276 185 L 294 236" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" />
                  <Path d="M 276 185 L 294 236" stroke="#101115" strokeWidth="18" strokeLinecap="round" />
                  <Path
                    d="M 240 135 L 284 135 L 278 194 L 246 194 Z"
                    fill="#FFA7C8"
                    stroke="#FFFFFF"
                    strokeWidth="6"
                    strokeLinejoin="round"
                  />
                  <Path d="M 240 142 L 216 116 L 202 88" stroke="#C28468" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
                  <Path d="M 282 142 L 306 116 L 320 88" stroke="#C28468" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
                  <Circle cx="262" cy="108" r="17" fill="#C28468" stroke="#FFFFFF" strokeWidth="5" />
                  <Path d="M 245 108 A 17 17 0 0 1 279 108 Z" fill="#753C22" />
                </G>

                {/* Runner 5 (Green Jersey, Royal Blue Running Shorts) */}
                <G>
                  <Path d="M 314 190 L 298 238" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" />
                  <Path d="M 314 190 L 298 238" stroke="#101115" strokeWidth="18" strokeLinecap="round" />
                  <Path d="M 338 190 L 362 238" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" />
                  <Path d="M 338 190 L 362 238" stroke="#254EF6" strokeWidth="18" strokeLinecap="round" />
                  <Path
                    d="M 300 138 L 344 138 L 338 194 L 306 194 Z"
                    fill="#15B76A"
                    stroke="#FFFFFF"
                    strokeWidth="6"
                    strokeLinejoin="round"
                  />
                  <Path d="M 300 146 L 280 164 L 296 178" stroke="#E0AB8B" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
                  <Path d="M 342 146 L 364 136" stroke="#E0AB8B" strokeWidth="13" strokeLinecap="round" />
                  <Circle cx="322" cy="112" r="16" fill="#E0AB8B" stroke="#FFFFFF" strokeWidth="5" />
                  <Path d="M 306 112 A 16 16 0 0 1 338 112 Z" fill="#3D2012" />
                </G>

                {/* Runner 6 (Far Right: Royal Blue Shorts, Cream Top) */}
                <G>
                  <Path d="M 370 190 L 392 236" stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" />
                  <Path d="M 370 190 L 392 236" stroke="#254EF6" strokeWidth="18" strokeLinecap="round" />
                  <Path
                    d="M 354 142 L 394 142 L 388 196 L 358 196 Z"
                    fill="#FFF4E0"
                    stroke="#FFFFFF"
                    strokeWidth="6"
                    strokeLinejoin="round"
                  />
                  <Path d="M 354 150 L 336 170 L 350 182" stroke="#DCA283" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
                  <Circle cx="374" cy="116" r="16" fill="#DCA283" stroke="#FFFFFF" strokeWidth="5" />
                  <Path d="M 358 116 A 16 16 0 0 1 390 116 Z" fill="#602E1B" />
                </G>
              </Svg>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  // Top Header Bar
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  whiteHeader: {
    height: 52,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
    zIndex: 10,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandTitleText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 25,
    letterSpacing: 0.6,
    color: '#08090C',
    marginLeft: 8,
  },
  mainContainer: {
    flex: 1,
    backgroundColor: '#FAB81E',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingBottom: 0,
  },

  // 1. Top Polaroids Zone
  topPolaroidsArea: {
    height: 120,
    position: 'relative',
    width: '100%',
  },
  polaroidTopLeft: {
    position: 'absolute',
    left: 10,
    top: 6,
    width: 84,
    height: 106,
    transform: [{ rotate: '-12deg' }],
    zIndex: 3,
  },
  polaroidTopRight: {
    position: 'absolute',
    right: 10,
    top: 10,
    width: 86,
    height: 108,
    transform: [{ rotate: '12deg' }],
    zIndex: 3,
  },
  starLeftPos: {
    position: 'absolute',
    left: 82,
    top: 78,
    zIndex: 4,
  },
  starRightPos: {
    position: 'absolute',
    right: 86,
    top: 82,
    zIndex: 4,
  },

  // Polaroids Frame
  polaroidFrame: {
    backgroundColor: '#FFFFFF',
    padding: 6,
    borderRadius: 8,
    shadowColor: '#000000',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
  },
  polaroidInner: {
    flex: 1,
    width: '100%',
    height: '100%',
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: '#D1D5DB',
  },
  polaroidImage: {
    width: '100%',
    height: '100%',
  },

  // 2. Middle Hero Section (Brought down to middle of screen)
  middleHeroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    width: '100%',
  },
  headlineContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  headlineLine: {
    fontFamily: 'Anton_400Regular',
    fontSize: 54,
    lineHeight: 50,
    color: '#08090C',
    letterSpacing: 0.5,
    textAlign: 'center',
  },

  // Action Pills
  pillsContainer: {
    paddingHorizontal: 20,
    gap: 12,
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
  },
  actionPill: {
    backgroundColor: '#08090C',
    borderRadius: 40,
    paddingHorizontal: 16,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 9,
  },
  pillIconWrapper: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  pillTextColumn: {
    flex: 1,
    justifyContent: 'center',
  },
  pillTitleText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 22,
    color: '#FFFFFF',
    letterSpacing: 0.6,
  },
  pillSubtitleText: {
    fontFamily: 'Archivo_500Medium',
    fontSize: 12,
    color: '#A0A0A5',
    marginTop: 1,
  },
  pillArrowCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },

  // 3. Bottom Illustration Section
  bottomIllustrationSection: {
    position: 'relative',
    height: 220,
    width: '100%',
  },
  polaroidBottomLeft: {
    position: 'absolute',
    left: 8,
    top: 6,
    width: 82,
    height: 104,
    transform: [{ rotate: '-8deg' }],
    zIndex: 4,
  },
  polaroidBottomRight: {
    position: 'absolute',
    right: 12,
    top: 8,
    width: 82,
    height: 104,
    transform: [{ rotate: '8deg' }],
    zIndex: 4,
  },
  globeGraphic: {
    position: 'absolute',
    right: 66,
    top: -12,
    zIndex: 5,
  },
  runnersVectorWrap: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 3,
  },
});
