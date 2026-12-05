import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import {
  colors,
  typography,
  spacing,
  radius,
  borders,
} from '../../theme/headliner';
import {
  StepHeader,
  Button,
} from '../../components/headliner';
import { HostDatePickerSheet } from './HostDatePickerSheet';

export interface EventWhenData {
  date: string;
  time: string;
  ampm: string;
  duration: string;
  isWeekly: boolean;
}

export interface HostEventWhenScreenProps {
  initialData?: Partial<EventWhenData>;
  onBack: () => void;
  onNext: (data: EventWhenData) => void;
  onOpenDatePicker?: () => void;
}

interface DateItem {
  day: string;
  date: number;
  fullDate: string;
}

const DATE_OPTIONS: DateItem[] = [
  { day: 'WED', date: 14, fullDate: 'Wed, Oct 14' },
  { day: 'THU', date: 15, fullDate: 'Thu, Oct 15' },
  { day: 'FRI', date: 16, fullDate: 'Fri, Oct 16' },
  { day: 'SAT', date: 17, fullDate: 'Sat, Oct 17' },
  { day: 'SUN', date: 18, fullDate: 'Sun, Oct 18' },
  { day: 'MON', date: 19, fullDate: 'Mon, Oct 19' },
];

const DURATION_OPTIONS = ['1 HR', '2 HR', '3 HR', 'HALF DAY'];

