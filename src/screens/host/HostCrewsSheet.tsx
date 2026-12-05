import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect } from 'react-native-svg';
import {
  colors,
  typography,
  radius,
} from '../../theme/headliner';

export interface HostCrewItem {
  id: string;
  name: string;
  subtitle: string;
  role: 'owner' | 'co_host';
  eventsCount?: number;
  type: 'checker' | 'green_t';
}

export interface HostCrewsSheetProps {
  visible: boolean;
  activeCrewId?: string;
  crews?: HostCrewItem[];
  onClose: () => void;
  onSelectCrew: (crewId: string) => void;
  onCreateAnotherCrew: () => void;
}

export const HostCrewsSheet: React.FC<HostCrewsSheetProps> = ({
  visible,
  activeCrewId,
  crews = [],
  onClose,
  onSelectCrew,
  onCreateAnotherCrew,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <Pressable
          style={styles.sheetContainer}
          onPress={(e) => e.stopPropagation()}
        >
          {/* Top Drag Handle */}
          <View style={styles.handleBar} />

          {/* Header Row: Title & Close Button */}
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>YOUR CREWS</Text>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeBtnCircle}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Close your crews sheet"
            >
              <Ionicons name="close" size={20} color={colors.cream} />
            </TouchableOpacity>
          </View>

          {/* Crews List */}
          <View style={styles.crewsList}>
            {crews && crews.length > 0 ? (
              crews.map((crew) => {
                const isSelected = crew.id === activeCrewId;

                return (
                  <TouchableOpacity
                    key={crew.id}
                    onPress={() => onSelectCrew(crew.id)}
                    activeOpacity={0.85}
                    style={[
                      styles.crewCard,
                      isSelected
                        ? styles.crewCardSelected
                        : styles.crewCardUnselected,
                    ]}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: isSelected }}
                    accessibilityLabel={`${crew.name}. ${crew.subtitle}`}
                  >
                    {/* Crew Badge Logo */}
                    {crew.type === 'checker' ? (
                      <View style={styles.checkerLogoBox}>
                        <Svg width={30} height={30} viewBox="0 0 30 30">
                          {/* 3x3 quincunx pattern matching reference screenshot */}
                          <Rect x="1" y="1" width="8.5" height="8.5" rx="1.8" fill={colors.black} />
                          <Rect x="20.5" y="1" width="8.5" height="8.5" rx="1.8" fill={colors.black} />
                          <Rect x="10.75" y="10.75" width="8.5" height="8.5" rx="1.8" fill={colors.black} />
                          <Rect x="1" y="20.5" width="8.5" height="8.5" rx="1.8" fill={colors.black} />
                          <Rect x="20.5" y="20.5" width="8.5" height="8.5" rx="1.8" fill={colors.black} />
                        </Svg>
                      </View>
                    ) : (
                      <View style={styles.tribeLogoBox}>
                        <Text style={styles.tribeLogoLetter}>T</Text>
                      </View>
                    )}

                    {/* Crew Text Column */}
                    <View style={styles.crewTextCol}>
                      <Text style={styles.crewNameText}>{crew.name}</Text>
                      <Text style={styles.crewSubtitleText}>{crew.subtitle}</Text>
                    </View>

                    {/* Checkmark circle if selected */}
                    {isSelected && (
                      <View style={styles.checkCircleBlack}>
                        <Ionicons
                          name="checkmark"
                          size={16}
                          color={colors.cream}
                        />
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })
            ) : (
              <View style={{ paddingVertical: 18, alignItems: 'center' }}>
                <Text style={[styles.headerTitle, { fontSize: 16, color: colors.cream, marginBottom: 6 }]}>NO CREWS YET</Text>
                <Text style={{ fontFamily: typography.info.fontFamily, color: colors.dimOnBlack, fontSize: 13, textAlign: 'center' }}>
                  Create your crew to organize events and build your community.
                </Text>
              </View>
            )}
          </View>

          {/* "+ Create another crew" Outlined Pill Button */}
          <TouchableOpacity
            onPress={onCreateAnotherCrew}
            activeOpacity={0.8}
            style={styles.createAnotherBtn}
            accessibilityRole="button"
            accessibilityLabel="Create another crew"
          >
            <Text style={styles.createAnotherBtnText}>
              + Create another crew
            </Text>
          </TouchableOpacity>

          {/* Footer Subtext */}
          <Text style={styles.footerCaption}>
            As a co-host you only see the tools the owner gave you.
          </Text>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.78)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },
  handleBar: {
    width: 44,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#C5BBA7',
    alignSelf: 'center',
    marginBottom: 18,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 34,
    lineHeight: 36,
    color: colors.black,
    letterSpacing: 0.5,
  },
  closeBtnCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  crewsList: {
    gap: 12,
  },
  crewCard: {
    backgroundColor: colors.cream,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  crewCardSelected: {
    borderWidth: 1.5,
    borderColor: colors.black,
  },
  crewCardUnselected: {
    borderWidth: 1,
    borderColor: '#D8CEBC',
  },
  checkerLogoBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.orange,
    marginRight: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tribeLogoBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#2DB56A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  tribeLogoLetter: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 26,
    color: colors.black,
    lineHeight: 28,
  },
  crewTextCol: {
    flex: 1,
  },
  crewNameText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 20,
    lineHeight: 22,
    color: colors.black,
    letterSpacing: 0.4,
    marginBottom: 3,
  },
  crewSubtitleText: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12.5,
    color: '#666666',
  },
  checkCircleBlack: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  createAnotherBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.black,
    borderRadius: radius.pill,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    marginBottom: 16,
  },
  createAnotherBtnText: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.black,
  },
  footerCaption: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12.5,
    lineHeight: 18,
    color: '#746D5F',
    textAlign: 'center',
    paddingHorizontal: 8,
  },
});
