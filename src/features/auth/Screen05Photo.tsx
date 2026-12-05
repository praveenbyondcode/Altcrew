import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import {
  colors,
  fonts,
  typography,
  spacing,
  radius,
  borders,
  rotations,
} from '../../theme/headliner';
import { StepHeader, Button, Sticker } from '../../components/headliner';

export interface Screen05PhotoProps {
  userName?: string;
  initialPhotoUri?: string;
  onBack: () => void;
  onSkip: () => void;
  onSubmit: (photoUri: string) => void;
}

export const Screen05Photo: React.FC<Screen05PhotoProps> = ({
  userName = 'Athlete',
  initialPhotoUri,
  onBack,
  onSkip,
  onSubmit,
}) => {
  const [photoUri, setPhotoUri] = useState<string | undefined>(initialPhotoUri);
  const [sheetVisible, setSheetVisible] = useState(false);

  const handlePickFromGallery = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Needed', 'Please allow gallery access to choose a profile photo.');
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        setPhotoUri(result.assets[0].uri);
        setSheetVisible(false);
      }
    } catch {
      // Fallback demo avatar if camera/gallery unavailable on simulator
      setPhotoUri('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80');
      setSheetVisible(false);
    }
  };

  const handleTakePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Needed', 'Please allow camera access to take a photo.');
        return;
      }
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
      if (!result.canceled && result.assets && result.assets.length > 0) {
        setPhotoUri(result.assets[0].uri);
        setSheetVisible(false);
      }
    } catch {
      setPhotoUri('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80');
      setSheetVisible(false);
    }
  };

  const handleContinue = () => {
    if (photoUri) {
      onSubmit(photoUri);
    } else {
      onSkip();
    }
  };

  const hasPhoto = Boolean(photoUri);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        <StepHeader
          currentStep={4}
          totalSteps={6}
          onBack={onBack}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Headline */}
          <View style={styles.titleContainer}>
            {hasPhoto ? (
              <>
                <Text style={styles.titleCream}>LOOKING</Text>
                <Text style={styles.titleOrange}>GOOD</Text>
              </>
            ) : (
              <>
                <Text style={styles.titleCream}>ADD A</Text>
                <Text style={styles.titleOrange}>FACE?</Text>
              </>
            )}
          </View>

          {/* Subtitle */}
          <Text style={styles.subtitle}>
            {hasPhoto
              ? 'This is how hosts and your pace group will see you.'
              : 'It helps your crew spot you at the meet point. You can do this later.'}
          </Text>

          {/* Center Graphic */}
          <View style={styles.avatarSection}>
            {hasPhoto ? (
              <View style={styles.photoContainer}>
                <Image source={{ uri: photoUri }} style={styles.photoImage} />
                {/* Name Badge */}
                <View style={styles.nameBadge}>
                  <Text style={styles.nameBadgeText}>{userName.toUpperCase()}</Text>
                </View>
                {/* Change Photo Link */}
                <TouchableOpacity
                  onPress={() => setSheetVisible(true)}
                  activeOpacity={0.8}
                  style={styles.changePhotoBtn}
                >
                  <Text style={styles.changePhotoText}>Change photo</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.placeholderWrapper}>
                <TouchableOpacity
                  onPress={() => setSheetVisible(true)}
                  activeOpacity={0.85}
                  style={styles.placeholderCircle}
                  accessibilityRole="button"
                  accessibilityLabel="Add a photo"
                >
                  <Ionicons name="person-outline" size={74} color={colors.cream} />
                </TouchableOpacity>

                {/* Tilted OPTIONAL Sticker */}
                <View style={styles.stickerPos}>
                  <Sticker text="OPTIONAL" rotation={rotations.ribbon} />
                </View>
              </View>
            )}
          </View>

          {/* Bottom Spacer */}
          <View style={styles.bottomSpacer} />

          {/* Buttons */}
          <View style={styles.buttonsStack}>
            {hasPhoto ? (
              <Button
                title="CONTINUE →"
                variant="cream"
                onPress={handleContinue}
                size="lg"
              />
            ) : (
              <>
                <Button
                  title="ADD A PHOTO +"
                  variant="cream"
                  onPress={() => setSheetVisible(true)}
                  size="lg"
                />
                <TouchableOpacity
                  onPress={onSkip}
                  activeOpacity={0.8}
                  style={styles.skipBtn}
                >
                  <Text style={styles.skipBtnText}>Skip for now</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </ScrollView>

        {/* 05b Bottom Sheet Modal: ADD A PHOTO */}
        <Modal
          visible={sheetVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setSheetVisible(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setSheetVisible(false)}
          >
            <View style={styles.sheetContainer} onStartShouldSetResponder={() => true}>
              {/* Top Drag Handle */}
              <View style={styles.sheetHandle} />

              {/* Title & Close Row */}
              <View style={styles.sheetHeaderRow}>
                <Text style={styles.sheetTitle}>ADD A PHOTO</Text>
                <TouchableOpacity
                  onPress={() => setSheetVisible(false)}
                  style={styles.sheetCloseBtn}
                  activeOpacity={0.8}
                >
                  <Ionicons name="close" size={20} color={colors.cream} />
                </TouchableOpacity>
              </View>

              {/* Sheet Subtitle */}
              <Text style={styles.sheetSubtitle}>
                A clear face photo works best. No group shots.
              </Text>

              {/* Primary: TAKE A PHOTO (Black pill) */}
              <TouchableOpacity
                onPress={handleTakePhoto}
                style={styles.takePhotoBtn}
                activeOpacity={0.85}
              >
                <Text style={styles.takePhotoBtnText}>TAKE A PHOTO</Text>
              </TouchableOpacity>

              {/* Secondary: Choose from gallery (Outline) */}
              <TouchableOpacity
                onPress={handlePickFromGallery}
                style={styles.chooseGalleryBtn}
                activeOpacity={0.85}
              >
                <Text style={styles.chooseGalleryBtnText}>Choose from gallery</Text>
              </TouchableOpacity>

              {/* Cancel Link */}
              <TouchableOpacity
                onPress={() => setSheetVisible(false)}
                style={styles.sheetCancelBtn}
                activeOpacity={0.8}
              >
                <Text style={styles.sheetCancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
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
    backgroundColor: colors.black,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.gutter,
    paddingBottom: 28,
  },
  titleContainer: {
    marginBottom: 8,
  },
  titleCream: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 44,
    color: colors.cream,
    textTransform: 'uppercase',
  },
  titleOrange: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 44,
    color: colors.orange,
    textTransform: 'uppercase',
  },
  subtitle: {
    ...typography.body,
    color: colors.mutedOnBlack,
    marginBottom: 36,
  },
  avatarSection: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  placeholderWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderCircle: {
    width: 176,
    height: 176,
    borderRadius: 88,
    borderWidth: 2,
    borderColor: '#4A463D',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111215',
  },
  stickerPos: {
    position: 'absolute',
    bottom: 2,
    right: -10,
  },
  photoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoImage: {
    width: 176,
    height: 176,
    borderRadius: 88,
    borderWidth: borders.ink,
    borderColor: colors.cream,
  },
  nameBadge: {
    marginTop: 14,
    paddingHorizontal: 16,
    paddingVertical: 4,
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.black,
  },
  nameBadgeText: {
    fontFamily: fonts.display,
    fontSize: 16,
    letterSpacing: 0.5,
    color: colors.black,
  },
  changePhotoBtn: {
    marginTop: 10,
    padding: 6,
  },
  changePhotoText: {
    ...typography.meta,
    color: colors.orange,
    fontFamily: fonts.text700,
    textDecorationLine: 'underline',
  },
  bottomSpacer: {
    flex: 1,
    minHeight: 40,
  },
  buttonsStack: {
    gap: 12,
    paddingTop: 16,
  },
  skipBtn: {
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipBtnText: {
    ...typography.body,
    color: colors.mutedOnBlack,
    textDecorationLine: 'underline',
  },
  // Modal Bottom Sheet styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 36,
    borderTopWidth: borders.ink,
    borderLeftWidth: borders.ink,
    borderRightWidth: borders.ink,
    borderColor: colors.black,
  },
  sheetHandle: {
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(0,0,0,0.2)',
    alignSelf: 'center',
    marginBottom: 16,
  },
  sheetHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sheetTitle: {
    fontFamily: fonts.display,
    fontSize: 28,
    color: colors.black,
    letterSpacing: 0.5,
  },
  sheetCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetSubtitle: {
    ...typography.body,
    color: '#555044',
    marginBottom: 20,
  },
  takePhotoBtn: {
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: borders.ink,
    borderColor: colors.black,
  },
  takePhotoBtnText: {
    fontFamily: fonts.display,
    fontSize: 18,
    letterSpacing: 0.5,
    color: colors.cream,
  },
  chooseGalleryBtn: {
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: borders.ink,
    borderColor: colors.black,
  },
  chooseGalleryBtnText: {
    fontFamily: fonts.display,
    fontSize: 18,
    letterSpacing: 0.5,
    color: colors.black,
  },
  sheetCancelBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  sheetCancelText: {
    ...typography.meta,
    color: colors.black,
    fontFamily: fonts.text700,
  },
});
