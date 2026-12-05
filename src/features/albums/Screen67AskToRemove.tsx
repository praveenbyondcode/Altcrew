import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Circle, Path, G } from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface Screen67AskToRemoveProps {
  photoId?: string;
  uploaderName?: string;
  uploadTime?: string;
  onBack: () => void;
  onRequestSubmitted?: () => void;
}

/**
 * Screen 67: Ask To Remove
 * Privacy protection form allowing attendees to request host deletion of photos they appear in.
 */
export const Screen67AskToRemove: React.FC<Screen67AskToRemoveProps> = ({
  photoId = 'p_demo_1',
  uploaderName = 'Priya',
  uploadTime = '14 min ago',
  onBack,
  onRequestSubmitted,
}) => {
  const [selectedReason, setSelectedReason] = useState<string>("I'M IN IT");
  const [notes, setNotes] = useState<string>('I’m in the background, blue shirt and cap...');

  const reasons = ["I'M IN IT", 'MY CHILD IS IN IT', 'SOMETHING ELSE'];

  const handleSendToHost = () => {
    Alert.alert(
      'Request Sent to Host',
      `Your removal request has been delivered to host Stride Collective. The photo will be reviewed and removed promptly.`,
      [
        {
          text: 'OK',
          onPress: () => {
            if (onRequestSubmitted) onRequestSubmitted();
            else onBack();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Top Header Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={onBack}
          style={styles.circleBackBtn}
          activeOpacity={0.8}
          accessibilityLabel="Back"
        >
          <Ionicons name="chevron-back" size={20} color="#08090C" />
        </TouchableOpacity>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Title: ASK TO REMOVE */}
        <View style={styles.titleRow}>
          <Text style={styles.titleCream}>ASK TO </Text>
          <Text style={styles.titleOrange}>REMOVE</Text>
        </View>

        {/* Target Photo Snippet Card */}
        <View style={styles.photoSnippetCard}>
          {/* Photo Thumbnail */}
          <View style={styles.photoThumb}>
            <Svg width="100%" height="100%" viewBox="0 0 64 64">
              <Rect width="64" height="64" fill="#181920" rx="6" />
              <Circle cx="50" cy="20" r="10" fill="#FFF2DC" opacity="0.8" />
              <Path d="M0,44 Q32,36 64,44 L64,64 L0,64 Z" fill="#08090C" />
              <Circle cx="30" cy="38" r="3" fill="#FFF" />
              <Path d="M29,41 L31,48 L35,54" stroke="#FFF" strokeWidth="1.4" />
            </Svg>
          </View>

          {/* Details */}
          <Text style={styles.photoSnippetCopy}>
            Added by {uploaderName} {uploadTime}. Your request goes to the event host, who can delete it for everyone.
          </Text>
        </View>

        {/* Section: WHAT'S WRONG? */}
        <Text style={styles.sectionHeading}>WHAT'S WRONG?</Text>
        <View style={styles.reasonChipsWrap}>
          {reasons.map((reason) => {
            const isSelected = selectedReason === reason;
            return (
              <TouchableOpacity
                key={reason}
                onPress={() => setSelectedReason(reason)}
                style={[
                  styles.reasonChip,
                  isSelected ? styles.reasonChipActive : styles.reasonChipInactive,
                ]}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.reasonChipText,
                    isSelected ? styles.reasonChipTextActive : styles.reasonChipTextInactive,
                  ]}
                >
                  {reason}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Section: ANYTHING TO ADD (OPTIONAL) */}
        <Text style={styles.sectionHeading}>ANYTHING TO ADD (OPTIONAL)</Text>
        <View style={styles.textAreaBox}>
          <TextInput
            style={styles.textInput}
            value={notes}
            onChangeText={setNotes}
            multiline={true}
            placeholder="Tell the host where you appear..."
            placeholderTextColor="#888888"
          />
        </View>

        {/* Bottom Button: SEND TO HOST → */}
        <TouchableOpacity
          onPress={handleSendToHost}
          style={styles.sendBtn}
          activeOpacity={0.88}
        >
          <Text style={styles.sendBtnText}>SEND TO HOST  →</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090C',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 10,
  },
  circleBackBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 40,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  titleCream: {
    fontFamily: 'Anton_400Regular',
    fontSize: 38,
    color: '#FFF2DC',
    letterSpacing: 0.5,
  },
  titleOrange: {
    fontFamily: 'Anton_400Regular',
    fontSize: 38,
    color: '#FF6B00',
    letterSpacing: 0.5,
  },
  photoSnippetCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121318',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#22232C',
    marginBottom: 24,
  },
  photoThumb: {
    width: 54,
    height: 54,
    borderRadius: 8,
    overflow: 'hidden',
    marginRight: 12,
  },
  photoSnippetCopy: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11.5,
    color: '#CCCCCC',
    lineHeight: 16,
    flex: 1,
  },
  sectionHeading: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11,
    color: '#8E8E93',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  reasonChipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 22,
  },
  reasonChip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
  },
  reasonChipActive: {
    backgroundColor: '#FF6B00',
  },
  reasonChipInactive: {
    backgroundColor: '#FFF2DC',
  },
  reasonChipText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 12,
    letterSpacing: 0.4,
  },
  reasonChipTextActive: {
    color: '#08090C',
  },
  reasonChipTextInactive: {
    color: '#08090C',
  },
  textAreaBox: {
    backgroundColor: '#FFF2DC',
    borderRadius: 16,
    padding: 14,
    minHeight: 100,
    marginBottom: 28,
  },
  textInput: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 12.5,
    color: '#08090C',
    lineHeight: 18,
    textAlignVertical: 'top',
  },
  sendBtn: {
    width: '100%',
    height: 52,
    backgroundColor: '#FFF2DC',
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  sendBtnText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 15,
    color: '#08090C',
    letterSpacing: 0.8,
  },
});
