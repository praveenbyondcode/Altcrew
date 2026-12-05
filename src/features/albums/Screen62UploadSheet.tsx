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
import Svg, { Rect, Circle, Path } from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface UploadItem {
  id: string;
  type: 'photo' | 'video';
  size: string;
  duration?: string;
  status: 'uploading' | 'completed' | 'failed';
  progress: number;
}

export interface Screen62UploadSheetProps {
  onClose: () => void;
  onBackToAlbum: () => void;
}

/**
 * Screen 62: Uploading Sheet (Adding 4)
 * Real-time progress monitor for media uploads with retry handling for network drops.
 */
export const Screen62UploadSheet: React.FC<Screen62UploadSheetProps> = ({
  onClose,
  onBackToAlbum,
}) => {
  const [items, setItems] = useState<UploadItem[]>([
    { id: '1', type: 'photo', size: '2.3 MB', status: 'completed', progress: 1.0 },
    { id: '2', type: 'photo', size: '3.4 MB', status: 'completed', progress: 1.0 },
    { id: '3', type: 'photo', size: '4.1 MB', status: 'completed', progress: 1.0 },
    { id: '4', type: 'video', size: '12.8 MB', duration: '0:18', status: 'failed', progress: 0.42 },
  ]);

  const handleRetryItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'completed', progress: 1.0 } : item
      )
    );
  };

  return (
    <View style={styles.sheetOverlay}>
      <View style={styles.sheetContainer}>
        {/* Top Handle */}
        <View style={styles.sheetHandle} />

        {/* Header: ADDING 4 + Close X */}
        <View style={styles.headerRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.headerBlack}>ADDING </Text>
            <Text style={styles.headerOrange}>{items.length}</Text>
          </View>

          <TouchableOpacity
            onPress={onClose}
            style={styles.closeBtn}
            activeOpacity={0.8}
            accessibilityLabel="Close"
          >
            <Ionicons name="close" size={18} color="#FFF2DC" />
          </TouchableOpacity>
        </View>

        {/* Upload Items List */}
        <ScrollView
          style={styles.itemsList}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {items.map((item, index) => {
            const isFailed = item.status === 'failed';
            return (
              <View key={item.id} style={styles.uploadRow}>
                {/* Thumbnail */}
                <View style={styles.thumbBox}>
                  <Svg width="100%" height="100%" viewBox="0 0 46 46">
                    <Rect width="46" height="46" fill={index === 2 ? '#FFA1B2' : '#1A1C24'} rx="6" />
                    {index === 2 ? (
                      <Circle cx="23" cy="23" r="8" stroke="#08090C" strokeWidth="2" fill="none" />
                    ) : (
                      <>
                        <Circle cx="34" cy="14" r="6" fill="#FFF2DC" opacity="0.8" />
                        <Path d="M0,32 Q23,24 46,32 L46,46 L0,46 Z" fill="#08090C" />
                      </>
                    )}
                  </Svg>
                </View>

                {/* Details & Progress Bar */}
                <View style={styles.rowDetails}>
                  <View style={styles.rowTopInfo}>
                    <Text style={[styles.itemTypeTitle, isFailed && styles.itemFailedTitle]}>
                      {item.type === 'video'
                        ? `Video (${item.duration}) · Failed`
                        : 'Photo'}
                    </Text>
                    {!isFailed && <Text style={styles.itemSizeText}>{item.size}</Text>}
                  </View>

                  {isFailed ? (
                    <Text style={styles.failedSubText}>
                      Uploading failed. Check connection.
                    </Text>
                  ) : (
                    /* Orange Progress Bar */
                    <View style={styles.progressBarTrack}>
                      <View
                        style={[
                          styles.progressBarFill,
                          { width: `${Math.round(item.progress * 100)}%` },
                        ]}
                      />
                    </View>
                  )}
                </View>

                {/* Retry Button if Failed */}
                {isFailed && (
                  <TouchableOpacity
                    onPress={() => handleRetryItem(item.id)}
                    style={styles.retryBtn}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="refresh" size={13} color="#FF6B00" style={{ marginRight: 4 }} />
                    <Text style={styles.retryBtnText}>RETRY</Text>
                  </TouchableOpacity>
                )}
              </View>
            );
          })}
        </ScrollView>

        {/* Keep Screen Open Note */}
        <Text style={styles.disclaimerNote}>
          Keep this screen open while photos upload. It's fast on Wi-Fi and safe on cellular data.
        </Text>

        {/* Button: BACK TO THE ALBUM */}
        <TouchableOpacity
          onPress={onBackToAlbum}
          style={styles.backToAlbumBtn}
          activeOpacity={0.88}
        >
          <Text style={styles.backToAlbumBtnText}>BACK TO THE ALBUM</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sheetOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.72)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: '#FFF2DC',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 36,
    maxHeight: '82%',
  },
  sheetHandle: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D1C7B7',
    alignSelf: 'center',
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerBlack: {
    fontFamily: 'Anton_400Regular',
    fontSize: 24,
    color: '#08090C',
    letterSpacing: 0.4,
  },
  headerOrange: {
    fontFamily: 'Anton_400Regular',
    fontSize: 24,
    color: '#FF6B00',
    letterSpacing: 0.4,
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#08090C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemsList: {
    marginBottom: 16,
  },
  uploadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E8DEC9',
  },
  thumbBox: {
    width: 44,
    height: 44,
    borderRadius: 6,
    overflow: 'hidden',
    marginRight: 12,
  },
  rowDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  rowTopInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  itemTypeTitle: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 13,
    color: '#08090C',
  },
  itemFailedTitle: {
    color: '#EF4444',
  },
  itemSizeText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10.5,
    color: '#777777',
  },
  failedSubText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10.5,
    color: '#777777',
  },
  progressBarTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E4D9C5',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#FF6B00',
    borderRadius: 2,
  },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#08090C',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    marginLeft: 10,
  },
  retryBtnText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 10,
    color: '#FFF2DC',
    letterSpacing: 0.4,
  },
  disclaimerNote: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11,
    color: '#777777',
    lineHeight: 15,
    textAlign: 'center',
    marginBottom: 18,
    paddingHorizontal: 12,
  },
  backToAlbumBtn: {
    width: '100%',
    height: 50,
    backgroundColor: '#08090C',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backToAlbumBtnText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 14,
    color: '#FFF2DC',
    letterSpacing: 0.6,
  },
});
