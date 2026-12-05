import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  Pressable,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, radius } from '../../theme/headliner';
import { albumService } from '../../services/albumService';
import { AlbumPhoto } from '../../types';
import { FlashAlbumRemovalRequest } from './HostFlashAlbumRemovalRequestsScreen';

const GRID_GAP = 6;
const COLS = 3;
const screenWidth = Dimensions.get('window').width;
const gridPad = spacing.gutter * 2;
const cellSize = Math.floor(
  (Math.min(screenWidth, 460) - gridPad - GRID_GAP * (COLS - 1)) / COLS
);

/* ── Demo data ── */
const DEMO_PHOTOS: AlbumPhoto[] = [
  {
    id: 'demo_1', eventId: 'demo', uploaderId: 'u1', uploaderName: 'Priya',
    uri: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=400',
    timestamp: new Date().toISOString(), uploadStatus: 'completed',
  },
  {
    id: 'demo_2', eventId: 'demo', uploaderId: 'u2', uploaderName: 'Alex',
    uri: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50c?w=400',
    timestamp: new Date().toISOString(), uploadStatus: 'completed',
  },
  {
    id: 'demo_3', eventId: 'demo', uploaderId: 'u3', uploaderName: 'Sam',
    uri: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400',
    timestamp: new Date().toISOString(), uploadStatus: 'completed',
  },
  {
    id: 'demo_4', eventId: 'demo', uploaderId: 'u4', uploaderName: 'Jordan',
    uri: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400',
    timestamp: new Date().toISOString(), uploadStatus: 'completed',
  },
  {
    id: 'demo_5', eventId: 'demo', uploaderId: 'u5', uploaderName: 'Riya',
    uri: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400',
    timestamp: new Date().toISOString(), uploadStatus: 'completed',
  },
  {
    id: 'demo_6', eventId: 'demo', uploaderId: 'u6', uploaderName: 'Chris',
    uri: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400',
    timestamp: new Date().toISOString(), uploadStatus: 'completed',
  },
];

export const DEFAULT_FLASH_REMOVAL_REQUESTS: FlashAlbumRemovalRequest[] = [
  {
    id: 'req_1',
    photoId: 'demo_1',
    photoUri: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=400',
    reason: "I'm in the background, would rather not be up.",
    addedBy: 'Priya',
    addedAtLabel: 'Subtotal 7.00 AM',
  },
  {
    id: 'req_2',
    photoId: 'demo_5',
    photoUri: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400',
    reason: 'Could you take this one down? Thanks!',
    addedBy: 'Guest',
    addedAtLabel: 'Subtotal 7.15 AM',
  },
];

function formatCountdown(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [h, m, s].map(n => String(n).padStart(2, '0')).join(':');
}

export interface HostFlashAlbumScreenProps {
  eventId?: string;
  eventName?: string;
  checkedInCount?: number;
  removalRequests?: FlashAlbumRemovalRequest[];
  onBack: () => void;
  onOpenRemovalRequests: () => void;
  onRemovalRequestsChange?: (requests: FlashAlbumRemovalRequest[]) => void;
}

