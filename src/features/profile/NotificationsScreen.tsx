import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, spacing, radius, borders } from '../../theme/headliner';

interface NotificationsScreenProps {
  onBack: () => void;
  onNavigate?: (screen: any, params?: any) => void;
}

interface UpdateNotificationItem {
  id: string;
  type: 'album' | 'ticket' | 'reminder' | 'shoes';
  title: string;
  body: string;
  timeDisplay: string;
  icon: keyof typeof Ionicons.glyphMap;
  badgeBg: string;
  iconColor: string;
  targetScreen: string;
}

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  onBack,
  onNavigate,
}) => {
  const [notifications, setNotifications] = useState<UpdateNotificationItem[]>([
    {
      id: 'notif-1',
      type: 'album',
      title: 'FLASH ALBUM IS OPEN',
      body: 'Sunday Sunrise 10K photos are live now. See your selfie match or download.',
      timeDisplay: 'Just Now',
      icon: 'camera',
      badgeBg: '#FFF2EB',
      iconColor: colors.orange,
      targetScreen: '14_flash_album',
    },
    {
      id: 'notif-2',
      type: 'ticket',
      title: "You're on the list!",
      body: 'Show your ticket at 6am check-in. Gate 3, Gate venue.',
      timeDisplay: '3 hrs ago',
      icon: 'ticket',
      badgeBg: '#ECFDF5',
      iconColor: '#10B981',
      targetScreen: '12_my_tickets',
    },
    {
      id: 'notif-3',
      type: 'reminder',
      title: 'Tomorrow, 6:30 AM',
      body: 'Sunday Sunrise 10K. Meet at Church Street, Gate 3. Bring water.',
      timeDisplay: 'Yesterday',
      icon: 'calendar',
      badgeBg: '#EFF6FF',
      iconColor: '#3B82F6',
      targetScreen: '06_event_details',
    },
    {
      id: 'notif-4',
      type: 'shoes',
      title: 'Your shoes are at 410 km',
      body: 'Next running shoe load 500 km limit. Time to retire or swap.',
      timeDisplay: 'Last week',
      icon: 'footsteps',
      badgeBg: '#FDF2F8',
      iconColor: '#EC4899',
      targetScreen: '16_shoe_locker',
    },
  ]);

  const handleCardPress = (item: UpdateNotificationItem) => {
    if (onNavigate) {
      onNavigate(item.targetScreen);
    }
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
          {/* Headline: UPDATES (Electric Orange Anton Display Font) */}
          <Text style={styles.titleOrange}>UPDATES</Text>

          {/* Notifications Feed */}
          <View style={styles.feedList}>
            {notifications.map((item) => (
              <TouchableOpacity
                key={item.id}
                onPress={() => handleCardPress(item)}
                activeOpacity={0.88}
                style={styles.notifCard}
              >
                {/* Left Colored Icon Badge */}
                <View
                  style={[
                    styles.iconCircle,
                    { backgroundColor: item.badgeBg },
                  ]}
                >
                  <Ionicons name={item.icon} size={20} color={item.iconColor} />
                </View>

                {/* Notification Content */}
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardBody}>{item.body}</Text>
                  <Text style={styles.cardTime}>{item.timeDisplay}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Footer Note - Exact copy from Figma board */}
          <View style={styles.footerWrap}>
            <Text style={styles.footerNote}>
              Notifications direct to reminders, check-in, tickets, flash album, shoes
            </Text>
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
    paddingBottom: 110,
  },
  titleOrange: {
    fontFamily: fonts.display,
    fontSize: 52,
    lineHeight: 50,
    color: colors.orange,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 20,
  },
  feedList: {
    gap: 12,
    marginBottom: 28,
  },
  notifCard: {
    flexDirection: 'row',
    backgroundColor: '#121316',
    borderRadius: radius.card,
    borderWidth: borders.ink,
    borderColor: '#24262E',
    padding: 14,
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.cream,
    letterSpacing: 0.4,
    marginBottom: 3,
  },
  cardBody: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: colors.mutedOnBlack,
    marginBottom: 6,
  },
  cardTime: {
    fontFamily: fonts.text400,
    fontSize: 11,
    color: colors.dimOnBlack,
  },
  footerWrap: {
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  footerNote: {
    fontFamily: fonts.text400,
    fontSize: 12,
    lineHeight: 17,
    color: colors.dimOnBlack,
    textAlign: 'center',
  },
});
