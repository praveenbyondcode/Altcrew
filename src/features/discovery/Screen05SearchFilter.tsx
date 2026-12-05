import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, spacing, radius, borders } from '../../theme/headliner';
import { AltEvent } from '../../types';
import { useApp } from '../../store/AppContext';

interface Screen05SearchFilterProps {
  onBack: () => void;
  onSelectEvent: (event: AltEvent) => void;
  onStartOwnCrew?: () => void;
}

export const Screen05SearchFilter: React.FC<Screen05SearchFilterProps> = ({
  onBack,
  onSelectEvent,
  onStartOwnCrew,
}) => {
  const { events, refreshEvents } = useApp();
  const [query, setQuery] = useState('runs');
  const [showFiltersModal, setShowFiltersModal] = useState(false);

  // Filter States (Screen 12)
  const [selectedWhen, setSelectedWhen] = useState<'ANY DAY' | 'TODAY' | 'THIS WEEKEND' | 'NEXT 7 DAYS'>('THIS WEEKEND');
  const [selectedDistance, setSelectedDistance] = useState<'2 KM' | '5 KM' | '10 KM' | '25 KM'>('10 KM');
  const [selectedPrice, setSelectedPrice] = useState<'ANY' | 'FREE' | 'UNDER ₹500'>('ANY');

  useEffect(() => {
    refreshEvents?.();
  }, []);

  // Filter logic
  const filteredEvents = useMemo(() => {
    const cleanQ = query.trim().toLowerCase();
    if (!cleanQ) return events;

    return events.filter((evt) => {
      const matchTitle = (evt.title || '').toLowerCase().includes(cleanQ);
      const matchActivity = (evt.activity || '').toLowerCase().includes(cleanQ);
      const matchCommunity = (evt.communityName || '').toLowerCase().includes(cleanQ);
      const matchLocation = (evt.meetingPoint || '').toLowerCase().includes(cleanQ);
      return matchTitle || matchActivity || matchCommunity || matchLocation;
    });
  }, [query, events]);

  const handleClear = () => {
    setQuery('');
  };

  const handleResetFilters = () => {
    setSelectedWhen('ANY DAY');
    setSelectedDistance('10 KM');
    setSelectedPrice('ANY');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Search Input Bar (Exact Figma style) */}
        <View style={styles.topSearchRow}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.backBtn}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Back"
          >
            <Ionicons name="chevron-back" size={20} color={colors.cream} />
          </TouchableOpacity>

          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color="#08090C" style={styles.searchIcon} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search events, crews..."
              placeholderTextColor="#666666"
              style={styles.searchInput}
              autoCapitalize="none"
              autoCorrect={false}
            />
            {query.length > 0 && (
              <TouchableOpacity
                onPress={handleClear}
                style={styles.clearBtn}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
              >
                <Ionicons name="close-circle" size={18} color="#08090C" />
              </TouchableOpacity>
            )}
            <TouchableOpacity
              onPress={() => setShowFiltersModal(true)}
              style={styles.filterTrigger}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel="Open filters"
            >
              <Ionicons name="options-outline" size={17} color="#08090C" />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {filteredEvents.length > 0 ? (
            /* --- SCREEN 11: MATCHING RESULTS VIEW --- */
            <>
              {/* Event Result Cards */}
              <View style={styles.resultsList}>
                {filteredEvents.map((evt) => {
                  const minPrice = Math.min(
                    ...(evt.ticketTypes?.map((t) => t.price) || [299])
                  );
                  const priceStr = minPrice === 0 ? 'FREE' : `₹${minPrice}`;

                  return (
                    <TouchableOpacity
                      key={evt.id}
                      onPress={() => onSelectEvent(evt)}
                      activeOpacity={0.85}
                      style={styles.eventCard}
                    >
                      <View style={styles.thumbBox}>
                        <Ionicons name="image-outline" size={24} color="#666666" />
                      </View>
                      <View style={styles.eventInfo}>
                        <Text style={styles.eventTitle} numberOfLines={1}>
                          {evt.title}
                        </Text>
                        <Text style={styles.eventMeta} numberOfLines={1}>
                          {evt.communityName || 'Stride Collective'} · {evt.meetingPoint || 'Church Street, Gate 3'}
                        </Text>
                        <Text style={styles.eventPrice}>{priceStr}</Text>
                      </View>
                      <TouchableOpacity
                        style={styles.bookmarkTouch}
                        activeOpacity={0.7}
                      >
                        <Ionicons name="bookmark-outline" size={20} color={colors.cream} />
                      </TouchableOpacity>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Suggestion Prompt Banner: DIDN'T FIND YOUR CREW? Start your own crew -> */}
              <TouchableOpacity
                onPress={onStartOwnCrew || onBack}
                activeOpacity={0.85}
                style={styles.promptBanner}
              >
                <View style={styles.promptLeft}>
                  <Text style={styles.promptTitle}>DIDN'T FIND YOUR CREW?</Text>
                  <Text style={styles.promptSub}>Start your own crew →</Text>
                </View>
                <Ionicons name="arrow-forward" size={18} color={colors.cream} />
              </TouchableOpacity>

              {/* Quick Filter Pills Row */}
              <View style={styles.quickFilterRow}>
                <TouchableOpacity
                  onPress={() => setShowFiltersModal(true)}
                  style={styles.quickFilterPill}
                  activeOpacity={0.8}
                >
                  <Text style={styles.quickFilterText}>PICK ON MAP</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setShowFiltersModal(true)}
                  style={styles.quickFilterPill}
                  activeOpacity={0.8}
                >
                  <Text style={styles.quickFilterText}>THIS WEEKEND</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setShowFiltersModal(true)}
                  style={styles.quickFilterPill}
                  activeOpacity={0.8}
                >
                  <Text style={styles.quickFilterText}>UNDER ₹500</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            /* --- SCREEN 11b: NOTHING YET (EMPTY STATE) --- */
            <View style={styles.emptyContainer}>
              {/* Compass Badge */}
              <View style={styles.compassBadge}>
                <Ionicons name="compass" size={32} color={colors.black} />
              </View>

              {/* Title: NOTHING YET (Electric Orange Anton Display Font) */}
              <Text style={styles.nothingYetTitle}>NOTHING YET</Text>

              {/* Subtitle - Exact copy from Figma artboard 11b */}
              <Text style={styles.nothingYetSub}>
                No events for '{query}' near you right now. Follow to get alerted for you, when they post one.
              </Text>

              {/* Suggestion Category Pills */}
              <View style={styles.suggestionPillsRow}>
                {['CRICKET', 'CYCLING', 'RUNNING'].map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setQuery(cat.toLowerCase())}
                    style={styles.suggestionPill}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.suggestionPillText}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Clear search link */}
              <TouchableOpacity
                onPress={handleClear}
                activeOpacity={0.7}
                style={styles.clearSearchTouch}
              >
                <Text style={styles.clearSearchText}>Clear search</Text>
              </TouchableOpacity>

              {/* Primary Action Button: BROWSE ALL EVENTS -> */}
              <TouchableOpacity
                onPress={() => setQuery('')}
                activeOpacity={0.85}
                style={styles.browseAllBtn}
              >
                <Text style={styles.browseAllText}>BROWSE ALL EVENTS →</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>

        {/* --- SCREEN 12: FILTERS MODAL / BOTTOM SHEET --- */}
        <Modal
          visible={showFiltersModal}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowFiltersModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.filterSheet}>
              {/* Header: FILTERS + Close (✕) */}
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
                          styles.filterPill,
                          isSelected && styles.filterPillSelected,
                        ]}
                        activeOpacity={0.8}
                      >
                        <Text
                          style={[
                            styles.filterPillText,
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
                        styles.filterPill,
                        isSelected && styles.filterPillSelected,
                      ]}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.filterPillText,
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
                        styles.filterPill,
                        isSelected && styles.filterPillSelected,
                      ]}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.filterPillText,
                          isSelected && styles.filterPillTextSelected,
                        ]}
                      >
                        {pr}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Primary Action Button: SHOW 24 EVENTS */}
              <TouchableOpacity
                onPress={() => setShowFiltersModal(false)}
                activeOpacity={0.88}
                style={styles.showEventsBtn}
              >
                <Text style={styles.showEventsBtnText}>SHOW 24 EVENTS</Text>
              </TouchableOpacity>

              {/* Reset link */}
              <TouchableOpacity
                onPress={handleResetFilters}
                activeOpacity={0.7}
                style={styles.resetTouch}
              >
                <Text style={styles.resetText}>Reset</Text>
              </TouchableOpacity>
            </View>
          </View>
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
  topSearchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 10,
    gap: 8,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: '#1C1C1E',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  searchBar: {
    flex: 1,
    height: 44,
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.text500,
    fontSize: 15,
    color: colors.black,
    paddingVertical: 0,
  },
  clearBtn: {
    padding: 4,
    marginRight: 4,
  },
  filterTrigger: {
    padding: 4,
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 110,
  },
  resultsList: {
    gap: 12,
    marginBottom: 16,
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
    fontSize: 18,
    lineHeight: 20,
    color: colors.cream,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    marginBottom: 3,
  },
  eventMeta: {
    fontFamily: fonts.text400,
    fontSize: 12,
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
  promptBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#121316',
    borderRadius: radius.card,
    borderWidth: borders.ink,
    borderColor: '#24262E',
    padding: 14,
    marginBottom: 18,
  },
  promptLeft: {
    flex: 1,
  },
  promptTitle: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: colors.cream,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  promptSub: {
    fontFamily: fonts.text400,
    fontSize: 12,
    color: colors.orange,
  },
  quickFilterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  quickFilterPill: {
    backgroundColor: '#1C1E24',
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#2E313D',
  },
  quickFilterText: {
    fontFamily: fonts.display,
    fontSize: 11.5,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  /* Screen 11b Empty State */
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 48,
    paddingHorizontal: 12,
  },
  compassBadge: {
    width: 68,
    height: 68,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  nothingYetTitle: {
    fontFamily: fonts.display,
    fontSize: 48,
    lineHeight: 46,
    color: colors.orange,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
    textAlign: 'center',
  },
  nothingYetSub: {
    fontFamily: fonts.text400,
    fontSize: 14,
    lineHeight: 20,
    color: colors.mutedOnBlack,
    textAlign: 'center',
    marginBottom: 24,
    maxWidth: 320,
  },
  suggestionPillsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 28,
  },
  suggestionPill: {
    backgroundColor: '#1E2026',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: '#2E313D',
  },
  suggestionPillText: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  clearSearchTouch: {
    marginBottom: 22,
    padding: 6,
  },
  clearSearchText: {
    fontFamily: fonts.text500,
    fontSize: 13,
    color: colors.dimOnBlack,
    textDecorationLine: 'underline',
  },
  browseAllBtn: {
    width: '100%',
    height: 52,
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  browseAllText: {
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.black,
    letterSpacing: 0.6,
  },
  /* Screen 12 Filters Modal */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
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
    marginBottom: 18,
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
    marginBottom: 12,
  },
  filterPill: {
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
  filterPillText: {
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
    marginTop: 16,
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
});
