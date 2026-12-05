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

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
}

export interface HostEventScheduleScreenProps {
  initialSchedule?: ScheduleItem[];
  onBack: () => void;
  onSave?: (schedule: ScheduleItem[]) => void;
}

const DEFAULT_SCHEDULE_ITEMS: ScheduleItem[] = [];

export const HostEventScheduleScreen: React.FC<HostEventScheduleScreenProps> = ({
  initialSchedule = DEFAULT_SCHEDULE_ITEMS,
  onBack,
  onSave,
}) => {
  const [schedule, setSchedule] = useState<ScheduleItem[]>(initialSchedule);
  const [editingItem, setEditingItem] = useState<ScheduleItem | null>(null);
  const [editTime, setEditTime] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [isNewItem, setIsNewItem] = useState(false);

  const handleOpenAdd = () => {
    setIsNewItem(true);
    setEditingItem({
      id: `item_${Date.now()}`,
      time: '8:30 AM',
      title: '',
    });
    setEditTime('8:30 AM');
    setEditTitle('');
  };

  const handleOpenEdit = (item: ScheduleItem) => {
    setIsNewItem(false);
    setEditingItem(item);
    setEditTime(item.time);
    setEditTitle(item.title);
  };

  const handleSaveEdit = () => {
    if (!editingItem) return;
    const finalTitle = editTitle.trim() || 'Activity point';
    const finalTime = editTime.trim() || 'TBD';

    if (isNewItem) {
      setSchedule((prev) => [
        ...prev,
        {
          id: editingItem.id,
          time: finalTime,
          title: finalTitle,
        },
      ]);
    } else {
      setSchedule((prev) =>
        prev.map((it) =>
          it.id === editingItem.id
            ? { ...it, time: finalTime, title: finalTitle }
            : it
        )
      );
    }
    setEditingItem(null);
  };

  const handleDeleteItem = (id: string) => {
    setSchedule((prev) => prev.filter((it) => it.id !== id));
  };

  const handleSaveAll = () => {
    if (onSave) {
      onSave(schedule);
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
            <Text style={styles.titleOrange}>SCHEDULE</Text>
            <Text style={styles.subtitle}>
              So people know when to arrive and when they'll be done.
            </Text>
          </View>

          {/* Schedule List Card */}
          <View style={styles.scheduleCard}>
            {schedule.length === 0 ? (
              <View style={{ paddingVertical: 24, paddingHorizontal: 16, alignItems: 'center' }}>
                <Text style={{ fontFamily: fonts.text400, fontSize: 13, color: colors.labelOnCream, textAlign: 'center' }}>
                  No schedule points added yet.{'\n'}Tap "+ Add a line" below to schedule your event.
                </Text>
              </View>
            ) : (
              schedule.map((item, index) => {
              const isLast = index === schedule.length - 1;
              return (
                <View key={item.id}>
                  <View style={styles.scheduleRow}>
                    {/* Time Column (Pressable to Edit) */}
                    <TouchableOpacity
                      onPress={() => handleOpenEdit(item)}
                      activeOpacity={0.7}
                      style={styles.timeTouch}
                    >
                      <Text style={styles.timeText}>{item.time}</Text>
                    </TouchableOpacity>

                    {/* Title Column (Pressable to Edit) */}
                    <TouchableOpacity
                      onPress={() => handleOpenEdit(item)}
                      activeOpacity={0.7}
                      style={styles.titleTouch}
                    >
                      <Text style={styles.itemTitle}>{item.title}</Text>
                    </TouchableOpacity>

                    {/* Delete Icon */}
                    <TouchableOpacity
                      onPress={() => handleDeleteItem(item.id)}
                      activeOpacity={0.7}
                      style={styles.deleteTouch}
                      accessibilityRole="button"
                      accessibilityLabel={`Delete ${item.title}`}
                    >
                      <Ionicons name="close" size={20} color={colors.black} />
                    </TouchableOpacity>
                  </View>

                  {/* Dashed Separator between rows */}
                  {!isLast && <View style={styles.dashedDivider} />}
                </View>
              );
            })
          )}
          </View>

          {/* "+ Add a line" Button */}
          <TouchableOpacity
            onPress={handleOpenAdd}
            activeOpacity={0.8}
            style={styles.addLineBtn}
          >
            <Text style={styles.addLineBtnText}>+ Add a line</Text>
          </TouchableOpacity>

          {/* Times Warning Note */}
          <Text style={styles.warningNote}>
            Times outside the event's start and end show a warning so you can fix them.
          </Text>
        </ScrollView>

        {/* Bottom CTA Button: SAVE SCHEDULE */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={styles.saveBtn}
            onPress={handleSaveAll}
            activeOpacity={0.85}
          >
            <Text style={styles.saveBtnText}>SAVE SCHEDULE</Text>
          </TouchableOpacity>
        </View>

        {/* Modal: Add / Edit Line */}
        <Modal
          visible={Boolean(editingItem)}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setEditingItem(null)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalContainer}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {isNewItem ? 'ADD SCHEDULE LINE' : 'EDIT SCHEDULE LINE'}
                </Text>
                <TouchableOpacity
                  onPress={() => setEditingItem(null)}
                  style={styles.modalCloseCircle}
                >
                  <Ionicons name="close" size={20} color={colors.black} />
                </TouchableOpacity>
              </View>

              <View style={styles.modalInputGroup}>
                <Text style={styles.modalLabel}>TIME</Text>
                <TextInput
                  style={styles.modalInput}
                  value={editTime}
                  onChangeText={setEditTime}
                  placeholder="e.g. 6:30 AM"
                  placeholderTextColor="#888"
                />
              </View>

              <View style={styles.modalInputGroup}>
                <Text style={styles.modalLabel}>MILESTONE OR ACTIVITY</Text>
                <TextInput
                  style={styles.modalInput}
                  value={editTitle}
                  onChangeText={setEditTitle}
                  placeholder="e.g. Warm up, Summit photo, Coffee"
                  placeholderTextColor="#888"
                />
              </View>

              <TouchableOpacity
                style={styles.modalSaveBtn}
                onPress={handleSaveEdit}
                activeOpacity={0.85}
              >
                <Text style={styles.modalSaveBtnText}>CONFIRM LINE</Text>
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
    marginBottom: 24,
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
  scheduleCard: {
    backgroundColor: colors.cream,
    borderRadius: 18,
    borderWidth: 2.5,
    borderColor: '#08090C',
    paddingVertical: 6,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  scheduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  timeTouch: {
    minWidth: 88,
  },
  timeText: {
    fontFamily: fonts.display,
    fontSize: 22,
    lineHeight: 24,
    color: colors.black,
    letterSpacing: 0.3,
  },
  titleTouch: {
    flex: 1,
    paddingHorizontal: 8,
  },
  itemTitle: {
    fontFamily: fonts.text700,
    fontSize: 15,
    lineHeight: 20,
    color: colors.black,
    fontWeight: '700',
  },
  deleteTouch: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dashedDivider: {
    borderBottomWidth: 1.5,
    borderBottomColor: 'rgba(0,0,0,0.14)',
    borderStyle: 'dashed',
  },
  addLineBtn: {
    height: 52,
    borderRadius: 26,
    backgroundColor: '#08090C',
    borderWidth: 1.5,
    borderColor: colors.cream,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  addLineBtnText: {
    fontFamily: fonts.text700,
    fontSize: 15,
    color: colors.cream,
    fontWeight: '700',
  },
  warningNote: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: '#9CA3AF',
    marginBottom: 20,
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
});
