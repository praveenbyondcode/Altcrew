import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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
import { HostCrewsSheet, HostCrewItem } from './HostCrewsSheet';
import { HostLogoutSheet } from './HostLogoutSheet';
import { HostDeleteAccountSheet } from './HostDeleteAccountSheet';

export interface HostYouTabScreenProps {
  userName?: string;
  phone?: string;
  currentTab?: TabName;
  crews?: HostCrewItem[];
  activeCrewId?: string;
  activeEventName?: string;
  activeTicketsSold?: number;
  activePendingPayout?: string;
  initialCrewsSheetOpen?: boolean;
  initialLogoutSheetOpen?: boolean;
  initialDeleteSheetOpen?: boolean;
  onTabPress: (tab: TabName) => void;
  onPlusPress?: () => void;
  onEditProfile?: () => void;
  paymentStatus?: 'not_setup' | 'checking' | 'verified' | 'mismatch';
  onPayments?: () => void;
  onMyCrews?: () => void;
  onCreateAnotherCrew?: () => void;
  onCoHosts?: () => void;
  onNotifications?: () => void;
  onSwitchToGuestView?: () => void;
  onHelp?: () => void;
  onLogout?: () => void;
  onDeleteAccount?: () => void;
  onGoToMyEvent?: () => void;
  onCreateEvent?: () => void;
  onCreateMembership?: () => void;
  onBroadcast?: () => void;
}

