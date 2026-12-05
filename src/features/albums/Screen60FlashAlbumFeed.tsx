import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Alert,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Circle, Path, Line, G } from 'react-native-svg';
import { SawtoothRibbonSticker } from '../../components/common/AltCrewGraphics';

import { Screen61PickPhotos } from './Screen61PickPhotos';
import { Screen62UploadSheet } from './Screen62UploadSheet';
import { Screen63PhotoViewer } from './Screen63PhotoViewer';
import { Screen64ShareStory } from './Screen64ShareStory';
import { Screen67AskToRemove } from './Screen67AskToRemove';
import { Screen68AlbumLocked } from './Screen68AlbumLocked';
import { Screen69AlbumClosed } from './Screen69AlbumClosed';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GRID_COLS = 3;
const GRID_GAP = 4;
const CELL_SIZE = (SCREEN_WIDTH - 32 - (GRID_COLS - 1) * GRID_GAP) / GRID_COLS;

export interface FeedItem {
  id: string;
  type: 'photo' | 'video';
  isMine?: boolean;
  uploader: string;
  timeAgo: string;
  duration?: string;
  bgType: 'runners' | 'pink_stick' | 'blue_mountain' | 'green_stick' | 'orange_trail' | 'runners_dark';
  hasJustInTag?: boolean;
  hasSpeechBubble?: boolean;
}

export interface Screen60FlashAlbumFeedProps {
  eventTitle?: string;
  onBack: () => void;
  onOpenMyTickets?: () => void;
  onFindNextEvent?: () => void;
}

/**
 * Screen 60: Flash Album (Main Feed)
 * Complete orchestrator for all Board 8 screens:
 * 60 (Feed), 61 (Picker), 62 (Uploading), 63 (Viewer), 63m (Own Photo),
 * 64 (Instagram), 66 (More Options), 66d (Delete), 67 (Ask to remove),
 * 68 (Locked), and 69 (Closed).
 */
