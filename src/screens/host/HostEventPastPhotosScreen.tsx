import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import {
  colors,
  typography,
  spacing,
  radius,
  borders,
} from '../../theme/headliner';
import { StepHeader, Button, Sticker } from '../../components/headliner';

const GRID_GAP = 8;
const GRID_COLS = 3;
const screenWidth = Dimensions.get('window').width;
const gridPadding = spacing.gutter * 2;
const cellSize = Math.floor(
  (Math.min(screenWidth, 460) - gridPadding - GRID_GAP * (GRID_COLS - 1)) / GRID_COLS
);

export interface HostEventPastPhotosScreenProps {
  initialPhotos?: string[];
  onBack: () => void;
  onNext: (photos: string[]) => void;
  onSkip?: () => void;
}

export const HostEventPastPhotosScreen: React.FC<HostEventPastPhotosScreenProps> = ({
  initialPhotos = [],
  onBack,
  onNext,
  onSkip,
}) => {
  const [photos, setPhotos] = useState<string[]>(initialPhotos);

  const pickPhotos = useCallback(async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission needed',
          'Photo library access is required to choose past event photos.',
          [{ text: 'OK' }]
        );
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsMultipleSelection: true,
        selectionLimit: 12,
        quality: 0.85,
      });
      if (!result.canceled && result.assets?.length) {
        const uris = result.assets.map(a => a.uri);
        setPhotos(prev => {
          const merged = [...prev, ...uris];
          return merged.slice(0, 12);
        });
      }
    } catch {
      Alert.alert('Gallery error', 'Could not open your photo library.');
    }
  }, []);

  const removePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const hasPhotos = photos.length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Step progress header with back arrow */}
        <StepHeader currentStep={7} totalSteps={9} onBack={onBack} icon="back" />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {!hasPhotos ? (
            /* ── Screen 20p: empty state ── */
            <>
              {/* Headline row: title + OPTIONAL sticker */}
              <View style={styles.headlineRow}>
                <View style={styles.headlineTextCol}>
                  <Text style={styles.titleCream}>PAST EVENT</Text>
                  <Text style={styles.titleOrange}>PHOTOS?</Text>
                </View>
                <Sticker text="OPTIONAL" color={colors.orange} rotation="-6deg" />
              </View>

              {/* Subtitle */}
              <Text style={styles.subtitle}>
                They show on your event page once it is live. People book more when they can see what a morning with you looks like.
              </Text>

              {/* Dashed choose box */}
              <TouchableOpacity
                style={styles.chooseBox}
                onPress={pickPhotos}
                activeOpacity={0.85}
                accessibilityRole="button"
                accessibilityLabel="Choose photos from gallery"
              >
                <View style={styles.plusCircle}>
                  <Ionicons name="add" size={28} color={colors.black} />
                </View>
                <Text style={styles.chooseBoxLabel}>CHOOSE PHOTOS</Text>
              </TouchableOpacity>

              {/* Disclaimer */}
              <Text style={styles.disclaimer}>
                Only photos you think is ok are allowed to share.
              </Text>
            </>
          ) : (
            /* ── Screen 20q: has photos ── */
            <>
              <Text style={styles.titleCream}>LOOKING</Text>
              <Text style={styles.titleOrange}>GOOD</Text>

              <View style={styles.countRow}>
                <Text style={styles.photoCount}>{photos.length} PHOTOS</Text>
                <TouchableOpacity onPress={pickPhotos} activeOpacity={0.75}>
                  <Text style={styles.addMoreLink}>+ ADD MORE</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.grid}>
                {photos.map((uri, index) => (
                  <View key={`${uri}-${index}`} style={styles.gridCell}>
                    <Image source={{ uri }} style={styles.gridImage} resizeMode="cover" />
                    <TouchableOpacity
                      style={styles.removeBtn}
                      onPress={() => removePhoto(index)}
                      accessibilityLabel="Remove photo"
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    >
                      <Ionicons name="close" size={14} color={colors.black} />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>

              <Text style={styles.gridCaption}>
                They appear under 'Past events' on the event page. People in them can ask you to take them down, and you can remove any photo later.
              </Text>
            </>
          )}
        </ScrollView>

        {/* Bottom action buttons */}
        <View style={styles.bottomSection}>
          <Button
            label={hasPhotos ? 'NEXT' : 'CHOOSE PHOTOS'}
            arrow={true}
            variant="cream"
            onPress={hasPhotos ? () => onNext(photos) : pickPhotos}
          />
          {!hasPhotos && (
            <TouchableOpacity
              onPress={() => (onSkip ? onSkip() : onNext([]))}
              style={styles.skipTouch}
              activeOpacity={0.75}
            >
              <Text style={styles.skipText}>Skip for now</Text>
            </TouchableOpacity>
          )}
        </View>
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
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },
  /* ─── Headline ─── */
  headlineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  headlineTextCol: {
    flex: 1,
    paddingRight: 8,
  },
  titleCream: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 44,
    lineHeight: 46,
    color: colors.cream,
    letterSpacing: 0.3,
  },
  titleOrange: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 44,
    lineHeight: 46,
    color: colors.orange,
    letterSpacing: 0.3,
  },
  /* ─── Subtitle ─── */
  subtitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 15,
    lineHeight: 22,
    color: colors.cream,
    opacity: 0.88,
    marginBottom: 28,
  },
  /* ─── Dashed choose box (20p) ─── */
  chooseBox: {
    borderWidth: 2,
    borderColor: colors.cream,
    borderStyle: 'dashed',
    borderRadius: radius.card,
    minHeight: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    gap: 10,
  },
  plusCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chooseBoxLabel: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 16,
    color: colors.cream,
    letterSpacing: 1.6,
  },
  disclaimer: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    lineHeight: 17,
    color: '#8A8A8A',
    textAlign: 'center',
  },
  /* ─── Photo count row (20q) ─── */
  countRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
    marginBottom: 14,
  },
  photoCount: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 13,
    color: colors.cream,
    letterSpacing: 1,
  },
  addMoreLink: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 13,
    color: colors.orange,
    letterSpacing: 0.8,
  },
  /* ─── Photo grid (20q) ─── */
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GRID_GAP,
    marginBottom: 16,
  },
  gridCell: {
    width: cellSize,
    height: cellSize,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: borders.standard,
    borderColor: colors.black,
    backgroundColor: '#1E1E1E',
  },
  gridImage: {
    width: '100%',
    height: '100%',
  },
  removeBtn: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridCaption: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13,
    lineHeight: 20,
    color: '#8A8A8A',
    textAlign: 'center',
  },
  /* ─── Bottom section ─── */
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 28,
    paddingTop: 8,
  },
  skipTouch: {
    marginTop: 16,
    alignItems: 'center',
  },
  skipText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 15,
    color: colors.cream,
    textDecorationLine: 'underline',
  },
});

export default HostEventPastPhotosScreen;
