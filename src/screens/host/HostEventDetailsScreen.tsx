import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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

export interface HostEventDetailsScreenProps {
  onBack: () => void;
  onNext: () => void;
  onDirectPublish?: () => void;
  hasWaiver?: boolean;
  hasPaceGroups?: boolean;
  hasSchedule?: boolean;
  hasRefunds?: boolean;
  hasQuestions?: boolean;
  hasCoHost?: boolean;
  hasSponsors?: boolean;
  onOpenWaiver?: () => void;
  onOpenPaceGroups?: () => void;
  onOpenSchedule?: () => void;
  onOpenRefunds?: () => void;
  onOpenQuestions?: () => void;
  onOpenCoHost?: () => void;
  onOpenSponsors?: () => void;
}

interface DetailRowItem {
  id: string;
  iconName: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  actionText: string;
}

export const HostEventDetailsScreen: React.FC<HostEventDetailsScreenProps> = ({
  onBack,
  onNext,
  onDirectPublish,
  hasWaiver = true,
  hasPaceGroups = false,
  hasSchedule = false,
  hasRefunds = false,
  hasQuestions = false,
  hasCoHost = false,
  hasSponsors = false,
  onOpenWaiver,
  onOpenPaceGroups,
  onOpenSchedule,
  onOpenRefunds,
  onOpenQuestions,
  onOpenCoHost,
  onOpenSponsors,
}) => {
  const [activeItems, setActiveItems] = useState<Record<string, boolean>>({
    waiver: true,
  });

  const isItemAdded = (id: string): boolean => {
    if (id === 'pace_groups') return hasPaceGroups || !!activeItems.pace_groups;
    if (id === 'schedule') return hasSchedule || !!activeItems.schedule;
    if (id === 'refunds') return hasRefunds || !!activeItems.refunds;
    if (id === 'questions') return hasQuestions || !!activeItems.questions;
    if (id === 'co_host') return hasCoHost || !!activeItems.co_host;
    if (id === 'sponsors') return hasSponsors || !!activeItems.sponsors;
    return !!activeItems[id];
  };

  const detailRows: DetailRowItem[] = [
    {
      id: 'pace_groups',
      iconName: 'flash',
      title: 'Pace groups',
      subtitle: 'People pick easy, medium or fast pace',
      actionText: 'Add',
    },
    {
      id: 'schedule',
      iconName: 'calendar',
      title: 'Schedule',
      subtitle: 'Like: meet 4:50, start 5:10',
      actionText: 'Add',
    },
    {
      id: 'refunds',
      iconName: 'ticket',
      title: 'Refunds',
      subtitle: 'Full refund up to 1 day before',
      actionText: 'Set',
    },
    {
      id: 'questions',
      iconName: 'list',
      title: 'Questions',
      subtitle: 'Like T-shirt size or emergency contact',
      actionText: 'Add',
    },
    {
      id: 'co_host',
      iconName: 'person',
      title: 'Co-host',
      subtitle: 'Helps you run it and check people in',
      actionText: 'Add',
    },
    {
      id: 'sponsors',
      iconName: 'camera',
      title: 'Sponsors',
      subtitle: 'Show sponsor logos on the event',
      actionText: 'Add',
    },
  ];

  const handleToggleRow = (id: string) => {
    setActiveItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Step 8/8 Header */}
        <StepHeader
          currentStep={9}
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
            <Text style={styles.titleCream}>ADD MORE</Text>
            <Text style={styles.titleOrange}>DETAILS</Text>
            <Text style={styles.subtitle}>
              All optional. Add only what you need.
            </Text>
          </View>

          {/* Large Cream Card with List Options */}
          <View style={styles.optionsListCard}>
            {/* 1. Permanent / Smart Waiver Row */}
            <TouchableOpacity
              onPress={onOpenWaiver}
              style={[styles.detailRow, styles.waiverRow]}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel="Waiver: People sign once before they join"
            >
              <View style={styles.iconCircle}>
                <Ionicons name="document-text" size={17} color={colors.cream} />
              </View>
              <View style={styles.rowContent}>
                <Text style={styles.rowTitle}>Waiver</Text>
                <Text style={styles.waiverNoticeText}>
                  People sign once before they join
                </Text>
              </View>
              <View style={styles.actionBtnRow}>
                <Text style={styles.actionBtnText}>Edit</Text>
                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color={colors.black}
                />
              </View>
            </TouchableOpacity>

            {/* Configurable Detail Rows */}
            {detailRows.map((item) => {
              const isAdded = isItemAdded(item.id);
              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => {
                    if (item.id === 'pace_groups' && onOpenPaceGroups) {
                      onOpenPaceGroups();
                    } else if (item.id === 'schedule' && onOpenSchedule) {
                      onOpenSchedule();
                    } else if (item.id === 'refunds' && onOpenRefunds) {
                      onOpenRefunds();
                    } else if (item.id === 'questions' && onOpenQuestions) {
                      onOpenQuestions();
                    } else if (item.id === 'co_host' && onOpenCoHost) {
                      onOpenCoHost();
                    } else if (item.id === 'sponsors' && onOpenSponsors) {
                      onOpenSponsors();
                    } else {
                      handleToggleRow(item.id);
                    }
                  }}
                  style={styles.detailRow}
                  activeOpacity={0.7}
                >
                  <View style={styles.iconCircle}>
                    <Ionicons name={item.iconName} size={16} color={colors.cream} />
                  </View>

                  <View style={styles.rowContent}>
                    <Text style={styles.rowTitle}>{item.title}</Text>
                    <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
                  </View>

                  <View style={styles.actionBtnRow}>
                    <Text
                      style={[
                        styles.actionBtnText,
                        isAdded && styles.actionBtnActive,
                      ]}
                    >
                      {isAdded ? 'Added' : item.actionText}
                    </Text>
                    <Ionicons
                      name="chevron-forward"
                      size={16}
                      color={isAdded ? colors.orange : colors.black}
                    />
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>

        {/* Bottom CTA */}
        <View style={styles.bottomSection}>
          <Button
            title="PREVIEW & PUBLISH →"
            onPress={onNext}
            variant="cream"
          />
          {onDirectPublish && (
            <TouchableOpacity
              onPress={onDirectPublish}
              style={styles.directPublishTouch}
              activeOpacity={0.8}
            >
              <Text style={styles.directPublishText}>⚡ PUBLISH EVENT NOW</Text>
            </TouchableOpacity>
          )}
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
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },
  headlineContainer: {
    marginBottom: 20,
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
  optionsListCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  waiverRow: {
    paddingVertical: 12,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  rowContent: {
    flex: 1,
  },
  waiverNoticeText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13,
    color: '#333333',
  },
  rowTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 16,
    color: colors.black,
  },
  rowSubtitle: {
    fontFamily: typography.info.fontFamily,
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  actionBtnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  actionBtnText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    color: colors.black,
  },
  actionBtnActive: {
    color: colors.orange,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
  directPublishTouch: {
    marginTop: 12,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E1E1E',
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.orange,
  },
  directPublishText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 13,
    color: colors.orange,
    letterSpacing: 1.2,
  },
});

export default HostEventDetailsScreen;
