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
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  typography,
  spacing,
  radius,
  borders,
} from '../../theme/headliner';

export interface SponsorItem {
  id: string;
  name: string;
  link: string;
  logoUri?: string | null;
}

export interface HostEventSponsorsScreenProps {
  initialSponsors?: SponsorItem[];
  onBack: () => void;
  onSave: (sponsors: SponsorItem[]) => void;
}

export const HostEventSponsorsScreen: React.FC<HostEventSponsorsScreenProps> = ({
  initialSponsors,
  onBack,
  onSave,
}) => {
  const [sponsors, setSponsors] = useState<SponsorItem[]>(
    initialSponsors && initialSponsors.length > 0
      ? initialSponsors
      : [
          {
            id: '1',
            name: '',
            link: '',
            logoUri: null,
          },
        ]
  );

  const handleUpdateSponsor = (
    id: string,
    field: 'name' | 'link' | 'logoUri',
    value: string | null
  ) => {
    setSponsors((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleAddSponsor = () => {
    const newId = Date.now().toString();
    setSponsors((prev) => [
      ...prev,
      {
        id: newId,
        name: '',
        link: '',
        logoUri: null,
      },
    ]);
  };

  const handleRemoveSponsor = (id: string) => {
    if (sponsors.length === 1) {
      // Clear fields if only one sponsor
      setSponsors([
        {
          id: '1',
          name: '',
          link: '',
          logoUri: null,
        },
      ]);
      return;
    }
    setSponsors((prev) => prev.filter((item) => item.id !== id));
  };

  const handlePickLogo = (id: string) => {
    // Demo logo options or simulate logo upload
    const demoLogos = [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=120&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=120&auto=format&fit=crop&q=80',
    ];
    const randomLogo = demoLogos[Math.floor(Math.random() * demoLogos.length)];
    handleUpdateSponsor(id, 'logoUri', randomLogo);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Header Row with Circular Back Button */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={onBack}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backBtnCircle}
          >
            <Ionicons name="chevron-back" size={24} color={colors.black} />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Main Headline */}
          <View style={styles.headlineContainer}>
            <Text style={styles.titleOrange}>SPONSORS</Text>
            <Text style={styles.subtitle}>
              Their logos show at the bottom of your event page.
            </Text>
          </View>

          {/* Sponsor Cards */}
          {sponsors.map((sponsor, index) => (
            <View key={sponsor.id} style={styles.sponsorCard}>
              {/* Optional Remove button if multiple */}
              {sponsors.length > 1 && (
                <TouchableOpacity
                  onPress={() => handleRemoveSponsor(sponsor.id)}
                  style={styles.removeBtn}
                  activeOpacity={0.7}
                >
                  <Ionicons name="close" size={18} color="#8C8276" />
                </TouchableOpacity>
              )}

              {/* Row 1: Logo Picker + Sponsor Name */}
              <View style={styles.topRow}>
                {/* Dashed Logo Box */}
                <TouchableOpacity
                  onPress={() => handlePickLogo(sponsor.id)}
                  style={styles.logoBox}
                  activeOpacity={0.75}
                  accessibilityRole="button"
                  accessibilityLabel="Upload sponsor logo"
                >
                  {sponsor.logoUri ? (
                    <Image
                      source={{ uri: sponsor.logoUri }}
                      style={styles.logoImage}
                      resizeMode="contain"
                    />
                  ) : (
                    <View style={styles.logoPlaceholder}>
                      <Ionicons
                        name="download-outline"
                        size={22}
                        color={colors.black}
                      />
                      <Text style={styles.logoLabel}>Logo</Text>
                    </View>
                  )}
                </TouchableOpacity>

                {/* Sponsor Name Field */}
                <View style={styles.nameFieldContainer}>
                  <Text style={styles.inputLabel}>Sponsor name</Text>
                  <TextInput
                    style={styles.textInput}
                    value={sponsor.name}
                    onChangeText={(text) =>
                      handleUpdateSponsor(sponsor.id, 'name', text)
                    }
                    placeholder="[Sponsor name]"
                    placeholderTextColor="#8C8276"
                    autoCapitalize="words"
                    returnKeyType="next"
                  />
                </View>
              </View>

              {/* Row 2: Website / Instagram */}
              <View style={styles.linkFieldContainer}>
                <Text style={styles.inputLabel}>
                  Their website or Instagram (optional)
                </Text>
                <TextInput
                  style={styles.textInput}
                  value={sponsor.link}
                  onChangeText={(text) =>
                    handleUpdateSponsor(sponsor.id, 'link', text)
                  }
                  placeholder="instagram.com/..."
                  placeholderTextColor="#8C8276"
                  autoCapitalize="none"
                  keyboardType="url"
                  returnKeyType="done"
                />
              </View>
            </View>
          ))}

          {/* + Add another sponsor Button */}
          <TouchableOpacity
            onPress={handleAddSponsor}
            style={styles.addAnotherBtn}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Add another sponsor"
          >
            <Text style={styles.addAnotherText}>+ Add another sponsor</Text>
          </TouchableOpacity>

          {/* Guidelines Note */}
          <Text style={styles.guidelineNote}>
            Use a PNG with a clear background. Logos are shown in black and white
            so the page stays clean.
          </Text>
        </ScrollView>

        {/* Bottom CTA Button */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            onPress={() => onSave(sponsors)}
            style={styles.saveBtn}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Save sponsors"
          >
            <Text style={styles.saveBtnText}>SAVE SPONSORS</Text>
          </TouchableOpacity>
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
  headerRow: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 8,
  },
  backBtnCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 12,
    paddingBottom: 24,
  },
  headlineContainer: {
    marginBottom: 26,
  },
  titleOrange: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 44,
    lineHeight: 46,
    color: colors.orange,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 15,
    color: colors.cream,
    opacity: 0.9,
    marginTop: 8,
    lineHeight: 21,
  },
  sponsorCard: {
    backgroundColor: colors.cream,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    position: 'relative',
  },
  removeBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  logoBox: {
    width: 76,
    height: 76,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#000000',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    overflow: 'hidden',
  },
  logoPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoLabel: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 12,
    color: '#000000',
    marginTop: 3,
  },
  logoImage: {
    width: 56,
    height: 56,
  },
  nameFieldContainer: {
    flex: 1,
  },
  inputLabel: {
    fontFamily: typography.info.fontFamily,
    fontSize: 13,
    fontWeight: '600',
    color: '#554D43',
    marginBottom: 6,
  },
  textInput: {
    backgroundColor: colors.cream,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#000000',
    borderStyle: 'solid',
    paddingHorizontal: 12,
    height: 44,
    fontSize: 15,
    color: '#000000',
    fontFamily: typography.body.fontFamily,
    outlineStyle: 'none' as any,
  },
  linkFieldContainer: {
    marginTop: 14,
  },
  addAnotherBtn: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.cream,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    marginTop: 4,
    marginBottom: 16,
  },
  addAnotherText: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 15,
    fontWeight: '700',
    color: colors.cream,
  },
  guidelineNote: {
    fontFamily: typography.info.fontFamily,
    fontSize: 13,
    lineHeight: 18,
    color: '#8A8A8A',
    paddingHorizontal: 2,
    marginBottom: 16,
  },
  bottomSection: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: 24,
    paddingTop: 8,
  },
  saveBtn: {
    backgroundColor: colors.cream,
    borderRadius: radius.pill,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 18,
    letterSpacing: 0.8,
    color: colors.black,
    textTransform: 'uppercase',
  },
});
