import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, radius } from '../../theme/headliner';

export interface FlashAlbumRemovalRequest {
  id: string;
  photoId: string;
  photoUri: string;
  reason: string;
  addedBy: string;
  addedAtLabel: string;
}

export interface HostFlashAlbumRemovalRequestsScreenProps {
  requests: FlashAlbumRemovalRequest[];
  onBack: () => void;
  onRemovePhoto: (request: FlashAlbumRemovalRequest) => void;
  onKeepPhoto: (request: FlashAlbumRemovalRequest) => void;
}

export const HostFlashAlbumRemovalRequestsScreen: React.FC<
  HostFlashAlbumRemovalRequestsScreenProps
> = ({ requests, onBack, onRemovePhoto, onKeepPhoto }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>

        {/* ── Back button row ── */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.backBtn}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={22} color={colors.black} />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* ── Headline: REMOVAL (orange) / REQUESTS (cream) ── */}
          <Text style={styles.titleOrange}>REMOVAL</Text>
          <Text style={styles.titleCream}>REQUESTS</Text>

          {/* ── Description ── */}
          <Text style={styles.description}>
            Guests can&apos;t remove other people&apos;s photos. You can.{'\n'}The person who asked stays anonymous.
          </Text>

          {/* ── Request cards ── */}
          {requests.map(request => (
            <View key={request.id} style={styles.requestCard}>
              {/* Photo thumbnail + reason */}
              <View style={styles.cardTopRow}>
                <Image source={{ uri: request.photoUri }} style={styles.thumb} />
                <View style={styles.reasonCol}>
                  <Text style={styles.reasonText}>&ldquo;{request.reason}&rdquo;</Text>
                  <Text style={styles.metaText}>
                    Added by {request.addedBy} · {request.addedAtLabel}
                  </Text>
                </View>
              </View>

              {/* Action buttons: REMOVE PHOTO | KEEP IT */}
              <View style={styles.actionsRow}>
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => onRemovePhoto(request)}
                  activeOpacity={0.85}
                  accessibilityRole="button"
                  accessibilityLabel="Remove photo"
                >
                  <Text style={styles.removeBtnText}>REMOVE PHOTO</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.keepBtn}
                  onPress={() => onKeepPhoto(request)}
                  activeOpacity={0.85}
                  accessibilityRole="button"
                  accessibilityLabel="Keep photo"
                >
                  <Text style={styles.keepBtnText}>KEEP IT</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

          {requests.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No open removal requests right now.</Text>
            </View>
          )}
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
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },

  /* ── Back button ── */
  headerRow: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 8,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* ── Scroll ── */
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 40,
  },

  /* ── Headline ── */
  titleOrange: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 44,
    lineHeight: 46,
    color: colors.orange,
    letterSpacing: 0.3,
    textTransform: 'uppercase' as const,
  },
  titleCream: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 44,
    lineHeight: 46,
    color: colors.cream,
    letterSpacing: 0.3,
    textTransform: 'uppercase' as const,
    marginBottom: 14,
  },

  /* ── Description ── */
  description: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14,
    lineHeight: 21,
    color: '#A8A29E',
    marginBottom: 28,
  },

  /* ── Request card (cream bg, 2px black border) ── */
  requestCard: {
    backgroundColor: colors.cream,
    borderRadius: 22,
    padding: 16,
    borderWidth: 2,
    borderColor: colors.black,
    marginBottom: 14,
  },
  cardTopRow: {
    flexDirection: 'row',
    marginBottom: 14,
    gap: 12,
  },
  thumb: {
    width: 72,
    height: 72,
    borderRadius: radius.card,
    backgroundColor: '#E5E5E5',
  },
  reasonCol: {
    flex: 1,
    justifyContent: 'center',
  },
  reasonText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14,
    lineHeight: 20,
    color: colors.black,
    fontWeight: '700',
    marginBottom: 6,
  },
  metaText: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 12,
    lineHeight: 17,
    color: '#746D5F',
  },

  /* ── Action buttons ── */
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  removeBtn: {
    flex: 1,
    backgroundColor: colors.red,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.black,
  },
  removeBtnText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 15,
    color: colors.cream,
    letterSpacing: 0.3,
  },
  keepBtn: {
    flex: 1,
    backgroundColor: colors.cream,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.black,
  },
  keepBtnText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 15,
    color: colors.black,
    letterSpacing: 0.3,
  },

  /* ── Empty state ── */
  emptyState: {
    paddingTop: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14,
    color: '#8A8A8E',
    textAlign: 'center',
  },
});

export default HostFlashAlbumRemovalRequestsScreen;
