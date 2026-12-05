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
  Alert,
  Modal,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  typography,
  spacing,
  radius,
} from '../../theme/headliner';

export interface HostNewBroadcastScreenProps {
  crewName?: string;
  initialTitle?: string;
  initialMessage?: string;
  initialTargetId?: 'everyone' | 'members' | 'going';
  recipientCounts?: {
    everyone?: number;
    members?: number;
    going?: number;
  };
  initialShowConfirmSheet?: boolean;
  onClose: () => void;
  onSend: (data: {
    title: string;
    message: string;
    targetId: 'everyone' | 'members' | 'going';
    recipientCount: number;
  }) => void;
}

export const HostNewBroadcastScreen: React.FC<HostNewBroadcastScreenProps> = ({
  crewName = 'YOUR CREW',
  initialTitle = '',
  initialMessage = '',
  initialTargetId = 'everyone',
  recipientCounts,
  initialShowConfirmSheet = false,
  onClose,
  onSend,
}) => {
  const [title, setTitle] = useState(initialTitle);
  const [message, setMessage] = useState(initialMessage);
  const [selectedTargetId, setSelectedTargetId] =
    useState<'everyone' | 'members' | 'going'>(initialTargetId);
  const [confirmSheetVisible, setConfirmSheetVisible] = useState(
    initialShowConfirmSheet
  );

  // Recipient counts per target group
  const counts = {
    everyone: recipientCounts?.everyone ?? 0,
    members: recipientCounts?.members ?? 0,
    going: recipientCounts?.going ?? 0,
  };

  const recipientCount = counts[selectedTargetId];

  // Title casing crew display name (e.g. Stride Collective)
  const formattedCrewName = crewName
    ? crewName
        .split(' ')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join(' ')
    : 'Your Crew';

  const handleOpenConfirm = () => {
    if (!title.trim()) {
      Alert.alert('Title required', 'Please enter a title for your broadcast.');
      return;
    }
    if (!message.trim()) {
      Alert.alert('Message required', 'Please enter a broadcast message.');
      return;
    }

    setConfirmSheetVisible(true);
  };

  const handleConfirmSendNow = () => {
    setConfirmSheetVisible(false);
    onSend({
      title: title.trim(),
      message: message.trim(),
      targetId: selectedTargetId,
      recipientCount,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Header: Close Button on Left, Watermark Crew Name on Right */}
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={onClose}
            style={styles.closeBtnCircle}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Close broadcast"
          >
            <Ionicons name="close" size={22} color={colors.black} />
          </TouchableOpacity>

          <Text style={styles.crewWatermarkText}>
            {crewName.toUpperCase()}
          </Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Title: NEW (cream) BROADCAST (orange) */}
          <View style={styles.titleRow}>
            <Text style={styles.titleCream}>NEW </Text>
            <Text style={styles.titleOrange}>BROADCAST</Text>
          </View>

          {/* Section 1: TITLE */}
          <Text style={styles.sectionLabel}>TITLE</Text>
          <View style={styles.titleInputCard}>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="e.g. Schedule update or route info"
              placeholderTextColor="#888888"
              style={styles.titleInputText}
            />
          </View>

          {/* Section 2: SEND TO */}
          <Text style={styles.sectionLabel}>SEND TO</Text>
          <View style={styles.chipsContainer}>
            <View style={styles.chipsRow1}>
              {/* EVERYONE */}
              <TouchableOpacity
                onPress={() => setSelectedTargetId('everyone')}
                activeOpacity={0.85}
                style={[
                  styles.targetChip,
                  selectedTargetId === 'everyone'
                    ? styles.chipSelected
                    : styles.chipUnselected,
                ]}
                accessibilityRole="radio"
                accessibilityState={{ checked: selectedTargetId === 'everyone' }}
                accessibilityLabel={`Send to everyone: ${counts.everyone} people`}
              >
                <Text style={styles.chipText}>EVERYONE · {counts.everyone}</Text>
              </TouchableOpacity>

              {/* PAID MEMBERS */}
              <TouchableOpacity
                onPress={() => setSelectedTargetId('members')}
                activeOpacity={0.85}
                style={[
                  styles.targetChip,
                  selectedTargetId === 'members'
                    ? styles.chipSelected
                    : styles.chipUnselected,
                ]}
                accessibilityRole="radio"
                accessibilityState={{ checked: selectedTargetId === 'members' }}
                accessibilityLabel={`Send to paid members: ${counts.members} people`}
              >
                <Text style={styles.chipText}>PAID MEMBERS · {counts.members}</Text>
              </TouchableOpacity>
            </View>

            {/* GOING TO EVENT */}
            <TouchableOpacity
              onPress={() => setSelectedTargetId('going')}
              activeOpacity={0.85}
              style={[
                styles.targetChip,
                styles.chipRow2,
                selectedTargetId === 'going'
                  ? styles.chipSelected
                  : styles.chipUnselected,
              ]}
              accessibilityRole="radio"
              accessibilityState={{ checked: selectedTargetId === 'going' }}
              accessibilityLabel={`Send to people registered: ${counts.going} people`}
            >
              <Text style={styles.chipText}>GOING TO EVENT · {counts.going}</Text>
            </TouchableOpacity>
          </View>

          {/* Section 3: MESSAGE */}
          <Text style={styles.sectionLabel}>MESSAGE</Text>
          <View style={styles.messageCard}>
            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="Write your broadcast message..."
              placeholderTextColor="#888888"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              style={styles.messageInputText}
            />
          </View>

          {/* Audience Notification Pill */}
          <View style={styles.audiencePill}>
            <Ionicons
              name="notifications-outline"
              size={17}
              color={colors.cream}
              style={styles.audienceIcon}
            />
            <Text style={styles.audienceText}>
              <Text style={styles.audienceTextBold}>
                {recipientCount} people
              </Text>{' '}
              will get this as a notification.
            </Text>
          </View>
        </ScrollView>

        {/* Bottom CTA Button */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            onPress={handleOpenConfirm}
            style={styles.sendBtn}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Send broadcast"
          >
            <View style={styles.sendBtnContent}>
              <Text style={styles.sendBtnText}>SEND BROADCAST</Text>
              <Ionicons
                name="arrow-forward"
                size={18}
                color={colors.black}
                style={{ marginLeft: 8 }}
              />
            </View>
          </TouchableOpacity>
        </View>

        {/* ======================================================= */}
        {/* CONFIRMATION BOTTOM SHEET: "SEND TO 31 PEOPLE?"         */}
        {/* ======================================================= */}
        <Modal
          visible={confirmSheetVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setConfirmSheetVisible(false)}
        >
          <Pressable
            style={styles.modalOverlay}
            onPress={() => setConfirmSheetVisible(false)}
          >
            <Pressable
              style={styles.confirmSheetContainer}
              onPress={(e) => e.stopPropagation()}
            >
              {/* Drag Handle Bar */}
              <View style={styles.confirmHandleBar} />

              {/* Title: SEND TO 31 PEOPLE? */}
              <Text style={styles.confirmTitle}>
                SEND TO {recipientCount} PEOPLE?
              </Text>

              {/* Sub-label: THIS IS WHAT THEY'LL SEE */}
              <Text style={styles.confirmSubLabel}>
                THIS IS WHAT THEY'LL SEE
              </Text>

              {/* Notification Preview Card */}
              <View style={styles.notifCard}>
                {/* Orange-framed 2x2 Checkerboard Logo */}
                <View style={styles.checkerLogoBox}>
                  <View style={styles.checkerLogoGrid}>
                    <View
                      style={[
                        styles.checkerTile,
                        { backgroundColor: colors.black },
                      ]}
                    />
                    <View
                      style={[
                        styles.checkerTile,
                        { backgroundColor: colors.orange },
                      ]}
                    />
                    <View
                      style={[
                        styles.checkerTile,
                        { backgroundColor: colors.orange },
                      ]}
                    />
                    <View
                      style={[
                        styles.checkerTile,
                        { backgroundColor: colors.black },
                      ]}
                    />
                  </View>
                </View>

                {/* Notification Text Column */}
                <View style={styles.notifTextCol}>
                  <Text style={styles.notifSender}>
                    {formattedCrewName} · now
                  </Text>
                  <Text style={styles.notifTitle} numberOfLines={1}>
                    {title}
                  </Text>
                  <Text style={styles.notifBody} numberOfLines={2}>
                    {message}
                  </Text>
                </View>
              </View>

              {/* Notice / Warning Text */}
              <Text style={styles.confirmWarningText}>
                You can't unsend a broadcast. To fix a mistake, send a new one.
              </Text>

              {/* Primary Action: SEND NOW */}
              <TouchableOpacity
                onPress={handleConfirmSendNow}
                activeOpacity={0.85}
                style={styles.sendNowBtn}
                accessibilityRole="button"
                accessibilityLabel="Send now"
              >
                <Text style={styles.sendNowBtnText}>SEND NOW</Text>
              </TouchableOpacity>

              {/* Secondary Action: Edit message */}
              <TouchableOpacity
                onPress={() => setConfirmSheetVisible(false)}
                activeOpacity={0.7}
                style={styles.editMessageBtn}
                accessibilityRole="button"
                accessibilityLabel="Edit message"
              >
                <Text style={styles.editMessageBtnText}>Edit message</Text>
              </TouchableOpacity>
            </Pressable>
          </Pressable>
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
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 8,
  },
  closeBtnCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  crewWatermarkText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 13,
    letterSpacing: 0.8,
    color: '#6A6A6E',
    textTransform: 'uppercase',
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 26,
  },
  titleCream: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 44,
    lineHeight: 46,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  titleOrange: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 44,
    lineHeight: 46,
    color: colors.orange,
    letterSpacing: 0.5,
  },
  sectionLabel: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: '#746D5F',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  titleInputCard: {
    backgroundColor: colors.cream,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 22,
  },
  titleInputText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 16,
    fontWeight: '700',
    color: colors.black,
    padding: 0,
    outlineStyle: 'none' as any,
  },
  chipsContainer: {
    marginBottom: 22,
  },
  chipsRow1: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chipRow2: {
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  targetChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipSelected: {
    backgroundColor: colors.orange,
  },
  chipUnselected: {
    backgroundColor: colors.cream,
  },
  chipText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 14,
    letterSpacing: 0.5,
    color: colors.black,
    textTransform: 'uppercase',
  },
  messageCard: {
    backgroundColor: colors.cream,
    borderRadius: 18,
    padding: 16,
    minHeight: 120,
    marginBottom: 16,
  },
  messageInputText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 15,
    lineHeight: 22,
    color: colors.black,
    padding: 0,
    outlineStyle: 'none' as any,
  },
  audiencePill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.cream,
    borderRadius: radius.pill,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  audienceIcon: {
    marginRight: 10,
  },
  audienceText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 13,
    color: colors.cream,
    letterSpacing: 0.2,
  },
  audienceTextBold: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 13,
    color: colors.cream,
    fontWeight: '700',
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
  sendBtn: {
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 18,
    letterSpacing: 0.8,
    color: colors.black,
    textTransform: 'uppercase',
  },
  /* Modal / Confirmation Sheet Styles */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  confirmSheetContainer: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 36,
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },
  confirmHandleBar: {
    width: 44,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#C5BBA7',
    alignSelf: 'center',
    marginBottom: 18,
  },
  confirmTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 34,
    lineHeight: 36,
    color: colors.black,
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  confirmSubLabel: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: '#746D5F',
    textTransform: 'uppercase',
    marginBottom: 14,
  },
  notifCard: {
    backgroundColor: colors.black,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  checkerLogoBox: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: colors.orange,
    padding: 3,
    marginRight: 12,
    marginTop: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkerLogoGrid: {
    width: 32,
    height: 32,
    borderRadius: 5,
    overflow: 'hidden',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  checkerTile: {
    width: 16,
    height: 16,
  },
  notifTextCol: {
    flex: 1,
  },
  notifSender: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#8E8E93',
    marginBottom: 3,
  },
  notifTitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  notifBody: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13,
    lineHeight: 18,
    color: '#B0B0B5',
  },
  confirmWarningText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13.5,
    lineHeight: 19,
    color: '#222222',
    marginBottom: 20,
  },
  sendNowBtn: {
    backgroundColor: colors.black,
    borderRadius: radius.pill,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  sendNowBtnText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 18,
    letterSpacing: 0.8,
    color: colors.cream,
    textTransform: 'uppercase',
  },
  editMessageBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.black,
    borderRadius: radius.pill,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editMessageBtnText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 15,
    fontWeight: '700',
    color: colors.black,
  },
});
