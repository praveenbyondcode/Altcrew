import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
  Modal,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import {
  colors,
  typography,
  spacing,
  radius,
  borders,
} from '../../theme/headliner';
import {
  StepHeader,
  Button,
} from '../../components/headliner';

export interface HostNameScreenProps {
  initialName?: string;
  onBack: () => void;
  onNext: (name: string, photoUri?: string | null) => void;
}

export const HostNameScreen: React.FC<HostNameScreenProps> = ({
  initialName = '',
  onBack,
  onNext,
}) => {
  const [name, setName] = useState(initialName);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [showPhotoSheet, setShowPhotoSheet] = useState(false);

  // Take photo with camera (Option 1)
  const handleTakePhoto = async () => {
    setShowPhotoSheet(false);
    try {
      if (Platform.OS !== 'web') {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert(
            'Camera Access Required',
            "If you said no to camera or photo access before, you can enable it in your device's Settings.",
            [{ text: 'OK' }]
          );
          return;
        }
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0].uri) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch {
      setPhotoUri('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300');
    }
  };

  // Choose from gallery (Option 2)
  const handleChooseFromGallery = async () => {
    setShowPhotoSheet(false);
    try {
      if (Platform.OS !== 'web') {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert(
            'Photo Access Required',
            "If you said no to photo access before, you can enable it in your device's Settings.",
            [{ text: 'OK' }]
          );
          return;
        }
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0].uri) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch {
      setPhotoUri('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300');
    }
  };

  const isComplete = name.trim().length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <StepHeader currentStep={3} totalSteps={4} onBack={onBack} />

        <View style={styles.content}>
          {/* Headline */}
          <View style={styles.headlineContainer}>
            <Text style={styles.headlineCream}>WHAT'S YOUR</Text>
            <Text style={styles.headlineOrange}>NAME?</Text>
            <Text style={styles.subtitle}>
              People will see this name on your events.
            </Text>
          </View>

          {/* Input Section */}
          <View style={styles.inputSection}>
            <Text style={styles.fieldLabel}>FIRST NAME</Text>

            <TextInput
              value={name}
              onChangeText={(text) => setName(text.toUpperCase())}
              placeholder="YOUR NAME"
              placeholderTextColor={colors.dimOnBlack}
              style={styles.nameInput}
              autoFocus={true}
              autoCapitalize="characters"
            />

            <View style={styles.underline} />
          </View>

          {/* Add Photo Card (Triggers 4b Bottom Sheet) */}
          <TouchableOpacity
            style={styles.photoCard}
            onPress={() => setShowPhotoSheet(true)}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Add your profile photo"
          >
            <View style={styles.photoIconCircle}>
              {photoUri ? (
                <Image source={{ uri: photoUri }} style={styles.photoThumb} />
              ) : (
                <Feather name="user" size={24} color={colors.black} />
              )}
            </View>

            <View style={styles.photoTextCol}>
              <Text style={styles.photoTitle}>Add your photo</Text>
              <Text style={styles.photoSub}>
                Optional. Helps people spot you on event day.
              </Text>
            </View>

            <View style={styles.addBtnCol}>
              <Text style={styles.addText}>ADD</Text>
              <View style={styles.addUnderline} />
            </View>
          </TouchableOpacity>

          {/* Spacer */}
          <View style={styles.flexSpacer} />

          {/* Bottom Action */}
          <View style={styles.bottomSection}>
            <Button
              label="NEXT"
              arrow={true}
              variant="cream"
              disabled={!isComplete}
              onPress={() => onNext(name.trim(), photoUri)}
              style={styles.nextBtn}
            />
          </View>
        </View>
      </KeyboardAvoidingView>

      {/* 4B: ADD A PHOTO BOTTOM SHEET MODAL */}
      <Modal
        visible={showPhotoSheet}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowPhotoSheet(false)}
      >
        <View style={styles.modalBackdrop}>
          <TouchableWithoutFeedback onPress={() => setShowPhotoSheet(false)}>
            <View style={styles.backdropDismissArea} />
          </TouchableWithoutFeedback>

          <View style={styles.sheetContainer}>
            {/* Top Handle Pill */}
            <View style={styles.sheetHandle} />

            {/* Header: ADD A PHOTO + Circular Black Close Button */}
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>ADD A PHOTO</Text>
              <TouchableOpacity
                onPress={() => setShowPhotoSheet(false)}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel="Close add photo modal"
                style={styles.sheetCloseBtn}
              >
                <Ionicons name="close" size={20} color={colors.cream} />
              </TouchableOpacity>
            </View>

            <Text style={styles.sheetSubtitle}>
              A clear photo of your face works best.
            </Text>

            {/* Options List */}
            <View style={styles.optionsList}>
              {/* Option 1: Take a photo */}
              <TouchableOpacity
                onPress={handleTakePhoto}
                activeOpacity={0.7}
                style={styles.optionRow}
                accessibilityRole="button"
                accessibilityLabel="Take a photo"
              >
                <View style={styles.optionIconCircle}>
                  <Feather name="user" size={20} color={colors.cream} />
                </View>
                <View style={styles.optionTextCol}>
                  <Text style={styles.optionTitle}>Take a photo</Text>
                  <Text style={styles.optionDesc}>Opens your camera</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.black} />
              </TouchableOpacity>

              {/* Option 2: Choose from gallery */}
              <TouchableOpacity
                onPress={handleChooseFromGallery}
                activeOpacity={0.7}
                style={[styles.optionRow, styles.optionRowLast]}
                accessibilityRole="button"
                accessibilityLabel="Choose from gallery"
              >
                <View style={styles.optionIconCircle}>
                  <Feather name="download" size={18} color={colors.cream} />
                </View>
                <View style={styles.optionTextCol}>
                  <Text style={styles.optionTitle}>Choose from gallery</Text>
                  <Text style={styles.optionDesc}>Pick one you already have</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.black} />
              </TouchableOpacity>
            </View>

            {/* Permission Helper Note */}
            <Text style={styles.sheetNote}>
              If you said no to camera or photo access before, we'll show you how to turn it on in Settings.
            </Text>

            {/* Not now Button */}
            <TouchableOpacity
              onPress={() => setShowPhotoSheet(false)}
              activeOpacity={0.85}
              style={styles.notNowBtn}
              accessibilityRole="button"
              accessibilityLabel="Not now"
            >
              <Text style={styles.notNowText}>Not now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.black,
  },
  keyboardContainer: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.gutter,
    justifyContent: 'space-between',
  },
  headlineContainer: {
    marginTop: 8,
  },
  headlineCream: {
    fontFamily: typography.posterLg.fontFamily,
    fontSize: 44,
    lineHeight: 44,
    letterSpacing: 0.2,
    textTransform: 'uppercase',
    color: colors.cream,
  },
  headlineOrange: {
    fontFamily: typography.posterLg.fontFamily,
    fontSize: 44,
    lineHeight: 44,
    letterSpacing: 0.2,
    textTransform: 'uppercase',
    color: colors.orange,
  },
  subtitle: {
    ...typography.body,
    color: colors.mutedOnBlack,
    marginTop: 10,
  },
  inputSection: {
    marginTop: 48,
  },
  fieldLabel: {
    ...typography.chip,
    color: colors.dimOnBlack,
    fontSize: 14,
    marginBottom: 8,
    letterSpacing: 0.6,
  },
  nameInput: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 42,
    lineHeight: 46,
    color: colors.cream,
    padding: 0,
    letterSpacing: 0.4,
  },
  underline: {
    height: 2,
    backgroundColor: colors.cream,
    marginTop: 8,
  },
  photoCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 36,
    borderWidth: borders.standard,
    borderColor: colors.black,
  },
  photoIconCircle: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  photoThumb: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
  },
  photoTextCol: {
    flex: 1,
    marginLeft: 14,
    marginRight: 8,
  },
  photoTitle: {
    ...typography.bodyStrong,
    color: colors.black,
    fontSize: 16,
    marginBottom: 2,
  },
  photoSub: {
    ...typography.meta,
    color: colors.labelOnCream,
    fontSize: 12,
    lineHeight: 16,
  },
  addBtnCol: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: {
    ...typography.button,
    fontSize: 15,
    lineHeight: 16,
    color: colors.black,
  },
  addUnderline: {
    height: 1.5,
    width: '100%',
    backgroundColor: colors.black,
    marginTop: 1,
  },
  flexSpacer: {
    flex: 1,
  },
  bottomSection: {
    paddingBottom: 24,
  },
  nextBtn: {
    marginBottom: 8,
  },

  /* 4B: Bottom Sheet Modal Styles */
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  backdropDismissArea: {
    flex: 1,
  },
  sheetContainer: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 36 : 24,
  },
  sheetHandle: {
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.blueGrey,
    alignSelf: 'center',
    marginBottom: 16,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  sheetTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 30,
    lineHeight: 32,
    color: colors.black,
    letterSpacing: 0.2,
    textTransform: 'uppercase',
  },
  sheetCloseBtn: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetSubtitle: {
    ...typography.body,
    fontSize: 14,
    lineHeight: 18,
    color: colors.black,
    marginBottom: 20,
  },
  optionsList: {
    marginBottom: 6,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.08)',
  },
  optionRowLast: {
    borderBottomWidth: 0,
  },
  optionIconCircle: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  optionTextCol: {
    flex: 1,
  },
  optionTitle: {
    ...typography.bodyStrong,
    fontSize: 16,
    lineHeight: 20,
    color: colors.black,
  },
  optionDesc: {
    ...typography.meta,
    fontSize: 13,
    lineHeight: 17,
    color: colors.labelOnCream,
    marginTop: 2,
  },
  sheetNote: {
    ...typography.caption,
    fontSize: 12,
    lineHeight: 16,
    color: colors.labelOnCream,
    marginVertical: 18,
  },
  notNowBtn: {
    height: 54,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    borderWidth: borders.standard,
    borderColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notNowText: {
    ...typography.bodyStrong,
    fontSize: 16,
    color: colors.black,
  },
});
