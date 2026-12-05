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
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  typography,
  radius,
  borders,
} from '../../theme/headliner';

export interface HostDatePickerSheetProps {
  visible?: boolean;
  initialDate?: number;
  initialHour?: string;
  initialMinute?: string;
  initialAmpm?: string;
  onClose: () => void;
  onDone: (selectedDate: number, timeStr: string, ampm: string, monthYearStr?: string) => void;
  isStandaloneScreen?: boolean;
}

const DAYS_OF_WEEK = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

// October 2026 calendar data (1st is Thursday = index 3)
// 0 = empty cell
const OCT_2026_DAYS = [
  // Row 1: Thu 1 to Sun 4
  [0, 0, 0, 1, 2, 3, 4],
  // Row 2: Mon 5 to Sun 11
  [5, 6, 7, 8, 9, 10, 11],
  // Row 3: Mon 12 to Sun 18
  [12, 13, 14, 15, 16, 17, 18],
  // Row 4: Mon 19 to Sun 25
  [19, 20, 21, 22, 23, 24, 25],
  // Row 5: Mon 26 to Sat 31
  [26, 27, 28, 29, 30, 31, 0],
];

export const HostDatePickerSheet: React.FC<HostDatePickerSheetProps> = ({
  visible = true,
  initialDate = 18,
  initialHour = '05',
  initialMinute = '00',
  initialAmpm = 'AM',
  onClose,
  onDone,
  isStandaloneScreen = false,
}) => {
  const [selectedDay, setSelectedDay] = useState<number>(initialDate);
  const [hour, setHour] = useState<string>(initialHour.padStart(2, '0'));
  const [minute, setMinute] = useState<string>(initialMinute.padStart(2, '0'));
  const [ampm, setAmpm] = useState<string>(initialAmpm);
  const [monthName, setMonthName] = useState<string>('OCTOBER 2026');

  // Cycle hour on tap
  const handleHourPress = () => {
    const current = parseInt(hour, 10);
    const next = current >= 12 ? 1 : current + 1;
    setHour(next.toString().padStart(2, '0'));
  };

  // Cycle minute on tap (00 -> 15 -> 30 -> 45 -> 00)
  const handleMinutePress = () => {
    const minMap: Record<string, string> = {
      '00': '15',
      '15': '30',
      '30': '45',
      '45': '00',
    };
    setMinute(minMap[minute] || '00');
  };

  // Toggle AM / PM
  const handleAmpmPress = () => {
    setAmpm((prev) => (prev === 'AM' ? 'PM' : 'AM'));
  };

  const handleDone = () => {
    onDone(selectedDay, `${parseInt(hour, 10)}:${minute}`, ampm, monthName);
  };

  const content = (
    <View style={styles.sheetContainer}>
      {/* Drag Handle Bar */}
      <View style={styles.handleBar} />

      {/* Month / Year & Arrows */}
      <View style={styles.monthHeaderRow}>
        <Text style={styles.monthTitle}>{monthName}</Text>
        <View style={styles.arrowsRow}>
          <TouchableOpacity
            style={styles.arrowCircleBtn}
            activeOpacity={0.7}
            onPress={() => {
              if (monthName === 'NOVEMBER 2026') setMonthName('OCTOBER 2026');
            }}
          >
            <Ionicons name="chevron-back" size={18} color={colors.cream} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.arrowCircleBtn}
            activeOpacity={0.7}
            onPress={() => {
              if (monthName === 'OCTOBER 2026') setMonthName('NOVEMBER 2026');
            }}
          >
            <Ionicons name="chevron-forward" size={18} color={colors.cream} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Days of Week Header */}
      <View style={styles.daysOfWeekRow}>
        {DAYS_OF_WEEK.map((d) => (
          <Text key={d} style={styles.dayOfWeekText}>
            {d}
          </Text>
        ))}
      </View>

      {/* Calendar Grid */}
      <View style={styles.gridContainer}>
        {OCT_2026_DAYS.map((week, wIdx) => (
          <View key={`week-${wIdx}`} style={styles.weekRow}>
            {week.map((dayNum, dIdx) => {
              if (dayNum === 0) {
                return <View key={`empty-${dIdx}`} style={styles.dayCell} />;
              }

              const isPast = dayNum < 12;
              const isToday = dayNum === 12;
              const isSelected = selectedDay === dayNum;

              return (
                <TouchableOpacity
                  key={`day-${dayNum}`}
                  style={styles.dayCell}
                  activeOpacity={isPast ? 1 : 0.7}
                  onPress={() => {
                    if (!isPast) {
                      setSelectedDay(dayNum);
                    }
                  }}
                >
                  <View
                    style={[
                      styles.dayCircle,
                      isSelected && styles.dayCircleSelected,
                      isToday && !isSelected && styles.dayCircleToday,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayNumText,
                        isPast && styles.dayNumPast,
                        isSelected && styles.dayNumSelected,
                      ]}
                    >
                      {dayNum}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>

      {/* Dashed Separator Line */}
      <View style={styles.dashedDivider} />

      {/* Start Time Row */}
      <View style={styles.timeSectionRow}>
        <Text style={styles.startTimeLabel}>START TIME</Text>

        <View style={styles.timeControlsRow}>
          {/* Hour Box */}
          <TouchableOpacity
            style={styles.timeBox}
            onPress={handleHourPress}
            activeOpacity={0.8}
          >
            <Text style={styles.timeBoxText}>{hour}</Text>
          </TouchableOpacity>

          <Text style={styles.colonText}>:</Text>

          {/* Minute Box */}
          <TouchableOpacity
            style={styles.timeBox}
            onPress={handleMinutePress}
            activeOpacity={0.8}
          >
            <Text style={styles.timeBoxText}>{minute}</Text>
          </TouchableOpacity>

          {/* AM / PM Box */}
          <TouchableOpacity
            style={styles.ampmBox}
            onPress={handleAmpmPress}
            activeOpacity={0.8}
          >
            <Text style={styles.ampmBoxText}>{ampm}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Notice Helper Text */}
      <Text style={styles.noticeText}>
        Past days can't be picked. Events need at least 2 hours' notice so people can book.
      </Text>

      {/* DONE Button */}
      <TouchableOpacity
        onPress={handleDone}
        style={styles.doneBtn}
        activeOpacity={0.85}
      >
        <Text style={styles.doneBtnText}>DONE</Text>
      </TouchableOpacity>
    </View>
  );

  if (isStandaloneScreen) {
    return (
      <SafeAreaView style={styles.standaloneSafeArea}>
        <StatusBar barStyle="light-content" backgroundColor={colors.black} />
        <View style={styles.standaloneBackdrop}>
          <View style={styles.fadedHeader}>
            <Text style={styles.fadedTitle}>WHEN IS IT?</Text>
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
  monthHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  monthTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 32,
    lineHeight: 34,
    color: colors.black,
    letterSpacing: 0.5,
  },
  arrowsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  arrowCircleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  daysOfWeekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  dayOfWeekText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 13,
    color: colors.labelOnCream,
    width: 40,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  gridContainer: {
    marginBottom: 12,
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  dayCell: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircleToday: {
    borderWidth: borders.standard,
    borderColor: colors.black,
  },
  dayCircleSelected: {
    backgroundColor: colors.orange,
    borderWidth: borders.standard,
    borderColor: colors.black,
  },
  dayNumText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 18,
    lineHeight: 20,
    color: colors.black,
  },
  dayNumPast: {
    color: '#B5AC9C',
    opacity: 0.6,
  },
  dayNumSelected: {
    color: colors.black,
  },
  dashedDivider: {
    borderTopWidth: 1.5,
    borderColor: 'rgba(0,0,0,0.15)',
    borderStyle: 'dashed',
    marginVertical: 14,
  },
  timeSectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  startTimeLabel: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 15,
    color: colors.labelOnCream,
    letterSpacing: 0.6,
  },
  timeControlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeBox: {
    width: 50,
    height: 44,
    borderRadius: 12,
    borderWidth: borders.standard,
    borderColor: colors.black,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeBoxText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 20,
    lineHeight: 22,
    color: colors.black,
  },
  colonText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 22,
    lineHeight: 24,
    color: colors.black,
    marginHorizontal: 4,
  },
  ampmBox: {
    width: 52,
    height: 44,
    borderRadius: 12,
    borderWidth: borders.standard,
    borderColor: colors.black,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  ampmBoxText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 16,
    color: colors.cream,
    letterSpacing: 0.6,
  },
  noticeText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 12,
    lineHeight: 17,
    color: colors.labelOnCream,
    marginBottom: 18,
  },
  doneBtn: {
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  doneBtnText: {
    fontFamily: typography.button.fontFamily,
    fontSize: 18,
    color: colors.cream,
    letterSpacing: 0.8,
  },
});

export default HostDatePickerSheet;
