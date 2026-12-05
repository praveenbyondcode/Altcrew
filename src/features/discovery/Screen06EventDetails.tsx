import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
  Dimensions,
  Platform,
  Linking,
  Modal,
  ToastAndroid,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Circle, Path, G, Line, Polygon } from 'react-native-svg';
import { AltEvent } from '../../types';
import { googleMapsService } from '../../services/googleMapsService';
import { eventService } from '../../services/eventService';
import { openOfficialInstagram, copyTextToClipboard } from '../../services/instagramService';
import { colors, fonts, radius, borders, spacing } from '../../theme/headliner';
import { SawtoothRibbonSticker } from '../../components/common/AltCrewGraphics';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface Screen06EventDetailsProps {
  event: AltEvent;
  onBack: () => void;
  onGetTickets: () => void;
  onOpenCommunity: () => void;
  onOpenShoeLocker?: () => void;
}

export const Screen06EventDetails: React.FC<Screen06EventDetailsProps> = ({
  event: initialEvent,
  onBack,
  onGetTickets,
  onOpenCommunity,
  onOpenShoeLocker,
}) => {
  const [event, setEvent] = useState<AltEvent>(initialEvent);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

  // Modals for interactive exploration
  const [showWhereModal, setShowWhereModal] = useState(false);
  const [showPastEventsModal, setShowPastEventsModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showGoingModal, setShowGoingModal] = useState(false);

  useEffect(() => {
    setEvent(initialEvent);
    if (initialEvent?.id) {
      eventService
        .getEventById(initialEvent.id)
        .then((fresh) => {
          if (fresh) setEvent(fresh);
        })
        .catch(() => { });
    }
  }, [initialEvent?.id]);

  const priceVal = event?.eventPrice !== undefined ? event.eventPrice : (event?.ticketTypes?.[0]?.price ?? 0);
  const priceDisplay = priceVal === 0 ? 'Free' : `₹${priceVal}`;

  const dateStr = `${event?.dateDisplay || event?.date || 'Upcoming'} · ${event?.time || 'Morning'}`;
  const venueStr = event?.meetingPoint || event?.locationName || `${event?.locationCity || 'City'}, Meeting Point`;
  const attendeeCount = event?.attendeeCount || 0;
  const totalSpots = event?.capacity || 50;
  const remainingSpots = Math.max(0, totalSpots - attendeeCount);

  const handleNativeShare = async () => {
    try {
      await Share.share({
        message: `Join ${event?.title || 'this session'} with ${event?.communityName || 'AltCrew'}! https://altcrew.in/e/${event?.id || 'session'}`,
      });
    } catch {
      // ignore
    }
  };

  const copyToClipboard = (text: string) => {
    copyTextToClipboard(text);
    if (Platform.OS === 'android') {
      ToastAndroid.show('Copied to clipboard!', ToastAndroid.SHORT);
    } else {
      Alert.alert('Copied', 'Address copied to clipboard.');
    }
  };

  const openWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(
      `Check out ${event?.title || 'Athletic Session'} with ${event?.communityName || 'AltCrew'} on AltCrew!\nDate: ${event?.dateDisplay || event?.date} at ${event?.time}\nMeeting Point: ${venueStr}\nRSVP: https://altcrew.in/e/${event?.id || 'session'}`
    )}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Notice', 'Unable to open WhatsApp.');
    });
  };

  const openInstagram = async () => {
    const caption = `Join us for ${event?.title || 'our next session'} with ${event?.communityName || 'AltCrew'}!\n📍 ${venueStr}\n🗓️ ${event?.dateDisplay || event?.date} · ${event?.time}\n\nRSVP on Alt Crew: https://altcrew.in/e/${event?.id || 'session'}`;
    await copyTextToClipboard(caption);
    await openOfficialInstagram();
  };

  const attendeeColors = [
    '#F26B1D', '#38BDF8', '#2DB56A', '#F7A3B5', '#EAB308',
    '#A855F7', '#EC4899', '#14B8A6', '#F97316', '#6366F1',
    '#84CC16', '#06B6D4', '#E11D48', '#8B5CF6', '#10B981',
    '#D97706', '#64748B', '#F43F5E',
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* ============================================================ */}
        {/* 1. HERO ARTWORK HEADER WITH WATER REFLECTION & 3 RUNNERS     */}
        {/* ============================================================ */}
        <View style={styles.heroWrapper}>
          <Svg
            width="100%"
            height={225}
            viewBox="0 0 360 225"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Background Sky */}
            <Rect x="0" y="0" width="360" height="225" fill="#08090C" />

            {/* Halftone Dot Matrix Sky */}
            <G opacity="0.38">
              {Array.from({ length: 14 }).map((_, r) =>
                Array.from({ length: 38 }).map((__, c) => {
                  const cx = c * 9.5 + 4;
                  const cy = r * 9 + 4;
                  const distFromCenter = Math.hypot(cx - 180, cy - 80);
                  const dotR = Math.max(0.6, 2.2 - distFromCenter * 0.012);
                  return <Circle key={`sky-${r}-${c}`} cx={cx} cy={cy} r={dotR} fill="#FFFFFF" />;
                })
              )}
            </G>

            {/* Mountains with diagonal hatching */}
            <Path d="M-15,135 L55,75 L145,135 Z" fill="#0E1219" />
            <G opacity="0.25">
              {Array.from({ length: 8 }).map((_, i) => (
                <Line
                  key={`mtn-l-${i}`}
                  x1={15 + i * 11}
                  y1={130}
                  x2={55 + (i - 4) * 6}
                  y2={85 + i * 5}
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
              ))}
            </G>

            <Path d="M215,135 L295,78 L375,135 Z" fill="#0E1219" />
            <G opacity="0.25">
              {Array.from({ length: 8 }).map((_, i) => (
                <Line
                  key={`mtn-r-${i}`}
                  x1={235 + i * 11}
                  y1={130}
                  x2={295 + (i - 4) * 6}
                  y2={88 + i * 5}
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
              ))}
            </G>

            {/* Glowing Cream Central Moon */}
            <Circle cx="180" cy="80" r="38" fill="#FFF6E3" opacity="0.95" />

            {/* Black Ground Hill Curve */}
            <Path
              d="M-10,132 Q180,126 370,132 L370,146 L-10,146 Z"
              fill="#000000"
            />

            {/* Three Silhouetted Runners */}
            {/* Runner 1 (Left) */}
            <G transform="translate(142, 68)">
              <Circle cx="11" cy="7" r="4.2" fill="#000000" />
              <Path d="M7,12 L14,24 L10,34" stroke="#000000" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <Path d="M12,18 L19,26 L23,34" stroke="#000000" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <Path d="M10,11 L16,18 L7,24" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <Path d="M10,11 L3,16 L1,23" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </G>

            {/* Runner 2 (Center Lead) */}
            <G transform="translate(182, 60)">
              <Circle cx="14" cy="8" r="5" fill="#000000" />
              <Path d="M9,14 L18,28 L14,40" stroke="#000000" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <Path d="M15,22 L24,30 L29,40" stroke="#000000" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <Path d="M13,13 L21,20 L11,28" stroke="#000000" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <Path d="M13,13 L5,18 L2,26" stroke="#000000" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </G>

            {/* Runner 3 (Right) */}
            <G transform="translate(230, 70)">
              <Circle cx="11" cy="7" r="4.2" fill="#000000" />
              <Path d="M7,12 L14,24 L10,34" stroke="#000000" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <Path d="M12,18 L19,26 L23,34" stroke="#000000" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <Path d="M10,11 L16,18 L7,24" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <Path d="M10,11 L3,16 L1,23" stroke="#000000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </G>

            {/* Water Reflection - Ripple lines and stipple dots */}
            <Line x1="40" y1="148" x2="320" y2="148" stroke="#FFFFFF" strokeWidth="1" opacity="0.3" />
            <Line x1="70" y1="154" x2="290" y2="154" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.25" />
            <Line x1="100" y1="160" x2="260" y2="160" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.35" />
            <Line x1="120" y1="166" x2="240" y2="166" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.3" />
            <Line x1="140" y1="172" x2="220" y2="172" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.25" />

            {/* Water Reflection Halftone Stipple Dots */}
            <G opacity="0.3">
              {Array.from({ length: 5 }).map((_, r) =>
                Array.from({ length: 24 }).map((__, c) => {
                  const cx = 70 + c * 9.5;
                  const cy = 175 + r * 8;
                  const distFromCenter = Math.abs(cx - 180);
                  const dotR = Math.max(0.4, 1.8 - distFromCenter * 0.015);
                  return <Circle key={`ref-${r}-${c}`} cx={cx} cy={cy} r={dotR} fill="#FFFFFF" />;
                })
              )}
            </G>
          </Svg>

          {/* Top Floating Navigation Bar */}
          <View style={styles.heroTopBar}>
            <TouchableOpacity
              onPress={onBack}
              style={styles.heroCircleBtn}
              activeOpacity={0.8}
              accessibilityLabel="Back"
            >
              <Ionicons name="chevron-back" size={20} color={colors.cream} />
            </TouchableOpacity>

            <View style={styles.heroTopRight}>
              <TouchableOpacity
                onPress={() => setShowShareModal(true)}
                style={styles.heroCircleBtn}
                activeOpacity={0.8}
                accessibilityLabel="Share"
              >
                <Ionicons name="share-outline" size={19} color={colors.cream} />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setIsBookmarked((prev) => !prev)}
                style={styles.heroCircleBtn}
                activeOpacity={0.8}
                accessibilityLabel="Bookmark"
              >
                <Ionicons
                  name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                  size={19}
                  color={isBookmarked ? colors.orange : colors.cream}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Overlaid Badges at bottom of artwork */}
          <View style={styles.heroBadgesRow}>
            {/* Left: RUNNING sawtooth sticker */}
            <SawtoothRibbonSticker
              text="RUNNING"
              color={colors.orange}
              textColor={colors.black}
              width={106}
              height={28}
              fontSize={12}
              rotation="-3deg"
            />

            {/* Right: LIMITED SPOTS sawtooth sticker */}
            <SawtoothRibbonSticker
              text="LIMITED SPOTS"
              color="#B8D0DB"
              textColor="#0D1F2D"
              width={124}
              height={28}
              fontSize={11}
              rotation="2deg"
            />
          </View>
        </View>

        {/* ============================================================ */}
        {/* 2. CREW IDENTITY & TWO-COLOR HEADLINE                        */}
        {/* ============================================================ */}
        <View style={styles.titleSection}>
          <View style={styles.crewHeaderRow}>
            <TouchableOpacity
              onPress={onOpenCommunity}
              style={styles.crewInfoTouch}
              activeOpacity={0.8}
            >
              <View style={styles.crewAvatarCircle}>
                <Text style={styles.crewAvatarText}>SC</Text>
              </View>
              <Text style={styles.crewNameText}>Stride Collective</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setIsFollowing((prev) => !prev)}
              activeOpacity={0.7}
            >
              <Text style={styles.followOrangeText}>
                {isFollowing ? 'FOLLOWING' : 'FOLLOW'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Headline: SUNDAY SUNRISE (cream) + 10K (orange) */}
          <Text style={styles.headlineTitle}>
            SUNDAY SUNRISE{'\n'}
            <Text style={{ color: colors.orange }}>10K</Text>
          </Text>
        </View>

        {/* ============================================================ */}
        {/* 3. CREAM KEY INFO CARD (4 Interactive Rows with Chevrons)    */}
        {/* ============================================================ */}
        <View style={styles.creamSummaryCard}>
          {/* Row 1: Calendar */}
          <TouchableOpacity
            onPress={() => setShowCalendarModal(true)}
            style={styles.cardInfoRow}
            activeOpacity={0.7}
          >
            <View style={styles.cardCircleIcon}>
              <Ionicons name="calendar" size={17} color={colors.cream} />
            </View>
            <View style={styles.cardInfoMeta}>
              <Text style={styles.cardMainTitle}>{dateStr}</Text>
              <Text style={styles.cardSubtitle}>Add to calendar</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#999999" />
          </TouchableOpacity>

          <View style={styles.cardDivider} />

          {/* Row 2: Location */}
          <TouchableOpacity
            onPress={() => setShowWhereModal(true)}
            style={styles.cardInfoRow}
            activeOpacity={0.7}
          >
            <View style={styles.cardCircleIcon}>
              <Ionicons name="location" size={17} color={colors.cream} />
            </View>
            <View style={styles.cardInfoMeta}>
              <Text style={styles.cardMainTitle}>{venueStr}</Text>
              <Text style={styles.cardSubtitle}>2.4 km away · See on map</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#999999" />
          </TouchableOpacity>

          <View style={styles.cardDivider} />

          {/* Row 3: Going Attendees */}
          <TouchableOpacity
            onPress={() => setShowGoingModal(true)}
            style={styles.cardInfoRow}
            activeOpacity={0.7}
          >
            <View style={styles.cardCircleIcon}>
              <Ionicons name="people" size={17} color={colors.cream} />
            </View>
            <View style={styles.cardInfoMeta}>
              <Text style={styles.cardMainTitle}>Going: {attendeeCount}</Text>
              <Text style={styles.cardSubtitle}>{totalSpots} spots · {remainingSpots} left</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#999999" />
          </TouchableOpacity>

          <View style={styles.cardDivider} />

          {/* Row 4: Price & Cancellation */}
          <TouchableOpacity
            onPress={() => setShowAboutModal(true)}
            style={styles.cardInfoRow}
            activeOpacity={0.7}
          >
            <View style={styles.cardCircleIcon}>
              <Ionicons name="pricetag" size={17} color={colors.cream} />
            </View>
            <View style={styles.cardInfoMeta}>
              <Text style={styles.cardMainTitle}>{priceDisplay} per person</Text>
              <Text style={styles.cardSubtitle}>Full refund till Sun 5:30 AM</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#999999" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* 4. ABOUT SECTION                                             */}
        {/* ============================================================ */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitlePlain}>ABOUT</Text>
          <Text style={styles.bodyParagraph}>
            A flat 10K along the sea wall as the sun comes up. Three pace groups,
            so nobody runs alone. Coffee and photos at the end.
          </Text>
          <TouchableOpacity
            onPress={() => setShowAboutModal(true)}
            activeOpacity={0.7}
            style={styles.readMoreTouch}
          >
            <Text style={styles.readMoreOrangeText}>Read more</Text>
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* 5. PACE GROUPS (3 Cream Cards with Colored Accent Bars)       */}
        {/* ============================================================ */}
        <View style={styles.sectionBlock}>
          <Text style={styles.twoColorSectionTitle}>
            PACE <Text style={{ color: colors.orange }}>GROUPS</Text>
          </Text>
          <Text style={styles.sectionSubtitle}>
            Pick one when you book, so you always have company at your speed.
          </Text>

          <View style={styles.paceCardsColumn}>
            {/* EASY */}
            <View style={styles.creamPaceCard}>
              <View style={[styles.paceLeftAccent, { backgroundColor: '#2DB56A' }]} />
              <View style={styles.paceCardBody}>
                <Text style={styles.paceCardTitle}>EASY</Text>
                <Text style={styles.paceCardSubtitle}>Slower than 7:00 min/km</Text>
              </View>
              <View style={styles.firstTimersBadge}>
                <Text style={styles.firstTimersBadgeText}>MOST FIRST-TIMERS HERE</Text>
              </View>
            </View>

            {/* MEDIUM */}
            <View style={styles.creamPaceCard}>
              <View style={[styles.paceLeftAccent, { backgroundColor: colors.orange }]} />
              <View style={styles.paceCardBody}>
                <Text style={styles.paceCardTitle}>MEDIUM</Text>
                <Text style={styles.paceCardSubtitle}>6:00 to 7:00 min/km</Text>
              </View>
            </View>

            {/* FAST */}
            <View style={styles.creamPaceCard}>
              <View style={[styles.paceLeftAccent, { backgroundColor: '#2447F5' }]} />
              <View style={styles.paceCardBody}>
                <Text style={styles.paceCardTitle}>FAST</Text>
                <Text style={styles.paceCardSubtitle}>Under 6:00 min/km</Text>
              </View>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 6. THE PLAN (Timeline with Connected Dotted Line)            */}
        {/* ============================================================ */}
        <View style={styles.sectionBlock}>
          <Text style={styles.twoColorSectionTitle}>
            THE <Text style={{ color: colors.orange }}>PLAN</Text>
          </Text>

          <View style={styles.timelineContainer}>
            {/* Step 1: 5:15 */}
            <View style={styles.timelineRow}>
              <Text style={styles.timelineTimeText}>5:15</Text>
              <View style={styles.timelineNodeCol}>
                <View style={styles.timelineNodeCircle} />
                <View style={styles.timelineDottedLine} />
              </View>
              <Text style={styles.timelineDescText}>Meet at Gate 3. Look for the orange flag.</Text>
            </View>

            {/* Step 2: 5:30 */}
            <View style={styles.timelineRow}>
              <Text style={styles.timelineTimeText}>5:30</Text>
              <View style={styles.timelineNodeCol}>
                <View style={styles.timelineNodeCircle} />
                <View style={styles.timelineDottedLine} />
              </View>
              <Text style={styles.timelineDescText}>Warm-up together</Text>
            </View>

            {/* Step 3: 5:40 */}
            <View style={styles.timelineRow}>
              <Text style={styles.timelineTimeText}>5:40</Text>
              <View style={styles.timelineNodeCol}>
                <View style={styles.timelineNodeCircle} />
                <View style={styles.timelineDottedLine} />
              </View>
              <Text style={styles.timelineDescText}>Run starts, groups head out</Text>
            </View>

            {/* Step 4: 7:00 */}
            <View style={styles.timelineRow}>
              <Text style={styles.timelineTimeText}>7:00</Text>
              <View style={styles.timelineNodeCol}>
                <View style={styles.timelineNodeCircle} />
              </View>
              <Text style={styles.timelineDescText}>Coffee, stretching and photos.</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 7. FLASH ALBUM (Sawtooth Check-in Badge & Vault Callout)      */}
        {/* ============================================================ */}
        <View style={styles.flashAlbumCard}>
          <View style={styles.flashSawtoothTop}>
            <SawtoothRibbonSticker
              text="CHECK IN TO OPEN"
              color={colors.orange}
              textColor={colors.black}
              width={135}
              height={26}
              fontSize={11}
              rotation="0deg"
            />
          </View>

          <View style={styles.flashAlbumContentRow}>
            <View style={styles.flashAlbumCircleIcon}>
              <Ionicons name="camera" size={20} color={colors.cream} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.flashAlbumTitle}>FLASH ALBUM</Text>
              <Text style={styles.flashAlbumBody}>
                Opens for you when your ticket is scanned. Everyone checked in can add
                and see photos and videos. It closes 24 hours after the start.
              </Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 8. PAST EVENTS (Masonry Thumbnails + "+43" Badge)            */}
        {/* ============================================================ */}
        <View style={styles.sectionBlock}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.twoColorSectionTitle}>
              PAST <Text style={{ color: colors.orange }}>EVENTS</Text>
            </Text>
            <TouchableOpacity
              onPress={() => setShowPastEventsModal(true)}
              activeOpacity={0.7}
            >
              <Text style={styles.seeAllOrangeText}>SEE ALL (8)</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionSubtitle}>
            Photos from earlier Stride Collective runs, shared by the host.
          </Text>

          <View style={styles.pastEventsGridRow}>
            {/* Left Big Card with Runner artwork reflection */}
            <TouchableOpacity
              onPress={() => setShowPastEventsModal(true)}
              style={styles.pastEventsBigCard}
              activeOpacity={0.85}
            >
              <Svg width="100%" height={165} viewBox="0 0 200 165">
                <Rect x="0" y="0" width="200" height="165" fill="#181B22" />
                <G opacity="0.3">
                  {Array.from({ length: 8 }).map((_, r) =>
                    Array.from({ length: 16 }).map((__, c) => (
                      <Circle key={`p-dot-${r}-${c}`} cx={c * 12 + 6} cy={r * 10 + 6} r="1.2" fill="#FFFFFF" />
                    ))
                  )}
                </G>
                <Circle cx="100" cy="80" r="28" fill="#FFF6E3" opacity="0.9" />
                <Path d="M0,105 Q100,98 200,105 L200,118 L0,118 Z" fill="#0A0B0E" />
                {/* 3 mini silhouettes */}
                <Circle cx="82" cy="74" r="3.2" fill="#000000" />
                <Path d="M82,77 L85,88 L81,96" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
                <Circle cx="105" cy="70" r="3.5" fill="#000000" />
                <Path d="M105,73 L108,86 L113,95" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
                <Circle cx="125" cy="75" r="3.2" fill="#000000" />
                <Path d="M125,78 L128,88 L124,96" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
                {/* Water reflection */}
                <Line x1="40" y1="122" x2="160" y2="122" stroke="#FFFFFF" strokeWidth="1" opacity="0.3" />
                <Line x1="60" y1="128" x2="140" y2="128" stroke="#FFFFFF" strokeWidth="1" opacity="0.25" />
                <Line x1="75" y1="134" x2="125" y2="134" stroke="#FFFFFF" strokeWidth="1" opacity="0.2" />
              </Svg>
            </TouchableOpacity>

            {/* Right Column: 2 small tiles */}
            <View style={styles.pastEventsRightCol}>
              <TouchableOpacity
                onPress={() => setShowPastEventsModal(true)}
                style={styles.pastEventsSmallTile}
                activeOpacity={0.85}
              >
                <Svg width="100%" height={78} viewBox="0 0 110 78">
                  <Rect x="0" y="0" width="110" height="78" fill="#1C1F28" />
                  <Circle cx="75" cy="35" r="14" fill="#FFF6E3" opacity="0.8" />
                  <Path d="M0,52 Q55,48 110,52 L110,78 L0,78 Z" fill="#08090C" />
                  <Circle cx="55" cy="46" r="2.8" fill="#FFFFFF" />
                  <Circle cx="63" cy="46" r="2.8" fill="#FFFFFF" />
                </Svg>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setShowPastEventsModal(true)}
                style={styles.pastEventsSmallTile}
                activeOpacity={0.85}
              >
                <View style={styles.plus43Container}>
                  <Text style={styles.plus43Text}>+43</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 9. BACKED BY (PEAK FUEL & KINETIC COFFEE)                    */}
        {/* ============================================================ */}
        <View style={styles.sectionBlock}>
          <Text style={styles.twoColorSectionTitle}>
            BACKED <Text style={{ color: colors.orange }}>BY</Text>
          </Text>

          <View style={styles.sponsorsRow}>
            {/* Sponsor 1: PEAK FUEL */}
            <View style={styles.creamSponsorCard}>
              <View style={styles.sponsorTopRow}>
                <View style={[styles.sponsorLogoBox, { backgroundColor: '#10B981' }]}>
                  <Ionicons name="flash" size={16} color="#FFFFFF" />
                </View>
                <Text style={styles.sponsorBrandName}>PEAK FUEL</Text>
              </View>
              <Text style={styles.sponsorPerkCopy}>Free energy bar at the finish line</Text>
            </View>

            {/* Sponsor 2: KINETIC COFFEE */}
            <View style={styles.creamSponsorCard}>
              <View style={styles.sponsorTopRow}>
                <View style={[styles.sponsorLogoBox, { backgroundColor: '#1C1C1E' }]}>
                  <Ionicons name="cafe" size={16} color={colors.cream} />
                </View>
                <Text style={styles.sponsorBrandName}>KINETIC COFFEE</Text>
              </View>
              <Text style={styles.sponsorPerkCopy}>Coffee for everyone after the run</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 10. MEET YOUR HOST                                           */}
        {/* ============================================================ */}
        <View style={styles.sectionBlock}>
          <Text style={styles.twoColorSectionTitle}>
            MEET YOUR <Text style={{ color: colors.orange }}>HOST</Text>
          </Text>

          <View style={styles.creamHostCard}>
            <View style={styles.hostHeaderTop}>
              <View style={styles.hostAvatarSquare}>
                <Text style={styles.hostAvatarSquareText}>SC</Text>
              </View>
              <View style={styles.hostTitleCol}>
                <Text style={styles.hostCrewHeading}>STRIDE COLLECTIVE</Text>
                <Text style={styles.hostSubLeader}>Run by Arjun and 2 co-hosts</Text>
              </View>
            </View>

            {/* 3 Stats with divider rules */}
            <View style={styles.hostStatsRow}>
              <View style={styles.hostStatItem}>
                <Text style={styles.hostStatNumber}>48</Text>
                <Text style={styles.hostStatLabel}>events</Text>
              </View>
              <View style={styles.hostStatItem}>
                <Text style={styles.hostStatNumber}>1.2k</Text>
                <Text style={styles.hostStatLabel}>followers</Text>
              </View>
              <View style={styles.hostStatItem}>
                <Text style={styles.hostStatNumber}>4.9</Text>
                <Text style={styles.hostStatLabel}>rating</Text>
              </View>
            </View>

            <Text style={styles.hostQuoteParagraph}>
              "We have run every Sunday since 2021. Come once, you will come back."
            </Text>

            {/* Button Actions */}
            <View style={styles.hostButtonsRow}>
              <TouchableOpacity
                onPress={onOpenCommunity}
                style={styles.hostBlackPillBtn}
                activeOpacity={0.85}
              >
                <Text style={styles.hostBlackPillBtnText}>VIEW CREW</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={openWhatsApp}
                style={styles.hostOutlinePillBtn}
                activeOpacity={0.8}
              >
                <Text style={styles.hostOutlinePillBtnText}>WhatsApp</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 11. GOOD TO KNOW                                             */}
        {/* ============================================================ */}
        <View style={styles.sectionBlock}>
          <Text style={styles.twoColorSectionTitle}>
            GOOD TO <Text style={{ color: colors.orange }}>KNOW</Text>
          </Text>

          <View style={styles.creamGoodToKnowCard}>
            {/* Waiver */}
            <View style={styles.gtkRowItem}>
              <View style={styles.gtkCircleIcon}>
                <Ionicons name="checkmark" size={15} color={colors.cream} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.gtkItemHeading}>Waiver</Text>
                <Text style={styles.gtkItemSubtext}>You'll read and sign it before paying</Text>
              </View>
            </View>

            <View style={styles.gtkDivider} />

            {/* Bring */}
            <View style={styles.gtkRowItem}>
              <View style={styles.gtkCircleIcon}>
                <Ionicons name="water" size={15} color={colors.cream} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.gtkItemHeading}>Bring</Text>
                <Text style={styles.gtkItemSubtext}>Water, a light layer, your phone</Text>
              </View>
            </View>

            <View style={styles.gtkDivider} />

            {/* Parking */}
            <View style={styles.gtkRowItem}>
              <View style={styles.gtkCircleIcon}>
                <Ionicons name="car" size={15} color={colors.cream} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.gtkItemHeading}>Parking</Text>
                <Text style={styles.gtkItemSubtext}>Free at Gate 3 before 7 AM</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Bottom spacer for sticky bar */}
        <View style={{ height: 110 }} />
      </ScrollView>

      {/* ============================================================ */}
      {/* 12. STICKY BOTTOM BAR (₹299 + "GET A TICKET →")              */}
      {/* ============================================================ */}
      <View style={styles.stickyBottomBar}>
        <View style={styles.priceColumn}>
          <Text style={styles.bottomBarPrice}>{priceDisplay}</Text>
          <Text style={styles.bottomBarSpotsLeft}>{remainingSpots} of {totalSpots} spots left</Text>
        </View>

        <TouchableOpacity
          onPress={onGetTickets}
          style={styles.getTicketCreamBtn}
          activeOpacity={0.85}
        >
          <Text style={styles.getTicketCreamBtnText}>GET A TICKET  →</Text>
        </TouchableOpacity>
      </View>

      {/* ============================================================ */}
      {/* MODAL 1: WHERE WE'LL BE (Interactive Map Sheet)             */}
      {/* ============================================================ */}
      <Modal
        visible={showWhereModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowWhereModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.sheetContainer}>
            <View style={styles.sheetHandle} />

            <View style={styles.sheetHeaderRow}>
              <Text style={styles.sheetTitleDisplay}>
                WHERE <Text style={{ color: colors.orange }}>WE'LL BE</Text>
              </Text>
              <TouchableOpacity
                onPress={() => setShowWhereModal(false)}
                style={styles.sheetCloseBtn}
                activeOpacity={0.7}
              >
                <Ionicons name="close" size={20} color={colors.black} />
              </TouchableOpacity>
            </View>

            {/* Schematic Mini-Map */}
            <View style={styles.mapGraphicBox}>
              <Svg width="100%" height={160} viewBox="0 0 320 160">
                <Rect x="0" y="0" width="320" height="160" fill="#E8F0F3" />
                <Path d="M0,0 L320,0 L320,40 Q240,48 160,35 Q80,25 0,40 Z" fill="#BAE6FD" />
                <Line x1="0" y1="90" x2="320" y2="90" stroke="#FFFFFF" strokeWidth="14" />
                <Line x1="0" y1="90" x2="320" y2="90" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="6 6" />
                <Line x1="160" y1="40" x2="160" y2="160" stroke="#FFFFFF" strokeWidth="18" />
                <Rect x="180" y="80" width="70" height="40" fill="#FEF08A" rx="4" />
                <Circle cx="160" cy="90" r="12" fill={colors.orange} />
                <Circle cx="160" cy="90" r="5" fill="#FFFFFF" />
              </Svg>

              <View style={styles.mapLabelBadge}>
                <Text style={styles.mapLabelBadgeText}>Gate 3 Parking & Assembly</Text>
              </View>
            </View>

            <View style={{ paddingHorizontal: spacing.gutter }}>
              <Text style={styles.whereVenueTitle}>{venueStr}</Text>
              <Text style={styles.whereVenueSub}>
                Look for the orange flag by the gate. Parking is free before 7 AM.
              </Text>

              <TouchableOpacity
                onPress={() => {
                  googleMapsService.openGoogleMaps(venueStr, event?.coordinates);
                  setShowWhereModal(false);
                }}
                style={styles.primaryBlackBtn}
                activeOpacity={0.85}
              >
                <Text style={styles.primaryBlackBtnText}>OPEN IN GOOGLE MAPS →</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  Linking.openURL(`http://maps.apple.com/?q=${encodeURIComponent(venueStr)}`);
                  setShowWhereModal(false);
                }}
                style={styles.outlineBlackBtn}
                activeOpacity={0.8}
              >
                <Text style={styles.outlineBlackBtnText}>Open in Apple Maps</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => copyToClipboard(venueStr)}
                style={styles.textLinkCenterBtn}
                activeOpacity={0.7}
              >
                <Text style={styles.textLinkCenterBtnText}>Copy address</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ============================================================ */}
      {/* MODAL 2: PAST EVENTS GALLERY                                 */}
      {/* ============================================================ */}
      <Modal
        visible={showPastEventsModal}
        animationType="slide"
        onRequestClose={() => setShowPastEventsModal(false)}
      >
        <View style={styles.fullModalContainer}>
          <View style={styles.fullModalTopBar}>
            <TouchableOpacity
              onPress={() => setShowPastEventsModal(false)}
              style={styles.heroCircleBtn}
              activeOpacity={0.8}
            >
              <Ionicons name="chevron-back" size={20} color={colors.cream} />
            </TouchableOpacity>
            <Text style={styles.fullModalCrewHeader}>STRIDE COLLECTIVE</Text>
          </View>

          <ScrollView contentContainerStyle={styles.pastEventsScroll}>
            <Text style={styles.pastEventsTitle}>
              PAST <Text style={{ color: colors.orange }}>EVENTS</Text>
            </Text>
            <Text style={styles.pastEventsSubtitle}>
              All photos from earlier runs. The best part of form is to see what a
              Stride Collective morning looks like.
            </Text>

            <View style={styles.pastGrid}>
              {[
                { date: 'SUN 13 OCT', title: 'Sunday Sunrise 10K', runners: '38 runners' },
                { date: 'SUN 06 OCT', title: 'Sunday Sunrise 10K', runners: '42 runners' },
                { date: 'SUN 29 SEP', title: 'Marina Beach 8K', runners: '35 runners' },
                { date: 'SUN 22 SEP', title: 'Sunday Sunrise 10K', runners: '40 runners' },
                { date: 'SUN 15 SEP', title: 'Coastal Loop 12K', runners: '29 runners' },
                { date: 'SUN 08 SEP', title: 'Sunday Sunrise 10K', runners: '44 runners' },
              ].map((item, idx) => (
                <View key={`past-${idx}`} style={styles.pastGridCard}>
                  <View style={styles.pastGridThumb}>
                    <Ionicons name="camera-outline" size={28} color="#888888" />
                  </View>
                  <Text style={styles.pastGridDate}>{item.date}</Text>
                  <Text style={styles.pastGridEventTitle}>{item.title}</Text>
                  <Text style={styles.pastGridMeta}>{item.runners}</Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      </Modal>

      {/* ============================================================ */}
      {/* MODAL 3: SHARE THIS EVENT                                    */}
      {/* ============================================================ */}
      <Modal
        visible={showShareModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowShareModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.sheetContainer}>
            <View style={styles.sheetHandle} />

            <View style={styles.sheetHeaderRow}>
              <Text style={styles.sheetTitleDisplay}>
                SHARE THIS <Text style={{ color: colors.orange }}>EVENT</Text>
              </Text>
              <TouchableOpacity
                onPress={() => setShowShareModal(false)}
                style={styles.sheetCloseBtn}
                activeOpacity={0.7}
              >
                <Ionicons name="close" size={20} color={colors.black} />
              </TouchableOpacity>
            </View>

            <Text style={styles.sheetSubcopy}>Friends see the event page and card on launch.</Text>

            <View style={styles.shareEventPreviewCard}>
              <View style={styles.shareEventPreviewThumb}>
                <Ionicons name="image-outline" size={22} color="#666666" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.shareEventPreviewTitle}>Sunday Sunrise 10K</Text>
                <Text style={styles.shareEventPreviewSub}>Stride Collective · Sun 18 Oct</Text>
              </View>
            </View>

            <View style={styles.shareOptionsRow}>
              <TouchableOpacity
                onPress={() => {
                  setShowShareModal(false);
                  openWhatsApp();
                }}
                style={styles.shareCircleItem}
                activeOpacity={0.8}
              >
                <View style={[styles.shareCircleIcon, { backgroundColor: '#25D366' }]}>
                  <Ionicons name="logo-whatsapp" size={24} color="#FFFFFF" />
                </View>
                <Text style={styles.shareCircleLabel}>WhatsApp</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setShowShareModal(false);
                  handleNativeShare();
                }}
                style={styles.shareCircleItem}
                activeOpacity={0.8}
              >
                <View style={[styles.shareCircleIcon, { backgroundColor: '#E1306C' }]}>
                  <Ionicons name="logo-instagram" size={24} color="#FFFFFF" />
                </View>
                <Text style={styles.shareCircleLabel}>Story</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  copyToClipboard(`https://altcrew.in/e/${event?.id || 'meet'}`);
                  setShowShareModal(false);
                }}
                style={styles.shareCircleItem}
                activeOpacity={0.8}
              >
                <View style={[styles.shareCircleIcon, { backgroundColor: colors.black }]}>
                  <Ionicons name="copy-outline" size={22} color={colors.cream} />
                </View>
                <Text style={styles.shareCircleLabel}>Copy link</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setShowShareModal(false);
                  handleNativeShare();
                }}
                style={styles.shareCircleItem}
                activeOpacity={0.8}
              >
                <View style={[styles.shareCircleIcon, { backgroundColor: '#3F3F46' }]}>
                  <Ionicons name="ellipsis-horizontal" size={22} color="#FFFFFF" />
                </View>
                <Text style={styles.shareCircleLabel}>More</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ============================================================ */}
      {/* MODAL 4: ADD TO CALENDAR                                     */}
      {/* ============================================================ */}
      <Modal
        visible={showCalendarModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCalendarModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.sheetContainer}>
            <View style={styles.sheetHandle} />

            <View style={styles.sheetHeaderRow}>
              <Text style={styles.sheetTitleDisplay}>
                ADD TO <Text style={{ color: colors.orange }}>CALENDAR</Text>
              </Text>
              <TouchableOpacity
                onPress={() => setShowCalendarModal(false)}
                style={styles.sheetCloseBtn}
                activeOpacity={0.7}
              >
                <Ionicons name="close" size={20} color={colors.black} />
              </TouchableOpacity>
            </View>

            <Text style={styles.sheetSubcopy}>Sun 18 Oct, 5:30 to 7:30 AM · {venueStr}</Text>

            <View style={styles.calendarOptionsList}>
              <TouchableOpacity
                onPress={() => {
                  setShowCalendarModal(false);
                  const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                    'SUNDAY SUNRISE 10K'
                  )}&dates=20261018T000000Z/20261018T020000Z&details=${encodeURIComponent(
                    'Stride Collective 10K run'
                  )}&location=${encodeURIComponent(venueStr)}`;
                  Linking.openURL(googleUrl);
                }}
                style={styles.calendarOptionRow}
                activeOpacity={0.7}
              >
                <View style={styles.calRowLeft}>
                  <Ionicons name="calendar-outline" size={20} color={colors.black} style={{ marginRight: 12 }} />
                  <Text style={styles.calRowText}>Google Calendar</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="rgba(0,0,0,0.4)" />
              </TouchableOpacity>

              <View style={styles.cardDivider} />

              <TouchableOpacity
                onPress={() => {
                  setShowCalendarModal(false);
                  Alert.alert('Calendar', 'Event added to Apple Calendar.');
                }}
                style={styles.calendarOptionRow}
                activeOpacity={0.7}
              >
                <View style={styles.calRowLeft}>
                  <Ionicons name="logo-apple" size={20} color={colors.black} style={{ marginRight: 12 }} />
                  <Text style={styles.calRowText}>Apple Calendar</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="rgba(0,0,0,0.4)" />
              </TouchableOpacity>

              <View style={styles.cardDivider} />

              <TouchableOpacity
                onPress={() => {
                  setShowCalendarModal(false);
                  Alert.alert('Download', 'Event .ics file downloaded.');
                }}
                style={styles.calendarOptionRow}
                activeOpacity={0.7}
              >
                <View style={styles.calRowLeft}>
                  <Ionicons name="download-outline" size={20} color={colors.black} style={{ marginRight: 12 }} />
                  <Text style={styles.calRowText}>Download .ics file</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="rgba(0,0,0,0.4)" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={() => setShowCalendarModal(false)}
              style={styles.textLinkCenterBtn}
              activeOpacity={0.7}
            >
              <Text style={styles.textLinkCenterBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ============================================================ */}
      {/* MODAL 5: ABOUT THIS RUN                                      */}
      {/* ============================================================ */}
      <Modal
        visible={showAboutModal}
        animationType="slide"
        onRequestClose={() => setShowAboutModal(false)}
      >
        <View style={styles.fullModalContainer}>
          <View style={styles.fullModalTopBar}>
            <TouchableOpacity
              onPress={() => setShowAboutModal(false)}
              style={styles.heroCircleBtn}
              activeOpacity={0.8}
            >
              <Ionicons name="chevron-back" size={20} color={colors.cream} />
            </TouchableOpacity>
            <Text style={styles.fullModalCrewHeader}>STRIDE COLLECTIVE</Text>
          </View>

          <ScrollView contentContainerStyle={styles.aboutScrollContent}>
            <Text style={styles.aboutHeaderTitle}>
              ABOUT THIS <Text style={{ color: colors.orange }}>RUN</Text>
            </Text>

            <View style={styles.aboutBlock}>
              <Text style={styles.aboutBlockHeading}>WHAT IT IS</Text>
              <Text style={styles.aboutBlockBody}>
                A flat 10K along the sea wall as the sun comes up. Three pace
                groups, so nobody runs alone. Coffee and photos at the end.
              </Text>
            </View>

            <View style={styles.aboutBlock}>
              <Text style={styles.aboutBlockHeading}>WHO IT'S FOR</Text>
              <Text style={styles.aboutBlockBody}>
                Anyone who can run or run-walk 10K. If you have run between 5-10K,
                you'll fit right in. All paces welcome.
              </Text>
            </View>

            <View style={styles.aboutBlock}>
              <Text style={styles.aboutBlockHeading}>REFUNDS</Text>
              <Text style={styles.aboutBlockBody}>
                Full refund until Sun 18 Oct 5:30 AM, before the start. After that,
                you can pass your ticket to a friend from your ticket page.
              </Text>
            </View>

            <View style={styles.aboutBlock}>
              <Text style={styles.aboutBlockHeading}>IF IT RAINS</Text>
              <Text style={styles.aboutBlockBody}>
                Light rain, we run. Heavy rain or a storm warning: we hold a session
                and everyone gets their money back on its own.
              </Text>
            </View>

            <View style={styles.aboutBlock}>
              <Text style={styles.aboutBlockHeading}>WAIVER</Text>
              <Text style={styles.aboutBlockBody}>
                Digital signature required on booking. Read and signed before paying.
              </Text>
            </View>
          </ScrollView>

          <View style={styles.stickyBottomBar}>
            <View style={styles.priceColumn}>
              <Text style={styles.bottomBarPrice}>{priceDisplay}</Text>
              <Text style={styles.bottomBarSpotsLeft}>{remainingSpots} of {totalSpots} spots left</Text>
            </View>

            <TouchableOpacity
              onPress={() => {
                setShowAboutModal(false);
                onGetTickets();
              }}
              style={styles.getTicketCreamBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.getTicketCreamBtnText}>GET A TICKET  →</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ============================================================ */}
      {/* MODAL 6: GOING · 18                                          */}
      {/* ============================================================ */}
      <Modal
        visible={showGoingModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowGoingModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.sheetContainer}>
            <View style={styles.sheetHandle} />

            <View style={styles.sheetHeaderRow}>
              <Text style={styles.sheetTitleDisplay}>GOING : {attendeeCount}</Text>
              <TouchableOpacity
                onPress={() => setShowGoingModal(false)}
                style={styles.sheetCloseBtn}
                activeOpacity={0.7}
              >
                <Ionicons name="close" size={20} color={colors.black} />
              </TouchableOpacity>
            </View>

            <Text style={styles.sheetSubcopy}>{remainingSpots} spots left</Text>

            <View style={styles.avatarsGridContainer}>
              {attendeeColors.map((color, idx) => (
                <View
                  key={`dot-${idx}`}
                  style={[styles.attendeeDot, { backgroundColor: color }]}
                >
                  <Ionicons name="person" size={13} color="#FFFFFF" opacity={0.8} />
                </View>
              ))}
            </View>

            <View style={styles.privacyNoteBox}>
              <Ionicons name="lock-closed-outline" size={16} color={colors.black} style={{ marginRight: 8 }} />
              <Text style={styles.privacyNoteText}>
                Names show after you get a ticket. You'll see who's in your pace group.
              </Text>
            </View>

            <Text style={styles.goingFootnote}>
              Past guests describe Stride Collective as friendly, non-pretentious.
            </Text>

            <TouchableOpacity
              onPress={() => {
                setShowGoingModal(false);
                onGetTickets();
              }}
              style={styles.primaryBlackBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBlackBtnText}>GET A TICKET →</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  scrollContent: {
    paddingBottom: 20,
  },

  /* 1. Hero Artwork */
  heroWrapper: {
    width: '100%',
    backgroundColor: colors.black,
    position: 'relative',
  },
  heroTopBar: {
    position: 'absolute',
    top: 10,
    left: spacing.gutter,
    right: spacing.gutter,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 10,
  },
  heroTopRight: {
    flexDirection: 'row',
    gap: 10,
  },
  heroCircleBtn: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(28,28,30,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  heroBadgesRow: {
    position: 'absolute',
    bottom: 8,
    left: spacing.gutter,
    right: spacing.gutter,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  /* 2. Crew Identity & Headline */
  titleSection: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 14,
    paddingBottom: 10,
  },
  crewHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  crewInfoTouch: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  crewAvatarCircle: {
    width: 26,
    height: 26,
    borderRadius: radius.pill,
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  crewAvatarText: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: colors.black,
  },
  crewNameText: {
    fontFamily: fonts.text600,
    fontSize: 14,
    color: colors.cream,
    letterSpacing: 0.3,
  },
  followOrangeText: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: colors.orange,
    letterSpacing: 0.6,
  },
  headlineTitle: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 42,
    color: colors.cream,
    letterSpacing: 0.4,
  },

  /* 3. Cream Key Info Card */
  creamSummaryCard: {
    marginHorizontal: spacing.gutter,
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    paddingVertical: 4,
    marginBottom: 24,
  },
  cardInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: 14,
  },
  cardCircleIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardInfoMeta: {
    flex: 1,
  },
  cardMainTitle: {
    fontFamily: fonts.text700,
    fontSize: 14,
    color: colors.black,
  },
  cardSubtitle: {
    fontFamily: fonts.text500,
    fontSize: 11.5,
    color: '#746D5F',
    marginTop: 1,
  },
  cardDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
    marginHorizontal: 14,
  },

  /* Section Common */
  sectionBlock: {
    paddingHorizontal: spacing.gutter,
    marginBottom: 24,
  },
  sectionTitlePlain: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 26,
    color: colors.cream,
    letterSpacing: 0.4,
    marginBottom: 6,
  },
  twoColorSectionTitle: {
    fontFamily: fonts.display,
    fontSize: 26,
    lineHeight: 26,
    color: colors.cream,
    letterSpacing: 0.4,
    marginBottom: 6,
  },
  sectionSubtitle: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: colors.mutedOnBlack,
    marginBottom: 12,
  },
  bodyParagraph: {
    fontFamily: fonts.text400,
    fontSize: 14,
    lineHeight: 20,
    color: colors.mutedOnBlack,
  },
  readMoreTouch: {
    marginTop: 6,
  },
  readMoreOrangeText: {
    fontFamily: fonts.text600,
    fontSize: 13.5,
    color: colors.orange,
    textDecorationLine: 'underline',
  },

  /* 5. Pace Groups */
  paceCardsColumn: {
    gap: 10,
  },
  creamPaceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    paddingVertical: 12,
    paddingHorizontal: 14,
    overflow: 'hidden',
  },
  paceLeftAccent: {
    width: 6,
    height: 34,
    borderRadius: 3,
    marginRight: 12,
  },
  paceCardBody: {
    flex: 1,
  },
  paceCardTitle: {
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.black,
    letterSpacing: 0.4,
  },
  paceCardSubtitle: {
    fontFamily: fonts.text500,
    fontSize: 12,
    color: '#666666',
    marginTop: 1,
  },
  firstTimersBadge: {
    backgroundColor: colors.black,
    paddingHorizontal: 9,
    paddingVertical: 4.5,
    borderRadius: radius.pill,
  },
  firstTimersBadgeText: {
    fontFamily: fonts.display,
    fontSize: 9.5,
    color: colors.cream,
    letterSpacing: 0.5,
  },

  /* 6. Timeline Plan */
  timelineContainer: {
    paddingLeft: 4,
    gap: 0,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    minHeight: 46,
  },
  timelineTimeText: {
    width: 44,
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.orange,
    letterSpacing: 0.3,
  },
  timelineNodeCol: {
    width: 24,
    alignItems: 'center',
    marginRight: 8,
  },
  timelineNodeCircle: {
    width: 10,
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    marginTop: 4,
  },
  timelineDottedLine: {
    width: 1.5,
    flex: 1,
    minHeight: 28,
    backgroundColor: 'rgba(255,255,255,0.25)',
    marginVertical: 3,
  },
  timelineDescText: {
    flex: 1,
    fontFamily: fonts.text500,
    fontSize: 13.5,
    lineHeight: 18,
    color: colors.cream,
    marginTop: 1,
  },

  /* 7. Flash Album Banner */
  flashAlbumCard: {
    marginHorizontal: spacing.gutter,
    backgroundColor: '#0E1015',
    borderRadius: radius.card,
    borderWidth: 1.5,
    borderColor: '#333333',
    padding: 16,
    position: 'relative',
    marginBottom: 24,
  },
  flashSawtoothTop: {
    position: 'absolute',
    top: -14,
    right: 14,
  },
  flashAlbumContentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: 4,
  },
  flashAlbumCircleIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  flashAlbumTitle: {
    fontFamily: fonts.display,
    fontSize: 16,
    color: colors.cream,
    letterSpacing: 0.4,
    marginBottom: 4,
  },
  flashAlbumBody: {
    fontFamily: fonts.text400,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.mutedOnBlack,
  },

  /* 8. Past Events */
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  seeAllOrangeText: {
    fontFamily: fonts.display,
    fontSize: 13,
    color: colors.orange,
    letterSpacing: 0.5,
  },
  pastEventsGridRow: {
    flexDirection: 'row',
    gap: 10,
  },
  pastEventsBigCard: {
    flex: 1.3,
    height: 165,
    backgroundColor: '#121316',
    borderRadius: radius.card,
    overflow: 'hidden',
  },
  pastEventsRightCol: {
    flex: 0.8,
    gap: 9,
  },
  pastEventsSmallTile: {
    height: 78,
    backgroundColor: '#121316',
    borderRadius: radius.card,
    overflow: 'hidden',
  },
  plus43Container: {
    flex: 1,
    backgroundColor: '#1C1F28',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plus43Text: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: colors.cream,
    letterSpacing: 0.5,
  },

  /* 9. Backed By */
  sponsorsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  creamSponsorCard: {
    flex: 1,
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    padding: 12,
  },
  sponsorTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  sponsorLogoBox: {
    width: 26,
    height: 26,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  sponsorBrandName: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: colors.black,
    letterSpacing: 0.3,
  },
  sponsorPerkCopy: {
    fontFamily: fonts.text400,
    fontSize: 11.5,
    lineHeight: 15,
    color: '#666666',
  },

  /* 10. Meet Your Host */
  creamHostCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    padding: 16,
  },
  hostHeaderTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  hostAvatarSquare: {
    width: 44,
    height: 44,
    borderRadius: 6,
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  hostAvatarSquareText: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.black,
  },
  hostTitleCol: {
    flex: 1,
  },
  hostCrewHeading: {
    fontFamily: fonts.display,
    fontSize: 19,
    color: colors.black,
    letterSpacing: 0.3,
  },
  hostSubLeader: {
    fontFamily: fonts.text500,
    fontSize: 12,
    color: '#746D5F',
    marginTop: 1,
  },
  hostStatsRow: {
    flexDirection: 'row',
    gap: 20,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
    marginBottom: 12,
  },
  hostStatItem: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  hostStatNumber: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.black,
  },
  hostStatLabel: {
    fontFamily: fonts.text500,
    fontSize: 12,
    color: '#746D5F',
  },
  hostQuoteParagraph: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: colors.black,
    fontStyle: 'italic',
    marginBottom: 14,
  },
  hostButtonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  hostBlackPillBtn: {
    flex: 1,
    height: 42,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hostBlackPillBtnText: {
    fontFamily: fonts.display,
    fontSize: 12.5,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  hostOutlinePillBtn: {
    flex: 1,
    height: 42,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hostOutlinePillBtnText: {
    fontFamily: fonts.display,
    fontSize: 12.5,
    color: colors.black,
    letterSpacing: 0.5,
  },

  /* 11. Good To Know */
  creamGoodToKnowCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    paddingVertical: 4,
  },
  gtkRowItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  gtkCircleIcon: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  gtkItemHeading: {
    fontFamily: fonts.text700,
    fontSize: 13.5,
    color: colors.black,
  },
  gtkItemSubtext: {
    fontFamily: fonts.text400,
    fontSize: 12,
    color: '#746D5F',
    marginTop: 1,
  },
  gtkDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
    marginHorizontal: 14,
  },

  /* 12. Sticky Bottom Bar */
  stickyBottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.black,
    borderTopWidth: borders.ink,
    borderTopColor: '#24262E',
    paddingHorizontal: spacing.gutter,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 28 : 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceColumn: {
    flex: 1,
  },
  bottomBarPrice: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 28,
    color: colors.cream,
    letterSpacing: 0.3,
  },
  bottomBarSpotsLeft: {
    fontFamily: fonts.text400,
    fontSize: 11,
    color: colors.mutedOnBlack,
    marginTop: 2,
  },
  getTicketCreamBtn: {
    height: 46,
    paddingHorizontal: 22,
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  getTicketCreamBtnText: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: colors.black,
    letterSpacing: 0.6,
  },

  /* ============================================================ */
  /* MODAL / SHEET STYLES                                         */
  /* ============================================================ */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 36 : 24,
    maxHeight: SCREEN_HEIGHT * 0.88,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(0,0,0,0.2)',
    alignSelf: 'center',
    marginBottom: 12,
  },
  sheetHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.gutter,
    marginBottom: 4,
  },
  sheetTitleDisplay: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.black,
    letterSpacing: 0.4,
  },
  sheetCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(0,0,0,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetSubcopy: {
    fontFamily: fonts.text500,
    fontSize: 13,
    color: colors.labelOnCream,
    paddingHorizontal: spacing.gutter,
    marginBottom: 16,
  },

  /* Map Modal */
  mapGraphicBox: {
    width: '100%',
    height: 160,
    backgroundColor: '#E8F0F3',
    position: 'relative',
    marginVertical: 10,
  },
  mapLabelBadge: {
    position: 'absolute',
    bottom: 10,
    left: 16,
    backgroundColor: colors.black,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  mapLabelBadgeText: {
    fontFamily: fonts.text600,
    fontSize: 11,
    color: colors.cream,
  },
  whereVenueTitle: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.black,
    marginBottom: 4,
  },
  whereVenueSub: {
    fontFamily: fonts.text400,
    fontSize: 13.5,
    lineHeight: 18,
    color: colors.labelOnCream,
    marginBottom: 18,
  },
  primaryBlackBtn: {
    height: 48,
    backgroundColor: colors.black,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  primaryBlackBtnText: {
    fontFamily: fonts.display,
    fontSize: 13.5,
    color: colors.cream,
    letterSpacing: 0.6,
  },
  outlineBlackBtn: {
    height: 46,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  outlineBlackBtnText: {
    fontFamily: fonts.display,
    fontSize: 13,
    color: colors.black,
    letterSpacing: 0.5,
  },
  textLinkCenterBtn: {
    paddingVertical: 8,
    alignItems: 'center',
  },
  textLinkCenterBtnText: {
    fontFamily: fonts.text600,
    fontSize: 13.5,
    color: colors.black,
    textDecorationLine: 'underline',
  },

  /* Share Modal */
  shareEventPreviewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDE4CE',
    marginHorizontal: spacing.gutter,
    padding: 10,
    borderRadius: radius.card,
    marginBottom: 20,
    gap: 12,
  },
  shareEventPreviewThumb: {
    width: 44,
    height: 44,
    borderRadius: radius.miniPoster,
    backgroundColor: '#DCD3BE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareEventPreviewTitle: {
    fontFamily: fonts.display,
    fontSize: 15,
    color: colors.black,
  },
  shareEventPreviewSub: {
    fontFamily: fonts.text500,
    fontSize: 12,
    color: colors.labelOnCream,
  },
  shareOptionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.gutter,
    paddingBottom: 10,
  },
  shareCircleItem: {
    alignItems: 'center',
  },
  shareCircleIcon: {
    width: 52,
    height: 52,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  shareCircleLabel: {
    fontFamily: fonts.text500,
    fontSize: 11.5,
    color: colors.black,
  },

  /* Calendar Modal */
  calendarOptionsList: {
    marginHorizontal: spacing.gutter,
    backgroundColor: '#F3EADB',
    borderRadius: radius.card,
    paddingVertical: 4,
    marginBottom: 14,
  },
  calendarOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  calRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calRowText: {
    fontFamily: fonts.text600,
    fontSize: 14,
    color: colors.black,
  },

  /* Going Avatars Modal */
  avatarsGridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingHorizontal: spacing.gutter,
    marginBottom: 18,
    justifyContent: 'center',
  },
  attendeeDot: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  privacyNoteBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.gutter,
    backgroundColor: '#EDE4CE',
    padding: 12,
    borderRadius: radius.card,
    marginBottom: 10,
  },
  privacyNoteText: {
    flex: 1,
    fontFamily: fonts.text500,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.black,
  },
  goingFootnote: {
    fontFamily: fonts.text400,
    fontSize: 12,
    color: colors.labelOnCream,
    paddingHorizontal: spacing.gutter,
    textAlign: 'center',
    marginBottom: 16,
  },

  /* Full Screen Modals (Past Events & About) */
  fullModalContainer: {
    flex: 1,
    backgroundColor: colors.black,
  },
  fullModalTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.gutter,
    paddingTop: Platform.OS === 'ios' ? 48 : 16,
    paddingBottom: 12,
    gap: 14,
  },
  fullModalCrewHeader: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: colors.mutedOnBlack,
    letterSpacing: 0.5,
  },
  pastEventsScroll: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 40,
  },
  pastEventsTitle: {
    fontFamily: fonts.display,
    fontSize: 48,
    color: colors.cream,
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  pastEventsSubtitle: {
    fontFamily: fonts.text400,
    fontSize: 14,
    lineHeight: 20,
    color: colors.mutedOnBlack,
    marginBottom: 20,
  },
  pastGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  pastGridCard: {
    width: (SCREEN_WIDTH - spacing.gutter * 2 - 12) / 2,
    backgroundColor: '#121316',
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: '#24262E',
    padding: 10,
  },
  pastGridThumb: {
    width: '100%',
    height: 100,
    borderRadius: radius.miniPoster,
    backgroundColor: '#1C1E24',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  pastGridDate: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: colors.orange,
    marginBottom: 2,
  },
  pastGridEventTitle: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: colors.cream,
    marginBottom: 2,
  },
  pastGridMeta: {
    fontFamily: fonts.text400,
    fontSize: 11,
    color: colors.mutedOnBlack,
  },

  /* About Scroll Content */
  aboutScrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 110,
  },
  aboutHeaderTitle: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.5,
    marginBottom: 24,
  },
  aboutBlock: {
    marginBottom: 20,
  },
  aboutBlockHeading: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.orange,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  aboutBlockBody: {
    fontFamily: fonts.text400,
    fontSize: 14,
    lineHeight: 21,
    color: colors.cream,
  },
});
