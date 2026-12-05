import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Circle, Path, Line, G } from 'react-native-svg';
import { SawtoothRibbonSticker } from '../../components/common/AltCrewGraphics';
import { Ticket } from '../../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface Screen54FlashAlbumOpenProps {
  ticket?: Ticket;
  onBack: () => void;
  onOpenFlashAlbum: () => void;
  onSeeMyTicket: () => void; // Flips/navigates back to Screen 51 Holographic Ticket
}

/**
 * Screen 54: Scanned: Ticket Checked In / Flash Album Is Open
 * Exact recreation of Figma Screen 54 with:
 * - Pink sawtooth ribbon sticker "CHECKED IN • LIVE"
 * - Cream card with bold Anton "FLASH ALBUM IS OPEN"
 * - 3-photo attendee strip (halftone runners, pink stick celebration, runner trail)
 * - Live ticking countdown timer ("CLOSES IN 23:54:28")
 * - "OPEN FLASH ALBUM →" cream button and "See my ticket" flip link.
 */
export const Screen54FlashAlbumOpen: React.FC<Screen54FlashAlbumOpenProps> = ({
  ticket,
  onBack,
  onOpenFlashAlbum,
  onSeeMyTicket,
}) => {
  // Live countdown timer in seconds (23 hrs 54 mins 28 secs = 86068 seconds)
  const [secondsRemaining, setSecondsRemaining] = useState<number>(86068);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatCountdown = (totalSec: number) => {
    const hours = Math.floor(totalSec / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };

  const eventTitle = ticket?.eventTitle || 'Sunday Sunrise 10K';

  return (
    <View style={styles.container}>
      {/* Top Header Bar */}
      <View style={styles.topBar}>
        {/* Left: Circular Cream Back Button */}
        <TouchableOpacity
          onPress={onBack}
          style={styles.circleBtn}
          activeOpacity={0.8}
          accessibilityLabel="Back"
        >
          <Ionicons name="chevron-back" size={20} color="#08090C" />
        </TouchableOpacity>

        {/* Center Title */}
        <Text style={styles.topBarTitle}>CHECKED IN</Text>

        {/* Top Right: Pink Sawtooth Ribbon Sticker */}
        <View style={styles.ribbonContainer}>
          <SawtoothRibbonSticker
            text="CHECKED IN"
            color="#FF94A8"
            textColor="#08090C"
            width={108}
            height={26}
            fontSize={9.5}
            rotation="4deg"
          />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Main Cream Card */}
        <View style={styles.creamCard}>
          {/* Card Top Header: SC Badge + Event Title + LIVE pill */}
          <View style={styles.cardHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <View style={styles.scBadge}>
                <Text style={styles.scBadgeText}>SC</Text>
              </View>
              <Text style={styles.eventTitleText} numberOfLines={1}>
                {eventTitle}
              </Text>
            </View>

            <View style={styles.liveBadgePill}>
              <View style={styles.liveBadgeDot} />
              <Text style={styles.liveBadgeText}>LIVE</Text>
            </View>
          </View>

          {/* Big Headline: FLASH (black) ALBUM (orange) IS OPEN (black) */}
          <View style={styles.headlineStack}>
            <Text style={styles.headlineBlack}>FLASH</Text>
            <Text style={styles.headlineOrange}>ALBUM</Text>
            <Text style={styles.headlineBlack}>IS OPEN</Text>
          </View>

          {/* 3-Photo Attendee Thumbnail Strip */}
          <View style={styles.photoStrip}>
            {/* Thumbnail 1: Monochrome Runner Silhouette with Morning Sun */}
            <View style={styles.photoThumbWrap}>
              <Svg width="100%" height="100%" viewBox="0 0 88 88">
                <Rect width="88" height="88" fill="#1B1C20" rx="8" />
                <Circle cx="70" cy="24" r="14" fill="#E8DEC9" opacity="0.8" />
                <Path d="M0,58 Q44,48 88,60 L88,88 L0,88 Z" fill="#08090C" />
                {/* Runner silhouettes */}
                <G fill="#FFFFFF">
                  <Circle cx="32" cy="46" r="3" />
                  <Path d="M30,50 L34,58 L32,64" stroke="#FFF" strokeWidth="1.5" />
                  <Circle cx="44" cy="44" r="3.2" />
                  <Path d="M42,48 L46,56 L49,63" stroke="#FFF" strokeWidth="1.5" />
                </G>
              </Svg>
            </View>

            {/* Thumbnail 2: Pink Background with Two Happy Stick Runners */}
            <View style={styles.photoThumbWrap}>
              <Svg width="100%" height="100%" viewBox="0 0 88 88">
                <Rect width="88" height="88" fill="#FFA1B2" rx="8" />
                {/* Stick figure runner 1 */}
                <Circle cx="32" cy="30" r="5" stroke="#08090C" strokeWidth="2" fill="none" />
                <Line x1="32" y1="36" x2="32" y2="58" stroke="#08090C" strokeWidth="2.2" />
                <Line x1="32" y1="44" x2="22" y2="38" stroke="#08090C" strokeWidth="2" />
                <Line x1="32" y1="44" x2="42" y2="40" stroke="#08090C" strokeWidth="2" />
                <Line x1="32" y1="58" x2="24" y2="74" stroke="#08090C" strokeWidth="2.2" />
                <Line x1="32" y1="58" x2="40" y2="74" stroke="#08090C" strokeWidth="2.2" />
                {/* Music notes */}
                <Path d="M22,24 L25,22 L25,26" stroke="#08090C" strokeWidth="1.2" fill="none" />

                {/* Stick figure runner 2 (with cap) */}
                <Circle cx="58" cy="31" r="5" stroke="#08090C" strokeWidth="2" fill="none" />
                <Path d="M53,28 L64,28" stroke="#08090C" strokeWidth="2.5" />
                <Line x1="58" y1="37" x2="58" y2="58" stroke="#08090C" strokeWidth="2.2" />
                <Line x1="58" y1="44" x2="48" y2="48" stroke="#08090C" strokeWidth="2" />
                <Line x1="58" y1="44" x2="68" y2="38" stroke="#08090C" strokeWidth="2" />
                <Line x1="58" y1="58" x2="52" y2="74" stroke="#08090C" strokeWidth="2.2" />
                <Line x1="58" y1="58" x2="66" y2="74" stroke="#08090C" strokeWidth="2.2" />
              </Svg>
            </View>

            {/* Thumbnail 3: Runner Pair on Dark Trail with Moon */}
            <View style={styles.photoThumbWrap}>
              <Svg width="100%" height="100%" viewBox="0 0 88 88">
                <Rect width="88" height="88" fill="#1B1C20" rx="8" />
                <Circle cx="44" cy="30" r="16" fill="#FFF2DC" opacity="0.85" />
                <Path d="M0,54 Q44,46 88,54 L88,88 L0,88 Z" fill="#08090C" />
                {/* Silhouette figures */}
                <G fill="#08090C">
                  <Circle cx="38" cy="45" r="3" />
                  <Path d="M37,49 L39,57 L42,65" stroke="#FFF" strokeWidth="1.2" />
                  <Circle cx="50" cy="46" r="3" />
                  <Path d="M49,50 L52,58 L48,65" stroke="#FFF" strokeWidth="1.2" />
                </G>
              </Svg>
            </View>
          </View>

          {/* Subtext description */}
          <Text style={styles.albumDescription}>
            Add your photos and videos. Save or share anyone's. It is only for people who checked in.
          </Text>

          {/* Perforated Dashed Divider */}
          <View style={styles.dashedDivider} />

          {/* Countdown Timer Row */}
          <View style={styles.countdownRow}>
            <Text style={styles.closesInLabel}>CLOSES IN</Text>
            <Text style={styles.countdownValueDigits}>
              {formatCountdown(secondsRemaining)}
            </Text>
          </View>
        </View>

        {/* Action Button: OPEN FLASH ALBUM → */}
        <TouchableOpacity
          onPress={onOpenFlashAlbum}
          style={styles.openAlbumBtn}
          activeOpacity={0.88}
        >
          <Text style={styles.openAlbumBtnText}>OPEN FLASH ALBUM  →</Text>
        </TouchableOpacity>

        {/* Link: See my ticket */}
        <TouchableOpacity
          onPress={onSeeMyTicket}
          style={styles.seeTicketLinkBtn}
          activeOpacity={0.7}
        >
          <Text style={styles.seeTicketLinkText}>See my ticket</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090C',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 12,
  },
  circleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  topBarTitle: {
    fontFamily: 'Anton_400Regular',
    fontSize: 16,
    color: '#FFF2DC',
    letterSpacing: 0.8,
  },
  ribbonContainer: {
    marginRight: -4,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 40,
    alignItems: 'center',
  },

  // Main Cream Card
  creamCard: {
    width: '100%',
    backgroundColor: '#FFF2DC',
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 20,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  scBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FF6B00',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  scBadgeText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 11,
    color: '#08090C',
  },
  eventTitleText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 13,
    color: '#08090C',
    flex: 1,
  },
  liveBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#08090C',
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 12,
  },
  liveBadgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FF6B00',
    marginRight: 5,
  },
  liveBadgeText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 9.5,
    color: '#FFF2DC',
    letterSpacing: 0.4,
  },

  // Headline Stack
  headlineStack: {
    marginBottom: 16,
  },
  headlineBlack: {
    fontFamily: 'Anton_400Regular',
    fontSize: 42,
    lineHeight: 44,
    color: '#08090C',
    letterSpacing: 0.5,
  },
  headlineOrange: {
    fontFamily: 'Anton_400Regular',
    fontSize: 42,
    lineHeight: 44,
    color: '#FF6B00',
    letterSpacing: 0.5,
  },

  // Photo Strip
  photoStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 16,
  },
  photoThumbWrap: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#E8DEC9',
  },

  albumDescription: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11.5,
    color: '#555555',
    lineHeight: 16,
    marginBottom: 18,
  },

  dashedDivider: {
    height: 1,
    width: '100%',
    borderWidth: 1,
    borderColor: '#D4CBBF',
    borderStyle: 'dashed',
    marginBottom: 16,
  },

  // Countdown Row
  countdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  closesInLabel: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10,
    color: '#777777',
    letterSpacing: 0.6,
  },
  countdownValueDigits: {
    fontFamily: 'Anton_400Regular',
    fontSize: 26,
    color: '#08090C',
    letterSpacing: 1.2,
  },

  // Bottom Buttons
  openAlbumBtn: {
    width: '100%',
    height: 52,
    backgroundColor: '#FFF2DC',
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  openAlbumBtnText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 16,
    color: '#08090C',
    letterSpacing: 0.8,
  },
  seeTicketLinkBtn: {
    marginTop: 12,
    paddingVertical: 8,
  },
  seeTicketLinkText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 12,
    color: '#FFF2DC',
    textDecorationLine: 'underline',
    letterSpacing: 0.3,
  },
});