export const HostYouTabScreen: React.FC<HostYouTabScreenProps> = ({
  userName = 'HOST',
  phone = '',
  currentTab = 'YOU',
  crews = [],
  activeCrewId,
  activeEventName,
  activeTicketsSold = 0,
  activePendingPayout = '₹0',
  paymentStatus = 'not_setup',
  initialCrewsSheetOpen = false,
  initialLogoutSheetOpen = false,
  initialDeleteSheetOpen = false,
  onTabPress,
  onPlusPress,
  onEditProfile,
  onPayments,
  onMyCrews,
  onCreateAnotherCrew,
  onCoHosts,
  onNotifications,
  onSwitchToGuestView,
  onHelp,
  onLogout,
  onDeleteAccount,
  onGoToMyEvent,
  onCreateEvent,
  onCreateMembership,
  onBroadcast,
}) => {
  const [createSheetVisible, setCreateSheetVisible] = useState(false);
  const [crewsSheetVisible, setCrewsSheetVisible] = useState(initialCrewsSheetOpen);
  const [logoutSheetVisible, setLogoutSheetVisible] = useState(initialLogoutSheetOpen);
  const [deleteSheetVisible, setDeleteSheetVisible] = useState(initialDeleteSheetOpen);
  const [selectedCrewId, setSelectedCrewId] = useState(activeCrewId || (crews[0]?.id || ''));

  const initial = userName && userName.trim() ? userName.trim().charAt(0).toUpperCase() : 'H';
  const formattedPhone = phone
    ? phone.startsWith('+91')
      ? phone
      : `+91 ${phone.replace(/^(\+91\s*)/, '')}`
    : 'No phone linked';

  const crewSubtitle = crews && crews.length > 0
    ? crews.length === 1
      ? crews[0].name
      : `${crews[0].name} and ${crews.length - 1} more`
    : 'No crews created yet';

  const handleHelp = () => {
    if (onHelp) {
      onHelp();
      return;
    }
    Alert.alert(
      'AltCrew Host Help',
      'Contact our team on WhatsApp at +91 98765 43210 for instant support.'
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Profile Section */}
          <View style={styles.profileHeaderRow}>
            {/* Left Circular Avatar with Initial */}
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarInitial}>{initial}</Text>
            </View>

            {/* Middle Info Column (Name & Phone) */}
            <View style={styles.profileInfoCol}>
              <Text style={styles.nameText}>{userName.toUpperCase()}</Text>
              <Text style={styles.phoneText}>{formattedPhone}</Text>
            </View>

            {/* Right EDIT Button */}
            <TouchableOpacity
              onPress={
                onEditProfile ||
                (() => Alert.alert('Edit Profile', 'Opening profile editor.'))
              }
              activeOpacity={0.8}
              style={styles.editBtn}
              accessibilityRole="button"
              accessibilityLabel="Edit profile"
            >
              <Text style={styles.editBtnText}>EDIT</Text>
            </TouchableOpacity>
          </View>

          {/* Settings / Menu Cream Card (6 Rows) */}
          <View style={styles.menuCard}>
            {/* Row 1: Payments */}
            <TouchableOpacity
              onPress={
                onPayments ||
                (() =>
                  Alert.alert(
                    'Payments',
                    'Your bank details are being verified by Razorpay.'
                  ))
              }
              activeOpacity={0.7}
              style={styles.menuRow}
              accessibilityRole="button"
              accessibilityLabel="Payments. Being checked by Razorpay"
            >
              <View style={styles.iconCircle}>
                <Ionicons name="card-outline" size={18} color={colors.cream} />
              </View>
              <View style={styles.textCol}>
                <Text style={styles.rowTitle}>Payments</Text>
                <Text style={styles.rowSubtitle}>
                  {paymentStatus === 'verified'
                    ? 'Razorpay Verified · Bank Connected'
                    : paymentStatus === 'checking'
                    ? 'Being checked by Razorpay'
                    : paymentStatus === 'mismatch'
                    ? 'Action needed · Detail mismatch'
                    : 'Set up bank & Razorpay payouts'}
                </Text>
              </View>
              <View
                style={{
                  backgroundColor:
                    paymentStatus === 'verified'
                      ? '#2DB56A'
                      : paymentStatus === 'checking'
                      ? '#F26B1D'
                      : paymentStatus === 'mismatch'
                      ? '#E0362C'
                      : '#08090C',
                  paddingHorizontal: 8,
                  paddingVertical: 3,
                  borderRadius: 999,
                  marginRight: 6,
                }}
              >
                <Text
                  style={{
                    fontSize: 9.5,
                    fontWeight: '900',
                    color: paymentStatus === 'verified' || paymentStatus === 'checking' || paymentStatus === 'mismatch' ? '#08090C' : '#FFF2DC',
                    fontFamily: 'sans-serif-condensed',
                    letterSpacing: 0.5,
                  }}
                >
                  {paymentStatus === 'verified'
                    ? 'VERIFIED'
                    : paymentStatus === 'checking'
                    ? 'CHECKING'
                    : paymentStatus === 'mismatch'
                    ? 'ACTION'
                    : 'START'}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.black} />
            </TouchableOpacity>

            {/* Row 2: My crews */}
            <TouchableOpacity
              onPress={() => setCrewsSheetVisible(true)}
              activeOpacity={0.7}
              style={styles.menuRow}
              accessibilityRole="button"
              accessibilityLabel={`My crews. ${crewSubtitle}`}
            >
              <View style={styles.iconCircle}>
                <Ionicons
                  name="compass-outline"
                  size={18}
                  color={colors.cream}
                />
              </View>
              <View style={styles.textCol}>
                <Text style={styles.rowTitle}>My crews</Text>
                <Text style={styles.rowSubtitle}>{crewSubtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.black} />
            </TouchableOpacity>

            {/* Row 3: Co-hosts */}
            <TouchableOpacity
              onPress={
                onCoHosts ||
                (() =>
                  Alert.alert(
                    'Co-hosts',
                    'Invite team members to help check in guests and manage events.'
                  ))
              }
              activeOpacity={0.7}
              style={styles.menuRow}
              accessibilityRole="button"
              accessibilityLabel="Co-hosts. People who help run your events"
            >
              <View style={styles.iconCircle}>
                <Ionicons
                  name="person-outline"
                  size={18}
                  color={colors.cream}
                />
              </View>
              <View style={styles.textCol}>
                <Text style={styles.rowTitle}>Co-hosts</Text>
                <Text style={styles.rowSubtitle}>
                  People who help run your events
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.black} />
            </TouchableOpacity>

            {/* Row 4: Notifications */}
            <TouchableOpacity
              onPress={
                onNotifications ||
                (() =>
                  Alert.alert(
                    'Notifications',
                    'Notifications preferences updated.'
                  ))
              }
              activeOpacity={0.7}
              style={styles.menuRow}
              accessibilityRole="button"
              accessibilityLabel="Notifications. Bookings, reminders, payouts"
            >
              <View style={styles.iconCircle}>
                <Ionicons
                  name="notifications-outline"
                  size={18}
                  color={colors.cream}
                />
              </View>
              <View style={styles.textCol}>
                <Text style={styles.rowTitle}>Notifications</Text>
                <Text style={styles.rowSubtitle}>
                  Bookings, reminders, payouts
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.black} />
            </TouchableOpacity>

            {/* Row 5: Switch to guest view */}
            <TouchableOpacity
              onPress={onSwitchToGuestView}
              activeOpacity={0.7}
              style={styles.menuRow}
              accessibilityRole="button"
              accessibilityLabel="Switch to guest view. See altcrew like your guests do"
            >
              <View style={styles.iconCircle}>
                <Ionicons
                  name="share-outline"
                  size={18}
                  color={colors.cream}
                />
              </View>
              <View style={styles.textCol}>
                <Text style={styles.rowTitle}>Switch to guest view</Text>
                <Text style={styles.rowSubtitle}>
                  See altcrew like your guests do
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.black} />
            </TouchableOpacity>

            {/* Row 6: Help */}
            <TouchableOpacity
              onPress={handleHelp}
              activeOpacity={0.7}
              style={styles.menuRow}
              accessibilityRole="button"
              accessibilityLabel="Help. Chat with us on WhatsApp"
            >
              <View style={styles.iconCircle}>
                <Ionicons name="menu-outline" size={18} color={colors.cream} />
              </View>
              <View style={styles.textCol}>
                <Text style={styles.rowTitle}>Help</Text>
                <Text style={styles.rowSubtitle}>Chat with us on WhatsApp</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.black} />
            </TouchableOpacity>
          </View>

          {/* Log out Button */}
          <TouchableOpacity
            onPress={() => setLogoutSheetVisible(true)}
            activeOpacity={0.8}
            style={styles.logoutBtn}
            accessibilityRole="button"
            accessibilityLabel="Log out"
          >
            <Text style={styles.logoutBtnText}>Log out</Text>
          </TouchableOpacity>

          {/* Delete my account Link */}
          <TouchableOpacity
            onPress={() => setDeleteSheetVisible(true)}
            activeOpacity={0.7}
            style={styles.deleteLinkContainer}
            accessibilityRole="button"
            accessibilityLabel="Delete my account"
          >
            <Text style={styles.deleteLinkText}>Delete my account</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* 5-Item Headliner TabBar with YOU tab active */}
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
            if (onCreateEvent) onCreateEvent();
            else if (onPlusPress) onPlusPress();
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
          onCreateAnotherCrew={() => {
            setCreateSheetVisible(false);
            if (onCreateAnotherCrew) onCreateAnotherCrew();
            else if (onMyCrews) onMyCrews();
          }}
        />

        {/* Bottom Crews Sheet when My crews is pressed */}
        <HostCrewsSheet
          visible={crewsSheetVisible}
          activeCrewId={selectedCrewId}
          crews={crews}
          onClose={() => setCrewsSheetVisible(false)}
          onSelectCrew={(crewId) => {
            setSelectedCrewId(crewId);
            setCrewsSheetVisible(false);
          }}
          onCreateAnotherCrew={() => {
            setCrewsSheetVisible(false);
            if (onCreateAnotherCrew) onCreateAnotherCrew();
            else if (onMyCrews) onMyCrews();
          }}
        />

        {/* Bottom Logout Confirmation Sheet */}
        <HostLogoutSheet
          visible={logoutSheetVisible}
          onClose={() => setLogoutSheetVisible(false)}
          onLogout={() => {
            setLogoutSheetVisible(false);
            if (onLogout) {
              onLogout();
            } else {
              Alert.alert('Log out', 'You have been logged out.');
            }
          }}
        />

        {/* Bottom Delete Account Warning Sheet */}
        <HostDeleteAccountSheet
          visible={deleteSheetVisible}
          eventName={activeEventName || ''}
          ticketsSold={activeTicketsSold}
          pendingPayout={activePendingPayout}
          onClose={() => setDeleteSheetVisible(false)}
          onGoToEvent={() => {
            setDeleteSheetVisible(false);
            if (onGoToMyEvent) {
              onGoToMyEvent();
            }
          }}
          onConfirmDelete={() => {
            setDeleteSheetVisible(false);
            if (onDeleteAccount) {
              onDeleteAccount();
            }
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
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 18,
    paddingBottom: 130,
  },
  profileHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarInitial: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 34,
    color: colors.black,
  },
  profileInfoCol: {
    flex: 1,
    justifyContent: 'center',
  },
  nameText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 36,
    lineHeight: 38,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  phoneText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14,
    color: '#8A8A8E',
    marginTop: 2,
  },
  editBtn: {
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    borderRadius: radius.pill,
    paddingHorizontal: 20,
    paddingVertical: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editBtnText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 15,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  menuCard: {
    backgroundColor: colors.cream,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 26,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  textCol: {
    flex: 1,
    paddingRight: 8,
  },
  rowTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.black,
    letterSpacing: 0.2,
  },
  rowSubtitle: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12.5,
    color: '#666666',
    marginTop: 2,
  },
  logoutBtn: {
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    borderRadius: radius.pill,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    width: '100%',
  },
  logoutBtnText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  deleteLinkContainer: {
    alignSelf: 'center',
    paddingVertical: 8,
    marginBottom: 10,
  },
  deleteLinkText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    color: '#8A8A8E',
    textDecorationLine: 'underline',
  },
});
