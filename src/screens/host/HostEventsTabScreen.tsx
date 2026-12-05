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
import Svg, { Rect, Circle, Path, G } from 'react-native-svg';
import {
  colors,
  typography,
  spacing,
  radius,
} from '../../theme/headliner';
import {
  TabBar,
  TabName,
} from '../../components/headliner';
import { HostCreateSheet } from './HostCreateSheet';

export interface HostEventItem {
  id: string;
  title: string;
  dateStr: string;
  bookedStr: string;
  priceStr: string;
  status: 'LIVE' | 'DRAFT' | 'PAST';
  theme: 'orange' | 'pink' | 'cobalt';
}

export interface HostEventsTabScreenProps {
  currentTab?: TabName;
  events?: HostEventItem[];
  onTabPress: (tab: TabName) => void;
  onPlusPress?: () => void;
  onCreateEvent: () => void;
  onCreateMembership?: () => void;
  onBroadcast?: () => void;
  onManageEvent?: (eventId: string) => void;
}

export const HostEventsTabScreen: React.FC<HostEventsTabScreenProps> = ({
  currentTab = 'EVENTS',
  events = [],
  onTabPress,
  onPlusPress,
  onCreateEvent,
  onCreateMembership,
  onBroadcast,
  onManageEvent,
}) => {
  const [activeFilter, setActiveFilter] = useState<'UPCOMING' | 'PAST' | 'DRAFTS'>('UPCOMING');
  const [createSheetVisible, setCreateSheetVisible] = useState(false);

  // Pre-generate halftone dots for Trek thumbnail
  const trekDots: Array<{ x: number; y: number; r: number }> = [];
  for (let y = 3; y < 35; y += 4.5) {
    for (let x = 3; x < 58; x += 4.5) {
      trekDots.push({ x, y, r: 0.95 });
    }
  }

  // Pre-generate halftone dots for Yoga thumbnail
  const yogaDots: Array<{ x: number; y: number; r: number }> = [];
  for (let y = 3; y < 40; y += 4.5) {
    for (let x = 3; x < 58; x += 4.5) {
      yogaDots.push({ x, y, r: 0.95 });
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Top Bar: YOUR (cream) EVENTS (orange) Title + "+ NEW" Pill Button */}
          <View style={styles.topBar}>
            <View style={styles.titleRow}>
              <Text style={styles.titleCream}>YOUR </Text>
              <Text style={styles.titleOrange}>EVENTS</Text>
            </View>

            <TouchableOpacity
              onPress={onCreateEvent}
              activeOpacity={0.85}
              style={styles.newBtn}
              accessibilityRole="button"
              accessibilityLabel="Create new event"
            >
              <Text style={styles.newBtnText}>+ NEW</Text>
            </TouchableOpacity>
          </View>

          {/* Filter Tabs: UPCOMING | PAST | DRAFTS */}
          <View style={styles.filterRow}>
            {/* 1. UPCOMING */}
            <TouchableOpacity
              onPress={() => setActiveFilter('UPCOMING')}
              activeOpacity={0.85}
              style={[
                styles.filterPill,
                activeFilter === 'UPCOMING'
                  ? styles.filterPillActive
                  : styles.filterPillInactive,
              ]}
              accessibilityRole="tab"
              accessibilityState={{ selected: activeFilter === 'UPCOMING' }}
              accessibilityLabel="Upcoming events"
            >
              <Text
                style={[
                  styles.filterPillText,
                  activeFilter === 'UPCOMING'
                    ? styles.filterPillTextActive
                    : styles.filterPillTextInactive,
                ]}
              >
                UPCOMING
              </Text>
            </TouchableOpacity>

            {/* 2. PAST */}
            <TouchableOpacity
              onPress={() => setActiveFilter('PAST')}
              activeOpacity={0.85}
              style={[
                styles.filterPill,
                activeFilter === 'PAST'
                  ? styles.filterPillActive
                  : styles.filterPillInactive,
              ]}
              accessibilityRole="tab"
              accessibilityState={{ selected: activeFilter === 'PAST' }}
              accessibilityLabel="Past events"
            >
              <Text
                style={[
                  styles.filterPillText,
                  activeFilter === 'PAST'
                    ? styles.filterPillTextActive
                    : styles.filterPillTextInactive,
                ]}
              >
                PAST
              </Text>
            </TouchableOpacity>

            {/* 3. DRAFTS */}
            <TouchableOpacity
              onPress={() => setActiveFilter('DRAFTS')}
              activeOpacity={0.85}
              style={[
                styles.filterPill,
                activeFilter === 'DRAFTS'
                  ? styles.filterPillActive
                  : styles.filterPillInactive,
              ]}
              accessibilityRole="tab"
              accessibilityState={{ selected: activeFilter === 'DRAFTS' }}
              accessibilityLabel="Draft events"
            >
              <Text
                style={[
                  styles.filterPillText,
                  activeFilter === 'DRAFTS'
                    ? styles.filterPillTextActive
                    : styles.filterPillTextInactive,
                ]}
              >
                DRAFTS
              </Text>
            </TouchableOpacity>
          </View>

          {/* Events List */}
          {activeFilter === 'UPCOMING' && (
            <View style={styles.eventsList}>
              {events && events.filter((e) => e.status === 'LIVE' || !e.status).length > 0 ? (
                events
                  .filter((e) => e.status === 'LIVE' || !e.status)
                  .map((item, idx) => (
                    <TouchableOpacity
                      key={item.id || idx}
                      onPress={() => onManageEvent?.(item.id)}
                      activeOpacity={0.9}
                      style={styles.eventCard}
                      accessibilityRole="button"
                      accessibilityLabel={`${item.title} event card`}
                    >
                      <View style={styles.thumbWrapper}>
                        <Svg width={62} height={62} viewBox="0 0 60 60">
                          <Rect
                            width={60}
                            height={60}
                            fill={
                              item.theme === 'pink'
                                ? '#FF9BB2'
                                : item.theme === 'cobalt'
                                ? '#2447F5'
                                : '#F26B1D'
                            }
                          />
                          <G fill={colors.black} opacity={0.65}>
                            {trekDots.map((d, i) => (
                              <Circle key={i} cx={d.x} cy={d.y} r={d.r} />
                            ))}
                          </G>
                          <Path
                            d="M 0 60 L 0 34 L 18 16 L 34 30 L 46 18 L 60 36 L 60 60 Z"
                            fill={colors.black}
                          />
                        </Svg>
                      </View>

                      <View style={styles.cardInfoCol}>
                        <Text style={styles.cardDateText}>{item.dateStr}</Text>
                        <Text style={styles.cardTitleText}>{item.title}</Text>
                        <Text style={styles.cardSubText}>
                          {item.bookedStr} · {item.priceStr}
                        </Text>
                      </View>

                      <View style={styles.liveBadge}>
                        <Text style={styles.liveBadgeText}>LIVE</Text>
                      </View>
                    </TouchableOpacity>
                  ))
              ) : (
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyTitle}>NO UPCOMING EVENTS</Text>
                  <Text style={styles.emptySub}>
                    Create an event to start building your crew roster.
                  </Text>
                  <TouchableOpacity
                    onPress={onCreateEvent}
                    activeOpacity={0.85}
                    style={[styles.newBtn, { alignSelf: 'center', marginTop: 14, paddingHorizontal: 24 }]}
                  >
                    <Text style={styles.newBtnText}>+ CREATE AN EVENT</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          )}

          {activeFilter === 'PAST' && (
            <View style={styles.emptyContainer}>
              {events && events.filter((e) => e.status === 'PAST').length > 0 ? (
                events
                  .filter((e) => e.status === 'PAST')
                  .map((item, idx) => (
                    <TouchableOpacity
                      key={item.id || idx}
                      onPress={() => onManageEvent?.(item.id)}
                      activeOpacity={0.9}
                      style={styles.eventCard}
                    >
                      <View style={styles.cardInfoCol}>
                        <Text style={styles.cardDateText}>{item.dateStr}</Text>
                        <Text style={styles.cardTitleText}>{item.title}</Text>
                        <Text style={styles.cardSubText}>
                          {item.bookedStr} · {item.priceStr}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))
              ) : (
                <>
                  <Text style={styles.emptyTitle}>NO PAST EVENTS</Text>
                  <Text style={styles.emptySub}>
                    Events you host will appear here once completed.
                  </Text>
                </>
              )}
            </View>
          )}

          {activeFilter === 'DRAFTS' && (
            <View style={styles.emptyContainer}>
              {events && events.filter((e) => e.status === 'DRAFT').length > 0 ? (
                events
                  .filter((e) => e.status === 'DRAFT')
                  .map((item, idx) => (
                    <TouchableOpacity
                      key={item.id || idx}
                      onPress={() => onManageEvent?.(item.id)}
                      activeOpacity={0.9}
                      style={styles.eventCard}
                    >
                      <View style={styles.cardInfoCol}>
                        <Text style={styles.cardDateText}>{item.dateStr}</Text>
                        <Text style={styles.cardTitleText}>{item.title}</Text>
                        <Text style={styles.cardSubText}>
                          {item.bookedStr} · {item.priceStr}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  ))
              ) : (
                <>
                  <Text style={styles.emptyTitle}>NO DRAFTS</Text>
                  <Text style={styles.emptySub}>
                    Saved draft events will be listed here.
                  </Text>
                </>
              )}
            </View>
          )}
        </ScrollView>

        {/* 5-Item Headliner TabBar with EVENTS tab active */}
        <TabBar
          currentTab={currentTab}
          onTabPress={onTabPress}
          onPlusPress={() => setCreateSheetVisible(true)}
        />

        {/* Bottom Create Sheet when + is pressed */}
        <HostCreateSheet
          visible={createSheetVisible}
          onClose={() => setCreateSheetVisible(false)}
          onCreateEvent={() => {
            setCreateSheetVisible(false);
            onCreateEvent();
          }}
          onCreateMembership={() => {
            setCreateSheetVisible(false);
            onCreateMembership?.();
          }}
          onBroadcast={() => {
            setCreateSheetVisible(false);
            onBroadcast?.();
          }}
          onAddCoHost={() => setCreateSheetVisible(false)}
          onCreateAnotherCrew={() => setCreateSheetVisible(false)}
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
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 14,
    paddingBottom: 130,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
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
  newBtn: {
    backgroundColor: colors.orange,
    borderRadius: radius.pill,
    paddingVertical: 9,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  newBtnText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 16,
    letterSpacing: 0.6,
    color: colors.black,
    textTransform: 'uppercase',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 22,
  },
  filterPill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterPillActive: {
    backgroundColor: colors.cream,
  },
  filterPillInactive: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.cream,
  },
  filterPillText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 15,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  filterPillTextActive: {
    color: colors.black,
  },
  filterPillTextInactive: {
    color: colors.cream,
  },
  eventsList: {
    gap: 14,
  },
  eventCard: {
    backgroundColor: colors.cream,
    borderRadius: 18,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbWrapper: {
    width: 62,
    height: 62,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 12,
    backgroundColor: colors.black,
  },
  cardInfoCol: {
    flex: 1,
    paddingRight: 8,
  },
  cardDateText: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12.5,
    color: '#666666',
    marginBottom: 2,
  },
  cardTitleText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 21,
    lineHeight: 23,
    color: colors.black,
    letterSpacing: 0.4,
    marginBottom: 3,
  },
  cardSubText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 12.5,
    color: '#222222',
  },
  liveBadge: {
    backgroundColor: '#2DB56A',
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveBadgeText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 12,
    fontWeight: '700',
    color: colors.black,
    letterSpacing: 0.4,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 26,
    color: colors.cream,
    marginBottom: 8,
  },
  emptySub: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
  },
});
