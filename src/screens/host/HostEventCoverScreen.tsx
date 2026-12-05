import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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
  Sticker,
} from '../../components/headliner';
import { HostPhotoSheet } from './HostPhotoSheet';

export type CoverTheme = 'orange' | 'cobalt' | 'green' | 'pink' | 'gray';

export interface HostEventCoverScreenProps {
  eventName?: string;
  dateTime?: string;
  initialTheme?: CoverTheme;
  onBack: () => void;
  onNext: (theme: CoverTheme) => void;
  onQuickPublish?: (theme: CoverTheme) => void;
  onOpenPhotoPicker?: () => void;
}

export const HostEventCoverScreen: React.FC<HostEventCoverScreenProps> = ({
  eventName = 'YOUR EVENT',
  dateTime = '',
  initialTheme = 'orange',
  onBack,
  onNext,
  onQuickPublish,
  onOpenPhotoPicker,
}) => {
  const [selectedTheme, setSelectedTheme] = useState<CoverTheme>(initialTheme);
  const [photoSheetVisible, setPhotoSheetVisible] = useState(false);

  const themeOptions: { id: CoverTheme; bgColor: string; icon: string }[] = [
    { id: 'orange', bgColor: colors.orange, icon: 'triangle' },
    { id: 'cobalt', bgColor: colors.cobalt, icon: 'image' },
    { id: 'green', bgColor: colors.green, icon: 'bicycle' },
    { id: 'pink', bgColor: colors.pink, icon: 'body' },
    { id: 'gray', bgColor: '#2C2C2C', icon: 'walk' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Step 6/8 Header */}
        <StepHeader
          currentStep={6}
          totalSteps={9}
          onBack={onBack}
          icon="back"
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Title */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleCream}>PICK A</Text>
            <Text style={styles.titleOrange}>COVER</Text>
            <Text style={styles.subtitle}>
              Choose one of ours, or upload your own photo.
            </Text>
          </View>

          {/* Large Poster Preview Card */}
          <View style={styles.posterPreviewWrapper}>
            <View
              style={[
                styles.posterCard,
                {
                  backgroundColor:
                    selectedTheme === 'orange'
                      ? colors.orange
                      : selectedTheme === 'cobalt'
                      ? colors.cobalt
                      : selectedTheme === 'green'
                      ? colors.green
                      : selectedTheme === 'pink'
                      ? colors.pink
                      : '#2C2C2C',
                },
              ]}
            >
              {/* Dotted sky pattern */}
              <View style={styles.skyDotsGrid}>
                {Array.from({ length: 48 }).map((_, i) => (
                  <View key={i} style={styles.skyDot} />
                ))}
              </View>

              {/* Date & Time pill badge */}
              <View style={styles.dateTimeBadge}>
                <Text style={styles.dateTimeText}>{dateTime}</Text>
              </View>

              {/* Mountain Silhouettes */}
              <View style={styles.mountainGraphic}>
                <View style={styles.mountainPeakLeft} />
                <View style={styles.mountainPeakRight} />
              </View>

              {/* Event Name text across the mountain */}
              <View style={styles.posterTitleContainer}>
                <Text style={styles.posterTitleText}>{eventName}</Text>
              </View>

              {/* PREVIEW Pink Sticker */}
              <View style={styles.previewStickerWrapper}>
                <Sticker
                  text="PREVIEW"
                  color="#FF80BF"
                  textColor={colors.black}
                  rotation="5deg"
                />
              </View>
            </View>
          </View>

          {/* Theme Selector Thumbnails */}
          <View style={styles.thumbnailsRow}>
            {themeOptions.map((item) => {
              const isSelected = selectedTheme === item.id;
              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => setSelectedTheme(item.id)}
                  style={[
                    styles.thumbnailCard,
                    { backgroundColor: item.bgColor },
                    isSelected && styles.thumbnailSelected,
                  ]}
                  activeOpacity={0.8}
                >
                  <View style={styles.thumbMountain} />
                </TouchableOpacity>
              );
            })}

            {/* Custom upload thumbnail */}
            <TouchableOpacity
              style={styles.thumbnailCustom}
              activeOpacity={0.8}
              onPress={() => {
                if (onOpenPhotoPicker) {
                  onOpenPhotoPicker();
                } else {
                  setPhotoSheetVisible(true);
                }
              }}
            >
              <Ionicons name="add" size={24} color={colors.cream} />
            </TouchableOpacity>
          </View>

          {/* Caption */}
          <Text style={styles.captionText}>
            This shows on your event page and when people share it.
          </Text>
        </ScrollView>

        {/* Bottom CTA */}
        <View style={styles.bottomSection}>
          <Button
            title="CONTINUE (6/9) →"
            onPress={() => onNext(selectedTheme)}
            variant="cream"
          />
          {onQuickPublish && (
            <TouchableOpacity
              onPress={() => onQuickPublish(selectedTheme)}
              style={styles.quickPublishTouch}
              activeOpacity={0.8}
            >
              <Text style={styles.quickPublishText}>⚡ QUICK PUBLISH NOW (FREE SESSION)</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Add a Photo Bottom Sheet Modal */}
        <HostPhotoSheet
          visible={photoSheetVisible}
          title="ADD A PHOTO"
          subtitle="A clear photo of your face works best."
          onClose={() => setPhotoSheetVisible(false)}
          onPhotoSelected={(uri) => {
            // Set custom photo or gray theme
            setSelectedTheme('gray');
            setPhotoSheetVisible(false);
          }}
        />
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
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },
  headlineContainer: {
    marginBottom: 20,
  },
  titleCream: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 42,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  titleOrange: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 42,
    lineHeight: 44,
    color: colors.orange,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 15,
    color: colors.cream,
    opacity: 0.85,
    marginTop: 8,
  },
  posterPreviewWrapper: {
    alignItems: 'center',
    marginVertical: 12,
  },
  posterCard: {
    width: 250,
    height: 330,
    borderRadius: 16,
    borderWidth: borders.standard,
    borderColor: colors.black,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: colors.orange,
  },
  skyDotsGrid: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 200,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    padding: 12,
    opacity: 0.8,
  },
  skyDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.black,
  },
  dateTimeBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
    zIndex: 2,
  },
  dateTimeText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 11,
    color: colors.black,
    letterSpacing: 0.5,
  },
  mountainGraphic: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 220,
  },
  mountainPeakLeft: {
    position: 'absolute',
    bottom: 0,
    left: -20,
    width: 170,
    height: 200,
    backgroundColor: colors.black,
    transform: [{ rotate: '45deg' }],
  },
  mountainPeakRight: {
    position: 'absolute',
    bottom: 0,
    right: -25,
    width: 180,
    height: 180,
    backgroundColor: colors.black,
    transform: [{ rotate: '45deg' }],
  },
  posterTitleContainer: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    zIndex: 3,
  },
  posterTitleText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 32,
    lineHeight: 34,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  previewStickerWrapper: {
    position: 'absolute',
    top: 8,
    right: 6,
    zIndex: 4,
  },
  thumbnailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 20,
    marginBottom: 12,
  },
  thumbnailCard: {
    flex: 1,
    height: 60,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: colors.orange,
  },
  thumbnailSelected: {
    borderColor: colors.orange,
    borderWidth: 2.5,
  },
  thumbMountain: {
    position: 'absolute',
    bottom: -10,
    left: 4,
    right: 4,
    height: 40,
    backgroundColor: colors.black,
    transform: [{ rotate: '45deg' }],
  },
  thumbnailCustom: {
    flex: 1,
    height: 60,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.cream,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  captionText: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#8A8A8A',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 12,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
  quickPublishTouch: {
    marginTop: 12,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E1E1E',
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.orange,
  },
  quickPublishText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 13,
    color: colors.orange,
    letterSpacing: 1.2,
  },
});

export default HostEventCoverScreen;
