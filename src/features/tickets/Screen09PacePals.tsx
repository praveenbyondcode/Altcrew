import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AltEvent } from '../../types';
import { useApp } from '../../store/AppContext';
import { colors, fonts, radius, spacing } from '../../theme/headliner';

interface Screen09PacePalsProps {
  event: AltEvent;
  price?: number;
  onBack: () => void;
  onContinueToWaiver: (pace: string, showName: boolean) => void;
  initialMode?: 'pick_pace' | 'pace_pals';
}

export const Screen09PacePals: React.FC<Screen09PacePalsProps> = ({
  event,
  price = 299,
  onBack,
  onContinueToWaiver,
  initialMode = 'pick_pace',
}) => {
  const { user } = useApp();
  const [currentView, setCurrentView] = useState<'pick_pace' | 'pace_pals'>(initialMode);
  const [selectedPace, setSelectedPace] = useState<'EASY' | 'MEDIUM' | 'FAST'>('MEDIUM');
  const [showName, setShowName] = useState(true);

  const handleContinue = () => {
    onContinueToWaiver(selectedPace, showName);
  };

  return (
    <View style={styles.container}>
      {/* ============================================================ */}
      {/* SCREEN 31: PICK YOUR PACE                                    */}
      {/* ============================================================ */}
      {currentView === 'pick_pace' ? (
        <View style={styles.screenInner}>
          {/* Top Header with Progress (1/5) */}
          <View style={styles.topHeaderWithProgress}>
            <TouchableOpacity onPress={onBack} style={styles.circleBtn} activeOpacity={0.8}>
              <Ionicons name="chevron-back" size={20} color={colors.cream} />
            </TouchableOpacity>

            <View style={styles.progressBarWrapper}>
              <View style={[styles.progressSegment, styles.progressSegmentActive]} />
              <View style={styles.progressSegment} />
              <View style={styles.progressSegment} />
              <View style={styles.progressSegment} />
              <View style={styles.progressSegment} />
            </View>

            <Text style={styles.stepNumLabel}>1/5</Text>
          </View>

          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={styles.scrollPad}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.mainDisplayTitle}>PICK YOUR PACE</Text>
            <Text style={styles.screenSubtitleMuted}>
              Pick the speed you want to run. Not sure? Go Easy. You can switch on the day.
            </Text>

            {/* EASY PACE CARD */}
            <TouchableOpacity
              onPress={() => setSelectedPace('EASY')}
              style={[
                styles.paceOptionCard,
                selectedPace === 'EASY' && styles.paceOptionCardActive,
              ]}
              activeOpacity={0.85}
            >
              <View style={[styles.paceVerticalAccent, { backgroundColor: '#2DB56A' }]} />
              <View style={{ flex: 1 }}>
                <Text style={styles.paceOptionHeading}>EASY</Text>
                <Text style={styles.paceOptionTimeSub}>Slower than 7:00 min/km</Text>
                <View style={styles.firstTimersTag}>
                  <Text style={styles.firstTimersTagText}>MOST FIRST-TIMERS HERE</Text>
                </View>
              </View>
              <View style={styles.radioCircleBase}>
                {selectedPace === 'EASY' && <View style={styles.radioInnerFill} />}
              </View>
            </TouchableOpacity>

            {/* MEDIUM PACE CARD */}
            <TouchableOpacity
              onPress={() => setSelectedPace('MEDIUM')}
              style={[
                styles.paceOptionCard,
                selectedPace === 'MEDIUM' && styles.paceOptionCardActive,
              ]}
              activeOpacity={0.85}
            >
              <View style={[styles.paceVerticalAccent, { backgroundColor: colors.orange }]} />
              <View style={{ flex: 1 }}>
                <Text style={styles.paceOptionHeading}>MEDIUM</Text>
                <Text style={styles.paceOptionTimeSub}>6:00 to 7:00 min/km</Text>
              </View>
              <View style={styles.radioCircleBase}>
                {selectedPace === 'MEDIUM' && <View style={styles.radioInnerFill} />}
              </View>
            </TouchableOpacity>

            {/* FAST PACE CARD */}
            <TouchableOpacity
              onPress={() => setSelectedPace('FAST')}
              style={[
                styles.paceOptionCard,
                selectedPace === 'FAST' && styles.paceOptionCardActive,
              ]}
              activeOpacity={0.85}
            >
              <View style={[styles.paceVerticalAccent, { backgroundColor: '#38BDF8' }]} />
              <View style={{ flex: 1 }}>
                <Text style={styles.paceOptionHeading}>FAST</Text>
                <Text style={styles.paceOptionTimeSub}>Under 6:00 min/km</Text>
              </View>
              <View style={styles.radioCircleBase}>
                {selectedPace === 'FAST' && <View style={styles.radioInnerFill} />}
              </View>
            </TouchableOpacity>
          </ScrollView>

          {/* Bottom Bar: CONTINUE → */}
          <View style={styles.bottomBarSingle}>
            <TouchableOpacity
              onPress={handleContinue}
              style={styles.fullPillCreamBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.fullPillCreamBtnText}>CONTINUE  →</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        /* ============================================================ */
        /* SCREEN 37: YOUR PACE PALS                                    */
        /* ============================================================ */
        <View style={styles.screenInner}>
          <View style={styles.topHeaderSimple}>
            <TouchableOpacity onPress={onBack} style={styles.circleBtn} activeOpacity={0.8}>
              <Ionicons name="chevron-back" size={20} color={colors.cream} />
            </TouchableOpacity>
            <Text style={styles.topMiniLabel}>{selectedPace} PACE</Text>
          </View>

          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={styles.scrollPad}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.twoColorDisplayTitle}>
              YOUR <Text style={{ color: colors.orange }}>PACE PALS</Text>
            </Text>
            <Text style={styles.screenSubtitleMuted}>
              You won't be the only one here. Say hi at Gate 3.
            </Text>

            {/* Privacy Toggle Card */}
            <View style={styles.privacyToggleCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.privacyToggleHeading}>Show my name</Text>
                <Text style={styles.privacyToggleSubtext}>Others in your pace group can see your name</Text>
              </View>
              <Switch
                value={showName}
                onValueChange={setShowName}
                trackColor={{ false: '#333333', true: colors.orange }}
                thumbColor="#FFFFFF"
              />
            </View>

            {/* Pace Group Roster List */}
            <View style={styles.creamRosterCard}>
              {[
                { name: 'Arjun', color: '#F26B1D' },
                { name: 'Priya', color: '#38BDF8' },
                { name: 'Ram', color: '#2DB56A' },
                { name: 'Sneha', color: '#F7A3B5' },
                { name: 'Karthik', color: '#A855F7' },
                { name: 'Ana', color: '#EAB308' },
                { name: `YOU (${user?.name || 'Priya'})`, color: colors.orange, isYou: true },
              ].map((member, idx) => (
                <View key={`pal-${idx}`} style={styles.rosterMemberRow}>
                  <View style={[styles.palAvatarDot, { backgroundColor: member.color }]}>
                    <Text style={styles.palAvatarInitial}>{member.name.charAt(0)}</Text>
                  </View>
                  <Text style={[styles.palMemberName, member.isYou && { fontWeight: '800' }]}>
                    {member.name}
                  </Text>
                </View>
              ))}
            </View>

            <Text style={styles.pacePalsDisclaimer}>
              Your name is shown to everyone in this pace group. Only first names, never contacts.
            </Text>
          </ScrollView>

          <View style={styles.bottomBarSingle}>
            <TouchableOpacity
              onPress={handleContinue}
              style={styles.fullPillCreamBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.fullPillCreamBtnText}>OPEN MY TICKET  →</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  screenInner: {
    flex: 1,
  },
  scrollPad: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },

  /* Navigation Headers */
  topHeaderSimple: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.gutter,
    paddingTop: Platform.OS === 'ios' ? 44 : 14,
    paddingBottom: 8,
    gap: 12,
  },
  topHeaderWithProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.gutter,
    paddingTop: Platform.OS === 'ios' ? 44 : 14,
    paddingBottom: 8,
    gap: 10,
  },
  circleBtn: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: '#1C1C1E',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  topMiniLabel: {
    fontFamily: fonts.display,
    fontSize: 13,
    color: colors.mutedOnBlack,
    letterSpacing: 0.5,
  },
  progressBarWrapper: {
    flex: 1,
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  progressSegment: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#2C2C2E',
  },
  progressSegmentActive: {
    backgroundColor: colors.orange,
  },
  stepNumLabel: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: colors.mutedOnBlack,
  },

  /* Titles */
  mainDisplayTitle: {
    fontFamily: fonts.display,
    fontSize: 38,
    lineHeight: 40,
    color: colors.cream,
    letterSpacing: 0.2,
    marginTop: 8,
    marginBottom: 6,
  },
  twoColorDisplayTitle: {
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.2,
    marginTop: 8,
    marginBottom: 6,
  },
  screenSubtitleMuted: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: '#999999',
    marginBottom: 20,
  },

  /* Pace Option Cards */
  paceOptionCard: {
    backgroundColor: '#141416',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: '#222224',
  },
  paceOptionCardActive: {
    borderColor: colors.orange,
    backgroundColor: '#1C1613',
  },
  paceVerticalAccent: {
    width: 4,
    height: '100%',
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
  },
  paceOptionHeading: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.cream,
    letterSpacing: 0.5,
    marginBottom: 2,
    marginLeft: 8,
  },
  paceOptionTimeSub: {
    fontFamily: fonts.text400,
    fontSize: 12,
    color: '#999999',
    marginLeft: 8,
  },
  firstTimersTag: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(45, 181, 106, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginTop: 6,
    marginLeft: 8,
  },
  firstTimersTagText: {
    fontFamily: fonts.text600,
    fontSize: 10,
    color: '#2DB56A',
    letterSpacing: 0.4,
  },
  radioCircleBase: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#444444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInnerFill: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.orange,
  },

  /* Privacy Toggle */
  privacyToggleCard: {
    backgroundColor: '#141416',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#222224',
  },
  privacyToggleHeading: {
    fontFamily: fonts.text600,
    fontSize: 14,
    color: colors.cream,
    marginBottom: 2,
  },
  privacyToggleSubtext: {
    fontFamily: fonts.text400,
    fontSize: 11,
    color: '#888888',
  },

  /* Roster Card */
  creamRosterCard: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    padding: 14,
    marginBottom: 12,
  },
  rosterMemberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  palAvatarDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  palAvatarInitial: {
    fontFamily: fonts.display,
    fontSize: 13,
    color: '#FFFFFF',
  },
  palMemberName: {
    fontFamily: fonts.text500,
    fontSize: 14,
    color: colors.black,
  },
  pacePalsDisclaimer: {
    fontFamily: fonts.text400,
    fontSize: 11,
    lineHeight: 16,
    color: '#777777',
    marginBottom: 20,
    paddingHorizontal: 4,
  },

  /* Bottom Actions */
  bottomBarSingle: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 28 : 16,
    backgroundColor: colors.black,
    borderTopWidth: 1,
    borderTopColor: '#1C1C1E',
  },
  fullPillCreamBtn: {
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullPillCreamBtnText: {
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.black,
    letterSpacing: 0.5,
  },
});
