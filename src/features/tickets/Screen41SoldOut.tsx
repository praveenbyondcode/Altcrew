import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Circle, Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { AltEvent } from '../../types';
import { colors, fonts, radius, spacing } from '../../theme/headliner';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface Screen41SoldOutProps {
  event?: AltEvent;
  onBack: () => void;
  onJoinWaitlist: () => void;
  waitingCount?: number;
}

export const Screen41SoldOut: React.FC<Screen41SoldOutProps> = ({
  event,
  onBack,
  onJoinWaitlist,
  waitingCount = 9,
}) => {
  const eventTitle = (event?.title || 'SUNDAY SUNRISE 10K').toUpperCase();
  const dateStr = event?.dateDisplay || 'Sun 18 Oct · 5:30 to 7:30 AM';
  const venueStr = event?.meetingPoint || 'Beach Road, Gate 3';

  return (
    <View style={styles.container}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Halftone Graphic Hero Banner */}
        <View style={styles.heroBanner}>
          {/* Stylized SVG Mountain & Sunset Runners Halftone Graphic */}
          <Svg width={SCREEN_WIDTH} height={200} viewBox="0 0 380 200">
            <Defs>
              <LinearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor="#1E232A" />
                <Stop offset="0.6" stopColor="#101317" />
                <Stop offset="1" stopColor="#000000" />
              </LinearGradient>
            </Defs>
            <Rect width="380" height="200" fill="url(#heroGrad)" />

            {/* Rising Sun Silhouette */}
            <Circle cx="210" cy="100" r="50" fill="#E8DEC8" opacity={0.8} />

            {/* Mountain Layers */}
            <Path d="M 0 160 L 90 90 L 190 170 Z" fill="#2A3038" />
            <Path d="M 120 170 L 260 80 L 380 180 Z" fill="#20252C" />
            <Path d="M 0 160 Q 180 140 380 160 L 380 200 L 0 200 Z" fill="#0D0F12" />

            {/* Runners Silhouettes */}
            {/* Runner 1 */}
            <Circle cx="160" cy="106" r="6" fill="#1C1E22" />
            <Path d="M 160 112 L 163 128 L 154 142 M 163 128 L 172 144 M 155 120 L 168 116" stroke="#1C1E22" strokeWidth="3" strokeLinecap="round" />

            {/* Runner 2 (Center) */}
            <Circle cx="205" cy="98" r="7" fill="#1C1E22" />
            <Path d="M 205 105 L 209 122 L 197 138 M 209 122 L 219 140 M 198 114 L 214 110" stroke="#1C1E22" strokeWidth="3.5" strokeLinecap="round" />

            {/* Runner 3 */}
            <Circle cx="250" cy="110" r="5.5" fill="#1C1E22" />
            <Path d="M 250 116 L 252 130 L 244 144 M 252 130 L 260 144 M 246 122 L 257 118" stroke="#1C1E22" strokeWidth="2.8" strokeLinecap="round" />
          </Svg>

          {/* Top Overlaid Nav Icons */}
          <View style={styles.heroNavRow}>
            <TouchableOpacity onPress={onBack} style={styles.heroCircleBtn} activeOpacity={0.8}>
              <Ionicons name="chevron-back" size={20} color={colors.black} />
            </TouchableOpacity>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TouchableOpacity style={styles.heroCircleBtn} activeOpacity={0.8}>
                <Ionicons name="share-outline" size={18} color={colors.black} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.heroCircleBtn} activeOpacity={0.8}>
                <Ionicons name="bookmark-outline" size={18} color={colors.black} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Overlaid Badges */}
          <View style={styles.heroStickersRow}>
            <View style={styles.orangeRunSticker}>
              <Text style={styles.orangeRunStickerText}>RUN</Text>
            </View>
            <View style={styles.blueRibbonSticker}>
              <Text style={styles.blueRibbonText}>5KM · 10K</Text>
            </View>
          </View>
        </View>

        {/* Event Content Details */}
        <View style={styles.eventBodyPad}>
          {/* Host Line */}
          <View style={styles.hostRow}>
            <View style={styles.hostIconDot}>
              <Ionicons name="fitness" size={14} color={colors.orange} />
            </View>
            <Text style={styles.hostNameText}>Stride Collective</Text>
            <View style={styles.fullTag}>
              <Text style={styles.fullTagText}>FULL 50</Text>
            </View>
          </View>

          {/* Headline: SUNDAY SUNRISE 10K */}
          <Text style={styles.eventTitleDisplay}>
            SUNDAY SUNRISE{'\n'}
            <Text style={{ color: colors.orange }}>10K</Text>
          </Text>

          {/* Cream Details Card */}
          <View style={styles.creamDetailsCard}>
            {/* Row 1: Date & Time */}
            <View style={styles.cardInfoRow}>
              <View style={styles.infoIconWrap}>
                <Ionicons name="calendar-outline" size={18} color={colors.black} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.infoMainText}>{dateStr}</Text>
                <Text style={styles.infoSubText}>Gates open 5:00 AM</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#999999" />
            </View>

            <View style={styles.cardDivider} />

            {/* Row 2: Location */}
            <View style={styles.cardInfoRow}>
              <View style={styles.infoIconWrap}>
                <Ionicons name="location-outline" size={18} color={colors.black} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.infoMainText}>{venueStr}</Text>
                <Text style={styles.infoSubText}>0.4 km away · Meet by tree</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#999999" />
            </View>

            <View style={styles.cardDivider} />

            {/* Row 3: Pace options */}
            <View style={styles.cardInfoRow}>
              <View style={styles.infoIconWrap}>
                <Ionicons name="speedometer-outline" size={18} color={colors.black} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.infoMainText}>Paces: Easy, Medium, Fast</Text>
                <Text style={styles.infoSubText}>Mentors lead each group</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Pinned Bottom Bar: SOLD OUT + JOIN THE WAITLIST + */}
      <View style={styles.bottomBarSplit}>
        <View>
          <Text style={styles.soldOutText}>SOLD OUT</Text>
          <Text style={styles.waitingCountSub}>{waitingCount} people waiting</Text>
        </View>

        <TouchableOpacity
          onPress={onJoinWaitlist}
          style={styles.joinWaitlistBtn}
          activeOpacity={0.85}
        >
          <Text style={styles.joinWaitlistBtnText}>JOIN THE WAITLIST  +</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  heroBanner: {
    position: 'relative',
    height: 200,
    backgroundColor: '#141416',
  },
  heroNavRow: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 44 : 14,
    left: spacing.gutter,
    right: spacing.gutter,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  heroCircleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroStickersRow: {
    position: 'absolute',
    bottom: 12,
    left: spacing.gutter,
    right: spacing.gutter,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  orangeRunSticker: {
    backgroundColor: colors.orange,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 4,
    transform: [{ rotate: '-4deg' }],
  },
  orangeRunStickerText: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: colors.black,
    letterSpacing: 0.5,
  },
  blueRibbonSticker: {
    backgroundColor: '#C5D6E0',
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 2,
    transform: [{ rotate: '3deg' }],
  },
  blueRibbonText: {
    fontFamily: fonts.display,
    fontSize: 13,
    color: colors.black,
    letterSpacing: 0.5,
  },

  /* Event Body */
  eventBodyPad: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 16,
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  hostIconDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#1E1E22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hostNameText: {
    fontFamily: fonts.text600,
    fontSize: 13,
    color: colors.cream,
  },
  fullTag: {
    backgroundColor: 'rgba(242, 107, 29, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 'auto',
  },
  fullTagText: {
    fontFamily: fonts.display,
    fontSize: 11,
    color: colors.orange,
    letterSpacing: 0.5,
  },
  eventTitleDisplay: {
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.2,
    marginBottom: 16,
  },

  /* Details Card */
  creamDetailsCard: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    padding: 16,
  },
  cardInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  infoIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  infoMainText: {
    fontFamily: fonts.text700,
    fontSize: 14,
    color: colors.black,
    marginBottom: 2,
  },
  infoSubText: {
    fontFamily: fonts.text400,
    fontSize: 11,
    color: '#666666',
  },
  cardDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
    marginVertical: 6,
  },

  /* Pinned Bottom Bar */
  bottomBarSplit: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.black,
    borderTopWidth: 1,
    borderTopColor: '#1C1C1E',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 28 : 16,
  },
  soldOutText: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: '#8DB7D2',
    letterSpacing: 0.5,
  },
  waitingCountSub: {
    fontFamily: fonts.text400,
    fontSize: 11,
    color: '#888888',
  },
  joinWaitlistBtn: {
    height: 50,
    paddingHorizontal: 22,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  joinWaitlistBtnText: {
    fontFamily: fonts.display,
    fontSize: 16,
    color: colors.black,
    letterSpacing: 0.5,
  },
});
