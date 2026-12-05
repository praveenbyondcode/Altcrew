import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  fonts,
  spacing,
} from '../../theme/headliner';

export interface GuestAttendee {
  id: string;
  name: string;
  initial: string;
  avatarColor: string;
  paidAmount: number;
  waiverSigned: boolean;
  paceGroup: string;
  checkedIn: boolean;
  phone?: string;
}

export interface HostEventGuestListScreenProps {
  eventName?: string;
  totalCapacity?: number;
  initialAttendees?: GuestAttendee[];
  onBack: () => void;
  onShareEvent?: () => void;
  onOpenCheckInScanner?: () => void;
  onToggleCheckIn?: (attendeeId: string, willBeCheckedIn: boolean) => void;
}

const DEFAULT_ATTENDEES: GuestAttendee[] = [];

export const HostEventGuestListScreen: React.FC<HostEventGuestListScreenProps> = ({
  eventName = 'EVENT GUEST LIST',
  totalCapacity = 50,
  initialAttendees = DEFAULT_ATTENDEES,
  onBack,
  onShareEvent,
  onOpenCheckInScanner,
  onToggleCheckIn,
}) => {
  const [attendees, setAttendees] = useState<GuestAttendee[]>(initialAttendees);
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'CHECKED_IN' | 'NOT_YET'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setAttendees(initialAttendees);
  }, [initialAttendees]);

  const spotsLeft = Math.max(0, totalCapacity - attendees.length);

  const toggleCheckIn = (id: string) => {
    const target = attendees.find((a) => a.id === id);
    const nextStatus = target ? !target.checkedIn : true;
    setAttendees((prev) =>
      prev.map((att) =>
        att.id === id ? { ...att, checkedIn: !att.checkedIn } : att
      )
    );
    if (onToggleCheckIn) {
      onToggleCheckIn(id, nextStatus);
    }
  };

  const filteredAttendees = attendees.filter((att) => {
    // Filter by tab
    if (activeFilter === 'CHECKED_IN' && !att.checkedIn) return false;
    if (activeFilter === 'NOT_YET' && att.checkedIn) return false;

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = att.name.toLowerCase().includes(q);
      const matchPhone = att.phone?.toLowerCase().includes(q);
      return matchName || matchPhone;
    }
    return true;
  });

  const handleExportWhatsApp = async () => {
    const listText = attendees
      .map(
        (a, i) =>
          `${i + 1}. ${a.name} - ${a.paceGroup} (${a.checkedIn ? 'Checked-in' : 'Not yet'})`
      )
      .join('\n');

    try {
      await Share.share({
        message: `*Guest List for ${eventName}*\nTotal registered: ${attendees.length}/${totalCapacity}\n\n${listText}`,
      });
    } catch {
      // dismissed
    }
  };

  const handleShare = () => {
    if (onShareEvent) {
      onShareEvent();
    } else {
      Share.share({
        message: `Join our upcoming event: ${eventName}! 34 spots still open. Book now on Alt Crew!`,
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Header: Circular Back Button & Event Title Tag */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={onBack}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backBtnCircle}
          >
            <Ionicons name="chevron-back" size={24} color={colors.black} />
          </TouchableOpacity>

          <Text style={styles.headerEventTitle}>{eventName}</Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Title & Subtitle */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleRow}>
              <Text style={styles.titleCream}>GUEST </Text>
              <Text style={styles.titleOrange}>LIST</Text>
            </Text>
            <Text style={styles.subtitle}>
              {attendees.length} going · {spotsLeft} spots left
            </Text>
          </View>

          {/* Search Bar Input */}
          <View style={styles.searchBar}>
            <Ionicons
              name="search"
              size={18}
              color="#08090C"
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search by name or phone"
              placeholderTextColor="#746D5F"
              clearButtonMode="while-editing"
              accessibilityLabel="Search by name or phone"
            />
          </View>

          {/* Filter Pills Row */}
          <View style={styles.filterPillsRow}>
            {/* 1. ALL */}
            <TouchableOpacity
              onPress={() => setActiveFilter('ALL')}
              activeOpacity={0.85}
              style={[
                styles.filterPill,
                activeFilter === 'ALL'
                  ? styles.filterPillActive
                  : styles.filterPillInactive,
              ]}
            >
              <Text
                style={[
                  styles.filterPillText,
                  activeFilter === 'ALL'
                    ? styles.filterPillTextActive
                    : styles.filterPillTextInactive,
                ]}
              >
                ALL
              </Text>
            </TouchableOpacity>

            {/* 2. CHECKED IN */}
            <TouchableOpacity
              onPress={() => setActiveFilter('CHECKED_IN')}
              activeOpacity={0.85}
              style={[
                styles.filterPill,
                activeFilter === 'CHECKED_IN'
                  ? styles.filterPillActive
                  : styles.filterPillInactive,
              ]}
            >
              <Text
                style={[
                  styles.filterPillText,
                  activeFilter === 'CHECKED_IN'
                    ? styles.filterPillTextActive
                    : styles.filterPillTextInactive,
                ]}
              >
                CHECKED IN
              </Text>
            </TouchableOpacity>

            {/* 3. NOT YET */}
            <TouchableOpacity
              onPress={() => setActiveFilter('NOT_YET')}
              activeOpacity={0.85}
              style={[
                styles.filterPill,
                activeFilter === 'NOT_YET'
                  ? styles.filterPillActive
                  : styles.filterPillInactive,
              ]}
            >
              <Text
                style={[
                  styles.filterPillText,
                  activeFilter === 'NOT_YET'
                    ? styles.filterPillTextActive
                    : styles.filterPillTextInactive,
                ]}
              >
                NOT YET
              </Text>
            </TouchableOpacity>
          </View>

          {/* Attendees List */}
          <View style={styles.attendeesList}>
            {filteredAttendees.length > 0 ? (
              filteredAttendees.map((att) => {
                const metaStr = `Paid ₹${att.paidAmount} · ${
                  att.waiverSigned ? 'Waiver signed' : 'Waiver pending'
                } · ${att.paceGroup}`;

                return (
                  <View key={att.id} style={styles.guestCard}>
                    {/* Pink Circle Avatar */}
                    <View
                      style={[
                        styles.avatarCircle,
                        { backgroundColor: att.avatarColor || colors.pink },
                      ]}
                    >
                      <Text style={styles.avatarInitial}>{att.initial}</Text>
                    </View>

                    {/* Name and Metadata */}
                    <View style={styles.guestInfoCol}>
                      <Text style={styles.guestName}>{att.name}</Text>
                      <Text style={styles.guestMeta}>{metaStr}</Text>
                    </View>

                    {/* Check-In Toggle Pill */}
                    <TouchableOpacity
                      onPress={() => toggleCheckIn(att.id)}
                      activeOpacity={0.8}
                      style={[
                        styles.checkInBtn,
                        att.checkedIn && styles.checkInBtnActive,
                      ]}
                      accessibilityRole="button"
                      accessibilityLabel={`Check in ${att.name}`}
                    >
                      <Text
                        style={[
                          styles.checkInBtnText,
                          att.checkedIn && styles.checkInBtnTextActive,
                        ]}
                      >
                        {att.checkedIn ? 'CHECKED IN' : 'CHECK IN'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                );
              })
            ) : (
              <View style={[styles.guestCard, { paddingVertical: 24, justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={[styles.guestName, { textAlign: 'center', marginBottom: 4 }]}>NO ATTENDEES YET</Text>
                <Text style={[styles.guestMeta, { textAlign: 'center' }]}>
                  {searchQuery ? 'No attendees match your search.' : 'Bookings and RSVPs will show up here as guests register.'}
                </Text>
              </View>
            )}
          </View>

          {/* Dashed "Spots Still Open" Card */}
          <View style={styles.dashedCard}>
            <Text style={styles.dashedTitle}>{spotsLeft} spots still open</Text>
            <Text style={styles.dashedSubtitle}>
              New bookings show up here right away.
            </Text>
            <TouchableOpacity
              onPress={handleShare}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Share the event"
            >
              <Text style={styles.shareEventLink}>SHARE THE EVENT</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Bottom Section: Export to WhatsApp & Fine Print */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={styles.exportBtn}
            onPress={handleExportWhatsApp}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Export list to WhatsApp"
          >
            <Text style={styles.exportBtnText}>Export list to WhatsApp</Text>
          </TouchableOpacity>

          <Text style={styles.footerNote}>
            Phone numbers are only shown to you and your co-hosts.
          </Text>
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
  headerRow: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtnCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  headerEventTitle: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: '#71717A',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 28,
  },
  headlineContainer: {
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  titleCream: {
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  titleOrange: {
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 44,
    color: colors.orange,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontFamily: fonts.text400,
    fontSize: 14.5,
    color: '#C9C1AE',
    marginTop: 4,
  },
  searchBar: {
    backgroundColor: colors.cream,
    borderRadius: 24,
    height: 48,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: fonts.text400,
    fontSize: 15,
    color: '#08090C',
    padding: 0,
    outlineStyle: 'none' as any,
  },
  filterPillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  filterPill: {
    height: 38,
    borderRadius: 19,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterPillActive: {
    backgroundColor: colors.cream,
  },
  filterPillInactive: {
    backgroundColor: '#08090C',
    borderWidth: 1.5,
    borderColor: colors.cream,
  },
  filterPillText: {
    fontFamily: fonts.display,
    fontSize: 14,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  filterPillTextActive: {
    color: '#08090C',
  },
  filterPillTextInactive: {
    color: colors.cream,
  },
  attendeesList: {
    gap: 12,
    marginBottom: 14,
  },
  guestCard: {
    backgroundColor: colors.cream,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#08090C',
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarInitial: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: '#08090C',
    fontWeight: '800',
  },
  guestInfoCol: {
    flex: 1,
    paddingRight: 8,
  },
  guestName: {
    fontFamily: fonts.text700,
    fontSize: 16,
    fontWeight: '700',
    color: '#08090C',
    marginBottom: 2,
  },
  guestMeta: {
    fontFamily: fonts.text400,
    fontSize: 12.5,
    lineHeight: 16,
    color: '#666666',
  },
  checkInBtn: {
    backgroundColor: '#08090C',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkInBtnActive: {
    backgroundColor: colors.orange,
  },
  checkInBtnText: {
    fontFamily: fonts.display,
    fontSize: 13,
    color: colors.cream,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  checkInBtnTextActive: {
    color: '#08090C',
  },
  dashedCard: {
    borderWidth: 1.5,
    borderColor: 'rgba(255, 246, 227, 0.35)',
    borderStyle: 'dashed',
    borderRadius: 20,
    paddingVertical: 22,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  dashedTitle: {
    fontFamily: fonts.text700,
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.cream,
    textAlign: 'center',
  },
  dashedSubtitle: {
    fontFamily: fonts.text400,
    fontSize: 13,
    color: '#A1A1AA',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 10,
  },
  shareEventLink: {
    fontFamily: fonts.display,
    fontSize: 15,
    color: colors.orange,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  bottomSection: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 8,
  },
  exportBtn: {
    height: 54,
    borderRadius: 27,
    backgroundColor: '#000000',
    borderWidth: 2,
    borderColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exportBtnText: {
    fontFamily: fonts.text700,
    fontSize: 15,
    fontWeight: '700',
    color: colors.cream,
  },
  footerNote: {
    fontFamily: fonts.text400,
    fontSize: 12,
    lineHeight: 16,
    color: '#71717A',
    textAlign: 'center',
    marginTop: 8,
  },
});
