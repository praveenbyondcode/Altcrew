import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { VectorAthleteAvatar } from '../../components/common/AltCrewGraphics';

export interface Screen75EditProfileProps {
  initialName?: string;
  initialPhone?: string;
  onBack?: () => void;
  onSave?: (name: string, interests: string[]) => void;
  onNavigateBoard9Screen?: (screenId: string) => void;
}

export const Screen75EditProfile: React.FC<Screen75EditProfileProps> = ({
  initialName = 'Riya',
  initialPhone = '+91 98765 43210',
  onBack,
  onSave,
  onNavigateBoard9Screen,
}) => {
  const [name, setName] = useState(initialName);
  const [interests, setInterests] = useState<string[]>(['RUNNING', 'TREKKING']);

  const toggleInterest = (tag: string) => {
    if (interests.includes(tag)) {
      setInterests(interests.filter(i => i !== tag));
    } else {
      setInterests([...interests, tag]);
    }
  };

  const handleSave = () => {
    if (onSave) {
      onSave(name, interests);
    } else if (onBack) {
      onBack();
    }
  };

  const handleChangePhoto = () => {
    Alert.alert('Change Photo', 'Select a new photo for your profile avatar.', [
      { text: 'Take Photo' },
      { text: 'Choose from Library' },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleChangePhone = () => {
    Alert.alert('Change Phone', 'A verification OTP will be sent to confirm your new phone number.', [
      { text: 'Send Code' },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header Bar */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={onBack}
            activeOpacity={0.8}
          >
            <Ionicons name="close" size={20} color="#08090C" />
          </TouchableOpacity>
          <Text style={styles.headerTitleText}>EDIT PROFILE</Text>
        </View>

        {/* --- AVATAR + CHANGE PHOTO --- */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarWrapper}>
            <VectorAthleteAvatar size={74} gender="female" />
          </View>
          <TouchableOpacity onPress={handleChangePhoto} activeOpacity={0.7}>
            <Text style={styles.changePhotoText}>Change photo</Text>
          </TouchableOpacity>
        </View>

        {/* --- FIELD 1: FIRST NAME --- */}
        <View style={styles.fieldBlock}>
          <Text style={styles.fieldLabel}>FIRST NAME</Text>
          <TextInput
            style={styles.textInputPill}
            value={name}
            onChangeText={setName}
            placeholder="Your first name"
            placeholderTextColor="#94A3B8"
            autoCapitalize="words"
          />
        </View>

        {/* --- FIELD 2: PHONE --- */}
        <View style={styles.fieldBlock}>
          <Text style={styles.fieldLabel}>PHONE</Text>
          <View style={styles.phoneBox}>
            <Text style={styles.phoneNumberText}>{initialPhone}</Text>
            <TouchableOpacity onPress={handleChangePhone} activeOpacity={0.7}>
              <Text style={styles.changePhoneLink}>Change</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* --- FIELD 3: WHAT MOVES YOU --- */}
        <View style={styles.fieldBlock}>
          <Text style={styles.fieldLabel}>WHAT MOVES YOU</Text>
          <View style={styles.interestsRow}>
            {['RUNNING', 'TREKKING'].map(tag => {
              const isActive = interests.includes(tag);
              return (
                <TouchableOpacity
                  key={tag}
                  style={[styles.interestPill, isActive && styles.interestPillActive]}
                  onPress={() => toggleInterest(tag)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.interestPillText, isActive && styles.interestPillTextActive]}>
                    {tag}
                  </Text>
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity
              style={styles.addInterestPill}
              onPress={() => {
                Alert.prompt
                  ? Alert.prompt('Add Activity', 'Enter activity interest', (text) => {
                      if (text) setInterests([...interests, text.toUpperCase()]);
                    })
                  : toggleInterest('CYCLING');
              }}
              activeOpacity={0.8}
            >
              <Text style={styles.addInterestText}>+ ADD</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Spacer to push button down */}
        <View style={{ flex: 1, minHeight: 40 }} />

        {/* --- BOTTOM CTA: SAVE  → --- */}
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={handleSave}
          activeOpacity={0.85}
        >
          <Text style={styles.saveBtnText}>SAVE  →</Text>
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
                  btn.id === '75_edit_profile' && styles.boardChipActive,
                ]}
                onPress={() => onNavigateBoard9Screen && onNavigateBoard9Screen(btn.id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.boardChipText,
                    btn.id === '75_edit_profile' && styles.boardChipTextActive,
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
    marginBottom: 20,
  },
  closeBtn: {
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

  /* Avatar */
  avatarSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarWrapper: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 2.5,
    borderColor: '#FFF2DC',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    marginRight: 16,
  },
  changePhotoText: {
    fontFamily: 'Anton',
    fontSize: 14,
    color: '#FF6B00',
    letterSpacing: 0.4,
  },

  /* Form Fields */
  fieldBlock: {
    marginBottom: 20,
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
    fontSize: 15,
    fontWeight: '700',
    color: '#08090C',
  },
  phoneBox: {
    height: 48,
    backgroundColor: '#12141A',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#242938',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  phoneNumberText: {
    fontFamily: 'Archivo',
    fontSize: 14,
    fontWeight: '700',
    color: '#FFF2DC',
  },
  changePhoneLink: {
    fontFamily: 'Anton',
    fontSize: 13,
    color: '#FF6B00',
    letterSpacing: 0.4,
  },

  /* Interests */
  interestsRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  interestPill: {
    height: 38,
    paddingHorizontal: 18,
    borderRadius: 19,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  interestPillActive: {
    backgroundColor: '#FF6B00',
  },
  interestPillText: {
    fontFamily: 'Anton',
    fontSize: 12,
    color: '#08090C',
    letterSpacing: 0.5,
  },
  interestPillTextActive: {
    color: '#FFF2DC',
  },
  addInterestPill: {
    height: 38,
    paddingHorizontal: 16,
    borderRadius: 19,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addInterestText: {
    fontFamily: 'Anton',
    fontSize: 12,
    color: '#FFF2DC',
    letterSpacing: 0.5,
  },

  /* Save CTA */
  saveBtn: {
    backgroundColor: '#FFF2DC',
    borderRadius: 24,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  saveBtnText: {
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
