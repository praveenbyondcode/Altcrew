import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Share,
  Linking,
  Alert,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Circle, Path, G, Line } from 'react-native-svg';
import { AltCrewIcon } from '../../components/common/AltCrewGraphics';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface Screen64ShareStoryProps {
  eventTitle?: string;
  photoUri?: string;
  onBack: () => void;
  onShareComplete?: () => void;
}

/**
 * Screen 64: Share to Instagram Story
 * Previews the Instagram Story template with crew tag and Altcrew mark watermark.
 */
export const Screen64ShareStory: React.FC<Screen64ShareStoryProps> = ({
  eventTitle = 'SUNDAY SUNRISE 10K',
  onBack,
  onShareComplete,
}) => {
  const [format, setFormat] = useState<'STORY' | 'LETS_POSE'>('STORY');

  const handleShareToInstagram = async () => {
    try {
      const igUrl = 'instagram-stories://share';
      const canOpen = await Linking.canOpenURL(igUrl).catch(() => false);

      if (canOpen) {
        await Linking.openURL(igUrl);
      } else {
        await Share.share({
          message: `Check out my photo from ${eventTitle} with @stridecollective on @altcrew!`,
          title: 'Share to Instagram',
        });
      }
      if (onShareComplete) onShareComplete();
    } catch (e) {
      Alert.alert('Shared', 'Photo copied to clipboard with @stridecollective and @altcrew tags.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Header Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={onBack}
          style={styles.circleBackBtn}
          activeOpacity={0.8}
          accessibilityLabel="Back"
        >
          <Ionicons name="chevron-back" size={20} color="#08090C" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>SHARE TO STORY</Text>

        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Story Format Pills Switcher */}
        <View style={styles.formatSwitcher}>
          <TouchableOpacity
            onPress={() => setFormat('STORY')}
            style={[styles.formatPill, format === 'STORY' && styles.formatPillActive]}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.formatPillText,
                format === 'STORY' && styles.formatPillTextActive,
              ]}
            >
              STORY
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setFormat('LETS_POSE')}
            style={[styles.formatPill, format === 'LETS_POSE' && styles.formatPillActive]}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.formatPillText,
                format === 'LETS_POSE' && styles.formatPillTextActive,
              ]}
            >
              LET'S POSE
            </Text>
          </TouchableOpacity>
        </View>

        {/* Framed Story Preview Card */}
        <View style={styles.storyCard}>
          {/* Main Photo SVG (Monochrome morning runners under glowing sun) */}
          <View style={styles.storyPhotoWrap}>
            <Svg width="100%" height="100%" viewBox="0 0 280 340">
              {/* Dark Night Sky */}
              <Rect width="280" height="340" fill="#08090C" />

              {/* Halftone Dot Matrix in Sky */}
              <G opacity="0.3">
                {Array.from({ length: 14 }).map((_, r) =>
                  Array.from({ length: 28 }).map((__, c) => (
                    <Circle
                      key={`sky-dot-${r}-${c}`}
                      cx={c * 10 + 5}
                      cy={r * 10 + 5}
                      r={Math.max(0.6, 2.0 - Math.hypot(c * 10 - 200, r * 10 - 100) * 0.015)}
                      fill="#FFFFFF"
                    />
                  ))
                )}
              </G>

              {/* Mountains */}
              <Path d="M-20,230 L70,140 L180,230 Z" fill="#14151B" />
              <Path d="M140,230 L220,130 L300,230 Z" fill="#14151B" />

              {/* Glowing Cream Sun / Moon */}
              <Circle cx="210" cy="135" r="46" fill="#FFF2DC" />

              {/* Foreground Rolling Trail */}
              <Path d="M-20,210 Q140,165 300,210 L300,340 L-20,340 Z" fill="#08090C" />

              {/* Runners Silhouette */}
              <G fill="#FFFFFF">
                <Circle cx="160" cy="180" r="4.5" />
                <Path d="M158,186 L164,198 L160,208" stroke="#FFF" strokeWidth="2" />
                <Circle cx="195" cy="172" r="5" />
                <Path d="M193,178 L200,192 L205,204" stroke="#FFF" strokeWidth="2.2" />
              </G>
            </Svg>

            {/* Bottom Watermark Strip */}
            <View style={styles.watermarkStrip}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={styles.scBadgeMini}>
                  <Text style={styles.scBadgeMiniText}>SC</Text>
                </View>
                <Text style={styles.watermarkEventText}>{eventTitle.toUpperCase()}</Text>
              </View>

              <AltCrewIcon size={18} />
            </View>
          </View>
        </View>

        {/* Informative Caption Note */}
        <View style={styles.captionRow}>
          <Ionicons name="camera-outline" size={15} color="#8E8E93" style={{ marginRight: 6 }} />
          <Text style={styles.captionText}>
            Every photo shared includes the crew tag and Altcrew watermark. All photos are high resolution.
          </Text>
        </View>

        {/* Button: SHARE TO INSTAGRAM → */}
        <TouchableOpacity
          onPress={handleShareToInstagram}
          style={styles.shareBtn}
          activeOpacity={0.88}
        >
          <Text style={styles.shareBtnText}>SHARE TO INSTAGRAM  →</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090C',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 10,
  },
  circleBackBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontFamily: 'Anton_400Regular',
    fontSize: 16,
    color: '#FFF2DC',
    letterSpacing: 0.8,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 40,
    alignItems: 'center',
  },
  formatSwitcher: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  formatPill: {
    paddingHorizontal: 22,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#141519',
    borderWidth: 1.2,
    borderColor: '#22232A',
  },
  formatPillActive: {
    backgroundColor: '#FFF2DC',
    borderColor: '#FFF2DC',
  },
  formatPillText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 12,
    color: '#8E8E93',
    letterSpacing: 0.5,
  },
  formatPillTextActive: {
    color: '#08090C',
  },
  storyCard: {
    width: '100%',
    aspectRatio: 9 / 12,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#000000',
    borderWidth: 1.5,
    borderColor: '#1E2028',
    marginBottom: 16,
  },
  storyPhotoWrap: {
    flex: 1,
    position: 'relative',
  },
  watermarkStrip: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 48,
    backgroundColor: 'rgba(8, 9, 12, 0.85)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  scBadgeMini: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#FF6B00',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  scBadgeMiniText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 9.5,
    color: '#08090C',
  },
  watermarkEventText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 12,
    color: '#FFF2DC',
    letterSpacing: 0.5,
  },
  captionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  captionText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11,
    color: '#8E8E93',
    lineHeight: 16,
    flex: 1,
  },
  shareBtn: {
    width: '100%',
    height: 52,
    backgroundColor: '#FFF2DC',
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  shareBtnText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 15,
    color: '#08090C',
    letterSpacing: 0.8,
  },
});
