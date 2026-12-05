import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, typography, spacing } from '../../theme/headliner';

export type TabName =
  | 'HOME'
  | 'EVENTS'
  | 'CREW'
  | 'YOU'
  | 'Home'
  | 'Events'
  | 'Crew'
  | 'You';

export interface TabBarProps {
  currentTab: TabName;
  onTabPress: (tab: TabName) => void;
  onPlusPress?: () => void;
  style?: ViewStyle;
}

export const TabBar: React.FC<TabBarProps> = ({
  currentTab,
  onTabPress,
  onPlusPress,
  style,
}) => {
  const norm = (currentTab || 'HOME').toUpperCase();
  const isHome = norm === 'HOME';
  const isEvents = norm === 'EVENTS';
  const isCrew = norm === 'CREW';
  const isYou = norm === 'YOU';

  return (
    <View style={[styles.container, style]}>
      <View style={styles.tabsRow}>
        {/* 1. HOME */}
        <TouchableOpacity
          onPress={() => onTabPress('HOME')}
          activeOpacity={0.85}
          accessibilityRole="tab"
          accessibilityState={{ selected: isHome }}
          accessibilityLabel="Home tab"
          style={[
            styles.tabPill,
            isHome ? styles.tabPillActive : styles.tabPillInactive,
          ]}
        >
          <Text
            style={[
              styles.tabLabel,
              isHome ? styles.tabLabelActive : styles.tabLabelInactive,
            ]}
          >
            HOME
          </Text>
        </TouchableOpacity>

        {/* 2. EVENTS */}
        <TouchableOpacity
          onPress={() => onTabPress('EVENTS')}
          activeOpacity={0.85}
          accessibilityRole="tab"
          accessibilityState={{ selected: isEvents }}
          accessibilityLabel="Events tab"
          style={[
            styles.tabPill,
            isEvents ? styles.tabPillActive : styles.tabPillInactive,
          ]}
        >
          <Text
            style={[
              styles.tabLabel,
              isEvents ? styles.tabLabelActive : styles.tabLabelInactive,
            ]}
          >
            EVENTS
          </Text>
        </TouchableOpacity>

        {/* 3. CENTER PLUS BUTTON */}
        <TouchableOpacity
          onPress={onPlusPress}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Create event or membership"
          style={styles.plusBtn}
        >
          <Ionicons name="add" size={28} color={colors.black} />
        </TouchableOpacity>

        {/* 4. CREW */}
        <TouchableOpacity
          onPress={() => onTabPress('CREW')}
          activeOpacity={0.85}
          accessibilityRole="tab"
          accessibilityState={{ selected: isCrew }}
          accessibilityLabel="Crew tab"
          style={[
            styles.tabPill,
            isCrew ? styles.tabPillActive : styles.tabPillInactive,
          ]}
        >
          <Text
            style={[
              styles.tabLabel,
              isCrew ? styles.tabLabelActive : styles.tabLabelInactive,
            ]}
          >
            CREW
          </Text>
        </TouchableOpacity>

        {/* 5. YOU */}
        <TouchableOpacity
          onPress={() => onTabPress('YOU')}
          activeOpacity={0.85}
          accessibilityRole="tab"
          accessibilityState={{ selected: isYou }}
          accessibilityLabel="You tab"
          style={[
            styles.tabPill,
            isYou ? styles.tabPillActive : styles.tabPillInactive,
          ]}
        >
          <Text
            style={[
              styles.tabLabel,
              isYou ? styles.tabLabelActive : styles.tabLabelInactive,
            ]}
          >
            YOU
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 76,
    backgroundColor: colors.black,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderTopWidth: 1,
    borderTopColor: '#181818',
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tabPill: {
    height: 44,
    paddingHorizontal: 16,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabPillActive: {
    backgroundColor: colors.cream,
  },
  tabPillInactive: {
    backgroundColor: colors.black,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  tabLabel: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 13,
    letterSpacing: 0.5,
  },
  tabLabelActive: {
    color: colors.black,
  },
  tabLabelInactive: {
    color: colors.cream,
  },
  plusBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
