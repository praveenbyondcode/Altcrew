import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Alert,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Circle, Path, Line, G } from 'react-native-svg';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface Screen63PhotoViewerProps {
  isOwnPhoto?: boolean; // When true, renders Screen 63m & 66d (Your photo & Delete option)
  uploaderName?: string;
  uploadTime?: string;
  onClose: () => void;
  onOpenInstagramShare?: () => void; // Opens Screen 64
  onAskToRemove?: () => void; // Opens Screen 67
  onDeletePhoto?: () => void;
}

/**
 * Screen 63: Full-Bleed Photo Viewer (Someone's Photo)
 * Screen 63m: Full-Bleed Photo Viewer (Your Photo)
 * Screen 66: More Options Sheet (Save raw / Ask to remove)
 * Screen 66d: Delete This Photo? Sheet (for your own photo)
 */
export const Screen63PhotoViewer: React.FC<Screen63PhotoViewerProps> = ({
  isOwnPhoto: initialIsOwnPhoto = false,
  uploaderName: initialUploaderName = 'Priya',
  uploadTime: initialUploadTime = 'TODAY 07:42 AM',
  onClose,
  onOpenInstagramShare,
  onAskToRemove,
  onDeletePhoto,
}) => {
  const [isOwnPhoto, setIsOwnPhoto] = useState<boolean>(initialIsOwnPhoto);
  const [moreModalVisible, setMoreModalVisible] = useState<boolean>(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState<boolean>(false);

  const uploaderName = isOwnPhoto ? 'You' : initialUploaderName;
  const uploadTime = isOwnPhoto ? 'TODAY 07:55 AM' : initialUploadTime;

  const handleSave = () => {
    Alert.alert('Saved to Camera Roll', 'Photo saved in full high resolution.');
  };

  const handleMorePress = () => {
    if (isOwnPhoto) {
      setDeleteModalVisible(true);
    } else {
      setMoreModalVisible(true);
    }
  };

  const handleDeleteConfirmed = () => {
    setDeleteModalVisible(false);
    Alert.alert('Photo Deleted', 'Your photo was removed from the Flash Album.');
    if (onDeletePhoto) onDeletePhoto();
    else onClose();
  };

  return (
    <View style={styles.container}>
      {/* Top Floating Header */}
      <View style={styles.topBar}>
        {/* Close Button */}
        <TouchableOpacity
          onPress={onClose}
          style={styles.circleBtn}
          activeOpacity={0.8}
          accessibilityLabel="Close"
        >
          <Ionicons name="close" size={20} color="#08090C" />
        </TouchableOpacity>

        {/* Uploader Name & Time */}
        <View style={styles.uploaderCenterWrap}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.uploaderNameText}>{uploaderName}</Text>
            {isOwnPhoto && (
              <View style={styles.youStarBadge}>
                <Ionicons name="sparkles" size={10} color="#FF6B00" />
              </View>
            )}
          </View>
          <Text style={styles.uploadTimeText}>{uploadTime}</Text>
        </View>

        {/* Mode Switcher Pill (Preview Screen 63 vs Screen 63m) */}
        <TouchableOpacity
          onPress={() => setIsOwnPhoto(!isOwnPhoto)}
          style={styles.toggleOwnerPill}
          activeOpacity={0.8}
        >
          <Text style={styles.toggleOwnerPillText}>
            {isOwnPhoto ? '63m (MINE)' : '63 (OTHER)'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Main Full-Bleed Artwork Container */}
      <View style={styles.artworkContainer}>
        {!isOwnPhoto ? (
          /* Screen 63: Runners Silhouette Under Glowing Moon With Stipple Dot Matrix */
          <Svg width={SCREEN_WIDTH} height={SCREEN_HEIGHT * 0.76} viewBox="0 0 360 520">
            {/* Dark Midnight Background */}
            <Rect width="360" height="520" fill="#08090C" />

            {/* Halftone Stipple Dot Matrix Texture in Upper Half */}
            <G opacity="0.35">
              {Array.from({ length: 24 }).map((_, r) =>
                Array.from({ length: 36 }).map((__, c) => {
                  const cx = c * 10 + 5;
                  const cy = r * 10 + 5;
                  const dist = Math.hypot(cx - 270, cy - 190);
                  const rSize = Math.max(0.6, 2.4 - dist * 0.012);
                  return <Circle key={`dots-${r}-${c}`} cx={cx} cy={cy} r={rSize} fill="#FFFFFF" />;
                })
              )}
            </G>

            {/* Mountains in Distance */}
            <Path d="M-20,240 L80,160 L180,240 Z" fill="#14151B" />
            <Path d="M140,240 L240,150 L340,240 Z" fill="#14151B" />

            {/* Glowing Cream Moon */}
            <Circle cx="270" cy="190" r="54" fill="#FFF2DC" />

            {/* Stipple Halftone dots on Moon */}
            <G opacity="0.2">
              {Array.from({ length: 6 }).map((_, r) =>
                Array.from({ length: 10 }).map((__, c) => (
                  <Circle key={`moon-stipple-${r}-${c}`} cx={240 + c * 6} cy={180 + r * 6} r="1.4" fill="#08090C" />
                ))
              )}
            </G>

            {/* Rolling Trail Path */}
            <Path d="M-20,240 Q180,210 380,240 L380,360 L-20,360 Z" fill="#08090C" />

            {/* Reflected Halftone Dots on Water / Trail */}
            <G opacity="0.3">
              {Array.from({ length: 14 }).map((_, r) =>
                Array.from({ length: 36 }).map((__, c) => (
                  <Circle key={`trail-dots-${r}-${c}`} cx={c * 10 + 5} cy={270 + r * 10} r="1.2" fill="#FFFFFF" />
                ))
              )}
            </G>

            {/* Runners Silhouette Crossing in Front of Moon */}
            <G fill="#FFFFFF">
              {/* Runner 1 */}
              <Circle cx="225" cy="194" r="5.5" />
              <Path d="M222,201 L228,214 L224,228" stroke="#FFF" strokeWidth="2.2" />
              <Path d="M222,205 L215,214" stroke="#FFF" strokeWidth="2" />
              <Path d="M228,214 L236,227" stroke="#FFF" strokeWidth="2.2" />

              {/* Runner 2 (Lead) */}
              <Circle cx="288" cy="184" r="6" />
              <Path d="M284,192 L293,208 L290,224" stroke="#FFF" strokeWidth="2.4" />
              <Path d="M282,194 L272,203" stroke="#FFF" strokeWidth="2" />
              <Path d="M293,208 L304,223" stroke="#FFF" strokeWidth="2.4" />
            </G>
          </Svg>
        ) : (
          /* Screen 63m: Pink Background Celebration Stick Runner Duo */
          <Svg width={SCREEN_WIDTH} height={SCREEN_HEIGHT * 0.76} viewBox="0 0 360 520">
            {/* Vibrant Pink Background */}
            <Rect width="360" height="520" fill="#FFA1B2" />

            {/* Ground Line */}
            <Line x1="40" y1="360" x2="320" y2="360" stroke="#08090C" strokeWidth="3" />

            {/* Stick Runner 1 (Celebrating with hands behind head) */}
            <Circle cx="150" cy="210" r="14" stroke="#08090C" strokeWidth="3.5" fill="none" />
            {/* Sunglasses */}
            <Rect x="141" y="206" width="8" height="6" rx="2" fill="#08090C" />
            <Rect x="151" y="206" width="8" height="6" rx="2" fill="#08090C" />
            <Line x1="149" y1="209" x2="151" y2="209" stroke="#08090C" strokeWidth="2" />
            {/* Body */}
            <Line x1="150" y1="224" x2="150" y2="295" stroke="#08090C" strokeWidth="4" />
            {/* Arms raised up */}
            <Path d="M150,240 L135,215 L145,195" stroke="#08090C" strokeWidth="3.5" fill="none" />
            <Path d="M150,240 L165,215 L155,195" stroke="#08090C" strokeWidth="3.5" fill="none" />
            {/* Legs spread */}
            <Line x1="150" y1="295" x2="128" y2="360" stroke="#08090C" strokeWidth="4" />
            <Line x1="150" y1="295" x2="172" y2="360" stroke="#08090C" strokeWidth="4" />

            {/* Stick Runner 2 (Runner with running cap stretching leg) */}
            <Circle cx="240" cy="215" r="14" stroke="#08090C" strokeWidth="3.5" fill="none" />
            {/* Running Cap Visor */}
            <Path d="M228,208 L260,208 L266,211" stroke="#08090C" strokeWidth="4" fill="none" />
            {/* Eyes & Smile */}
            <Circle cx="236" cy="215" r="1.5" fill="#08090C" />
            <Circle cx="244" cy="215" r="1.5" fill="#08090C" />
            <Path d="M236,221 Q240,224 244,221" stroke="#08090C" strokeWidth="1.5" fill="none" />
            {/* Body */}
            <Line x1="240" y1="229" x2="240" y2="300" stroke="#08090C" strokeWidth="4" />
            {/* Arms */}
            <Path d="M240,245 L224,260 L234,285" stroke="#08090C" strokeWidth="3.5" fill="none" />
            <Path d="M240,245 L260,250 L275,235" stroke="#08090C" strokeWidth="3.5" fill="none" />
            {/* Leg standing & leg stretched */}
            <Line x1="240" y1="300" x2="240" y2="360" stroke="#08090C" strokeWidth="4" />
            <Path d="M240,300 L226,330 L240,345" stroke="#08090C" strokeWidth="3.5" fill="none" />

            {/* Sparkle lines */}
            <Path d="M108,190 L118,195 M108,205 L118,200" stroke="#08090C" strokeWidth="2.5" />
            <Path d="M280,195 L290,190 M280,205 L290,210" stroke="#08090C" strokeWidth="2.5" />
          </Svg>
        )}
      </View>

      {/* Floating Bottom Action Buttons: Save | Instagram | More */}
      <View style={styles.bottomBar}>
        {/* 1. Save Button */}
        <TouchableOpacity
          onPress={handleSave}
          style={styles.actionBtnWrap}
          activeOpacity={0.8}
        >
          <View style={styles.actionCircleCream}>
            <Ionicons name="arrow-down" size={20} color="#08090C" />
          </View>
          <Text style={styles.actionLabelText}>Save</Text>
        </TouchableOpacity>

        {/* 2. Instagram Button */}
        <TouchableOpacity
          onPress={() => {
            if (onOpenInstagramShare) onOpenInstagramShare();
            else Alert.alert('Instagram', 'Opening Instagram Story template');
          }}
          style={styles.actionBtnWrap}
          activeOpacity={0.8}
        >
          <View style={styles.actionCircleOrange}>
            <Ionicons name="logo-instagram" size={22} color="#08090C" />
          </View>
          <Text style={styles.actionLabelText}>Instagram</Text>
        </TouchableOpacity>

        {/* 3. More Button */}
        <TouchableOpacity
          onPress={handleMorePress}
          style={styles.actionBtnWrap}
          activeOpacity={0.8}
        >
          <View style={styles.actionCircleCream}>
            <Ionicons name="ellipsis-horizontal" size={20} color="#08090C" />
          </View>
          <Text style={styles.actionLabelText}>More</Text>
        </TouchableOpacity>
      </View>

      {/* Screen 66: More Options Modal Sheet (Someone else's photo) */}
      <Modal
        visible={moreModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setMoreModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setMoreModalVisible(false)}
        >
          <TouchableOpacity
            style={styles.sheetContainer}
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Sheet Handle */}
            <View style={styles.sheetHandle} />

            {/* Sheet Header: THIS PHOTO */}
            <View style={styles.sheetHeaderRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.sheetHeaderBlack}>THIS </Text>
                <Text style={styles.sheetHeaderOrange}>PHOTO</Text>
              </View>
            </View>

            {/* Options Card */}
            <View style={styles.sheetCardBox}>
              {/* Option 1: Save in full resolution */}
              <TouchableOpacity
                onPress={() => {
                  setMoreModalVisible(false);
                  handleSave();
                }}
                style={styles.sheetOptionRow}
                activeOpacity={0.7}
              >
                <View style={styles.optionCircleIcon}>
                  <Ionicons name="arrow-down" size={17} color="#FFF2DC" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.optionTitleText}>Save in full resolution</Text>
                  <Text style={styles.optionSubText}>High quality raw file</Text>
                </View>
              </TouchableOpacity>

              {/* Option 2: Request this photo removed */}
              <TouchableOpacity
                onPress={() => {
                  setMoreModalVisible(false);
                  if (onAskToRemove) onAskToRemove();
                }}
                style={[styles.sheetOptionRow, { borderBottomWidth: 0 }]}
                activeOpacity={0.7}
              >
                <View style={styles.optionCircleIcon}>
                  <Ionicons name="person-remove-outline" size={17} color="#FFF2DC" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.optionTitleText}>Request this photo removed</Text>
                  <Text style={styles.optionSubText}>I'm in this photo and want it removed</Text>
                </View>
              </TouchableOpacity>
            </View>

            {/* Privacy note */}
            <Text style={styles.privacyNoteText}>
              Flash Album keeps everyone's privacy. If you appear in a photo you can ask the host to remove it immediately.
            </Text>

            {/* Cancel Button */}
            <TouchableOpacity
              onPress={() => setMoreModalVisible(false)}
              style={styles.cancelBtn}
              activeOpacity={0.7}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      {/* Screen 66d: Delete This Photo? Modal Sheet (Your own photo) */}
      <Modal
        visible={deleteModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setDeleteModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setDeleteModalVisible(false)}
        >
          <TouchableOpacity
            style={styles.sheetContainer}
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Sheet Handle */}
            <View style={styles.sheetHandle} />

            {/* Header: DELETE THIS PHOTO? + Close X */}
            <View style={styles.sheetHeaderRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.sheetHeaderBlack}>DELETE THIS </Text>
                <Text style={styles.sheetHeaderOrange}>PHOTO?</Text>
              </View>

              <TouchableOpacity
                onPress={() => setDeleteModalVisible(false)}
                style={styles.sheetCloseBtn}
                activeOpacity={0.7}
              >
                <Ionicons name="close" size={18} color="#FFF2DC" />
              </TouchableOpacity>
            </View>

            {/* Warning Text */}
            <Text style={styles.deleteWarningText}>
              It leaves the album for everyone. People who already saved it will keep their copy.
            </Text>

            {/* Button 1: DELETE FOR EVERYONE (Red Pill) */}
            <TouchableOpacity
              onPress={handleDeleteConfirmed}
              style={styles.deleteRedBtn}
              activeOpacity={0.88}
            >
              <Text style={styles.deleteRedBtnText}>DELETE FOR EVERYONE</Text>
            </TouchableOpacity>

            {/* Button 2: Keep it */}
            <TouchableOpacity
              onPress={() => setDeleteModalVisible(false)}
              style={styles.keepItBtn}
              activeOpacity={0.7}
            >
              <Text style={styles.keepItBtnText}>Keep it</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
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
    position: 'absolute',
    top: 52,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  circleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  uploaderCenterWrap: {
    alignItems: 'center',
  },
  uploaderNameText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 16,
    color: '#FFF2DC',
    letterSpacing: 0.6,
  },
  youStarBadge: {
    marginLeft: 4,
  },
  uploadTimeText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10.5,
    color: '#8E8E93',
    letterSpacing: 0.3,
    marginTop: 1,
  },
  toggleOwnerPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: 'rgba(20, 21, 25, 0.85)',
    borderWidth: 1,
    borderColor: '#333338',
  },
  toggleOwnerPillText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 9.5,
    color: '#FFF2DC',
  },
  artworkContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 34,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 40,
    alignItems: 'center',
  },
  actionBtnWrap: {
    alignItems: 'center',
  },
  actionCircleCream: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  actionCircleOrange: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FF6B00',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  actionLabelText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11,
    color: '#FFF2DC',
    marginTop: 6,
    letterSpacing: 0.3,
  },

  // Modal Bottom Sheets
  modalBackdrop: {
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
  },
  sheetHandle: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D1C7B7',
    alignSelf: 'center',
    marginBottom: 16,
  },
  sheetHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sheetHeaderBlack: {
    fontFamily: 'Anton_400Regular',
    fontSize: 22,
    color: '#08090C',
    letterSpacing: 0.4,
  },
  sheetHeaderOrange: {
    fontFamily: 'Anton_400Regular',
    fontSize: 22,
    color: '#FF6B00',
    letterSpacing: 0.4,
  },
  sheetCloseBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#08090C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sheetCardBox: {
    backgroundColor: '#F8F1E5',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8DEC9',
    overflow: 'hidden',
    marginBottom: 16,
  },
  sheetOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E8DEC9',
  },
  optionCircleIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#08090C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionTitleText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 13,
    color: '#08090C',
    marginBottom: 2,
  },
  optionSubText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10.5,
    color: '#777777',
  },
  privacyNoteText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11,
    color: '#777777',
    lineHeight: 15,
    textAlign: 'center',
    marginBottom: 18,
    paddingHorizontal: 8,
  },
  cancelBtn: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  cancelBtnText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 12.5,
    color: '#08090C',
  },

  // Delete Sheet Specific
  deleteWarningText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 12,
    color: '#555555',
    lineHeight: 16,
    marginBottom: 20,
  },
  deleteRedBtn: {
    width: '100%',
    height: 48,
    backgroundColor: '#EF4444',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  deleteRedBtnText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 14,
    color: '#FFFFFF',
    letterSpacing: 0.6,
  },
  keepItBtn: {
    width: '100%',
    height: 44,
    borderRadius: 22,
    borderWidth: 1.2,
    borderColor: '#08090C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  keepItBtnText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 12,
    color: '#08090C',
  },
});
