import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, spacing, radius, borders } from '../../theme/headliner';
import { AltEvent } from '../../types';

interface Screen13SavedProps {
  onBack: () => void;
  onSelectEvent: (event: Partial<AltEvent>) => void;
}

interface SavedEventItem {
  id: string;
  title: string;
  community: string;
  location: string;
  priceDisplay: string;
  isSaved: boolean;
  dateStr?: string;
  badge?: string;
}

export const Screen13Saved: React.FC<Screen13SavedProps> = ({
  onBack,
  onSelectEvent,
}) => {
  const [savedList, setSavedList] = useState<SavedEventItem[]>([
    {
      id: 'saved-1',
      title: 'SUNDAY SUNRISE 10K',
      community: 'Stride Collective',
      location: 'Church Road',
      priceDisplay: '₹299',
      isSaved: true,
      badge: 'POPULAR',
    },
    {
      id: 'saved-2',
      title: 'RIDGE TREK 12K',
      community: 'Mountain Tribe',
      location: 'Nandi Hills',
      priceDisplay: '₹349',
      isSaved: true,
    },
    {
      id: 'saved-3',
      title: 'SUNSET YOGA',
      community: 'Inner Peace',
      location: 'Cubbon Park',
      priceDisplay: 'Free',
      isSaved: true,
    },
    {
      id: 'saved-4',
      title: 'NIGHT RIDE 25K',
      community: 'Pedal Club',
      location: '100 Ft Road',
      priceDisplay: '₹199',
      isSaved: true,
    },
  ]);

  const toggleSave = (id: string) => {
    setSavedList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isSaved: !item.isSaved } : item
      )
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Back Row */}
        <View style={styles.topRow}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.backButton}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Back"
          >
            <Ionicons name="chevron-back" size={20} color={colors.cream} />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Headline: SAVED (Orange display font) */}
          <Text style={styles.titleOrange}>SAVED</Text>

          {/* Subtitle - Exact copy from Figma screenshot 13 */}
          <Text style={styles.subtitle}>
            Events you tapped save on. We remind you a day before data is near.
          </Text>

          {/* Saved Events List */}
          <View style={styles.cardList}>
            {savedList.map((item) => (
              <TouchableOpacity
                key={item.id}
                onPress={() =>
                  onSelectEvent({
                    id: item.id,
                    title: item.title,
                    communityName: item.community,
                    meetingPoint: item.location,
                  })
                }
                activeOpacity={0.85}
                style={styles.eventCard}
              >
                {/* Thumbnail Icon Box */}
                <View style={styles.thumbBox}>
                  <Ionicons name="image-outline" size={24} color="#666666" />
                </View>

                {/* Event Details */}
                <View style={styles.eventInfo}>
                  <Text style={styles.eventTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.eventMeta} numberOfLines={1}>
                    {item.community} · {item.location}
                  </Text>
                  <Text style={styles.eventPrice}>{item.priceDisplay}</Text>
                </View>

                {/* Bookmark Button */}
                <TouchableOpacity
                  onPress={() => toggleSave(item.id)}
                  style={styles.bookmarkTouch}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                  accessibilityLabel="Save event"
                >
                  <Ionicons
                    name={item.isSaved ? 'bookmark' : 'bookmark-outline'}
                    size={22}
                    color={item.isSaved ? colors.orange : colors.cream}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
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
  topRow: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 4,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: '#1C1C1E',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 100,
  },
  titleOrange: {
    fontFamily: fonts.display,
    fontSize: 52,
    lineHeight: 50,
    color: colors.orange,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: fonts.text400,
    fontSize: 14,
    lineHeight: 20,
    color: colors.mutedOnBlack,
    marginBottom: 24,
  },
  cardList: {
    gap: 12,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121316',
    borderRadius: radius.card,
    borderWidth: borders.ink,
    borderColor: '#24262E',
    padding: 12,
  },
  thumbBox: {
    width: 60,
    height: 60,
    borderRadius: radius.miniPoster,
    backgroundColor: '#1C1E24',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontFamily: fonts.display,
    fontSize: 19,
    lineHeight: 21,
    color: colors.cream,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    marginBottom: 3,
  },
  eventMeta: {
    fontFamily: fonts.text400,
    fontSize: 13,
    color: colors.dimOnBlack,
    marginBottom: 4,
  },
  eventPrice: {
    fontFamily: fonts.text700,
    fontSize: 13,
    color: colors.orange,
  },
  bookmarkTouch: {
    padding: 8,
    marginLeft: 6,
  },
});
