import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Modal,
  RefreshControl,
  useWindowDimensions,
} from 'react-native';
import Svg, { Rect, Circle, Path, Polygon, G, Line } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, spacing, radius, borders } from '../../theme/headliner';
import { AltEvent } from '../../types';
import { useApp } from '../../store/AppContext';
import { LocationSelectorModal } from '../../components/common/LocationSelectorModal';

interface Screen04DiscoverProps {
  userActivities?: string[];
  highlightEventId?: string;
  onSelectEvent: (event: AltEvent) => void;
  onOpenSearch: () => void;
  onOpenTickets: () => void;
  onOpenCrews: () => void;
  onOpenProfile: () => void;
  onOpenNotifications?: () => void;
  onOpenSaved?: () => void;
  onOpenHostMode?: () => void;
}

export const Screen04Discover: React.FC<Screen04DiscoverProps> = ({
  highlightEventId,
  onSelectEvent,
  onOpenSearch,
  onOpenNotifications,
  onOpenSaved,
  onOpenHostMode,
}) => {
  const { width } = useWindowDimensions();
  const {
    events,
    refreshEvents,
    unreadNotifCount,
    userLocation,
    setUserLocation,
  } = useApp();

  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showFiltersModal, setShowFiltersModal] = useState(false);

  // Filters Modal State (Screen 12)
  const [selectedWhen, setSelectedWhen] = useState<'ANY DAY' | 'TODAY' | 'THIS WEEKEND' | 'NEXT 7 DAYS'>('THIS WEEKEND');
  const [selectedDistance, setSelectedDistance] = useState<'2 KM' | '5 KM' | '10 KM' | '25 KM'>('10 KM');
  const [selectedPrice, setSelectedPrice] = useState<'ANY' | 'FREE' | 'UNDER ₹500'>('ANY');

  const [savedEventIds, setSavedEventIds] = useState<Record<string, boolean>>({
    'evt-hero': true,
    'evt-night-ride': true,
  });

  useEffect(() => {
    refreshEvents?.();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshEvents?.();
    setRefreshing(false);
  };

  const toggleSave = (id: string) => {
    setSavedEventIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Filter events based on selected filter pill
  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'ALL' || selectedCategory === 'THIS WEEKEND') {
      return events;
    }
    const cat = selectedCategory.toUpperCase();
    return events.filter((e) => {
      const act = (e.activity || '').toUpperCase();
      if (act === cat) return true;
      if (cat.startsWith(act) || act.startsWith(cat)) return true;
      if (cat === 'TREKKING' && (act === 'TREK' || act.includes('HIKE'))) return true;
      if (cat === 'CYCLING' && (act === 'CYCLE' || act.includes('RIDE'))) return true;
      if (cat === 'RUNNING' && (act === 'RUN' || act.includes('JOG'))) return true;
      return false;
    });
  }, [selectedCategory, events]);

  const heroEvent: AltEvent = useMemo(() => {
    if (highlightEventId) {
      const match = events.find(e => e.id === highlightEventId);
      if (match) return match;
    }
    return filteredEvents[0] || events[0] || ({
      id: 'evt-hero',
      title: 'Sunday Sunrise 10K',
      activity: 'Running',
      dateDisplay: 'Sun 20 Oct',
      time: '6:30 AM',
      meetingPoint: 'Church Street, Gate 3',
      locationName: 'Church Street, Gate 3',
      locationCity: 'Bengaluru',
      communityName: 'Stride Collective',
      ticketTypes: [{ id: 't1', name: 'Standard Pass', price: 299, available: 12 }],
    } as any);
  }, [highlightEventId, filteredEvents, events]);

  const otherEvents: AltEvent[] = useMemo(() => {
    const list = events.filter((e) => e.id !== heroEvent.id);
    if (selectedCategory === 'ALL' || selectedCategory === 'THIS WEEKEND') {
      return list;
    }
    const cat = selectedCategory.toUpperCase();
    return list.filter((e) => {
      const act = (e.activity || '').toUpperCase();
      if (act === cat) return true;
      if (cat.startsWith(act) || act.startsWith(cat)) return true;
      if (cat === 'TREKKING' && (act === 'TREK' || act.includes('HIKE'))) return true;
      if (cat === 'CYCLING' && (act === 'CYCLE' || act.includes('RIDE'))) return true;
      if (cat === 'RUNNING' && (act === 'RUN' || act.includes('JOG'))) return true;
      return false;
    });
  }, [events, heroEvent.id, selectedCategory]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Bar (Exact Figma Screen 10) */}
        <View style={styles.headerRow}>
          <View style={styles.headerLeftCol}>
            <Text style={styles.screenTitle}>DISCOVER</Text>
            {/* Location Line */}
            <TouchableOpacity
              onPress={() => setShowLocationModal(true)}
              activeOpacity={0.8}
              style={styles.locationRow}
            >
              <Text style={styles.locationDot}>•</Text>
              <Text style={styles.locationText} numberOfLines={1}>
                Near {userLocation?.address || 'Church Street 560 001'}
              </Text>
              <Text style={styles.changeLink}>[Change]</Text>
            </TouchableOpacity>
          </View>

          {/* Action Icons Row */}
          <View style={styles.headerActions}>
            {/* Host Dashboard Switch */}
            {onOpenHostMode && (
              <TouchableOpacity
                onPress={onOpenHostMode}
                style={styles.hostModeHeaderBtn}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel="Switch to Host Dashboard"
              >
                <Text style={styles.hostModeHeaderText}>HOST →</Text>
              </TouchableOpacity>
            )}

            {/* Search circular button */}
            <TouchableOpacity
              onPress={onOpenSearch}
              style={styles.iconCircle}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Search"
            >
              <Ionicons name="search" size={18} color={colors.black} />
            </TouchableOpacity>

            {/* Notification bell circular button */}
            <TouchableOpacity
              onPress={onOpenNotifications}
              style={styles.iconCircle}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Notifications"
            >
              <Ionicons name="notifications-outline" size={18} color={colors.black} />
              {unreadNotifCount > 0 && (
                <View style={styles.notifBadge}>
                  <Text style={styles.notifBadgeText}>
                    {unreadNotifCount > 9 ? '9+' : unreadNotifCount}
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            {/* Saved bookmark circular button */}
            {onOpenSaved && (
              <TouchableOpacity
                onPress={onOpenSaved}
                style={styles.iconCircle}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel="Saved events"
              >
                <Ionicons name="bookmark-outline" size={18} color={colors.black} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Filter Pills Row (Horizontal Scroll) */}
        <View style={styles.filterBarContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterPillsScroll}
          >
            {['ALL', 'THIS WEEKEND', 'RUNNING', 'TREKKING', 'CYCLING', 'YOGA'].map(
              (pill) => {
                const isActive = selectedCategory === pill;
                return (
                  <TouchableOpacity
                    key={pill}
                    onPress={() => setSelectedCategory(pill)}
                    style={[
                      styles.filterPill,
                      isActive && styles.filterPillActive,
                    ]}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.filterPillText,
                        isActive && styles.filterPillTextActive,
                      ]}
                    >
                      {pill}
                    </Text>
                  </TouchableOpacity>
                );
              }
            )}
          </ScrollView>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={colors.orange}
            />
          }
        >
          {/* FEATURED HERO CARD (Exact Screen 10) */}
          <TouchableOpacity
            onPress={() => onSelectEvent(heroEvent)}
            activeOpacity={0.92}
            style={styles.heroCard}
          >
            {/* Badges Row */}
            <View style={styles.heroBadgesRow}>
              {/* STREAK x4 Orange Tag */}
              <View style={styles.streakTag}>
                <Text style={styles.streakTagText}>STREAK x4</Text>
              </View>

              {/* Spots Left Dynamic Ribbon */}
              <View style={styles.spotsRibbon}>
                <Text style={styles.spotsRibbonText}>
                  {Math.max(0, (heroEvent.capacity || 50) - (heroEvent.attendeeCount || 0))} SPOTS LEFT
                </Text>
              </View>
            </View>

            {/* Hero Artwork with Mountains, Moon, and 2 Runners */}
            <View style={styles.heroArtworkWrap}>
              <Svg width="100%" height={150} viewBox="0 0 340 150">
                <Rect width="340" height="150" fill="#121316" />
                {/* Halftone dots in sky */}
                <G opacity={0.35}>
                  {Array.from({ length: 6 }).map((_, r) =>
                    Array.from({ length: 26 }).map((__, c) => (
                      <Circle
                        key={`h-dot-${r}-${c}`}
                        cx={c * 13 + 6}
                        cy={r * 13 + 6}
                        r={Math.max(0.7, 2 - r * 0.22)}
                        fill={colors.cream}
                      />
                    ))
                  )}
                </G>
                {/* Background Mountains */}
                <Polygon points="-20,120 70,68 160,120" fill="#1A1C24" />
                <Polygon points="140,120 240,62 360,120" fill="#1A1C24" />
                {/* Glowing Cream Moon */}
                <Circle cx="210" cy="72" r="42" fill={colors.cream} />
                {/* Foreground Black Hill */}
                <Path d="M -10 115 Q 160 85 350 115 L 350 150 L -10 150 Z" fill={colors.black} />
                {/* Runner 1 (Climbing uphill) */}
                <G transform="translate(130, 68) scale(0.72)">
                  <Circle cx="12" cy="6" r="5" fill={colors.black} />
                  <Path d="M 12 11 L 15 28" stroke={colors.black} strokeWidth="4" />
                  <Path d="M 6 15 L 14 18 L 22 13" stroke={colors.black} strokeWidth="3" />
                  <Path d="M 15 28 L 8 40 L 4 48" stroke={colors.black} strokeWidth="3.5" />
                  <Path d="M 15 28 L 22 38 L 26 44" stroke={colors.black} strokeWidth="3.5" />
                </G>
                {/* Runner 2 (In front of moon) */}
                <G transform="translate(182, 54) scale(0.85)">
                  <Circle cx="12" cy="6" r="5.5" fill={colors.black} />
                  <Path d="M 12 11 L 16 30" stroke={colors.black} strokeWidth="4.5" />
                  <Path d="M 4 16 L 14 20 L 24 14" stroke={colors.black} strokeWidth="3.5" />
                  <Path d="M 16 30 L 8 42 L 2 52" stroke={colors.black} strokeWidth="4" />
                  <Path d="M 16 30 L 25 40 L 30 46" stroke={colors.black} strokeWidth="4" />
                </G>
              </Svg>
            </View>

            {/* Event Meta Details */}
            <View style={styles.heroContent}>
              <Text style={styles.crewNameRow}>
                • {heroEvent.communityName || 'Stride Collective'}
              </Text>
              <Text style={styles.heroTitle}>{heroEvent.title}</Text>
              <Text style={styles.heroDateTime}>
                {heroEvent.dateDisplay || 'Sun 20 Oct'} · {heroEvent.time || '6:30 AM'} · {heroEvent.meetingPoint || 'Church Street, Gate 3'}
              </Text>

              {/* Price and Bookmark Row */}
              <View style={styles.heroBottomRow}>
                <Text style={styles.heroPrice}>
                  {heroEvent.eventPrice !== undefined
                    ? (heroEvent.eventPrice === 0 ? 'Free' : `₹${heroEvent.eventPrice}`)
                    : (heroEvent.ticketTypes?.[0]?.price !== undefined
                        ? (heroEvent.ticketTypes[0].price === 0 ? 'Free' : `₹${heroEvent.ticketTypes[0].price}`)
                        : '₹299')}
                </Text>
                <TouchableOpacity
                  onPress={(e) => {
                    e.stopPropagation();
                    toggleSave(heroEvent.id);
                  }}
                  activeOpacity={0.7}
                  style={styles.heroBookmarkBtn}
                >
                  <Ionicons
                    name={savedEventIds[heroEvent.id] ? 'bookmark' : 'bookmark-outline'}
                    size={22}
                    color={savedEventIds[heroEvent.id] ? colors.orange : colors.cream}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>

          {/* SECTION: THIS WEEK */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionHeading}>THIS WEEK</Text>
            <TouchableOpacity
              onPress={() => setShowFiltersModal(true)}
              activeOpacity={0.7}
            >
              <Text style={styles.seeAllText}>SEE ALL</Text>
            </TouchableOpacity>
          </View>

          {/* List Events Cards */}
          <View style={styles.thisWeekList}>
            {otherEvents.length === 0 ? (
              <View style={styles.noMoreEventsCard}>
                <Ionicons name="sparkles-outline" size={20} color={colors.orange} />
                <Text style={styles.noMoreEventsText}>
                  {filteredEvents.length <= 1
                    ? 'More athletic sessions and crew meetups drop every week.'
                    : 'No sessions match this category.'}
                </Text>
              </View>
            ) : (
              otherEvents.map((ev) => {
                const evPrice = ev.eventPrice !== undefined
                  ? (ev.eventPrice === 0 ? 'Free' : `₹${ev.eventPrice}`)
                  : (ev.ticketTypes?.[0]?.price !== undefined
                      ? (ev.ticketTypes[0].price === 0 ? 'Free' : `₹${ev.ticketTypes[0].price}`)
                      : 'Free');
                return (
                  <TouchableOpacity
                    key={ev.id}
                    onPress={() => onSelectEvent(ev)}
                    activeOpacity={0.85}
                    style={styles.cardItem}
                  >
                    <View style={styles.cardThumb}>
                      <View style={styles.dateTagInThumb}>
                        <Text style={styles.dateTagInThumbText}>
                          {ev.dateDisplay || ev.date || 'Upcoming'} · {ev.time || 'Morning'}
                        </Text>
                      </View>
                      <Ionicons
                        name={
                          ev.activity?.toLowerCase().includes('run')
                            ? 'walk-outline'
                            : ev.activity?.toLowerCase().includes('trek')
                            ? 'compass-outline'
                            : ev.activity?.toLowerCase().includes('cycl')
                            ? 'bicycle-outline'
                            : 'fitness-outline'
                        }
                        size={26}
                        color="#FF6B00"
                      />
                    </View>
                    <View style={styles.cardInfo}>
                      <Text style={styles.cardTitle}>{ev.title.toUpperCase()}</Text>
                      <Text style={styles.cardSub} numberOfLines={1}>
                        {ev.communityName || 'AltCrew'} · {ev.meetingPoint || ev.locationName || ev.locationCity || 'Meeting point'}
                      </Text>
                      <View style={styles.cardFooter}>
                        <Text style={styles.cardPrice}>{evPrice}</Text>
                        <Text style={styles.cardGoing}>{ev.attendeeCount || 0} GOING</Text>
                      </View>
                    </View>
                    <TouchableOpacity
                      onPress={(e) => {
                        e.stopPropagation();
                        toggleSave(ev.id);
                      }}
                      style={styles.cardBookmark}
                      activeOpacity={0.7}
                    >
                      <Ionicons
                        name={savedEventIds[ev.id] ? 'bookmark' : 'bookmark-outline'}
                        size={20}
                        color={savedEventIds[ev.id] ? colors.orange : colors.cream}
                      />
                    </TouchableOpacity>
                  </TouchableOpacity>
                );
              })
            )}
          </View>
        </ScrollView>

        {/* SCREEN 12: FILTERS MODAL */}
        <Modal
          visible={showFiltersModal}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowFiltersModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.filterSheet}>
              {/* Header */}
              <View style={styles.sheetHeader}>
                <Text style={styles.sheetTitle}>FILTERS</Text>
                <TouchableOpacity
                  onPress={() => setShowFiltersModal(false)}
                  style={styles.sheetCloseBtn}
                  activeOpacity={0.8}
                >
                  <Ionicons name="close" size={18} color={colors.black} />
                </TouchableOpacity>
              </View>

              {/* Section 1: WHEN */}
              <Text style={styles.filterSectionLabel}>WHEN</Text>
              <View style={styles.pillGroup}>
                {(['ANY DAY', 'TODAY', 'THIS WEEKEND', 'NEXT 7 DAYS'] as const).map(
                  (opt) => {
                    const isSelected = selectedWhen === opt;
                    return (
                      <TouchableOpacity
                        key={opt}
                        onPress={() => setSelectedWhen(opt)}
                        style={[
                          styles.filterPillSheet,
                          isSelected && styles.filterPillSelected,
                        ]}
                        activeOpacity={0.8}
                      >
                        <Text
                          style={[
                            styles.filterPillTextSheet,
                            isSelected && styles.filterPillTextSelected,
                          ]}
                        >
                          {opt}
                        </Text>
                      </TouchableOpacity>
                    );
                  }
                )}
              </View>

              {/* Section 2: DISTANCE */}
              <Text style={styles.filterSectionLabel}>DISTANCE</Text>
              <View style={styles.pillGroup}>
                {(['2 KM', '5 KM', '10 KM', '25 KM'] as const).map((dist) => {
                  const isSelected = selectedDistance === dist;
                  return (
                    <TouchableOpacity
                      key={dist}
                      onPress={() => setSelectedDistance(dist)}
                      style={[
                        styles.filterPillSheet,
                        isSelected && styles.filterPillSelected,
                      ]}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.filterPillTextSheet,
                          isSelected && styles.filterPillTextSelected,
                        ]}
                      >
                        {dist}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Section 3: PRICE */}
              <Text style={styles.filterSectionLabel}>PRICE</Text>
              <View style={styles.pillGroup}>
                {(['ANY', 'FREE', 'UNDER ₹500'] as const).map((pr) => {
                  const isSelected = selectedPrice === pr;
                  return (
                    <TouchableOpacity
                      key={pr}
                      onPress={() => setSelectedPrice(pr)}
                      style={[
                        styles.filterPillSheet,
                        isSelected && styles.filterPillSelected,
                      ]}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.filterPillTextSheet,
                          isSelected && styles.filterPillTextSelected,
                        ]}
                      >
                        {pr}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Button: SHOW 24 EVENTS */}
              <TouchableOpacity
                onPress={() => setShowFiltersModal(false)}
                activeOpacity={0.88}
                style={styles.showEventsBtn}
              >
                <Text style={styles.showEventsBtnText}>SHOW 24 EVENTS</Text>
              </TouchableOpacity>

              {/* Reset link */}
              <TouchableOpacity
                onPress={() => {
                  setSelectedWhen('ANY DAY');
                  setSelectedDistance('10 KM');
                  setSelectedPrice('ANY');
                }}
                activeOpacity={0.7}
                style={styles.resetTouch}
              >
                <Text style={styles.resetText}>Reset</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Location Selector Modal */}
        <LocationSelectorModal
          visible={showLocationModal}
          currentSelected={userLocation}
          onClose={() => setShowLocationModal(false)}
          onSelectLocation={async (loc) => {
            if (setUserLocation) {
              await setUserLocation(loc);
            }
            setShowLocationModal(false);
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 6,
  },
  headerLeftCol: {
    flex: 1,
  },
  screenTitle: {
    fontFamily: fonts.display,
    fontSize: 36,
    lineHeight: 36,
    color: colors.cream,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  locationDot: {
    color: colors.orange,
    fontSize: 16,
    marginRight: 4,
  },
  locationText: {
    fontFamily: fonts.text400,
    fontSize: 13,
    color: colors.mutedOnBlack,
    maxWidth: 190,
  },
  changeLink: {
    fontFamily: fonts.text700,
    fontSize: 12,
    color: colors.orange,
    marginLeft: 6,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifBadge: {
    position: 'absolute',
    top: -3,
    right: -3,
    backgroundColor: colors.orange,
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 1,
    minWidth: 16,
    alignItems: 'center',
  },
  notifBadgeText: {
    fontFamily: fonts.text700,
    fontSize: 10,
    color: colors.black,
  },
  filterBarContainer: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#18191E',
  },
  filterPillsScroll: {
    paddingHorizontal: spacing.gutter,
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: '#33353E',
    backgroundColor: 'transparent',
  },
  filterPillActive: {
    backgroundColor: colors.orange,
    borderColor: colors.orange,
  },
  filterPillText: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  filterPillTextActive: {
    color: colors.black,
    fontWeight: '900',
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 110,
  },
  heroCard: {
    backgroundColor: '#121316',
    borderRadius: radius.card,
    borderWidth: borders.ink,
    borderColor: '#24262E',
    overflow: 'hidden',
    marginBottom: 24,
  },
  heroBadgesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 10,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  streakTag: {
    backgroundColor: colors.orange,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  streakTagText: {
    fontFamily: fonts.display,
    fontSize: 11,
    color: colors.black,
    letterSpacing: 0.5,
  },
  spotsRibbon: {
    backgroundColor: colors.cream,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  spotsRibbonText: {
    fontFamily: fonts.display,
    fontSize: 11,
    color: colors.black,
    letterSpacing: 0.5,
  },
  heroArtworkWrap: {
    width: '100%',
    height: 150,
    overflow: 'hidden',
  },
  heroContent: {
    padding: 14,
  },
  crewNameRow: {
    fontFamily: fonts.text700,
    fontSize: 12,
    color: colors.orange,
    marginBottom: 3,
  },
  heroTitle: {
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 25,
    color: colors.cream,
    letterSpacing: 0.3,
    marginBottom: 4,
  },
  heroDateTime: {
    fontFamily: fonts.text400,
    fontSize: 13,
    color: colors.dimOnBlack,
    marginBottom: 10,
  },
  heroBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroPrice: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.orange,
  },
  heroBookmarkBtn: {
    padding: 6,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionHeading: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.cream,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  seeAllText: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: colors.orange,
    letterSpacing: 0.5,
  },
  thisWeekList: {
    gap: 12,
  },
  cardItem: {
    flexDirection: 'row',
    backgroundColor: '#121316',
    borderRadius: radius.card,
    borderWidth: borders.ink,
    borderColor: '#24262E',
    padding: 12,
    alignItems: 'center',
  },
  cardThumb: {
    width: 74,
    height: 74,
    borderRadius: radius.miniPoster,
    backgroundColor: '#1C1E24',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  dateTagInThumb: {
    position: 'absolute',
    top: 3,
    left: 3,
    right: 3,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 4,
    paddingVertical: 1,
    paddingHorizontal: 2,
    alignItems: 'center',
  },
  dateTagInThumbText: {
    fontFamily: fonts.text700,
    fontSize: 8,
    color: colors.cream,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.cream,
    letterSpacing: 0.3,
    marginBottom: 3,
  },
  cardSub: {
    fontFamily: fonts.text400,
    fontSize: 12,
    color: colors.dimOnBlack,
    marginBottom: 6,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cardPrice: {
    fontFamily: fonts.text700,
    fontSize: 13,
    color: colors.orange,
  },
  cardGoing: {
    fontFamily: fonts.text700,
    fontSize: 11,
    color: colors.dimOnBlack,
  },
  cardBookmark: {
    padding: 8,
  },
  /* Screen 12 Filters Modal */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  filterSheet: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 36,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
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
    backgroundColor: '#E6DECD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterSectionLabel: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: colors.black,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 8,
    marginTop: 10,
  },
  pillGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10,
  },
  filterPillSheet: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.black,
    backgroundColor: 'transparent',
  },
  filterPillSelected: {
    backgroundColor: colors.orange,
    borderColor: colors.orange,
  },
  filterPillTextSheet: {
    fontFamily: fonts.display,
    fontSize: 12.5,
    color: colors.black,
    letterSpacing: 0.5,
  },
  filterPillTextSelected: {
    color: colors.black,
    fontWeight: '900',
  },
  showEventsBtn: {
    width: '100%',
    height: 50,
    backgroundColor: colors.black,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    marginBottom: 10,
  },
  showEventsBtnText: {
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.cream,
    letterSpacing: 0.6,
  },
  resetTouch: {
    alignSelf: 'center',
    padding: 6,
  },
  resetText: {
    fontFamily: fonts.text500,
    fontSize: 13,
    color: colors.black,
    textDecorationLine: 'underline',
  },
  noMoreEventsCard: {
    backgroundColor: '#161820',
    borderRadius: radius.card,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: '#242734',
    marginVertical: 8,
  },
  noMoreEventsText: {
    fontFamily: fonts.text500,
    fontSize: 12,
    color: '#8E8E93',
    flex: 1,
    lineHeight: 16,
  },
});
