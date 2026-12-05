import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { colors, borderRadius } from '../../theme';
import { Ionicons } from '@expo/vector-icons';

interface Screen11GroupSeatsProps {
  userName?: string;
  onBack: () => void;
}

export const Screen11GroupSeats: React.FC<Screen11GroupSeatsProps> = ({
  userName = 'Athlete',
  onBack,
}) => {
  const [seat3Claimed, setSeat3Claimed] = useState(false);
  const [seat4Claimed, setSeat4Claimed] = useState(false);

  const claimedCount = 2 + (seat3Claimed ? 1 : 0) + (seat4Claimed ? 1 : 0);

  const copyInviteLink = () => {
    alert('Crew invite link copied to clipboard! Share with friends to claim their seats.');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn} activeOpacity={0.7}>
          <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={{ flex: 1, marginHorizontal: 10 }}>
          <Text style={styles.headerStep}>Group ticket • 4 seats</Text>
          <Text style={styles.headerSub}>Session Pass • Verified Group</Text>
        </View>

        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{claimedCount} of 4 seats claimed</Text>
        <Text style={styles.subtitle}>
          Each person claims their seat, picks their own pace and signs their own waiver.
        </Text>

        {/* Seat 1: You */}
        <View style={styles.seatRow}>
          <View style={[styles.avatarCircle, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarLetter}>Y</Text>
          </View>
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <Text style={styles.seatPerson}>You ({userName})</Text>
            <Text style={styles.seatStatus}>Claimed • Organizer seat • waiver at check-in</Text>
          </View>
          <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
        </View>

        {/* Seat 2 */}
        <View style={styles.seatRow}>
          <View style={styles.numberCircle}>
            <Text style={styles.numberText}>2</Text>
          </View>
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <Text style={styles.seatPerson}>Seat 2</Text>
            <Text style={styles.seatStatus}>Invite sent • not claimed yet</Text>
          </View>
          <TouchableOpacity onPress={copyInviteLink} style={styles.claimActionBtn}>
            <Text style={styles.claimActionText}>Share link</Text>
          </TouchableOpacity>
        </View>

        {/* Seat 3 */}
        <View style={styles.seatRow}>
          <View style={styles.numberCircle}>
            <Text style={styles.numberText}>3</Text>
          </View>
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <Text style={styles.seatPerson}>{seat3Claimed ? 'Guest (Claimed)' : 'Seat 3'}</Text>
            <Text style={styles.seatStatus}>
              {seat3Claimed ? 'Claimed • waiver at check-in' : 'Open seat'}
            </Text>
          </View>
          {!seat3Claimed ? (
            <TouchableOpacity onPress={() => setSeat3Claimed(true)} style={styles.claimActionBtn}>
              <Text style={styles.claimActionText}>Mark claimed</Text>
            </TouchableOpacity>
          ) : (
            <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
          )}
        </View>

        {/* Seat 4 */}
        <View style={styles.seatRow}>
          <View style={styles.numberCircle}>
            <Text style={styles.numberText}>4</Text>
          </View>
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <Text style={styles.seatPerson}>{seat4Claimed ? 'Guest (Claimed)' : 'Seat 4'}</Text>
            <Text style={styles.seatStatus}>
              {seat4Claimed ? 'Claimed • waiver at check-in' : 'Open seat'}
            </Text>
          </View>
          {!seat4Claimed ? (
            <TouchableOpacity onPress={() => setSeat4Claimed(true)} style={styles.inviteActionBtn}>
              <Text style={styles.inviteActionText}>Invite</Text>
            </TouchableOpacity>
          ) : (
            <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
          )}
        </View>

        <Text style={styles.unclaimedHint}>
          Unclaimed seats get a reminder 24h before. You can reassign until check-in opens.
        </Text>
      </ScrollView>

      {/* Bottom CTA: Copy invite link */}
      <View style={styles.bottomBar}>
        <TouchableOpacity onPress={copyInviteLink} activeOpacity={0.88} style={styles.copyBtn}>
          <Ionicons name="link-outline" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.copyBtnText}>Copy invite link</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0E12',
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#262A37',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1E212B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerStep: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
  },
  headerSub: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: '#94A3B8',
    lineHeight: 18,
    marginBottom: 24,
  },
  seatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161820',
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: '#262A37',
    padding: 14,
    marginBottom: 10,
  },
  avatarCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  numberCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#262A37',
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#94A3B8',
  },
  seatPerson: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  seatStatus: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  claimActionBtn: {
    backgroundColor: '#262A37',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: borderRadius.sm,
  },
  claimActionText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  inviteActionBtn: {
    backgroundColor: '#262A37',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: borderRadius.sm,
  },
  inviteActionText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  unclaimedHint: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
    marginTop: 16,
    textAlign: 'center',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#14161D',
    borderTopWidth: 1,
    borderTopColor: '#262A37',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  copyBtn: {
    backgroundColor: colors.primary,
    height: 50,
    borderRadius: borderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  copyBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
