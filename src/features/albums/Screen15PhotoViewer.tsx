import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Screen15PhotoViewerProps {
  onClose: () => void;
  photoIndex?: number;
  totalPhotos?: number;
  photoUri?: string;
  uploaderName?: string;
  uploadTime?: string;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const Screen15PhotoViewer: React.FC<Screen15PhotoViewerProps> = ({
  onClose,
  photoUri,
  uploaderName = 'COMMUNITY ATHLETE',
  uploadTime = 'Recent',
}) => {
  const [isRemoved, setIsRemoved] = useState(false);

  const handleShare = () => {
    Alert.alert('Share Photo', 'Link copied to clipboard! Ready to share with your crew.');
  };

  const handleDownload = () => {
    Alert.alert('Download', 'Photo saved to your camera roll in full resolution.');
  };

  const handleRemove = () => {
    setIsRemoved(true);
    Alert.alert(
      'Privacy Request',
      'Photo has been unlinked and removed from the public album.',
      [{ text: 'OK', onPress: onClose }]
    );
  };

  return (
    <View style={styles.container}>
      {/* Full-bleed Halftone Background Photo (High-Resolution HD) */}
      <Image
        source={{
          uri: photoUri || 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?w=600',
        }}
        style={styles.fullPhoto}
        resizeMode="cover"
      />

      {/* Floating Top Header: Close Button + Uploader Info */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={onClose}
          style={styles.closeBtn}
          activeOpacity={0.8}
        >
          <Ionicons name="close" size={20} color="#08090C" />
        </TouchableOpacity>

        <View style={styles.uploaderInfo}>
          <Text style={styles.uploaderName}>{uploaderName.toUpperCase()}</Text>
          <Text style={styles.uploadTime}>{uploadTime}</Text>
        </View>
      </View>

      {/* Floating Bottom Bar: Cream Capsule with Share, Download, and Pink Remove Pill */}
      <View style={styles.bottomBarContainer}>
        <View style={styles.capsuleBar}>
          {/* Share Button */}
          <TouchableOpacity
            onPress={handleShare}
            style={styles.iconCircleBtn}
            activeOpacity={0.75}
          >
            <Ionicons name="share-outline" size={20} color="#FFFFFF" />
          </TouchableOpacity>

          {/* Download Button */}
          <TouchableOpacity
            onPress={handleDownload}
            style={styles.iconCircleBtn}
            activeOpacity={0.75}
          >
            <Ionicons name="download-outline" size={20} color="#FFFFFF" />
          </TouchableOpacity>

          {/* Pink 'THAT'S ME, REMOVE' Pill Button */}
          <TouchableOpacity
            onPress={handleRemove}
            style={[styles.removePinkPill, isRemoved && styles.removePinkPillDone]}
            activeOpacity={0.85}
          >
            <Text style={styles.removePinkText}>
              {isRemoved ? 'REMOVED' : 'THAT’S ME, REMOVE'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  fullPhoto: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  topBar: {
    position: 'absolute',
    top: 14,
    left: 14,
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    zIndex: 10,
  },
  closeBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFF2DC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploaderInfo: {
    justifyContent: 'center',
  },
  uploaderName: {
    fontSize: 16,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.5,
    fontFamily: 'sans-serif-condensed',
  },
  uploadTime: {
    fontSize: 11,
    color: '#FDBA74',
    fontWeight: '700',
    marginTop: 1,
  },
  bottomBarContainer: {
    position: 'absolute',
    bottom: 18,
    left: 12,
    right: 12,
    zIndex: 10,
  },
  capsuleBar: {
    backgroundColor: '#FFF2DC',
    borderRadius: 30,
    padding: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconCircleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removePinkPill: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F7A3B7',
    borderWidth: 1.5,
    borderColor: '#08090C',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  removePinkPillDone: {
    backgroundColor: '#E5E7EB',
  },
  removePinkText: {
    fontSize: 14,
    fontWeight: '900',
    color: '#08090C',
    letterSpacing: 0.5,
    fontFamily: 'sans-serif-condensed',
  },
});
