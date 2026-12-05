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
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  fonts,
  spacing,
} from '../../theme/headliner';

export interface PaceGroupItem {
  id: string;
  name: string;
  paceRange: string;
  leader: string;
  color: string;
}

export interface HostEventPaceGroupsScreenProps {
  initialGroups?: PaceGroupItem[];
  onBack: () => void;
  onSave?: (groups: PaceGroupItem[]) => void;
  onRemove?: () => void;
}

const DEFAULT_PACE_GROUPS: PaceGroupItem[] = [
  {
    id: 'easy',
    name: 'EASY',
    paceRange: 'Slower than 12 min/km',
    leader: 'you',
    color: '#2DB56A', // Green
  },
  {
    id: 'medium',
    name: 'MEDIUM',
    paceRange: '10 to 12 min/km',
    leader: 'add one',
    color: '#F26B1D', // Orange
  },
  {
    id: 'fast',
    name: 'FAST',
    paceRange: 'Faster than 10 min/km',
    leader: 'add one',
    color: '#2447F5', // Cobalt Blue
  },
];

export const HostEventPaceGroupsScreen: React.FC<HostEventPaceGroupsScreenProps> = ({
  initialGroups = DEFAULT_PACE_GROUPS,
  onBack,
  onSave,
  onRemove,
}) => {
  const [groups, setGroups] = useState<PaceGroupItem[]>(initialGroups);
  const [editingGroup, setEditingGroup] = useState<PaceGroupItem | null>(null);
  const [editName, setEditName] = useState('');
  const [editPace, setEditPace] = useState('');
  const [editLeader, setEditLeader] = useState('');

  const handleOpenEdit = (group: PaceGroupItem) => {
    setEditingGroup(group);
    setEditName(group.name);
    setEditPace(group.paceRange);
    setEditLeader(group.leader);
  };

  const handleSaveEdit = () => {
    if (!editingGroup) return;
    setGroups((prev) =>
      prev.map((g) =>
        g.id === editingGroup.id
          ? {
              ...g,
              name: editName.trim() || g.name,
              paceRange: editPace.trim() || g.paceRange,
              leader: editLeader.trim() || g.leader,
            }
          : g
      )
    );
    setEditingGroup(null);
  };

  const handleAddGroup = () => {
    const newId = `group_${Date.now()}`;
    const newGroup: PaceGroupItem = {
      id: newId,
      name: 'NEW PACE',
      paceRange: 'Custom pace target',
      leader: 'you',
      color: colors.orange,
    };
    setGroups((prev) => [...prev, newGroup]);
    handleOpenEdit(newGroup);
  };

  const handleDeleteGroup = (id: string) => {
    setGroups((prev) => prev.filter((g) => g.id !== id));
    setEditingGroup(null);
  };

  const handleSaveAll = () => {
    if (onSave) {
      onSave(groups);
    } else {
      onBack();
    }
  };

  const handleRemoveAll = () => {
    if (onRemove) {
      onRemove();
    } else {
      onBack();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Header Back Button */}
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
            <Text style={styles.titleRow}>
              <Text style={styles.titleCream}>PACE </Text>
              <Text style={styles.titleOrange}>GROUPS</Text>
            </Text>
            <Text style={styles.subtitle}>
              People pick one when they book. Nobody gets left behind.
            </Text>
          </View>

          {/* Cards for each Pace Group */}
          <View style={styles.cardsContainer}>
            {groups.map((group) => (
              <View key={group.id} style={styles.paceCard}>
                {/* Left Colored Vertical Indicator Pill */}
                <View
                  style={[
                    styles.verticalIndicator,
                    { backgroundColor: group.color || colors.orange },
                  ]}
                />

                {/* Content Column */}
                <View style={styles.cardContentCol}>
                  <Text style={styles.cardTitle}>{group.name}</Text>
                  <Text style={styles.cardSubtitle}>
                    {group.paceRange} · Leader: {group.leader}
                  </Text>
                </View>

                {/* Edit Button */}
                <TouchableOpacity
                  onPress={() => handleOpenEdit(group)}
                  activeOpacity={0.7}
                  style={styles.editBtnTouch}
                  accessibilityRole="button"
                  accessibilityLabel={`Edit ${group.name} pace group`}
                >
                  <Text style={styles.editBtnText}>EDIT</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {/* "+ Add another group" Dashed Button */}
          <TouchableOpacity
            onPress={handleAddGroup}
            activeOpacity={0.8}
            style={styles.addAnotherBtn}
          >
            <Text style={styles.addAnotherBtnText}>+ Add another group</Text>
          </TouchableOpacity>

          {/* Note with User Icon */}
          <View style={styles.tipRow}>
            <Ionicons
              name="person-outline"
              size={18}
              color="#9CA3AF"
              style={styles.tipIcon}
            />
            <Text style={styles.tipText}>
              No leader yet? You lead that group. Add a co-host to lead it instead.
            </Text>
          </View>
        </ScrollView>

        {/* Bottom CTA Actions */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={styles.saveBtn}
            onPress={handleSaveAll}
            activeOpacity={0.85}
          >
            <Text style={styles.saveBtnText}>SAVE PACE GROUPS</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleRemoveAll}
            activeOpacity={0.7}
            style={styles.removeLinkTouch}
          >
            <Text style={styles.removeLinkText}>Remove pace groups</Text>
          </TouchableOpacity>
        </View>

        {/* Edit Group Modal */}
        <Modal
          visible={Boolean(editingGroup)}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setEditingGroup(null)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalContainer}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>EDIT PACE GROUP</Text>
                <TouchableOpacity
                  onPress={() => setEditingGroup(null)}
                  style={styles.modalCloseCircle}
                >
                  <Ionicons name="close" size={20} color={colors.black} />
                </TouchableOpacity>
              </View>

              <View style={styles.modalInputGroup}>
                <Text style={styles.modalLabel}>GROUP NAME</Text>
                <TextInput
                  style={styles.modalInput}
                  value={editName}
                  onChangeText={setEditName}
                  placeholder="e.g. EASY, MEDIUM, FAST"
                  placeholderTextColor="#888"
                />
              </View>

              <View style={styles.modalInputGroup}>
                <Text style={styles.modalLabel}>PACE TARGET</Text>
                <TextInput
                  style={styles.modalInput}
                  value={editPace}
                  onChangeText={setEditPace}
                  placeholder="e.g. 10 to 12 min/km"
                  placeholderTextColor="#888"
                />
              </View>

              <View style={styles.modalInputGroup}>
                <Text style={styles.modalLabel}>LEADER</Text>
                <TextInput
                  style={styles.modalInput}
                  value={editLeader}
                  onChangeText={setEditLeader}
                  placeholder="e.g. you, or co-host name"
                  placeholderTextColor="#888"
                />
              </View>

              <TouchableOpacity
                style={styles.modalSaveBtn}
                onPress={handleSaveEdit}
                activeOpacity={0.85}
              >
                <Text style={styles.modalSaveBtnText}>CONFIRM CHANGES</Text>
              </TouchableOpacity>

              {editingGroup && groups.length > 1 && (
                <TouchableOpacity
                  onPress={() => handleDeleteGroup(editingGroup.id)}
                  style={styles.modalDeleteBtn}
                  activeOpacity={0.7}
                >
                  <Text style={styles.modalDeleteBtnText}>Delete this group</Text>
                </TouchableOpacity>
              )}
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
  titleRow: {
    flexDirection: 'row',
  },
  titleCream: {
    fontFamily: fonts.display,
    fontSize: 54,
    lineHeight: 52,
    color: colors.cream,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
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
  cardsContainer: {
    gap: 14,
    marginBottom: 16,
  },
  paceCard: {
    backgroundColor: colors.cream,
    borderRadius: 18,
    borderWidth: 2.5,
    borderColor: '#08090C',
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  verticalIndicator: {
    width: 6,
    height: 38,
    borderRadius: 3,
    marginRight: 14,
  },
  cardContentCol: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 26,
    color: colors.black,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  cardSubtitle: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: '#555555',
  },
  editBtnTouch: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    marginLeft: 8,
  },
  editBtnText: {
    fontFamily: fonts.display,
    fontSize: 16,
    color: colors.black,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  addAnotherBtn: {
    height: 52,
    borderRadius: 26,
    backgroundColor: '#08090C',
    borderWidth: 1.5,
    borderColor: colors.cream,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  addAnotherBtnText: {
    fontFamily: fonts.text700,
    fontSize: 15,
    color: colors.cream,
    fontWeight: '700',
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 4,
    marginBottom: 16,
  },
  tipIcon: {
    marginTop: 2,
    marginRight: 10,
  },
  tipText: {
    flex: 1,
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 19,
    color: '#9CA3AF',
  },
  bottomSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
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
    marginBottom: 12,
  },
  saveBtnText: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: '#08090C',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  removeLinkTouch: {
    alignSelf: 'center',
    paddingVertical: 6,
  },
  removeLinkText: {
    fontFamily: fonts.text700,
    fontSize: 14,
    color: colors.orange,
    textDecorationLine: 'underline',
    fontWeight: '700',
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
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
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
  modalInputGroup: {
    marginBottom: 14,
  },
  modalLabel: {
    fontFamily: fonts.text700,
    fontSize: 12,
    color: colors.black,
    marginBottom: 6,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  modalInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#08090C',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: colors.black,
    fontFamily: fonts.text400,
  },
  modalSaveBtn: {
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.orange,
    borderWidth: 2,
    borderColor: '#08090C',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  modalSaveBtnText: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.black,
    letterSpacing: 0.6,
  },
  modalDeleteBtn: {
    alignSelf: 'center',
    marginTop: 12,
    paddingVertical: 6,
  },
  modalDeleteBtnText: {
    fontFamily: fonts.text700,
    fontSize: 13,
    color: colors.red,
    textDecorationLine: 'underline',
  },
});