export const HostEventWhenScreen: React.FC<HostEventWhenScreenProps> = ({
  initialData,
  onBack,
  onNext,
  onOpenDatePicker,
}) => {
  const [selectedDate, setSelectedDate] = useState<number>(() => {
    if (initialData?.date) {
      const match = String(initialData.date).match(/\b([0-3]?\d)\b/);
      if (match) return parseInt(match[1], 10);
    }
    return 18;
  });
  const [selectedMonthYear, setSelectedMonthYear] = useState<string>('OCTOBER 2026');
  const [timeHour, setTimeHour] = useState<string>(initialData?.time || '5:00');
  const [timeAmpm, setTimeAmpm] = useState<string>(initialData?.ampm || 'AM');
  const [selectedDuration, setSelectedDuration] = useState<string>(initialData?.duration || '3 HR');
  const [isWeekly, setIsWeekly] = useState<boolean>(initialData?.isWeekly || false);
  const [datePickerVisible, setDatePickerVisible] = useState(false);

  const handleToggleTime = () => {
    if (onOpenDatePicker) {
      onOpenDatePicker();
    } else {
      setDatePickerVisible(true);
    }
  };

  const handleNext = () => {
    onNext({
      date: `${selectedMonthYear} ${selectedDate}`,
      time: timeHour,
      ampm: timeAmpm,
      duration: selectedDuration,
      isWeekly,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Step 4/8 Header */}
        <StepHeader
          currentStep={4}
          totalSteps={9}
          onBack={onBack}
          icon="back"
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Title */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleCream}>WHEN IS</Text>
            <Text style={styles.titleOrange}>IT?</Text>
          </View>

          {/* Date Selector Row */}
          <View style={styles.dateSelectorContainer}>
            <View style={styles.dateRow}>
              {DATE_OPTIONS.map((item) => {
                const isSelected = selectedDate === item.date;
                return (
                  <TouchableOpacity
                    key={item.date}
                    onPress={() => setSelectedDate(item.date)}
                    style={[
                      styles.dateCard,
                      isSelected ? styles.dateCardActive : styles.dateCardDefault,
                    ]}
                    activeOpacity={0.85}
                  >
                    <Text style={styles.dayText}>{item.day}</Text>
                    <Text style={styles.dateNumText}>{item.date}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* October · Pick another date */}
            <View style={styles.pickAnotherRow}>
              <Text style={styles.monthText}>October · </Text>
              <TouchableOpacity activeOpacity={0.7} onPress={handleToggleTime}>
                <Text style={styles.pickAnotherLink}>Pick another date</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Start Time Section */}
          <View style={styles.timeSection}>
            <Text style={styles.fieldLabel}>START TIME</Text>
            <View style={styles.timeRow}>
              <View style={styles.timeDisplay}>
                <Text style={styles.timeHourText}>{timeHour}</Text>
                <Text style={styles.timeAmpmText}>{timeAmpm}</Text>
              </View>

              <TouchableOpacity
                onPress={handleToggleTime}
                style={styles.changeTimeBtn}
                activeOpacity={0.8}
              >
                <Text style={styles.changeTimeText}>CHANGE</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* How Long Is It? Section */}
          <View style={styles.durationSection}>
            <Text style={styles.fieldLabel}>HOW LONG IS IT?</Text>
            <View style={styles.durationRow}>
              {DURATION_OPTIONS.map((dur) => {
                const isSelected = selectedDuration === dur;
                return (
                  <TouchableOpacity
                    key={dur}
                    onPress={() => setSelectedDuration(dur)}
                    style={[
                      styles.durationPill,
                      isSelected ? styles.durationPillActive : styles.durationPillDefault,
                    ]}
                    activeOpacity={0.85}
                  >
                    <Text style={styles.durationText}>{dur}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Repeat Every Week Section */}
          <View style={styles.repeatCard}>
            <View style={styles.repeatLeft}>
              <Text style={styles.repeatTitle}>Repeat every week</Text>
              <Text style={styles.repeatSub}>
                {isWeekly ? 'On: happens every Sunday' : 'Off: happens only once'}
              </Text>
            </View>

            <Switch
              value={isWeekly}
              onValueChange={setIsWeekly}
              trackColor={{ false: '#444444', true: colors.orange }}
              thumbColor={colors.cream}
            />
          </View>
        </ScrollView>

        {/* Bottom CTA */}
        <View style={styles.bottomSection}>
          <Button
            title="NEXT →"
            onPress={handleNext}
            variant="cream"
          />
        </View>

        {/* Calendar and Time Picker Sheet Modal */}
        <HostDatePickerSheet
          visible={datePickerVisible}
          initialDate={selectedDate}
          initialHour={timeHour.split(':')[0]}
          initialMinute={timeHour.split(':')[1] || '00'}
          initialAmpm={timeAmpm}
          onClose={() => setDatePickerVisible(false)}
          onDone={(date, time, ampm, monthYearStr) => {
            setSelectedDate(date);
            setTimeHour(time);
            setTimeAmpm(ampm);
            if (monthYearStr) setSelectedMonthYear(monthYearStr);
            setDatePickerVisible(false);
          }}
        />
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
    fontSize: 42,
    lineHeight: 44,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  titleOrange: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 42,
    lineHeight: 44,
    color: colors.orange,
    letterSpacing: 0.5,
  },
  fieldLabel: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 12,
    letterSpacing: 1.2,
    color: '#8A8A8A',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  dateSelectorContainer: {
    marginBottom: 28,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 12,
  },
  dateCard: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: borders.standard,
    borderColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateCardDefault: {
    backgroundColor: colors.cream,
  },
  dateCardActive: {
    backgroundColor: colors.orange,
  },
  dayText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 11,
    color: colors.black,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  dateNumText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 24,
    lineHeight: 26,
    color: colors.black,
  },
  pickAnotherRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 2,
  },
  monthText: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 13,
    color: '#8A8A8A',
  },
  pickAnotherLink: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 13,
    color: colors.orange,
    textDecorationLine: 'underline',
  },
  timeSection: {
    marginBottom: 28,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeDisplay: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  timeHourText: {
    fontFamily: typography.posterLg.fontFamily,
    fontSize: 56,
    lineHeight: 60,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  timeAmpmText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 32,
    lineHeight: 36,
    color: colors.orange,
    letterSpacing: 0.5,
    marginLeft: 6,
  },
  changeTimeBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.cream,
    backgroundColor: colors.black,
  },
  changeTimeText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 13,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  durationSection: {
    marginBottom: 28,
  },
  durationRow: {
    flexDirection: 'row',
    gap: 8,
  },
  durationPill: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: radius.pill,
    borderWidth: borders.standard,
    borderColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  durationPillDefault: {
    backgroundColor: colors.cream,
  },
  durationPillActive: {
    backgroundColor: colors.orange,
  },
  durationText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 13,
    color: colors.black,
    letterSpacing: 0.5,
  },
  repeatCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  repeatLeft: {
    flex: 1,
  },
  repeatTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 16,
    color: colors.black,
  },
  repeatSub: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
});
