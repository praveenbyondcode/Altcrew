import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  fonts,
  spacing,
} from '../../theme/headliner';

interface HeadlinerToggleProps {
  value: boolean;
  onValueChange: (val: boolean) => void;
  accessibilityLabel: string;
}

const HeadlinerToggle: React.FC<HeadlinerToggleProps> = ({
  value,
  onValueChange,
  accessibilityLabel,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onValueChange(!value)}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.toggleTrack,
        value ? styles.toggleTrackActive : styles.toggleTrackInactive,
      ]}
    >
      <View
        style={[
          styles.toggleThumb,
          value ? styles.toggleThumbActive : styles.toggleThumbInactive,
        ]}
      />
    </TouchableOpacity>
  );
};

export interface CoHostPermissions {
  checkIn: boolean;
  sendBroadcasts: boolean;
  editEvent: boolean;
}

export interface HostEventCoHostScreenProps {
  initialPhone?: string;
  initialPermissions?: CoHostPermissions;
  onBack: () => void;
  onSendInvite?: (phone: string, permissions: CoHostPermissions) => void;
}

export const HostEventCoHostScreen: React.FC<HostEventCoHostScreenProps> = ({
  initialPhone = '91234 56780',
  initialPermissions = {
    checkIn: true,
    sendBroadcasts: false,
    editEvent: false,
  },
  onBack,
  onSendInvite,
}) => {
  const [phone, setPhone] = useState(initialPhone);
  const [permissions, setPermissions] = useState<CoHostPermissions>(initialPermissions);

  const handleSendInvite = () => {
    if (onSendInvite) {
      onSendInvite(phone, permissions);
    } else {
      onBack();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Header with Circular Cream Close Button */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={onBack}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Close"
            style={styles.closeBtnCircle}
          >
            <Ionicons name="close" size={22} color={colors.black} />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Title & Subtitle */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleRow}>
              <Text style={styles.titleCream}>ADD A </Text>
              <Text style={styles.titleOrange}>CO-HOST</Text>
            </Text>
            <Text style={styles.subtitle}>
              Someone you trust to help on the day. They never see your earnings or bank details.
            </Text>
          </View>

          {/* Section 1: Their Phone Number */}
          <View style={styles.phoneSection}>
            <Text style={styles.sectionTitle}>THEIR PHONE NUMBER</Text>

            <View style={styles.phoneInputRow}>
              <Text style={styles.countryCode}>+91</Text>
              <TextInput
                style={styles.phoneInput}
                value={phone}
                onChangeText={setPhone}
                placeholder="91234 56780"
                placeholderTextColor="#666"
                keyboardType="phone-pad"
                accessibilityLabel="Co-host phone number"
              />
            </View>
            <View style={styles.phoneUnderline} />

            <Text style={styles.phoneNotice}>
              Not on altcrew yet? We'll text them an invite link.
            </Text>
          </View>

          {/* Section 2: What Can They Do? */}
          <View style={styles.permissionsSection}>
            <Text style={styles.sectionTitle}>WHAT CAN THEY DO?</Text>

            <View style={styles.permissionsCard}>
              {/* Permission 1: Check people in */}
              <View style={styles.permissionRow}>
                <View style={styles.permissionTextCol}>
                  <Text style={styles.permissionTitle}>Check people in</Text>
                  <Text style={styles.permissionSubtitle}>
                    Scan tickets, see the guest list
                  </Text>
                </View>
                <HeadlinerToggle
                  value={permissions.checkIn}
                  onValueChange={(val) =>
                    setPermissions((prev) => ({ ...prev, checkIn: val }))
                  }
                  accessibilityLabel="Check people in"
                />
              </View>

              <View style={styles.dashedDivider} />

              {/* Permission 2: Send broadcasts */}
              <View style={styles.permissionRow}>
                <View style={styles.permissionTextCol}>
                  <Text style={styles.permissionTitle}>Send broadcasts</Text>
                  <Text style={styles.permissionSubtitle}>
                    Message guests of this event
                  </Text>
                </View>
                <HeadlinerToggle
                  value={permissions.sendBroadcasts}
                  onValueChange={(val) =>
                    setPermissions((prev) => ({ ...prev, sendBroadcasts: val }))
                  }
                  accessibilityLabel="Send broadcasts"
                />
              </View>

              <View style={styles.dashedDivider} />

              {/* Permission 3: Edit the event */}
              <View style={styles.permissionRow}>
                <View style={styles.permissionTextCol}>
                  <Text style={styles.permissionTitle}>Edit the event</Text>
                  <Text style={styles.permissionSubtitle}>
                    Change time, place, details
                  </Text>
                </View>
                <HeadlinerToggle
                  value={permissions.editEvent}
                  onValueChange={(val) =>
                    setPermissions((prev) => ({ ...prev, editEvent: val }))
                  }
                  accessibilityLabel="Edit the event"
                />
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Bottom Section with CTA and Fine Print */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={styles.sendInviteBtn}
            onPress={handleSendInvite}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Send invite"
          >
            <Text style={styles.sendInviteBtnText}>SEND INVITE →</Text>
          </TouchableOpacity>

          <Text style={styles.footerNote}>
            You can remove a co-host anytime. The invite expires in 7 days.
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
  },
  closeBtnCircle: {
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
  },
  headlineContainer: {
    marginBottom: 26,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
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
    fontSize: 15,
    lineHeight: 21,
    color: '#D4C9B7',
    marginTop: 8,
  },
  phoneSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: '#B5997A',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  phoneInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  countryCode: {
    fontFamily: fonts.display,
    fontSize: 36,
    color: '#71717A',
    marginRight: 8,
    letterSpacing: 0.5,
  },
  phoneInput: {
    flex: 1,
    fontFamily: fonts.display,
    fontSize: 36,
    color: '#FFF6E3',
    letterSpacing: 1,
    padding: 0,
    margin: 0,
    height: 48,
    minWidth: 200,
    backgroundColor: 'transparent',
    outlineWidth: 0 as any,
    outlineStyle: 'none' as any,
  },
  phoneUnderline: {
    height: 1.5,
    backgroundColor: '#FFF2DC',
    marginTop: 6,
    marginBottom: 8,
  },
  phoneNotice: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: '#9CA3AF',
  },
  permissionsSection: {
    marginBottom: 20,
  },
  permissionsCard: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: '#08090C',
  },
  permissionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  permissionTextCol: {
    flex: 1,
    marginRight: 16,
  },
  permissionTitle: {
    fontFamily: fonts.text700,
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.black,
    lineHeight: 21,
  },
  permissionSubtitle: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: '#6B7280',
    marginTop: 2,
  },
  toggleTrack: {
    width: 54,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#08090C',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleTrackActive: {
    backgroundColor: colors.orange,
  },
  toggleTrackInactive: {
    backgroundColor: '#FFF6E3',
  },
  toggleThumb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.black,
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
  },
  toggleThumbInactive: {
    alignSelf: 'flex-start',
  },
  dashedDivider: {
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0,0,0,0.14)',
    borderStyle: 'dashed',
    marginVertical: 14,
  },
  bottomSection: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 8,
  },
  sendInviteBtn: {
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.cream,
    borderWidth: 2.5,
    borderColor: '#08090C',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  sendInviteBtnText: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: '#08090C',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  footerNote: {
    fontFamily: fonts.text400,
    fontSize: 12,
    lineHeight: 16,
    color: '#71717A',
    textAlign: 'center',
    marginTop: 10,
  },
});
