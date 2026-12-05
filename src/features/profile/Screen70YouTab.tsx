import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  VectorSneakerGraphic,
  VectorAthleteAvatar,
} from '../../components/common/AltCrewGraphics';
import { Screen76LogoutSheet } from './Screen76LogoutSheet';

export interface Screen70YouTabProps {
  userName?: string;
  userPhone?: string;
  onEditProfile?: () => void;
  onOpenTickets?: () => void;
  onOpenSaved?: () => void;
  onOpenCrews?: () => void;
  onOpenShoeLocker?: () => void;
  onOpenNotifications?: () => void;
  onOpenLogout?: () => void;
  onOpenDeleteAccount?: () => void;
  onNavigateBoard9Screen?: (screenId: string) => void;
}

export const Screen70YouTab: React.FC<Screen70YouTabProps> = ({
  userName = 'RIYA',
  userPhone = '+91 98765 43210',
  onEditProfile,
  onOpenTickets,
  onOpenSaved,
  onOpenCrews,
  onOpenShoeLocker,
  onOpenNotifications,
  onOpenLogout,
  onOpenDeleteAccount,
  onNavigateBoard9Screen,
}) => {
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  const handleWhatsAppHelp = () => {
    const text = encodeURIComponent('Hi AltCrew team, I need help with my account/tickets.');
    Linking.openURL(`https://wa.me/919876543210?text=${text}`).catch(() => {});
  };

  const handleLogoutPress = () => {
    if (onOpenLogout) {
      onOpenLogout();
    } else {
      setLogoutModalVisible(true);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* --- 1. USER PROFILE HEADER --- */}
        <View style={styles.profileHeaderRow}>
          <View style={styles.avatarWrap}>
            <VectorAthleteAvatar size={58} gender="female" />
          </View>

          <View style={styles.profileInfoCol}>
            <Text style={styles.userNameText}>{userName.toUpperCase()}</Text>
            <Text style={styles.userPhoneText}>{userPhone}</Text>
          </View>

          <TouchableOpacity
            style={styles.editProfileBtn}
            onPress={onEditProfile}
            activeOpacity={0.8}
            accessibilityLabel="Edit profile"
          >
            <Ionicons name="pencil" size={15} color="#FFF2DC" />
          </TouchableOpacity>
        </View>

        {/* --- 2. THREE STATS CARDS --- */}
        <View style={styles.statsRow}>
          {/* Card 1 */}
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>6</Text>
            <Text style={styles.statLabel}>EVENTS DONE</Text>
          </View>

          {/* Card 2 */}
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>2</Text>
            <Text style={styles.statLabel}>CREWS</Text>
          </View>

          {/* Card 3 */}
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>94</Text>
            <Text style={styles.statLabel}>KM LOGGED</Text>
          </View>
        </View>

        {/* --- 3. FIRST GROUPED MENU (Cream Card) --- */}
        <View style={styles.groupedMenuCard}>
          {/* Item 1: Tickets */}
          <TouchableOpacity
            style={styles.menuRow}
            onPress={onOpenTickets}
            activeOpacity={0.7}
          >
            <View style={styles.menuIconCircle}>
              <Ionicons name="ticket" size={17} color="#FFF2DC" />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuItemTitle}>Tickets</Text>
              <Text style={styles.menuItemSubtitle}>2 upcoming</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#08090C" />
          </TouchableOpacity>

          <View style={styles.menuDivider} />

          {/* Item 2: Saved events */}
          <TouchableOpacity
            style={styles.menuRow}
            onPress={onOpenSaved}
            activeOpacity={0.7}
          >
            <View style={styles.menuIconCircle}>
              <Ionicons name="bookmark" size={16} color="#FFF2DC" />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuItemTitle}>Saved events</Text>
              <Text style={styles.menuItemSubtitle}>3 saved</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#08090C" />
          </TouchableOpacity>

          <View style={styles.menuDivider} />

          {/* Item 3: Crews you follow */}
          <TouchableOpacity
            style={styles.menuRow}
            onPress={onOpenCrews}
            activeOpacity={0.7}
          >
            <View style={styles.menuIconCircle}>
              <Ionicons name="people" size={17} color="#FFF2DC" />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuItemTitle}>Crews you follow</Text>
              <Text style={styles.menuItemSubtitle}>Stride Collective, Pedal Club</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#08090C" />
          </TouchableOpacity>
        </View>

        {/* --- 4. FEATURE HIGHLIGHT BANNER: SHOE LOCKER --- */}
        <TouchableOpacity
          style={styles.shoeLockerBanner}
          onPress={onOpenShoeLocker}
          activeOpacity={0.85}
        >
          <View style={styles.shoeIconBox}>
            <VectorSneakerGraphic width={40} height={22} color="#08090C" soleColor="#FF6B00" />
          </View>
          <View style={styles.shoeBannerTextCol}>
            <View style={styles.shoeBannerTitleRow}>
              <Text style={styles.shoeWordWhite}>SHOE </Text>
              <Text style={styles.shoeWordOrange}>LOCKER</Text>
            </View>
            <Text style={styles.shoeBannerSubtitle}>
              For runners. Know when a pair is worn out.
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={19} color="#94A3B8" />
        </TouchableOpacity>

        {/* --- 5. SECOND GROUPED MENU (Cream Card) --- */}
        <View style={styles.groupedMenuCard}>
          {/* Notifications */}
          <TouchableOpacity
            style={styles.menuRow}
            onPress={onOpenNotifications}
            activeOpacity={0.7}
          >
            <View style={styles.menuIconCircle}>
              <Ionicons name="notifications" size={17} color="#FFF2DC" />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuItemTitle}>Notifications</Text>
              <Text style={styles.menuItemSubtitle}>Waitlists, checkout, album, shoes</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#08090C" />
          </TouchableOpacity>

          <View style={styles.menuDivider} />

          {/* Help */}
          <TouchableOpacity
            style={styles.menuRow}
            onPress={handleWhatsAppHelp}
            activeOpacity={0.7}
          >
            <View style={styles.menuIconCircle}>
              <Ionicons name="chatbubbles" size={16} color="#FFF2DC" />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuItemTitle}>Help</Text>
              <Text style={styles.menuItemSubtitle}>Chat with us on WhatsApp</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#08090C" />
          </TouchableOpacity>

          <View style={styles.menuDivider} />

          {/* Log out */}
          <TouchableOpacity
            style={styles.menuRow}
            onPress={handleLogoutPress}
            activeOpacity={0.7}
          >
            <View style={styles.menuIconCircle}>
              <Ionicons name="log-out" size={16} color="#FFF2DC" />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuItemTitle}>Log out</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#08090C" />
          </TouchableOpacity>

          <View style={styles.menuDivider} />

          {/* Delete account */}
          <TouchableOpacity
            style={styles.menuRow}
            onPress={onOpenDeleteAccount}
            activeOpacity={0.7}
          >
            <View style={styles.menuIconCircle}>
              <Ionicons name="close" size={17} color="#FFF2DC" />
            </View>
            <View style={styles.menuTextCol}>
              <Text style={styles.menuItemTitle}>Delete account</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#08090C" />
          </TouchableOpacity>
        </View>

        {/* --- BOARD 9 QUICK SWITCHER STRIP (FOR TESTING / FIGMA BOARD REVIEW) --- */}
        <View style={styles.boardSwitcherSection}>
          <Text style={styles.boardSwitcherHeader}>BOARD 9 · YOU & SHOE LOCKER SCREENS</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.boardSwitcherScroll}>
            {[
              { id: '70_you_tab', label: '70 You' },
              { id: '71_shoe_locker', label: '71 Locker' },
              { id: '72_add_pair', label: '72 Add Pair' },
              { id: '73_after_session_prompt', label: '73 Prompt' },
              { id: '74_shoe_health', label: '74 Health' },
              { id: '75_edit_profile', label: '75 Edit' },
              { id: '76_logout', label: '76 Logout' },
              { id: '77_delete_account', label: '77 Delete' },
            ].map(btn => (
              <TouchableOpacity
                key={btn.id}
                style={[
                  styles.boardChip,
                  btn.id === '70_you_tab' && styles.boardChipActive,
                ]}
                onPress={() => onNavigateBoard9Screen && onNavigateBoard9Screen(btn.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.boardChipText,
                    btn.id === '70_you_tab' && styles.boardChipTextActive,
                  ]}
                >
                  {btn.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* Screen 76 Logout Modal Sheet */}
      <Screen76LogoutSheet
        visible={logoutModalVisible}
        onClose={() => setLogoutModalVisible(false)}
        onConfirmLogout={() => {
          setLogoutModalVisible(false);
          if (onOpenLogout) onOpenLogout();
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090C',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 14 : 18,
    paddingBottom: 110,
  },

  /* 1. Header */
  profileHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarWrap: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 2,
    borderColor: '#FFF2DC',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E293B',
  },
  profileInfoCol: {
    flex: 1,
    marginLeft: 14,
  },
  userNameText: {
    fontFamily: 'Anton',
    fontSize: 26,
    color: '#FFF2DC',
    letterSpacing: 0.5,
  },
  userPhoneText: {
    fontFamily: 'Archivo',
    fontSize: 13,
    color: '#E6A23C',
    fontWeight: '700',
    marginTop: 2,
    letterSpacing: 0.2,
  },
  editProfileBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF6B00',
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* 2. Stats Row */
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFF2DC',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statNumber: {
    fontFamily: 'Anton',
    fontSize: 24,
    color: '#08090C',
    lineHeight: 28,
  },
  statLabel: {
    fontFamily: 'Archivo',
    fontSize: 9,
    fontWeight: '800',
    color: '#475569',
    letterSpacing: 0.4,
    marginTop: 2,
    textAlign: 'center',
  },

  /* 3. Grouped Menu (Cream Card) */
  groupedMenuCard: {
    backgroundColor: '#FFF2DC',
    borderRadius: 18,
    paddingVertical: 4,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
  },
  menuIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#08090C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuTextCol: {
    flex: 1,
    marginLeft: 12,
  },
  menuItemTitle: {
    fontFamily: 'Archivo',
    fontSize: 14,
    fontWeight: '800',
    color: '#08090C',
    letterSpacing: 0.1,
  },
  menuItemSubtitle: {
    fontFamily: 'Archivo',
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
    marginTop: 1,
  },
  menuDivider: {
    height: 1,
    backgroundColor: 'rgba(8, 9, 12, 0.08)',
    marginLeft: 44,
  },

  /* 4. Shoe Locker Banner */
  shoeLockerBanner: {
    backgroundColor: '#12141A',
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#242938',
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  shoeIconBox: {
    width: 48,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  shoeBannerTextCol: {
    flex: 1,
  },
  shoeBannerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shoeWordWhite: {
    fontFamily: 'Anton',
    fontSize: 16,
    color: '#FFF2DC',
    letterSpacing: 0.5,
  },
  shoeWordOrange: {
    fontFamily: 'Anton',
    fontSize: 16,
    color: '#FF6B00',
    letterSpacing: 0.5,
  },
  shoeBannerSubtitle: {
    fontFamily: 'Archivo',
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '600',
    marginTop: 2,
  },

  /* Board Switcher */
  boardSwitcherSection: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#1E232F',
  },
  boardSwitcherHeader: {
    fontFamily: 'Anton',
    fontSize: 11,
    color: '#64748B',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  boardSwitcherScroll: {
    gap: 6,
    paddingBottom: 6,
  },
  boardChip: {
    backgroundColor: '#181B22',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2C3242',
  },
  boardChipActive: {
    backgroundColor: '#FF6B00',
    borderColor: '#FF6B00',
  },
  boardChipText: {
    fontFamily: 'Archivo',
    fontSize: 11,
    fontWeight: '700',
    color: '#CBD5E1',
  },
  boardChipTextActive: {
    color: '#FFF2DC',
  },
});
