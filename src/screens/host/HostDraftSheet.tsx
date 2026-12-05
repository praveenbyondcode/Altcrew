import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Pressable,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {
  colors,
  typography,
  radius,
  borders,
} from '../../theme/headliner';
import { Stamp } from '../../components/headliner';

export interface HostDraftSheetProps {
  visible?: boolean;
  tone?: string;
  eventName?: string;
  initialDraft?: string;
  onClose: () => void;
  onUseDraft: (draft: string) => void;
  isStandaloneScreen?: boolean;
}

export const HostDraftSheet: React.FC<HostDraftSheetProps> = ({
  visible = true,
  tone = 'SIMPLE',
  eventName,
  initialDraft,
  onClose,
  onUseDraft,
  isStandaloneScreen = false,
}) => {
  const [draftIndex, setDraftIndex] = useState(0);

  const targetName = eventName && eventName.trim() ? eventName.trim() : 'this event';

  const dynamicDrafts = [
    `Join us for ${targetName}! We welcome all paces and experience levels. Bring water, comfortable shoes, and your best energy. We start and finish together!`,
    `Ready for ${targetName}? High vibes, great community, and top-tier energy. Nobody gets left behind. Post-session catch-up is mandatory!`,
    `${targetName}: All speeds and fitness levels welcome. Dedicated group leaders, hydration stops, and good times throughout.`,
  ];

  const currentDraft = initialDraft || dynamicDrafts[draftIndex % dynamicDrafts.length];

  const handleTryAgain = () => {
    setDraftIndex((prev) => prev + 1);
  };

  const handleUseThis = () => {
    onUseDraft(currentDraft);
  };

  const content = (
    <View style={styles.sheetContainer}>
      {/* Drag Handle Bar */}
      <View style={styles.handleBar} />

      {/* Header Row */}
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>HERE'S A DRAFT</Text>
        <Stamp
          text={tone.toUpperCase()}
          color={colors.pink}
          textColor={colors.black}
          width={78}
          height={26}
        />
      </View>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Made from your event name, date and place. Change anything you like.
      </Text>

      {/* Draft Box */}
      <View style={styles.draftBox}>
        <Text style={styles.draftText}>{currentDraft}</Text>
      </View>

      {/* Primary Action Button */}
      <TouchableOpacity
        onPress={handleUseThis}
        style={styles.useThisBtn}
        activeOpacity={0.8}
      >
        <Text style={styles.useThisText}>USE THIS</Text>
      </TouchableOpacity>

      {/* Secondary Actions Row */}
      <View style={styles.actionsRow}>
        <TouchableOpacity
          onPress={handleTryAgain}
          style={styles.secondaryBtn}
          activeOpacity={0.8}
        >
          <Text style={styles.secondaryBtnText}>Try again</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onClose}
          style={styles.secondaryBtn}
          activeOpacity={0.8}
        >
          <Text style={styles.secondaryBtnText}>Keep mine</Text>
        </TouchableOpacity>
      </View>

      {/* Footnote */}
      <Text style={styles.footnote}>
        No internet? We'll keep what you wrote and you can try later.
      </Text>
    </View>
  );

  if (isStandaloneScreen) {
    return (
      <SafeAreaView style={styles.standaloneSafeArea}>
        <StatusBar barStyle="light-content" backgroundColor={colors.black} />
        <View style={styles.standaloneBackdrop}>
          {/* Faded Background Title */}
          <View style={styles.fadedHeader}>
            <Text style={styles.fadedTitle}>WHAT WILL{'\n'}HAPPEN?</Text>
          </View>
          {content}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <Pressable style={styles.modalInner} onPress={(e) => e.stopPropagation()}>
          {content}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'flex-end',
  },
  modalInner: {
    width: '100%',
  },
  standaloneSafeArea: {
    flex: 1,
    backgroundColor: colors.black,
  },
  standaloneBackdrop: {
    flex: 1,
    backgroundColor: colors.black,
    justifyContent: 'flex-end',
  },
  fadedHeader: {
    paddingHorizontal: 24,
    paddingTop: 30,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  fadedTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 54,
    lineHeight: 56,
    color: '#262626',
    letterSpacing: 0.5,
  },
  sheetContainer: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: borders.standard,
    borderColor: colors.black,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
    width: '100%',
  },
  handleBar: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#C4BCAC',
    alignSelf: 'center',
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  headerTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 34,
    lineHeight: 36,
    color: colors.black,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 14,
    lineHeight: 20,
    color: colors.labelOnCream,
    marginBottom: 18,
  },
  draftBox: {
    backgroundColor: colors.cream,
    borderWidth: 1.5,
    borderColor: colors.black,
    borderRadius: radius.card,
    padding: 18,
    marginBottom: 18,
  },
  draftText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 15,
    lineHeight: 22,
    color: colors.black,
  },
  useThisBtn: {
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  useThisText: {
    fontFamily: typography.button.fontFamily,
    fontSize: 18,
    color: colors.cream,
    letterSpacing: 0.8,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  secondaryBtn: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.black,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 15,
    fontWeight: '700',
    color: colors.black,
  },
  footnote: {
    fontFamily: typography.body.fontFamily,
    fontSize: 12,
    lineHeight: 18,
    color: colors.labelOnCream,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
});

export default HostDraftSheet;
