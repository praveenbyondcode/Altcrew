import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle } from 'react-native-svg';

export interface Screen74ShoeHealthProps {
  shoeName?: string;
  currentKm?: number;
  thresholdKm?: number;
  onBack?: () => void;
  onSetReminder?: (km: number) => void;
  onRetirePair?: () => void;
  onNavigateBoard9Screen?: (screenId: string) => void;
}

export const Screen74ShoeHealth: React.FC<Screen74ShoeHealthProps> = ({
  shoeName = 'BLUE DAILY TRAINERS',
  currentKm = 640,
  thresholdKm = 800,
  onBack,
  onSetReminder,
  onRetirePair,
  onNavigateBoard9Screen,
}) => {
  const [remindAtKm, setRemindAtKm] = useState(750);
  const [isRetired, setIsRetired] = useState(false);

  // Donut geometry calculations
  const size = 190;
  const strokeWidth = 18;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progressRatio = Math.min(1, Math.max(0, currentKm / thresholdKm));
  const strokeDashoffset = circumference * (1 - progressRatio);

  const handleReminderPress = () => {
    if (onSetReminder) {
      onSetReminder(remindAtKm);
    } else {
      Alert.alert('Reminder Set', `We will notify you when this pair hits ${remindAtKm} km.`);
    }
  };

  const handleRetirePress = () => {
    Alert.alert(
      'Retire this pair?',
      'Retired shoes are moved to your archive and no longer show in active check-ins.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Retire Pair',
          style: 'destructive',
          onPress: () => {
            setIsRetired(true);
            if (onRetirePair) onRetirePair();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Bar */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={onBack}
            activeOpacity={0.8}
          >
            <Ionicons name="chevron-back" size={20} color="#08090C" />
          </TouchableOpacity>
          <Text style={styles.headerTitleText}>{shoeName.toUpperCase()}</Text>
        </View>

        {/* --- DONUT CIRCULAR GAUGE --- */}
        <View style={styles.donutContainer}>
          <Svg width={size} height={size}>
            {/* Background Track (Dark Gray Arc) */}
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#2A2E39"
              strokeWidth={strokeWidth}
              fill="none"
            />
            {/* Progress Arc (Orange) */}
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#FF6B00"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="none"
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
          </Svg>

          {/* Center Text inside Donut */}
          <View style={styles.donutCenter}>
            <Text style={styles.donutNumberText}>{currentKm}</Text>
            <Text style={styles.donutSubText}>OF {thresholdKm} KM</Text>
          </View>
        </View>

        {/* --- HEADLINE: GETTING WORN --- */}
        <View style={styles.headlineRow}>
          <Text style={styles.titleCream}>GETTING </Text>
          <Text style={styles.titleOrange}>WORN</Text>
        </View>

        {/* Explanatory Paragraph */}
        <Text style={styles.explanationText}>
          Most running shoes last 600 to 800 km. Flat cushioning or sore knees after runs are signs it's time.
        </Text>

        {/* Spacer to push actions to bottom */}
        <View style={{ flex: 1, minHeight: 40 }} />

        {/* --- PRIMARY CTA: REMIND ME AT 750 KM  → --- */}
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={handleReminderPress}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryBtnText}>REMIND ME AT {remindAtKm} KM  →</Text>
        </TouchableOpacity>

        {/* --- SECONDARY CTA: Retire this pair --- */}
        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={handleRetirePress}
          activeOpacity={0.8}
        >
          <Text style={styles.secondaryBtnText}>
            {isRetired ? 'Pair Retired' : 'Retire this pair'}
          </Text>
        </TouchableOpacity>

        {/* Board 9 Quick Switcher Strip */}
        <View style={styles.boardSwitcherSection}>
          <Text style={styles.boardSwitcherHeader}>BOARD 9 · SWITCH SCREEN</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.boardSwitcherScroll}>
            {[
              { id: '70_you_tab', label: '70 You' },
              { id: '71_shoe_locker', label: '71 Locker' },
              { id: '72_add_pair', label: '72 Add Pair' },
              { id: '73_after_session_prompt', label: '73 Prompt' },
              { id: '74_shoe_health', label: '74 Health' },
              { id: '75_edit_profile', label: '75 Edit' },
              { id: '76_logout', label: '76 Logout' },
              { id: '77_delete_account', label: '77 Delete' },
            ].map(btn => (
              <TouchableOpacity
                key={btn.id}
                style={[
                  styles.boardChip,
                  btn.id === '74_shoe_health' && styles.boardChipActive,
                ]}
                onPress={() => onNavigateBoard9Screen && onNavigateBoard9Screen(btn.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.boardChipText,
                    btn.id === '74_shoe_health' && styles.boardChipTextActive,
                  ]}
                >
                  {btn.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090C',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 14 : 18,
    paddingBottom: 110,
    flexGrow: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  headerTitleText: {
    fontFamily: 'Anton',
    fontSize: 16,
    color: '#FFF2DC',
    letterSpacing: 0.5,
  },

  /* Donut Gauge */
  donutContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 24,
  },
  donutCenter: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  donutNumberText: {
    fontFamily: 'Anton',
    fontSize: 44,
    color: '#FFF2DC',
    letterSpacing: 0.5,
    lineHeight: 48,
  },
  donutSubText: {
    fontFamily: 'Anton',
    fontSize: 12,
    color: '#FFF2DC',
    letterSpacing: 0.8,
    marginTop: 2,
  },

  /* Headline & Description */
  headlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  titleCream: {
    fontFamily: 'Anton',
    fontSize: 32,
    color: '#FFF2DC',
    letterSpacing: 0.5,
  },
  titleOrange: {
    fontFamily: 'Anton',
    fontSize: 32,
    color: '#FF6B00',
    letterSpacing: 0.5,
  },
  explanationText: {
    fontFamily: 'Archivo',
    fontSize: 13,
    lineHeight: 20,
    color: '#94A3B8',
    fontWeight: '600',
    marginBottom: 20,
  },

  /* Buttons */
  primaryBtn: {
    backgroundColor: '#FFF2DC',
    borderRadius: 24,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryBtnText: {
    fontFamily: 'Anton',
    fontSize: 16,
    color: '#08090C',
    letterSpacing: 0.8,
  },
  secondaryBtn: {
    backgroundColor: 'transparent',
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#FFF2DC',
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  secondaryBtnText: {
    fontFamily: 'Archivo',
    fontSize: 14,
    fontWeight: '700',
    color: '#FFF2DC',
  },

  /* Board Switcher */
  boardSwitcherSection: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#1E232F',
  },
  boardSwitcherHeader: {
    fontFamily: 'Anton',
    fontSize: 11,
    color: '#64748B',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  boardSwitcherScroll: {
    gap: 6,
    paddingBottom: 6,
  },
  boardChip: {
    backgroundColor: '#181B22',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2C3242',
  },
  boardChipActive: {
    backgroundColor: '#FF6B00',
    borderColor: '#FF6B00',
  },
  boardChipText: {
    fontFamily: 'Archivo',
    fontSize: 11,
    fontWeight: '700',
    color: '#CBD5E1',
  },
  boardChipTextActive: {
    color: '#FFF2DC',
  },
});
