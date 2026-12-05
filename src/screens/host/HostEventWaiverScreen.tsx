import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  fonts,
  spacing,
} from '../../theme/headliner';

export interface HostEventWaiverScreenProps {
  initialMode?: 'use_ours' | 'upload_own';
  initialEmergencyContact?: boolean;
  initialUseForAllEvents?: boolean;
  onBack: () => void;
  onSave?: (settings: {
    mode: 'use_ours' | 'upload_own';
    emergencyContact: boolean;
    useForAllEvents: boolean;
  }) => void;
}

/**
 * Custom Neo-Brutalist Toggle Switch
 * Orange track with black circular thumb when active, matching headliner aesthetic
 */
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

export const HostEventWaiverScreen: React.FC<HostEventWaiverScreenProps> = ({
  initialMode = 'use_ours',
  initialEmergencyContact = true,
  initialUseForAllEvents = true,
  onBack,
  onSave,
}) => {
  const [waiverMode, setWaiverMode] = useState<'use_ours' | 'upload_own'>(initialMode);
  const [emergencyContact, setEmergencyContact] = useState<boolean>(initialEmergencyContact);
  const [useForAllEvents, setUseForAllEvents] = useState<boolean>(initialUseForAllEvents);
  const [showFullWaiverModal, setShowFullWaiverModal] = useState<boolean>(false);

  const handleSave = () => {
    if (onSave) {
      onSave({
        mode: waiverMode,
        emergencyContact,
        useForAllEvents,
      });
    } else {
      onBack();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Header with Circular Cream Back Button */}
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
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Title & Subtitle */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleOrange}>WAIVER</Text>
            <Text style={styles.subtitle}>
              People sign once before they join. It protects you and them.
            </Text>
          </View>

          {/* Mode Switch Pills: [USE OURS] | [UPLOAD MY OWN] */}
          <View style={styles.tabsRow}>
            <TouchableOpacity
              onPress={() => setWaiverMode('use_ours')}
              activeOpacity={0.85}
              style={[
                styles.tabPill,
                waiverMode === 'use_ours' ? styles.tabPillActive : styles.tabPillInactive,
              ]}
            >
              <Text
                style={[
                  styles.tabPillText,
                  waiverMode === 'use_ours' ? styles.tabPillTextActive : styles.tabPillTextInactive,
                ]}
              >
                USE OURS
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setWaiverMode('upload_own')}
              activeOpacity={0.85}
              style={[
                styles.tabPill,
                waiverMode === 'upload_own' ? styles.tabPillActive : styles.tabPillInactive,
              ]}
            >
              <Text
                style={[
                  styles.tabPillText,
                  waiverMode === 'upload_own' ? styles.tabPillTextActive : styles.tabPillTextInactive,
                ]}
              >
                UPLOAD MY OWN
              </Text>
            </TouchableOpacity>
          </View>

          {/* Card 1: Waiver Preview Card */}
          {waiverMode === 'use_ours' ? (
            <View style={styles.card}>
              <Text style={styles.cardHeaderTitle}>ALTCREW STANDARD WAIVER</Text>
              <Text style={styles.waiverBodyText}>
                I'm joining at my own risk. I'm fit enough for this activity and I'll tell the host about any health issue before we start. I'll follow the host's safety instructions...
              </Text>
              <TouchableOpacity
                onPress={() => setShowFullWaiverModal(true)}
                activeOpacity={0.7}
                style={styles.readAllTouch}
              >
                <Text style={styles.readAllText}>READ ALL OF IT</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.card}>
              <Text style={styles.cardHeaderTitle}>CUSTOM HOST WAIVER</Text>
              <Text style={styles.waiverBodyText}>
                Attach your club's own digital liability waiver or terms document. Participants will be required to review and digitally sign it before their ticket is confirmed.
              </Text>
              <TouchableOpacity
                onPress={() => setWaiverMode('use_ours')}
                activeOpacity={0.7}
                style={styles.readAllTouch}
              >
                <Text style={styles.readAllText}>SWITCH BACK TO STANDARD WAIVER</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Card 2: Settings & Toggles Card */}
          <View style={styles.card}>
            {/* Setting 1: Ask for an emergency contact */}
            <View style={styles.toggleRow}>
              <View style={styles.toggleTextCol}>
                <Text style={styles.toggleTitle}>Ask for an emergency contact</Text>
                <Text style={styles.toggleSubtitle}>Only you and co-hosts can see it</Text>
              </View>
              <HeadlinerToggle
                value={emergencyContact}
                onValueChange={setEmergencyContact}
                accessibilityLabel="Ask for an emergency contact"
              />
            </View>

            {/* Dashed Separator Line */}
            <View style={styles.dashedDivider} />

            {/* Setting 2: Use this for all my events */}
            <View style={styles.toggleRow}>
              <View style={styles.toggleTextCol}>
                <Text style={styles.toggleTitle}>Use this for all my events</Text>
                <Text style={styles.toggleSubtitle}>Guests who signed once won't sign again</Text>
              </View>
              <HeadlinerToggle
                value={useForAllEvents}
                onValueChange={setUseForAllEvents}
                accessibilityLabel="Use this for all my events"
              />
            </View>
          </View>

        </ScrollView>

        {/* Bottom CTA Button & Fine Print */}
        <View style={styles.bottomSection}>
          <Text style={styles.finePrint}>
            If you change the text later, everyone signs the new one before check-in.
          </Text>
          <TouchableOpacity
            style={styles.saveBtn}
            onPress={handleSave}
            activeOpacity={0.85}
          >
            <Text style={styles.saveBtnText}>SAVE WAIVER</Text>
          </TouchableOpacity>
        </View>

        {/* Modal: Full Standard Waiver Text */}
        <Modal
          visible={showFullWaiverModal}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setShowFullWaiverModal(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalContainer}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>ALTCREW STANDARD WAIVER</Text>
                <TouchableOpacity
                  onPress={() => setShowFullWaiverModal(false)}
                  style={styles.modalCloseCircle}
                >
                  <Ionicons name="close" size={20} color={colors.black} />
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.modalScroll}>
                <Text style={styles.modalBodyText}>
                  1. Assumption of Risk: I voluntarily participate in this athletic and community event. I acknowledge that running, cycling, trekking, and related activities involve inherent risks of physical exertion, uneven terrain, vehicular traffic, and adverse weather.
                </Text>
                <Text style={styles.modalBodyText}>
                  2. Fitness & Health Declaration: I affirm that I am physically fit and capable of participating in this activity. I agree to notify the event host of any pertinent medical conditions or injuries before the session begins.
                </Text>
                <Text style={styles.modalBodyText}>
                  3. Safety & Instructions: I agree to abide by all safety guidelines, route briefings, and directives provided by the host and community leaders throughout the event.
                </Text>
                <Text style={styles.modalBodyText}>
                  4. Release of Liability: To the maximum extent permitted by law, I release and hold harmless the event organizers, Alt Crew Athletic Club, and fellow participants from any liability for personal injury, property damage, or loss arising from my participation.
                </Text>
                <Text style={styles.modalBodyText}>
                  5. Digital Signature Non-Repudiation: By confirming this waiver, I understand my agreement is digitally time-stamped and bound to my attendee profile.
                </Text>
              </ScrollView>

              <TouchableOpacity
                style={styles.modalUnderstoodBtn}
                onPress={() => setShowFullWaiverModal(false)}
                activeOpacity={0.85}
              >
                <Text style={styles.modalUnderstoodBtnText}>UNDERSTOOD</Text>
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
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },
  headerRow: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  backBtnCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#08090C',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
  },
  headlineContainer: {
    marginTop: 8,
    marginBottom: 20,
  },
  titleOrange: {
    fontFamily: fonts.display,
    fontSize: 54,
    lineHeight: 52,
    color: colors.orange,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontFamily: fonts.text400,
    fontSize: 15,
    lineHeight: 22,
    color: colors.mutedOnBlack,
    marginTop: 8,
  },
  tabsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  tabPill: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabPillActive: {
    backgroundColor: colors.cream,
    borderWidth: 2,
    borderColor: '#08090C',
  },
  tabPillInactive: {
    backgroundColor: colors.black,
    borderWidth: 2,
    borderColor: colors.cream,
  },
  tabPillText: {
    fontFamily: fonts.display,
    fontSize: 18,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  tabPillTextActive: {
    color: colors.black,
  },
  tabPillTextInactive: {
    color: colors.cream,
  },
  card: {
    backgroundColor: colors.cream,
    borderRadius: 18,
    borderWidth: 2.5,
    borderColor: '#08090C',
    padding: 18,
    marginBottom: 16,
  },
  cardHeaderTitle: {
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 26,
    color: colors.black,
    letterSpacing: 0.3,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  waiverBodyText: {
    fontFamily: fonts.text400,
    fontSize: 14,
    lineHeight: 21,
    color: '#1F2937',
    marginBottom: 12,
  },
  readAllTouch: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
  },
  readAllText: {
    fontFamily: fonts.display,
    fontSize: 16,
    color: colors.black,
    textDecorationLine: 'underline',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  toggleTextCol: {
    flex: 1,
    marginRight: 16,
  },
  toggleTitle: {
    fontFamily: fonts.text700,
    fontSize: 15,
    lineHeight: 20,
    color: colors.black,
    fontWeight: '700',
  },
  toggleSubtitle: {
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
    backgroundColor: '#D1D5DB',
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
    borderBottomColor: 'rgba(0,0,0,0.15)',
    borderStyle: 'dashed',
    marginVertical: 14,
  },
  finePrint: {
    fontFamily: fonts.text400,
    fontSize: 12,
    lineHeight: 17,
    color: colors.dimOnBlack,
    textAlign: 'center',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  bottomSection: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    paddingTop: 8,
  },
  saveBtn: {
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.cream,
    borderWidth: 2.5,
    borderColor: '#08090C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: '#08090C',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#08090C',
    padding: 20,
    maxWidth: 440,
    width: '100%',
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  modalTitle: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.black,
    letterSpacing: 0.4,
  },
  modalCloseCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#08090C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalScroll: {
    marginVertical: 8,
  },
  modalBodyText: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 19,
    color: '#1F2937',
    marginBottom: 12,
  },
  modalUnderstoodBtn: {
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.orange,
    borderWidth: 2,
    borderColor: '#08090C',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  modalUnderstoodBtnText: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.black,
    letterSpacing: 0.6,
  },
});
