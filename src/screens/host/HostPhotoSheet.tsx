import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Pressable,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import {
  colors,
  typography,
  radius,
  borders,
} from '../../theme/headliner';

export interface HostPhotoSheetProps {
  visible?: boolean;
  title?: string;
  subtitle?: string;
  userName?: string;
  onClose: () => void;
  onPhotoSelected?: (photoUri: string) => void;
  isStandaloneScreen?: boolean;
  onBack?: () => void;
  fadedHeaderTitle?: string;
}

export const HostPhotoSheet: React.FC<HostPhotoSheetProps> = ({
  visible = true,
  title = 'ADD A PHOTO',
  subtitle = 'A clear photo of your face works best.',
  userName = '',
  onClose,
  onPhotoSelected,
  isStandaloneScreen = false,
  onBack,
  fadedHeaderTitle,
}) => {
  const handleTakePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Needed',
          'Camera access is required to take a cover photo. You can enable it in your phone Settings.',
          [{ text: 'OK' }]
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 5],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const uri = result.assets[0].uri;
        if (onPhotoSelected) {
          onPhotoSelected(uri);
        }
        onClose();
      }
    } catch {
      Alert.alert('Camera Error', 'Could not open camera. Please try choosing from your gallery.');
    }
  };

  const handleChooseFromGallery = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Needed',
          'Photo library access is required to pick a photo. You can enable it in Settings.',
          [{ text: 'OK' }]
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 5],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const uri = result.assets[0].uri;
        if (onPhotoSelected) {
          onPhotoSelected(uri);
        }
        onClose();
      }
    } catch {
      Alert.alert('Gallery Error', 'Could not open photo library.');
    }
  };

  const content = (
    <View style={styles.sheetContainer}>
      {/* Drag Handle Bar */}
      <View style={styles.handleBar} />

      {/* Header Row: Title & Close Button */}
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>{title}</Text>

        <TouchableOpacity
          onPress={onClose}
          style={styles.closeBtn}
          activeOpacity={0.8}
          accessibilityLabel="Close"
        >
          <Ionicons name="close" size={20} color={colors.cream} />
        </TouchableOpacity>
      </View>

      {/* Subtitle */}
      <Text style={styles.subtitle}>{subtitle}</Text>

      {/* Option 1: Take a photo */}
      <TouchableOpacity
        onPress={handleTakePhoto}
        style={styles.optionRow}
        activeOpacity={0.75}
      >
        <View style={styles.optionLeft}>
          <View style={styles.iconCircleBlack}>
            <Ionicons name="person" size={17} color={colors.cream} />
          </View>

          <View style={styles.optionTextContainer}>
            <Text style={styles.optionTitle}>Take a photo</Text>
            <Text style={styles.optionSubtitle}>Opens your camera</Text>
          </View>
        </View>

        <Ionicons name="chevron-forward" size={18} color={colors.black} />
      </TouchableOpacity>

      {/* Option 2: Choose from gallery */}
      <TouchableOpacity
        onPress={handleChooseFromGallery}
        style={styles.optionRow}
        activeOpacity={0.75}
      >
        <View style={styles.optionLeft}>
          <View style={styles.iconCircleBlack}>
            <Ionicons name="download" size={17} color={colors.cream} />
          </View>

          <View style={styles.optionTextContainer}>
            <Text style={styles.optionTitle}>Choose from gallery</Text>
            <Text style={styles.optionSubtitle}>Pick one you already have</Text>
          </View>
        </View>

        <Ionicons name="chevron-forward" size={18} color={colors.black} />
      </TouchableOpacity>

      {/* Helper Footnote */}
      <Text style={styles.footnote}>
        If you said no to camera or photo access before, we'll show you how to turn it on in Settings.
      </Text>

      {/* Bottom Button: Not now */}
      <TouchableOpacity
        onPress={onClose}
        style={styles.notNowBtn}
        activeOpacity={0.8}
      >
        <Text style={styles.notNowText}>Not now</Text>
      </TouchableOpacity>
    </View>
  );

  if (isStandaloneScreen) {
    return (
      <SafeAreaView style={styles.standaloneSafeArea}>
        <StatusBar barStyle="light-content" backgroundColor={colors.black} />
        <View style={styles.standaloneBackdrop}>
          <View style={styles.fadedHeader}>
            {onBack && (
              <TouchableOpacity
                onPress={onBack}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 19,
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 12,
                }}
                accessibilityRole="button"
                accessibilityLabel="Go back"
              >
                <Ionicons name="arrow-back" size={20} color={colors.cream} />
              </TouchableOpacity>
            )}
            <Text style={styles.fadedTitle}>
              {fadedHeaderTitle || `WHAT'S YOUR\nNAME?`}{userName && !fadedHeaderTitle ? `\n\n${userName.trim().toUpperCase()}` : ''}
            </Text>
          </View>
          {content}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <Pressable style={styles.modalInner} onPress={(e) => e.stopPropagation()}>
          {content}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'flex-end',
  },
  modalInner: {
    width: '100%',
  },
  standaloneSafeArea: {
    flex: 1,
    backgroundColor: colors.black,
  },
  standaloneBackdrop: {
    flex: 1,
    backgroundColor: colors.black,
    justifyContent: 'flex-end',
  },
  fadedHeader: {
    paddingHorizontal: 24,
    paddingTop: 30,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  fadedTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 50,
    lineHeight: 52,
    color: '#262626',
    letterSpacing: 0.5,
  },
  sheetContainer: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: borders.standard,
    borderColor: colors.black,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
    width: '100%',
  },
  handleBar: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#C4BCAC',
    alignSelf: 'center',
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  headerTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 34,
    lineHeight: 36,
    color: colors.black,
    letterSpacing: 0.5,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subtitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14,
    lineHeight: 20,
    color: colors.black,
    marginTop: 4,
    marginBottom: 20,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    marginBottom: 8,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconCircleBlack: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 15,
    fontWeight: '700',
    color: colors.black,
  },
  optionSubtitle: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#746D5F',
    marginTop: 2,
  },
  footnote: {
    fontFamily: typography.body.fontFamily,
    fontSize: 12,
    lineHeight: 18,
    color: '#746D5F',
    marginTop: 12,
    marginBottom: 20,
  },
  notNowBtn: {
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: colors.black,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  notNowText: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 15,
    fontWeight: '700',
    color: colors.black,
  },
});

export default HostPhotoSheet;
