import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TextInput,
  TouchableOpacity,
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
import { HostDraftSheet } from './HostDraftSheet';

export interface HostEventDescScreenProps {
  initialDescription?: string;
  eventName?: string;
  onBack: () => void;
  onNext: (description: string) => void;
  onOpenDraftSheet?: () => void;
}

type ToneType = 'SIMPLE' | 'FUN' | 'SHORT';

export const HostEventDescScreen: React.FC<HostEventDescScreenProps> = ({
  initialDescription = '',
  eventName,
  onBack,
  onNext,
  onOpenDraftSheet,
}) => {
  const [description, setDescription] = useState(initialDescription);
  const [selectedTone, setSelectedTone] = useState<ToneType>('SIMPLE');
  const [draftSheetVisible, setDraftSheetVisible] = useState(false);

  const targetName = eventName && eventName.trim() ? eventName.trim() : 'our session';

  const getToneText = (t: ToneType) => {
    switch (t) {
      case 'SIMPLE':
        return `Join us for ${targetName}. We move together in supportive groups so nobody is left behind. Bring water and good shoes. Looking forward to seeing everyone!`;
      case 'FUN':
        return `${targetName}! High vibes, great community, and plenty of fun. All speeds and levels welcome!`;
      case 'SHORT':
        return `${targetName}. Guided route, hydration stops provided. All speeds welcome.`;
    }
  };

  const handleWriteForMe = () => {
    if (onOpenDraftSheet) {
      onOpenDraftSheet();
    } else {
      setDraftSheetVisible(true);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Step 3/8 Header */}
        <StepHeader
          currentStep={3}
          totalSteps={9}
          onBack={onBack}
          icon="back"
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Main Title */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleCream}>WHAT WILL</Text>
            <Text style={styles.titleOrange}>HAPPEN?</Text>
          </View>

          {/* Description Section */}
          <View style={styles.descSection}>
            <Text style={styles.fieldLabel}>DESCRIPTION</Text>

            {/* Cream Card with Text Input */}
            <View style={styles.descCard}>
              <TextInput
                style={styles.descInput}
                value={description}
                onChangeText={(text) => {
                  if (text.length <= 600) {
                    setDescription(text);
                  }
                }}
                placeholder="Tell people what to expect, who it's for, and what to bring..."
                placeholderTextColor="#777777"
                multiline
                textAlignVertical="top"
              />
            </View>

            {/* Counter */}
            <Text style={styles.counterText}>
              {description.length} / 600
            </Text>
          </View>

          {/* Need Help Writing? AI Card */}
          <View style={styles.aiCard}>
            <View style={styles.aiHeaderRow}>
              <Text style={styles.aiTitle}>NEED HELP WRITING?</Text>

              {/* Pink NEW Sticker */}
              <View style={styles.pinkNewBadge}>
                <Text style={styles.pinkNewText}>NEW</Text>
              </View>
            </View>

            {/* Tone Selector Pills */}
            <View style={styles.tonesRow}>
              {(['SIMPLE', 'FUN', 'SHORT'] as ToneType[]).map((tone) => {
                const isSelected = selectedTone === tone;
                return (
                  <TouchableOpacity
                    key={tone}
                    onPress={() => setSelectedTone(tone)}
                    style={[
                      styles.tonePill,
                      isSelected ? styles.tonePillActive : styles.tonePillInactive,
                    ]}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.tonePillText,
                        isSelected ? styles.toneTextActive : styles.toneTextInactive,
                      ]}
                    >
                      {tone}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Write It For Me Button */}
            <TouchableOpacity
              onPress={handleWriteForMe}
              style={styles.writeForMeBtn}
              activeOpacity={0.8}
            >
              <Text style={styles.writeForMeText}>Write it for me</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Bottom CTA */}
        <View style={styles.bottomSection}>
          <Button
            title="NEXT →"
            onPress={() => onNext(description)}
            variant="cream"
          />
        </View>

        {/* AI Draft Sheet Modal */}
        <HostDraftSheet
          visible={draftSheetVisible}
          tone={selectedTone}
          eventName={eventName}
          initialDraft={getToneText(selectedTone)}
          onClose={() => setDraftSheetVisible(false)}
          onUseDraft={(draft) => {
            setDescription(draft);
            setDraftSheetVisible(false);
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
  descSection: {
    marginBottom: 20,
  },
  fieldLabel: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 12,
    letterSpacing: 1.2,
    color: '#8A8A8A',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  descCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    padding: 16,
    minHeight: 180,
  },
  descInput: {
    fontFamily: typography.body.fontFamily,
    fontSize: 15,
    lineHeight: 22,
    color: colors.black,
    flex: 1,
  },
  counterText: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#8A8A8A',
    textAlign: 'right',
    marginTop: 8,
  },
  aiCard: {
    backgroundColor: colors.black,
    borderRadius: radius.card,
    borderWidth: 1.5,
    borderColor: colors.cream,
    padding: 16,
    marginBottom: 20,
  },
  aiHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  aiTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 20,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  pinkNewBadge: {
    backgroundColor: '#FF80BF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    transform: [{ rotate: '-4deg' }],
    borderWidth: 1,
    borderColor: colors.black,
  },
  pinkNewText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 12,
    color: colors.black,
    letterSpacing: 0.5,
  },
  tonesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  tonePill: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
  },
  tonePillActive: {
    backgroundColor: colors.cream,
  },
  tonePillInactive: {
    backgroundColor: colors.black,
    borderWidth: 1,
    borderColor: colors.cream,
  },
  tonePillText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    letterSpacing: 0.5,
  },
  toneTextActive: {
    color: colors.black,
  },
  toneTextInactive: {
    color: colors.cream,
  },
  writeForMeBtn: {
    backgroundColor: colors.black,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.cream,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  writeForMeText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 15,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
});
