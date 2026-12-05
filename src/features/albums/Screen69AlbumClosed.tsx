import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SawtoothRibbonSticker } from '../../components/common/AltCrewGraphics';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface Screen69AlbumClosedProps {
  eventTitle?: string;
  crewName?: string;
  onBack: () => void;
  onFindNextEvent: () => void;
  onMoreFromCrew?: () => void;
}

/**
 * Screen 69: Album Closed (That's a wrap)
 * Displayed 24 hours after session completion when all photos have expired.
 */
export const Screen69AlbumClosed: React.FC<Screen69AlbumClosedProps> = ({
  eventTitle = 'SUNDAY SUNRISE 10K',
  crewName = 'Stride Collective',
  onBack,
  onFindNextEvent,
  onMoreFromCrew,
}) => {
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

        <Text style={styles.eventTitleHeader} numberOfLines={1}>
          {eventTitle.toUpperCase()}
        </Text>

        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Dark Framed Container with Pink Sawtooth Ribbon Sticker */}
        <View style={styles.ribbonFrame}>
          <SawtoothRibbonSticker
            text="ALBUM CLOSED"
            color="#FF94A8"
            textColor="#08090C"
            width={180}
            height={34}
            fontSize={13}
            rotation="-2deg"
          />
        </View>

        {/* Headline: THAT'S A WRAP */}
        <View style={styles.headlineWrap}>
          <Text style={styles.headlineCream}>THAT'S A </Text>
          <Text style={styles.headlineOrange}>WRAP</Text>
        </View>

        {/* Subtext Explanation */}
        <Text style={styles.descriptionText}>
          The Flash Album closed 24 hours after the session. All photos have expired from the vault. Any photos you saved to your phone are yours to keep.
        </Text>

        {/* Button 1: FIND YOUR NEXT EVENT → */}
        <TouchableOpacity
          onPress={onFindNextEvent}
          style={styles.findNextEventBtn}
          activeOpacity={0.88}
        >
          <Text style={styles.findNextEventBtnText}>FIND YOUR NEXT EVENT  →</Text>
        </TouchableOpacity>

        {/* Button 2: More from Stride Collective */}
        <TouchableOpacity
          onPress={onMoreFromCrew || onBack}
          style={styles.moreCrewBtn}
          activeOpacity={0.8}
        >
          <Text style={styles.moreCrewBtnText}>More from {crewName}</Text>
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
    paddingBottom: 14,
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
  eventTitleHeader: {
    fontFamily: 'Anton_400Regular',
    fontSize: 15,
    color: '#FFF2DC',
    letterSpacing: 0.6,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  ribbonFrame: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    backgroundColor: '#000000',
    borderWidth: 1.5,
    borderColor: '#1E2028',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
  },
  headlineWrap: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  headlineCream: {
    fontFamily: 'Anton_400Regular',
    fontSize: 42,
    color: '#FFF2DC',
    letterSpacing: 0.5,
  },
  headlineOrange: {
    fontFamily: 'Anton_400Regular',
    fontSize: 42,
    color: '#FF6B00',
    letterSpacing: 0.5,
  },
  descriptionText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 12.5,
    color: '#A1A1AA',
    lineHeight: 18,
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 6,
  },
  findNextEventBtn: {
    width: '100%',
    height: 52,
    backgroundColor: '#FFF2DC',
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  findNextEventBtnText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 15,
    color: '#08090C',
    letterSpacing: 0.8,
  },
  moreCrewBtn: {
    width: '100%',
    height: 48,
    borderRadius: 24,
    borderWidth: 1.2,
    borderColor: '#333338',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moreCrewBtnText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 12.5,
    color: '#FFF2DC',
    letterSpacing: 0.3,
  },
});
