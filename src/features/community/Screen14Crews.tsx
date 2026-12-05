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

interface Screen14CrewsProps {
  onSelectCrew: (crewId: string) => void;
}

interface CrewDirectoryItem {
  id: string;
  initials: string;
  name: string;
  location: string;
  followers: number;
  avatarColor: string;
  isFollowing: boolean;
}

export const Screen14Crews: React.FC<Screen14CrewsProps> = ({ onSelectCrew }) => {
  const [crewsList, setCrewsList] = useState<CrewDirectoryItem[]>([
    {
      id: 'pc-1',
      initials: 'PC',
      name: 'Pedal Club',
      location: 'Indiranagar',
      followers: 340,
      avatarColor: '#2563EB',
      isFollowing: false,
    },
    {
      id: 'rh-1',
      initials: 'RH',
      name: 'Raw House',
      location: 'Koramangala',
      followers: 890,
      avatarColor: '#E11D48',
      isFollowing: false,
    },
    {
      id: 'mt-1',
      initials: 'MT',
      name: 'Mountain Tribe',
      location: 'HSR Layout',
      followers: 510,
      avatarColor: '#059669',
      isFollowing: false,
    },
    {
      id: 'bw-1',
      initials: 'BW',
      name: 'Blue Wave',
      location: 'Domlur',
      followers: 230,
      avatarColor: '#0891B2',
      isFollowing: false,
    },
  ]);

  const toggleFollow = (id: string) => {
    setCrewsList((prev) =>
      prev.map((crew) =>
        crew.id === id
          ? {
              ...crew,
              isFollowing: !crew.isFollowing,
              followers: crew.isFollowing ? crew.followers - 1 : crew.followers + 1,
            }
          : crew
      )
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Title: CREWS (Cream Anton display font) */}
          <Text style={styles.titleCream}>CREWS</Text>

          {/* Subtitle - Exact copy: FIND YOUR TRIBE */}
          <Text style={styles.subtitle}>FIND YOUR TRIBE</Text>

          {/* Featured Trending Crew Banner (Stride Collective) */}
          <TouchableOpacity
            onPress={() => onSelectCrew('stride-collective')}
            activeOpacity={0.85}
            style={styles.featuredCard}
          >
            <View style={styles.featuredAvatar}>
              <Text style={styles.featuredAvatarText}>SC</Text>
            </View>
            <View style={styles.featuredInfo}>
              <Text style={styles.featuredName}>STRIDE COLLECTIVE</Text>
              <Text style={styles.featuredMeta}>
                Recently trending near Church Street
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.cream} />
          </TouchableOpacity>

          {/* Section: ORGANISER DIRECTORY */}
          <Text style={styles.sectionHeader}>ORGANISER DIRECTORY</Text>

          {/* Crew Rows List */}
          <View style={styles.crewList}>
            {crewsList.map((crew) => (
              <View key={crew.id} style={styles.crewRow}>
                {/* Crew Avatar */}
                <View
                  style={[
                    styles.crewAvatar,
                    { backgroundColor: crew.avatarColor },
                  ]}
                >
                  <Text style={styles.crewAvatarText}>{crew.initials}</Text>
                </View>

                {/* Crew Name & Location */}
                <TouchableOpacity
                  onPress={() => onSelectCrew(crew.id)}
                  activeOpacity={0.7}
                  style={styles.crewInfo}
                >
                  <Text style={styles.crewName}>{crew.name}</Text>
                  <Text style={styles.crewMeta}>
                    {crew.location} · {crew.followers} followers
                  </Text>
                </TouchableOpacity>

                {/* Follow Button */}
                <TouchableOpacity
                  onPress={() => toggleFollow(crew.id)}
                  activeOpacity={0.8}
                  style={[
                    styles.followBtn,
                    crew.isFollowing && styles.followingBtn,
                  ]}
                >
                  <Text
                    style={[
                      styles.followBtnText,
                      crew.isFollowing && styles.followingBtnText,
                    ]}
                  >
                    {crew.isFollowing ? 'FOLLOWING' : '+ FOLLOW'}
                  </Text>
                </TouchableOpacity>
              </View>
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
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 16,
    paddingBottom: 110,
  },
  titleCream: {
    fontFamily: fonts.display,
    fontSize: 52,
    lineHeight: 50,
    color: colors.cream,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: fonts.text700,
    fontSize: 13,
    color: colors.dimOnBlack,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 20,
  },
  featuredCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121316',
    borderRadius: radius.card,
    borderWidth: borders.ink,
    borderColor: '#24262E',
    padding: 14,
    marginBottom: 26,
  },
  featuredAvatar: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  featuredAvatarText: {
    fontFamily: fonts.display,
    fontSize: 16,
    color: colors.black,
    fontWeight: '900',
  },
  featuredInfo: {
    flex: 1,
  },
  featuredName: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.cream,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  featuredMeta: {
    fontFamily: fonts.text400,
    fontSize: 12,
    color: colors.dimOnBlack,
  },
  sectionHeader: {
    fontFamily: fonts.display,
    fontSize: 13,
    color: colors.dimOnBlack,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 14,
  },
  crewList: {
    gap: 14,
  },
  crewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121316',
    borderRadius: radius.card,
    borderWidth: borders.ink,
    borderColor: '#24262E',
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  crewAvatar: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  crewAvatarText: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: colors.cream,
    fontWeight: '800',
  },
  crewInfo: {
    flex: 1,
  },
  crewName: {
    fontFamily: fonts.text700,
    fontSize: 15,
    color: colors.cream,
    marginBottom: 2,
  },
  crewMeta: {
    fontFamily: fonts.text400,
    fontSize: 12,
    color: colors.dimOnBlack,
  },
  followBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.cream,
    backgroundColor: 'transparent',
  },
  followingBtn: {
    backgroundColor: colors.cream,
    borderColor: colors.cream,
  },
  followBtnText: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  followingBtnText: {
    color: colors.black,
  },
});