export const HostFlashAlbumScreen: React.FC<HostFlashAlbumScreenProps> = ({
  eventId = '',
  eventName = 'SUNRISE BIKE TREK',
  checkedInCount = 20,
  removalRequests: removalRequestsProp,
  onBack,
  onOpenRemovalRequests,
  onRemovalRequestsChange,
}) => {
  const [photos, setPhotos] = useState<AlbumPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(21 * 3600 + 60 + 49);
  const [localRequests, setLocalRequests] = useState<FlashAlbumRemovalRequest[]>(
    removalRequestsProp ?? DEFAULT_FLASH_REMOVAL_REQUESTS
  );
  const [deleteTarget, setDeleteTarget] = useState<AlbumPhoto | null>(null);

  const removalRequests = removalRequestsProp ?? localRequests;
  const pendingPhotoIds = useMemo(
    () => new Set(removalRequests.map(r => r.photoId)),
    [removalRequests]
  );

  const loadPhotos = useCallback(async () => {
    setLoading(true);
    try {
      const fetched = eventId ? await albumService.getPhotos(eventId) : [];
      setPhotos(
        fetched.length > 0
          ? fetched
          : DEMO_PHOTOS.map(p => ({ ...p, eventId: eventId || 'demo' }))
      );
    } finally {
      setLoading(false);
    }
  }, [eventId]);

  useEffect(() => { loadPhotos(); }, [loadPhotos]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const updateRequests = (next: FlashAlbumRemovalRequest[]) => {
    if (onRemovalRequestsChange) onRemovalRequestsChange(next);
    else setLocalRequests(next);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    await albumService.deletePhoto(deleteTarget.id, eventId);
    setPhotos(prev => prev.filter(p => p.id !== deleteTarget.id));
    updateRequests(removalRequests.filter(r => r.photoId !== deleteTarget.id));
    setDeleteTarget(null);
  };

  const openCount = removalRequests.length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>

        {/* ── Top bar: back button + event name ── */}
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.backBtn}
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={22} color={colors.black} />
          </TouchableOpacity>
          <Text style={styles.eventNameHeader} numberOfLines={1}>
            {eventName}
          </Text>
          <View style={styles.topBarSpacer} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* ── Title row: FLASH ALBUM (orange) + countdown ── */}
          <View style={styles.titleRow}>
            <Text style={styles.flashTitle}>FLASH ALBUM</Text>
            <Text style={styles.countdown}>{formatCountdown(secondsLeft)}</Text>
          </View>

          {/* ── Photo count + checked-in line ── */}
          <Text style={styles.footerCaption}>
            {photos.length} photos and videos · {checkedInCount} checked-in. Tap any to remove.
          </Text>

          {/* ── Removal requests banner (orange pill) ── */}
          {openCount > 0 && (
            <TouchableOpacity
              style={styles.removalBanner}
              onPress={onOpenRemovalRequests}
              activeOpacity={0.85}
            >
              <View style={styles.removalBannerContent}>
                <View>
                  <Text style={styles.removalBannerTitle}>
                    {openCount} Removal request{openCount === 1 ? '' : 's'}
                  </Text>
                  <Text style={styles.removalBannerSub}>
                    Guest asked you to take these down
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.black} />
              </View>
            </TouchableOpacity>
          )}

          {/* ── Photo grid ── */}
          {loading ? (
            <ActivityIndicator color={colors.orange} style={{ marginVertical: 40 }} />
          ) : (
            <View style={styles.grid}>
              {photos.map(photo => {
                const flagged = pendingPhotoIds.has(photo.id);
                return (
                  <TouchableOpacity
                    key={photo.id}
                    style={styles.gridCell}
                    activeOpacity={0.9}
                    onPress={() => setDeleteTarget(photo)}
                  >
                    <Image source={{ uri: photo.uri }} style={styles.gridImage} />
                    {flagged && (
                      <View style={styles.flaggedOverlay}>
                        <Text style={styles.flaggedText}>ASKED TO{'\n'}REMOVE</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </ScrollView>
      </View>

      {/* ── Screen 59c: Delete confirmation modal sheet ── */}
      <Modal
        visible={deleteTarget != null}
        transparent
        animationType="slide"
        onRequestClose={() => setDeleteTarget(null)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setDeleteTarget(null)}>
          <Pressable style={styles.modalSheet} onPress={e => e.stopPropagation()}>
            {/* X close button */}
            <TouchableOpacity
              style={styles.modalCloseBtn}
              onPress={() => setDeleteTarget(null)}
              accessibilityLabel="Close"
            >
              <Ionicons name="close" size={20} color={colors.black} />
            </TouchableOpacity>

            {/* Title: DELETE PRIYA'S PHOTO? */}
            <Text style={styles.modalTitle}>
              DELETE {(deleteTarget?.uploaderName ?? 'GUEST').toUpperCase()}&apos;S{'\n'}PHOTO?
            </Text>

            {/* Body text */}
            <Text style={styles.modalBody}>
              As the host you can remove any photo, whoever added it.{' '}
              {deleteTarget?.uploaderName || 'They'} gets told it was taken down. People who saved it keep their copy.
            </Text>

            {/* DELETE FOR EVERYONE — red */}
            <TouchableOpacity
              style={styles.deleteEveryoneBtn}
              onPress={confirmDelete}
              activeOpacity={0.85}
            >
              <Text style={styles.deleteEveryoneText}>DELETE FOR EVERYONE</Text>
            </TouchableOpacity>

            {/* Keep it — cream outline */}
            <TouchableOpacity
              style={styles.keepModalBtn}
              onPress={() => setDeleteTarget(null)}
              activeOpacity={0.85}
            >
              <Text style={styles.keepModalText}>Keep it</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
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
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },

  /* ── Top bar ── */
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.gutter,
    paddingTop: 10,
    paddingBottom: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventNameHeader: {
    flex: 1,
    fontFamily: typography.chip.fontFamily,
    fontSize: 13,
    color: colors.cream,
    textAlign: 'center',
    letterSpacing: 0.8,
    marginHorizontal: 8,
    textTransform: 'uppercase',
  },
  topBarSpacer: { width: 40 },

  /* ── Scroll ── */
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 32,
  },

  /* ── Title row: FLASH ALBUM + countdown ── */
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  flashTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 32,
    lineHeight: 34,
    color: colors.orange,
    letterSpacing: 0.4,
  },
  countdown: {
    fontFamily: typography.body.fontFamily,
    fontSize: 15,
    color: colors.cream,
    letterSpacing: 1.2,
    fontWeight: '700',
  },

  /* ── Caption ── */
  footerCaption: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 12,
    color: '#8A8A8E',
    marginBottom: 14,
  },

  /* ── Removal requests banner ── */
  removalBanner: {
    backgroundColor: colors.orange,
    borderRadius: radius.card,
    padding: 16,
    marginBottom: 14,
    borderWidth: 2,
    borderColor: colors.black,
  },
  removalBannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  removalBannerTitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 15,
    color: colors.black,
    fontWeight: '700',
    marginBottom: 3,
  },
  removalBannerSub: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13,
    color: colors.black,
    opacity: 0.82,
  },

  /* ── Photo grid ── */
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GRID_GAP,
  },
  gridCell: {
    width: cellSize,
    height: cellSize,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#1E1E1E',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  flaggedOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(242, 107, 29, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  flaggedText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 10,
    lineHeight: 12,
    color: colors.cream,
    textAlign: 'center',
    letterSpacing: 0.4,
  },

  /* ── Modal / Sheet (59c) ── */
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 36,
    borderWidth: 2,
    borderColor: colors.black,
  },
  modalCloseBtn: {
    alignSelf: 'flex-end',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E8E0D0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  modalTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 28,
    lineHeight: 30,
    color: colors.black,
    marginBottom: 12,
  },
  modalBody: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14,
    lineHeight: 21,
    color: '#44403C',
    marginBottom: 24,
  },
  deleteEveryoneBtn: {
    backgroundColor: colors.red,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.black,
    marginBottom: 10,
  },
  deleteEveryoneText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 18,
    color: colors.cream,
    letterSpacing: 0.4,
  },
  keepModalBtn: {
    backgroundColor: colors.cream,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.black,
  },
  keepModalText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 17,
    color: colors.black,
    fontWeight: '600',
  },
});

export default HostFlashAlbumScreen;
