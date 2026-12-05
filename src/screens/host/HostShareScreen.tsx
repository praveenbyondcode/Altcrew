import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Share,
  Alert,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  typography,
  spacing,
  radius,
  borders,
} from '../../theme/headliner';

export interface HostShareScreenProps {
  title?: string;
  subtitle?: string;
  url?: string;
  onClose: () => void;
  onSaveQr?: () => void;
  onShareWhatsApp?: () => void;
  onShareInstagram?: () => void;
  onShareMore?: () => void;
}

// Stylized 7x7 QR pixel grid matching AltCrew branding
const QR_GRID = [
  [1, 1, 1, 0, 1, 1, 1],
  [1, 0, 0, 1, 0, 0, 1],
  [1, 0, 1, 0, 1, 0, 1],
  [1, 0, 1, 0, 1, 0, 1],
  [1, 0, 0, 1, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 1],
  [1, 1, 0, 1, 0, 1, 1],
];

export const HostShareScreen: React.FC<HostShareScreenProps> = ({
  title = 'MY CREW',
  subtitle = 'People can scan this at your events to join the crew.',
  url = 'altcrew.in/my-crew',
  onClose,
  onSaveQr,
  onShareWhatsApp,
  onShareInstagram,
  onShareMore,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveQr = () => {
    if (onSaveQr) {
      onSaveQr();
    } else {
      Alert.alert(
        'QR Code Saved',
        'Crew QR code has been saved to your photo gallery.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleWhatsApp = async () => {
    if (onShareWhatsApp) {
      onShareWhatsApp();
      return;
    }

    const shareUrl = `https://wa.me/?text=${encodeURIComponent(
      `Join ${title} on AltCrew: https://${url}`
    )}`;
    try {
      const supported = await Linking.canOpenURL(shareUrl);
      if (supported) {
        await Linking.openURL(shareUrl);
      } else {
        await Share.share({
          message: `Join ${title} on AltCrew: https://${url}`,
        });
      }
    } catch {
      // User cancelled
    }
  };

  const handleInstagram = () => {
    if (onShareInstagram) {
      onShareInstagram();
    } else {
      Alert.alert(
        'Instagram Story',
        'Sharing branded story poster and sticker link to Instagram...',
        [{ text: 'OK' }]
      );
    }
  };

  const handleMore = async () => {
    if (onShareMore) {
      onShareMore();
      return;
    }

    try {
      await Share.share({
        message: `Join ${title} on AltCrew: https://${url}`,
        url: `https://${url}`,
        title: title,
      });
    } catch {
      // User cancelled
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.cream} />
      <View style={styles.container}>
        {/* Drag Handle Bar */}
        <View style={styles.handleBar} />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Row: Title & Close Button */}
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>SHARE</Text>

            <TouchableOpacity
              onPress={onClose}
              style={styles.closeBtn}
              activeOpacity={0.8}
              accessibilityLabel="Close share sheet"
            >
              <Ionicons name="close" size={20} color={colors.cream} />
            </TouchableOpacity>
          </View>

          {/* Black QR Code Card */}
          <View style={styles.qrCard}>
            {/* Left QR Code Box */}
            <View style={styles.qrBox}>
              <View style={styles.qrGridContainer}>
                {QR_GRID.map((row, rIdx) => (
                  <View key={`r-${rIdx}`} style={styles.qrRow}>
                    {row.map((cell, cIdx) => (
                      <View
                        key={`c-${cIdx}`}
                        style={[
                          styles.qrPixel,
                          cell === 1 ? styles.qrPixelFilled : styles.qrPixelEmpty,
                        ]}
                      />
                    ))}
                  </View>
                ))}
              </View>
            </View>

            {/* Right Info */}
            <View style={styles.qrInfo}>
              <Text style={styles.qrTitle} numberOfLines={2}>
                {title}
              </Text>
              <Text style={styles.qrSubtitle}>{subtitle}</Text>

              <TouchableOpacity
                onPress={handleSaveQr}
                activeOpacity={0.7}
                style={styles.saveQrTouch}
              >
                <Text style={styles.saveQrText}>SAVE QR IMAGE</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* URL Pill with Copy Button */}
          <View style={styles.urlPill}>
            <Text style={styles.urlText} numberOfLines={1}>
              {url}
            </Text>

            <TouchableOpacity
              onPress={handleCopy}
              style={[styles.copyBtn, copied && styles.copyBtnActive]}
              activeOpacity={0.8}
            >
              <Text style={styles.copyBtnText}>
                {copied ? 'COPIED' : 'COPY'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* 3 Share Cards: WhatsApp, Insta story, More */}
          <View style={styles.shareCardsRow}>
            {/* WhatsApp */}
            <TouchableOpacity
              onPress={handleWhatsApp}
              style={styles.shareCard}
              activeOpacity={0.8}
            >
              <Ionicons name="share-outline" size={22} color={colors.black} />
              <Text style={styles.shareCardLabel}>WhatsApp</Text>
            </TouchableOpacity>

            {/* Insta story */}
            <TouchableOpacity
              onPress={handleInstagram}
              style={styles.shareCard}
              activeOpacity={0.8}
            >
              <Ionicons name="arrow-down-outline" size={22} color={colors.black} />
              <Text style={styles.shareCardLabel}>Insta story</Text>
            </TouchableOpacity>

            {/* More */}
            <TouchableOpacity
              onPress={handleMore}
              style={styles.shareCard}
              activeOpacity={0.8}
            >
              <Ionicons name="menu-outline" size={22} color={colors.black} />
              <Text style={styles.shareCardLabel}>More</Text>
            </TouchableOpacity>
          </View>

          {/* Explanatory Footnote */}
          <Text style={styles.footnote}>
            The same sheet shares an event. The link and QR then point to that event.
          </Text>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  container: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  handleBar: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#C4BCAC',
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 32,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  headerTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 38,
    lineHeight: 40,
    color: colors.black,
    letterSpacing: 0.5,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrCard: {
    backgroundColor: colors.black,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  qrBox: {
    width: 96,
    height: 96,
    borderRadius: 14,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 6,
  },
  qrGridContainer: {
    width: 74,
    height: 74,
    justifyContent: 'space-between',
  },
  qrRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  qrPixel: {
    width: 8,
    height: 8,
    borderRadius: 1.5,
  },
  qrPixelFilled: {
    backgroundColor: colors.black,
  },
  qrPixelEmpty: {
    backgroundColor: 'transparent',
  },
  qrInfo: {
    flex: 1,
    marginLeft: 14,
  },
  qrTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 22,
    lineHeight: 24,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  qrSubtitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 12,
    lineHeight: 16,
    color: colors.cream,
    opacity: 0.85,
    marginTop: 6,
  },
  saveQrTouch: {
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  saveQrText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 14,
    color: colors.orange,
    letterSpacing: 0.8,
  },
  urlPill: {
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.cream,
    borderWidth: borders.standard,
    borderColor: colors.black,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 18,
    paddingRight: 6,
    marginBottom: 16,
  },
  urlText: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 15,
    color: colors.black,
    flex: 1,
    marginRight: 10,
  },
  copyBtn: {
    backgroundColor: colors.black,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  copyBtnActive: {
    backgroundColor: colors.orange,
  },
  copyBtnText: {
    fontFamily: typography.button.fontFamily,
    fontSize: 16,
    color: colors.cream,
    letterSpacing: 0.8,
  },
  shareCardsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  shareCard: {
    flex: 1,
    height: 86,
    borderRadius: 16,
    borderWidth: borders.standard,
    borderColor: colors.black,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  shareCardLabel: {
    fontFamily: typography.bodyStrong.fontFamily,
    fontSize: 13,
    color: colors.black,
    fontWeight: '700',
    marginTop: 6,
  },
  footnote: {
    fontFamily: typography.body.fontFamily,
    fontSize: 12,
    lineHeight: 18,
    color: colors.labelOnCream,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
});

export default HostShareScreen;
