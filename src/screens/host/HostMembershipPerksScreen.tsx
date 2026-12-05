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
  Modal,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  typography,
  spacing,
  radius,
  borders,
} from '../../theme/headliner';
import {
  StepHeader,
  Ribbon,
} from '../../components/headliner';

export interface HostMembershipPerksScreenProps {
  crewName?: string;
  membershipName?: string;
  price?: number;
  initialPerks?: string[];
  onBack: () => void;
  onPublish: (membershipData: {
    membershipName: string;
    price: number;
    perks: string[];
  }) => void;
}

export const HostMembershipPerksScreen: React.FC<HostMembershipPerksScreenProps> = ({
  crewName = 'Your Crew',
  membershipName = 'MEMBERSHIP',
  price = 499,
  initialPerks = ['20% off tickets', 'Book early'],
  onBack,
  onPublish,
}) => {
  // Preset available perk options
  const defaultChips = [
    { id: '1', label: '20% OFF TICKETS', perkText: '20% off tickets' },
    { id: '2', label: 'BOOK EARLY', perkText: 'Book early' },
    { id: '3', label: '1 FREE EVENT A MONTH', perkText: '1 free event a month' },
    { id: '4', label: 'FREE T-SHIRT', perkText: 'Free T-shirt' },
    { id: '5', label: 'MEMBERS-ONLY EVENTS', perkText: 'Members-only events' },
    { id: '6', label: 'WRITE YOUR OWN', perkText: '' },
  ];

  const [selectedPerks, setSelectedPerks] = useState<string[]>(initialPerks);
  const [customModalVisible, setCustomModalVisible] = useState(false);
  const [customPerkText, setCustomPerkText] = useState('');

  const handleTogglePerk = (chip: typeof defaultChips[0]) => {
    if (chip.label === 'WRITE YOUR OWN') {
      setCustomModalVisible(true);
      return;
    }

    const perkText = chip.perkText;
    setSelectedPerks((prev) =>
      prev.includes(perkText)
        ? prev.filter((p) => p !== perkText)
        : [...prev, perkText]
    );
  };

  const handleAddCustomPerk = () => {
    if (customPerkText.trim()) {
      setSelectedPerks((prev) => [...prev, customPerkText.trim()]);
      setCustomPerkText('');
      setCustomModalVisible(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Step 3/3 Header */}
        <StepHeader
          currentStep={3}
          totalSteps={3}
          onBack={onBack}
          icon="back"
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Title: WHAT DO MEMBERS GET? */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleCream}>WHAT DO</Text>
            <View style={styles.titleLine2}>
              <Text style={styles.titleCream}>MEMBERS </Text>
              <Text style={styles.titleOrange}>GET?</Text>
            </View>
          </View>

          {/* Perk Chips Grid (2 per row) */}
          <View style={styles.chipsGrid}>
            {defaultChips.map((chip) => {
              const isSelected =
                chip.perkText !== '' && selectedPerks.includes(chip.perkText);
              return (
                <TouchableOpacity
                  key={chip.id}
                  onPress={() => handleTogglePerk(chip)}
                  activeOpacity={0.8}
                  style={[
                    styles.perkChip,
                    isSelected ? styles.perkChipSelected : styles.perkChipUnselected,
                  ]}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: isSelected }}
                  accessibilityLabel={chip.label}
                >
                  <Text style={styles.perkChipText}>{chip.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Membership Card Live Preview */}
          <View style={styles.cardPreviewContainer}>
            {/* Pink MEMBERS Ribbon */}
            <View style={styles.ribbonWrapper}>
              <Ribbon
                text="MEMBERS"
                color="#FF9BB2"
                textColor={colors.black}
                width={105}
                height={26}
                rotation="-8deg"
              />
            </View>

            {/* Crew Logo + Crew Name */}
            <View style={styles.cardHeaderRow}>
              {/* 2x2 Checkerboard Icon */}
              <View style={styles.checkerLogo}>
                <View style={[styles.checkerTile, { backgroundColor: colors.black }]} />
                <View style={[styles.checkerTile, { backgroundColor: colors.orange }]} />
                <View style={[styles.checkerTile, { backgroundColor: colors.orange }]} />
                <View style={[styles.checkerTile, { backgroundColor: colors.black }]} />
              </View>
              <Text style={styles.crewNameText}>{crewName}</Text>
            </View>

            {/* Membership Name & Price Row */}
            <View style={styles.titlePriceRow}>
              <Text style={styles.membershipTitleText}>{membershipName}</Text>
              <View style={styles.priceRow}>
                <Text style={styles.priceNumber}>₹{price}</Text>
                <Text style={styles.pricePerMonth}>/mo</Text>
              </View>
            </View>

            {/* Dashed Divider */}
            <View style={styles.dashedDivider} />

            {/* Perks List */}
            <View style={styles.perksList}>
              {selectedPerks.length === 0 ? (
                <Text style={styles.noPerksText}>Tap perks above to add perks</Text>
              ) : (
                selectedPerks.map((perk, index) => (
                  <View key={index} style={styles.perkRow}>
                    <Ionicons
                      name="checkmark"
                      size={16}
                      color={colors.black}
                      style={styles.checkmarkIcon}
                    />
                    <Text style={styles.perkRowText}>{perk}</Text>
                  </View>
                ))
              )}
            </View>
          </View>

          {/* Disclaimer Note */}
          <Text style={styles.disclaimerNote}>
            This is the card members will see. You can edit it anytime.
          </Text>
        </ScrollView>

        {/* Bottom CTA Button */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            onPress={() =>
              onPublish({
                membershipName,
                price,
                perks: selectedPerks,
              })
            }
            style={styles.publishBtn}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Publish membership"
          >
            <View style={styles.publishBtnContent}>
              <Text style={styles.publishBtnText}>PUBLISH MEMBERSHIP</Text>
              <Ionicons name="arrow-forward" size={18} color={colors.black} style={{ marginLeft: 6 }} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Custom Perk Modal */}
        <Modal
          visible={customModalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setCustomModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>WRITE YOUR OWN PERK</Text>
              <TextInput
                style={styles.modalInput}
                value={customPerkText}
                onChangeText={setCustomPerkText}
                placeholder="e.g. 10% off coffee at Third Wave"
                placeholderTextColor="#888888"
                autoFocus
                returnKeyType="done"
              />
              <View style={styles.modalButtonsRow}>
                <TouchableOpacity
                  onPress={() => setCustomModalVisible(false)}
                  style={styles.modalCancelBtn}
                >
                  <Text style={styles.modalCancelText}>CANCEL</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handleAddCustomPerk}
                  style={styles.modalAddBtn}
                >
                  <Text style={styles.modalAddText}>ADD PERK</Text>
                </TouchableOpacity>
              </View>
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
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },
  headlineContainer: {
    marginBottom: 24,
  },
  titleCream: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 44,
    lineHeight: 46,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  titleLine2: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleOrange: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 44,
    lineHeight: 46,
    color: colors.orange,
    letterSpacing: 0.5,
  },
  chipsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 28,
  },
  perkChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  perkChipSelected: {
    backgroundColor: colors.orange,
  },
  perkChipUnselected: {
    backgroundColor: colors.cream,
  },
  perkChipText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 14,
    letterSpacing: 0.5,
    color: colors.black,
    textTransform: 'uppercase',
  },
  cardPreviewContainer: {
    backgroundColor: colors.cream,
    borderRadius: 18,
    padding: 18,
    position: 'relative',
    marginBottom: 16,
  },
  ribbonWrapper: {
    position: 'absolute',
    top: -12,
    right: 12,
    zIndex: 5,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  checkerLogo: {
    width: 24,
    height: 24,
    borderRadius: 4,
    overflow: 'hidden',
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginRight: 8,
  },
  checkerTile: {
    width: 12,
    height: 12,
  },
  crewNameText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    color: colors.black,
    letterSpacing: 0.3,
  },
  titlePriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  membershipTitleText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 36,
    lineHeight: 38,
    color: colors.black,
    letterSpacing: 0.5,
    textShadowColor: '#00C2FF',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 0,
    flex: 1,
    marginRight: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  priceNumber: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 26,
    color: colors.black,
    letterSpacing: 0.5,
  },
  pricePerMonth: {
    fontFamily: typography.info.fontFamily,
    fontSize: 14,
    color: '#666666',
    marginLeft: 2,
  },
  dashedDivider: {
    height: 1,
    borderWidth: 1,
    borderColor: '#D4C9B7',
    borderStyle: 'dashed',
    marginBottom: 14,
  },
  perksList: {
    gap: 10,
  },
  perkRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkmarkIcon: {
    marginRight: 8,
    fontWeight: 'bold',
  },
  perkRowText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 15,
    color: colors.black,
    letterSpacing: 0.2,
  },
  noPerksText: {
    fontFamily: typography.info.fontFamily,
    fontSize: 13,
    color: '#888888',
    fontStyle: 'italic',
  },
  disclaimerNote: {
    fontFamily: typography.info.fontFamily,
    fontSize: 13,
    color: '#8A8A8A',
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 16,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
  publishBtn: {
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  publishBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  publishBtnText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 18,
    letterSpacing: 0.8,
    color: colors.black,
    textTransform: 'uppercase',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: colors.cream,
    borderRadius: 16,
    padding: 20,
    width: '100%',
    maxWidth: 380,
  },
  modalTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 22,
    color: colors.black,
    marginBottom: 14,
  },
  modalInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: colors.black,
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: colors.black,
    marginBottom: 16,
    outlineStyle: 'none' as any,
  },
  modalButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
  modalCancelBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  modalCancelText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    color: colors.black,
  },
  modalAddBtn: {
    backgroundColor: colors.orange,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: radius.pill,
  },
  modalAddText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    color: colors.black,
  },
});
