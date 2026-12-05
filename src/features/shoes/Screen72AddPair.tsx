import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface Screen72AddPairProps {
  onBack?: () => void;
  onSavePair?: (data: {
    nickname: string;
    startingKm: number;
    warnAtKm: number;
    usage: 'ROAD' | 'TRAIL' | 'BOTH';
  }) => void;
  onNavigateBoard9Screen?: (screenId: string) => void;
}

export const Screen72AddPair: React.FC<Screen72AddPairProps> = ({
  onBack,
  onSavePair,
  onNavigateBoard9Screen,
}) => {
  const [nickname, setNickname] = useState('Blue daily trainers');
  const [startingKm, setStartingKm] = useState('630');
  const [warnAtKm, setWarnAtKm] = useState<number>(800);
  const [usage, setUsage] = useState<'ROAD' | 'TRAIL' | 'BOTH'>('ROAD');

  const handleSave = () => {
    if (onSavePair) {
      onSavePair({
        nickname: nickname.trim() || 'My Running Shoes',
        startingKm: parseInt(startingKm, 10) || 0,
        warnAtKm,
        usage,
      });
    } else if (onBack) {
      onBack();
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={onBack}
          activeOpacity={0.8}
        >
          <Ionicons name="chevron-back" size={20} color="#08090C" />
        </TouchableOpacity>

        {/* Title: ADD A PAIR */}
        <View style={styles.headerTitleRow}>
          <Text style={styles.titleCream}>ADD A </Text>
          <Text style={styles.titleOrange}>PAIR</Text>
        </View>

        {/* --- FIELD 1: CALL THEM --- */}
        <View style={styles.fieldBlock}>
          <Text style={styles.fieldLabel}>CALL THEM</Text>
          <TextInput
            style={styles.textInputPill}
            value={nickname}
            onChangeText={setNickname}
            placeholder="e.g. Blue daily trainers"
            placeholderTextColor="#94A3B8"
            autoCapitalize="sentences"
          />
        </View>

        {/* --- FIELD 2: KM ALREADY ON THEM --- */}
        <View style={styles.fieldBlock}>
          <Text style={styles.fieldLabel}>KM ALREADY ON THEM</Text>
          <TextInput
            style={styles.textInputPill}
            value={startingKm}
            onChangeText={setStartingKm}
            placeholder="0"
            placeholderTextColor="#94A3B8"
            keyboardType="number-pad"
          />
        </View>

        {/* --- OPTION GROUP 1: WARN ME AT --- */}
        <View style={styles.fieldBlock}>
          <Text style={styles.fieldLabel}>WARN ME AT</Text>
          <View style={styles.pillGroupRow}>
            {[600, 700, 800].map(kmVal => {
              const isActive = warnAtKm === kmVal;
              return (
                <TouchableOpacity
                  key={kmVal}
                  style={[styles.choicePill, isActive && styles.choicePillActive]}
                  onPress={() => setWarnAtKm(kmVal)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.choicePillText, isActive && styles.choicePillTextActive]}>
                    {kmVal} KM
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* --- OPTION GROUP 2: USE THEM FOR --- */}
        <View style={styles.fieldBlock}>
          <Text style={styles.fieldLabel}>USE THEM FOR</Text>
          <View style={styles.pillGroupRow}>
            {(['ROAD', 'TRAIL', 'BOTH'] as const).map(type => {
              const isActive = usage === type;
              return (
                <TouchableOpacity
                  key={type}
                  style={[styles.choicePill, isActive && styles.choicePillActive]}
                  onPress={() => setUsage(type)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.choicePillText, isActive && styles.choicePillTextActive]}>
                    {type}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Spacer to push button toward bottom */}
        <View style={{ flex: 1, minHeight: 40 }} />

        {/* --- BOTTOM CTA BUTTON: SAVE PAIR  → --- */}
        <TouchableOpacity
          style={styles.savePairBtn}
          onPress={handleSave}
          activeOpacity={0.85}
        >
          <Text style={styles.savePairBtnText}>SAVE PAIR  →</Text>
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
                  btn.id === '72_add_pair' && styles.boardChipActive,
                ]}
                onPress={() => onNavigateBoard9Screen && onNavigateBoard9Screen(btn.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.boardChipText,
                    btn.id === '72_add_pair' && styles.boardChipTextActive,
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
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  titleCream: {
    fontFamily: 'Anton',
    fontSize: 28,
    color: '#FFF2DC',
    letterSpacing: 0.5,
  },
  titleOrange: {
    fontFamily: 'Anton',
    fontSize: 28,
    color: '#FF6B00',
    letterSpacing: 0.5,
  },

  /* Form Fields */
  fieldBlock: {
    marginBottom: 18,
  },
  fieldLabel: {
    fontFamily: 'Anton',
    fontSize: 12,
    color: '#FFF2DC',
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  textInputPill: {
    height: 48,
    backgroundColor: '#FFF2DC',
    borderRadius: 14,
    paddingHorizontal: 16,
    fontFamily: 'Archivo',
    fontSize: 14,
    fontWeight: '700',
    color: '#08090C',
  },

  /* Choice Pills */
  pillGroupRow: {
    flexDirection: 'row',
    gap: 8,
  },
  choicePill: {
    flex: 1,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  choicePillActive: {
    backgroundColor: '#FF6B00',
  },
  choicePillText: {
    fontFamily: 'Anton',
    fontSize: 13,
    color: '#08090C',
    letterSpacing: 0.5,
  },
  choicePillTextActive: {
    color: '#FFF2DC',
  },

  /* Save Pair CTA */
  savePairBtn: {
    backgroundColor: '#FFF2DC',
    borderRadius: 24,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  savePairBtnText: {
    fontFamily: 'Anton',
    fontSize: 16,
    color: '#08090C',
    letterSpacing: 0.8,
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