export const Screen60FlashAlbumFeed: React.FC<Screen60FlashAlbumFeedProps> = ({
  eventTitle = 'SUNDAY SUNRISE 10K',
  onBack,
  onOpenMyTickets,
  onFindNextEvent,
}) => {
  const [filter, setFilter] = useState<'ALL' | 'MINE' | 'VIDEOS'>('ALL');
  const [secondsRemaining, setSecondsRemaining] = useState<number>(86082); // 23:54:42

  // Active Subscreen in Board 8
  const [activeScreen, setActiveScreen] = useState<
    | null
    | '61_pick_photos'
    | '62_upload_sheet'
    | '63_viewer_other'
    | '63m_viewer_mine'
    | '64_share_story'
    | '67_ask_to_remove'
    | '68_album_locked'
    | '69_album_closed'
  >(null);

  // Live countdown timer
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

  // Mock Feed Items matching Figma Screen 60 exactly
  const feedItems: FeedItem[] = [
    { id: '1', type: 'photo', uploader: 'Priya', timeAgo: '3m', bgType: 'green_stick', hasJustInTag: true },
    { id: '2', type: 'photo', uploader: 'Kabir', timeAgo: '8m', bgType: 'pink_stick' },
    { id: '3', type: 'photo', uploader: 'Arjun', timeAgo: '12m', bgType: 'runners' },
    { id: '4', type: 'video', duration: '0:12', uploader: 'Rohan', timeAgo: '15m', bgType: 'runners_dark' },
    { id: '5', type: 'photo', isMine: true, uploader: 'You', timeAgo: '18m', bgType: 'pink_stick', hasSpeechBubble: true },
    { id: '6', type: 'photo', uploader: 'Meera', timeAgo: '24m', bgType: 'runners' },
    { id: '7', type: 'photo', uploader: 'Nikhil', timeAgo: '30m', bgType: 'blue_mountain' },
    { id: '8', type: 'photo', uploader: 'Dev', timeAgo: '35m', bgType: 'runners_dark' },
    { id: '9', type: 'photo', uploader: 'Priya', timeAgo: '40m', bgType: 'runners' },
    { id: '10', type: 'photo', uploader: 'Kabir', timeAgo: '45m', bgType: 'pink_stick' },
    { id: '11', type: 'photo', isMine: true, uploader: 'You', timeAgo: '50m', bgType: 'green_stick' },
    { id: '12', type: 'photo', uploader: 'Arjun', timeAgo: '55m', bgType: 'orange_trail' },
    { id: '13', type: 'photo', uploader: 'Rohan', timeAgo: '1h', bgType: 'runners_dark' },
    { id: '14', type: 'photo', uploader: 'Meera', timeAgo: '1h', bgType: 'runners' },
    { id: '15', type: 'photo', isMine: true, uploader: 'You', timeAgo: '1h', bgType: 'green_stick' },
  ];

  const displayedItems = feedItems.filter((item) => {
    if (filter === 'MINE') return item.isMine;
    if (filter === 'VIDEOS') return item.type === 'video';
    return true;
  });

  // Direct render handlers for sub-screens
  if (activeScreen === '61_pick_photos') {
    return (
      <Screen61PickPhotos
        onBack={() => setActiveScreen(null)}
        onProceedToAdd={(selectedIds) => {
          setActiveScreen('62_upload_sheet');
        }}
      />
    );
  }

  if (activeScreen === '63_viewer_other') {
    return (
      <Screen63PhotoViewer
        isOwnPhoto={false}
        uploaderName="Priya"
        uploadTime="TODAY 07:42 AM"
        onClose={() => setActiveScreen(null)}
        onOpenInstagramShare={() => setActiveScreen('64_share_story')}
        onAskToRemove={() => setActiveScreen('67_ask_to_remove')}
      />
    );
  }

  if (activeScreen === '63m_viewer_mine') {
    return (
      <Screen63PhotoViewer
        isOwnPhoto={true}
        uploaderName="You"
        uploadTime="TODAY 07:55 AM"
        onClose={() => setActiveScreen(null)}
        onOpenInstagramShare={() => setActiveScreen('64_share_story')}
        onDeletePhoto={() => {
          setActiveScreen(null);
          Alert.alert('Deleted', 'Your photo was removed from the Flash Album.');
        }}
      />
    );
  }

  if (activeScreen === '64_share_story') {
    return (
      <Screen64ShareStory
        eventTitle={eventTitle}
        onBack={() => setActiveScreen(null)}
        onShareComplete={() => setActiveScreen(null)}
      />
    );
  }

  if (activeScreen === '67_ask_to_remove') {
    return (
      <Screen67AskToRemove
        uploaderName="Priya"
        uploadTime="14 min ago"
        onBack={() => setActiveScreen('63_viewer_other')}
        onRequestSubmitted={() => setActiveScreen(null)}
      />
    );
  }

  if (activeScreen === '68_album_locked') {
    return (
      <Screen68AlbumLocked
        eventTitle={eventTitle}
        onBack={() => setActiveScreen(null)}
        onShowTicket={() => {
          setActiveScreen(null);
          if (onOpenMyTickets) onOpenMyTickets();
        }}
      />
    );
  }

  if (activeScreen === '69_album_closed') {
    return (
      <Screen69AlbumClosed
        eventTitle={eventTitle}
        onBack={() => setActiveScreen(null)}
        onFindNextEvent={() => {
          setActiveScreen(null);
          if (onFindNextEvent) onFindNextEvent();
        }}
      />
    );
  }

  return (
    <View style={styles.container}>
      {/* Top Header Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={onBack}
          style={styles.circleBtn}
          activeOpacity={0.8}
          accessibilityLabel="Back"
        >
          <Ionicons name="chevron-back" size={20} color="#08090C" />
        </TouchableOpacity>

        <Text style={styles.eventTitleText} numberOfLines={1}>
          {eventTitle.toUpperCase()}
        </Text>

        <TouchableOpacity
          onPress={() => setActiveScreen('61_pick_photos')}
          style={styles.circleBtn}
          activeOpacity={0.8}
        >
          <Ionicons name="camera-outline" size={20} color="#08090C" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Headline Row: SC Badge + FLASH ALBUM + LIVE */}
        <View style={styles.headlineRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={styles.scBadge}>
              <Text style={styles.scBadgeText}>SC</Text>
            </View>
            <Text style={styles.headlineFlash}>FLASH </Text>
            <Text style={styles.headlineAlbum}>ALBUM</Text>
          </View>

          <View style={styles.liveBadgePill}>
            <View style={styles.liveBadgeDot} />
            <Text style={styles.liveBadgeText}>LIVE</Text>
          </View>
        </View>

        {/* Stats & Countdown Row */}
        <View style={styles.statsCountdownRow}>
          <Text style={styles.statsLeftText}>148 photos and videos · 31 people</Text>
          <View style={styles.countdownRightWrap}>
            <Text style={styles.closesInLabel}>CLOSES IN </Text>
            <Text style={styles.countdownDigits}>{formatCountdown(secondsRemaining)}</Text>
          </View>
        </View>

        {/* Filter Pills Switcher */}
        <View style={styles.filterPillsRow}>
          <TouchableOpacity
            onPress={() => setFilter('ALL')}
            style={[styles.filterPill, filter === 'ALL' && styles.filterPillOrange]}
            activeOpacity={0.85}
          >
            <Text style={[styles.filterPillText, filter === 'ALL' && styles.filterPillTextDark]}>
              ALL 148
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setFilter('MINE')}
            style={[styles.filterPill, filter === 'MINE' && styles.filterPillOrange]}
            activeOpacity={0.85}
          >
            <Text style={[styles.filterPillText, filter === 'MINE' && styles.filterPillTextDark]}>
              MINE 4
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setFilter('VIDEOS')}
            style={[styles.filterPill, filter === 'VIDEOS' && styles.filterPillOrange]}
            activeOpacity={0.85}
          >
            <Text style={[styles.filterPillText, filter === 'VIDEOS' && styles.filterPillTextDark]}>
              VIDEOS 26
            </Text>
          </TouchableOpacity>
        </View>

        {/* Live Alert Banner */}
        <View style={styles.alertBannerWrap}>
          <View style={styles.alertRibbonPosition}>
            <SawtoothRibbonSticker
              text="JUST IN 3M"
              color="#FF6B00"
              textColor="#08090C"
              width={76}
              height={20}
              fontSize={8}
              rotation="-3deg"
            />
          </View>

          <View style={styles.orangeAlertPill}>
            <View style={styles.alertDotDark} />
            <Text style={styles.alertBannerText} numberOfLines={1}>
              3 people have added photos since you joined
            </Text>
          </View>
        </View>

        {/* 3-Column Photo Feed Grid */}
        <View style={styles.photoGrid}>
          {displayedItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => {
                if (item.isMine) setActiveScreen('63m_viewer_mine');
                else setActiveScreen('63_viewer_other');
              }}
              activeOpacity={0.88}
              style={styles.gridCell}
            >
              <Svg width={CELL_SIZE} height={CELL_SIZE} viewBox="0 0 100 100">
                {item.bgType === 'pink_stick' && (
                  <>
                    <Rect width="100" height="100" fill="#FFA1B2" />
                    <Circle cx="38" cy="35" r="7" stroke="#08090C" strokeWidth="2.5" fill="none" />
                    <Line x1="38" y1="42" x2="38" y2="70" stroke="#08090C" strokeWidth="3" />
                    <Line x1="38" y1="70" x2="28" y2="90" stroke="#08090C" strokeWidth="3" />
                    <Line x1="38" y1="70" x2="48" y2="90" stroke="#08090C" strokeWidth="3" />

                    <Circle cx="68" cy="36" r="7" stroke="#08090C" strokeWidth="2.5" fill="none" />
                    <Path d="M62,32 L76,32" stroke="#08090C" strokeWidth="3" />
                    <Line x1="68" y1="43" x2="68" y2="72" stroke="#08090C" strokeWidth="3" />
                    <Line x1="68" y1="72" x2="60" y2="90" stroke="#08090C" strokeWidth="3" />
                    <Line x1="68" y1="72" x2="76" y2="90" stroke="#08090C" strokeWidth="3" />
                  </>
                )}

                {item.bgType === 'blue_mountain' && (
                  <>
                    <Rect width="100" height="100" fill="#2563EB" />
                    <Circle cx="50" cy="30" r="14" fill="#08090C" />
                    <Path d="M-10,75 L45,45 L75,65 L100,50 L110,100 L-10,100 Z" fill="#FFF2DC" />
                  </>
                )}

                {item.bgType === 'green_stick' && (
                  <>
                    <Rect width="100" height="100" fill="#22C55E" />
                    <Circle cx="50" cy="50" r="18" stroke="#08090C" strokeWidth="3" fill="none" />
                  </>
                )}

                {item.bgType === 'orange_trail' && (
                  <>
                    <Rect width="100" height="100" fill="#D97706" />
                    <Path d="M0,70 L50,45 L100,70 L100,100 L0,100 Z" fill="#08090C" />
                  </>
                )}

                {(item.bgType === 'runners' || item.bgType === 'runners_dark') && (
                  <>
                    <Rect width="100" height="100" fill="#181920" />
                    <Circle cx="70" cy="30" r="14" fill="#FFF2DC" opacity="0.8" />
                    <Path d="M0,64 Q50,54 100,64 L100,100 L0,100 Z" fill="#08090C" />
                    <Circle cx="44" cy="54" r="3.5" fill="#FFF" />
                    <Path d="M43,58 L46,68 L50,76" stroke="#FFF" strokeWidth="1.8" />
                  </>
                )}
              </Svg>

              {/* Video Duration Badge */}
              {item.duration && (
                <View style={styles.durationBadge}>
                  <Text style={styles.durationBadgeText}>▶ {item.duration}</Text>
                </View>
              )}

              {/* Speech Bubble Tag */}
              {item.hasSpeechBubble && (
                <View style={styles.speechBubble}>
                  <Text style={styles.speechBubbleText}>Priya 10m</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Board 8 Screens Interactive Jumper Strip */}
        <View style={styles.board8NavSection}>
          <Text style={styles.board8NavTitle}>8 · FLASH ALBUM (ALL BOARD SCREENS)</Text>
          <View style={styles.board8PillsWrap}>
            <TouchableOpacity
              onPress={() => setActiveScreen(null)}
              style={[styles.boardPill, activeScreen === null && styles.boardPillActive]}
            >
              <Text style={styles.boardPillText}>60 · Feed</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveScreen('61_pick_photos')}
              style={styles.boardPill}
            >
              <Text style={styles.boardPillText}>61 · Pick Photos</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveScreen('62_upload_sheet')}
              style={styles.boardPill}
            >
              <Text style={styles.boardPillText}>62 · Upload Sheet</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveScreen('63_viewer_other')}
              style={styles.boardPill}
            >
              <Text style={styles.boardPillText}>63 · Someone's Photo</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveScreen('63m_viewer_mine')}
              style={styles.boardPill}
            >
              <Text style={styles.boardPillText}>63m · Your Photo</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveScreen('64_share_story')}
              style={styles.boardPill}
            >
              <Text style={styles.boardPillText}>64 · Share to Story</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveScreen('67_ask_to_remove')}
              style={styles.boardPill}
            >
              <Text style={styles.boardPillText}>67 · Ask to Remove</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveScreen('68_album_locked')}
              style={styles.boardPill}
            >
              <Text style={styles.boardPillText}>68 · Album Locked</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveScreen('69_album_closed')}
              style={styles.boardPill}
            >
              <Text style={styles.boardPillText}>69 · Album Closed</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Floating Action Button: + ADD */}
      <TouchableOpacity
        onPress={() => setActiveScreen('61_pick_photos')}
        style={styles.floatingAddBtn}
        activeOpacity={0.88}
      >
        <Ionicons name="add" size={20} color="#08090C" style={{ marginRight: 4 }} />
        <Text style={styles.floatingAddBtnText}>ADD</Text>
      </TouchableOpacity>

      {/* Screen 62 Upload Sheet Modal */}
      <Modal
        visible={activeScreen === '62_upload_sheet'}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setActiveScreen(null)}
      >
        <Screen62UploadSheet
          onClose={() => setActiveScreen(null)}
          onBackToAlbum={() => setActiveScreen(null)}
        />
      </Modal>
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
    paddingBottom: 8,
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
  eventTitleText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 14,
    color: '#FFF2DC',
    letterSpacing: 0.6,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 90,
  },

  // Headline
  headlineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  scBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#FF6B00',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  scBadgeText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 10.5,
    color: '#08090C',
  },
  headlineFlash: {
    fontFamily: 'Anton_400Regular',
    fontSize: 34,
    color: '#FFF2DC',
    letterSpacing: 0.4,
  },
  headlineAlbum: {
    fontFamily: 'Anton_400Regular',
    fontSize: 34,
    color: '#FF6B00',
    letterSpacing: 0.4,
  },
  liveBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161820',
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#262936',
  },
  liveBadgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#22C55E',
    marginRight: 5,
  },
  liveBadgeText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 9.5,
    color: '#FFF2DC',
    letterSpacing: 0.4,
  },

  // Stats & Countdown
  statsCountdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statsLeftText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10.5,
    color: '#8E8E93',
  },
  countdownRightWrap: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  closesInLabel: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 9,
    color: '#71717A',
    letterSpacing: 0.4,
  },
  countdownDigits: {
    fontFamily: 'Anton_400Regular',
    fontSize: 14,
    color: '#FFF2DC',
    letterSpacing: 0.6,
  },

  // Filter Pills
  filterPillsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#FFF2DC',
  },
  filterPillOrange: {
    backgroundColor: '#FF6B00',
  },
  filterPillText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 11,
    color: '#08090C',
    letterSpacing: 0.4,
  },
  filterPillTextDark: {
    color: '#08090C',
  },

  // Alert Banner
  alertBannerWrap: {
    position: 'relative',
    marginBottom: 12,
    marginTop: 4,
  },
  alertRibbonPosition: {
    position: 'absolute',
    top: -10,
    left: 2,
    zIndex: 2,
  },
  orangeAlertPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B00',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
    paddingLeft: 78,
  },
  alertDotDark: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#08090C',
    marginRight: 6,
  },
  alertBannerText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10.5,
    color: '#08090C',
    flex: 1,
  },

  // Grid
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GRID_GAP,
  },
  gridCell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#161820',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    backgroundColor: 'rgba(8, 9, 12, 0.75)',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
  },
  durationBadgeText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 8.5,
    color: '#FFF2DC',
  },
  speechBubble: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: '#FFF2DC',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  speechBubbleText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 8,
    color: '#08090C',
  },

  // Floating Action Button
  floatingAddBtn: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B00',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  floatingAddBtnText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 14,
    color: '#08090C',
    letterSpacing: 0.6,
  },

  // Board 8 Shortcuts Strip
  board8NavSection: {
    marginTop: 28,
    padding: 14,
    backgroundColor: '#0F1014',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1E2028',
  },
  board8NavTitle: {
    fontFamily: 'Anton_400Regular',
    fontSize: 13,
    color: '#FF6B00',
    letterSpacing: 0.6,
    marginBottom: 10,
  },
  board8PillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  boardPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: '#1A1C24',
    borderWidth: 1,
    borderColor: '#2A2D3A',
  },
  boardPillActive: {
    backgroundColor: '#FFF2DC',
    borderColor: '#FFF2DC',
  },
  boardPillText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10,
    color: '#FFF2DC',
  },
});
