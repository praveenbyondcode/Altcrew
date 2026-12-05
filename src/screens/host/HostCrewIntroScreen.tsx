import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {
  colors,
  typography,
  spacing,
} from '../../theme/headliner';
import {
  CyclistsHero,
  Button,
  IconButton,
} from '../../components/headliner';

export interface HostCrewIntroScreenProps {
  onBack: () => void;
  onStart: () => void;
}

export const HostCrewIntroScreen: React.FC<HostCrewIntroScreenProps> = ({
  onBack,
  onStart,
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar with Back Button */}
        <View style={styles.topBar}>
          <IconButton
            icon="back"
            variant="cream"
            size={44}
            iconSize={22}
            onPress={onBack}
            accessibilityLabel="Back to previous screen"
          />
        </View>

        {/* Cyclists Hero illustration with '2 MIN' Starburst */}
        <View style={styles.heroWrapper}>
          <CyclistsHero width={390} height={320} />
        </View>

        {/* Headline Section */}
        <View style={styles.headlineSection}>
          <Text style={styles.headlineCream}>NOW, SET UP</Text>
          <Text style={styles.headlineCream}>
            YOUR <Text style={styles.headlineOrange}>CREW</Text>
          </Text>

          <Text style={styles.subtitle}>
            4 quick steps. If your crew has an Instagram page, we fill most of it for you.
          </Text>
        </View>

        {/* Action Button */}
        <View style={styles.actionsSection}>
          <Button
            label="START"
            arrow={true}
            variant="cream"
            onPress={onStart}
            style={styles.startBtn}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.black,
  },
  scrollContent: {
    flexGrow: 1,
    backgroundColor: colors.black,
    paddingBottom: 24,
    justifyContent: 'space-between',
  },
  topBar: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 8,
  },
  heroWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  headlineSection: {
    paddingHorizontal: spacing.gutter,
    marginTop: 16,
  },
  headlineCream: {
    fontFamily: typography.posterLg.fontFamily,
    fontSize: 52,
    lineHeight: 50,
    letterSpacing: 0.2,
    textTransform: 'uppercase',
    color: colors.cream,
  },
  headlineOrange: {
    color: colors.orange,
  },
  subtitle: {
    ...typography.body,
    color: colors.mutedOnBlack,
    marginTop: 12,
    maxWidth: 340,
  },
  actionsSection: {
    paddingHorizontal: spacing.gutter,
    marginTop: 36,
  },
  startBtn: {
    marginBottom: 8,
  },
});
