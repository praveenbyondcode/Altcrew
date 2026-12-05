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

export interface HostEventNameScreenProps {
  initialName?: string;
  initialHost?: string;
  onBack: () => void;
  onNext: (eventName: string, hostedBy: string) => void;
}

export const HostEventNameScreen: React.FC<HostEventNameScreenProps> = ({
  initialName = '',
  initialHost = 'YOUR CREW',
  onBack,
  onNext,
}) => {
  const [eventName, setEventName] = useState(initialName);
  const [hostedBy, setHostedBy] = useState(initialHost);

  const suggestions = [
    'Sunday long run 10K',
    'Full moon trek',
  ];

  const handleToggleHost = () => {
    setHostedBy((prev) =>
      prev === 'JUST YOU (HOST)' ? (initialHost || 'YOUR CREW') : 'JUST YOU (HOST)'
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Step 2/8 Header */}
        <StepHeader
          currentStep={2}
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
            <Text style={styles.titleCream}>NAME YOUR</Text>
            <Text style={styles.titleOrange}>EVENT</Text>
            <Text style={styles.subtitle}>
              Keep it short. Say what it is and how long.
            </Text>
          </View>

          {/* Event Name Input Section */}
          <View style={styles.fieldSection}>
            <Text style={styles.fieldLabel}>EVENT NAME</Text>
            <TextInput
              style={styles.nameInput}
              value={eventName}
              onChangeText={setEventName}
              placeholder="NAME YOUR EVENT"
              placeholderTextColor="rgba(255, 246, 227, 0.3)"
              multiline
              autoCapitalize="characters"
              returnKeyType="done"
            />
            <View style={styles.inputUnderline} />

            {/* Quick Suggestion Chips */}
            <View style={styles.suggestionsRow}>
              {suggestions.map((suggestion) => (
                <TouchableOpacity
                  key={suggestion}
                  onPress={() => setEventName(suggestion.toUpperCase())}
                  style={styles.suggestionChip}
                  activeOpacity={0.8}
                >
                  <Text style={styles.suggestionText}>{suggestion}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Hosted By Section */}
          <View style={styles.hostedBySection}>
            <Text style={styles.fieldLabel}>HOSTED BY</Text>

            <View style={styles.hostCard}>
              <View style={styles.hostLeftRow}>
                {/* 2x2 Checkerboard Logo */}
                <View style={styles.checkerLogo}>
                  <View style={[styles.checkerTile, { backgroundColor: colors.black }]} />
                  <View style={[styles.checkerTile, { backgroundColor: colors.orange }]} />
                  <View style={[styles.checkerTile, { backgroundColor: colors.orange }]} />
                  <View style={[styles.checkerTile, { backgroundColor: colors.black }]} />
                </View>

                <View style={styles.hostInfo}>
                  <Text style={styles.hostName}>{hostedBy}</Text>
                  <Text style={styles.hostSub}>Your members will be told</Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={handleToggleHost}
                style={styles.changeBtn}
                activeOpacity={0.7}
              >
                <Text style={styles.changeBtnText}>CHANGE</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.hostDisclaimer}>
              Tap Change to host it as just you instead.
            </Text>
          </View>
        </ScrollView>

        {/* Bottom CTA */}
        <View style={styles.bottomSection}>
          <Button
            title="NEXT →"
            onPress={() => onNext(eventName, hostedBy)}
            variant="cream"
          />
        </View>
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
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },
  headlineContainer: {
    marginBottom: 28,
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
  subtitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 15,
    color: colors.cream,
    opacity: 0.85,
    marginTop: 8,
  },
  fieldSection: {
    marginBottom: 32,
  },
  fieldLabel: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 12,
    letterSpacing: 1.2,
    color: '#8A8A8A',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  nameInput: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 38,
    lineHeight: 42,
    color: colors.cream,
    letterSpacing: 0.5,
    paddingVertical: 6,
    paddingHorizontal: 0,
    outlineStyle: 'none' as any,
  },
  inputUnderline: {
    height: 1.5,
    backgroundColor: colors.cream,
    opacity: 0.7,
    marginTop: 6,
    marginBottom: 16,
  },
  suggestionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  suggestionChip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: '#4A4A4A',
    backgroundColor: colors.black,
  },
  suggestionText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13,
    color: colors.cream,
  },
  hostedBySection: {
    marginBottom: 20,
  },
  hostCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  hostLeftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkerLogo: {
    width: 36,
    height: 36,
    borderRadius: 6,
    overflow: 'hidden',
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginRight: 12,
  },
  checkerTile: {
    width: 18,
    height: 18,
  },
  hostInfo: {
    flex: 1,
  },
  hostName: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 17,
    color: colors.black,
    letterSpacing: 0.5,
  },
  hostSub: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  changeBtn: {
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  changeBtnText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    color: colors.black,
    letterSpacing: 0.5,
  },
  hostDisclaimer: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#8A8A8A',
    marginTop: 8,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
});
