import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
  Alert,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Circle, Path, G } from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export interface Screen68AlbumLockedProps {
  eventTitle?: string;
  onBack: () => void;
  onShowTicket?: () => void;
  onTextHost?: () => void;
}

/**
 * Screen 68: Album Locked (Opens at check-in)
 * Displayed when an attendee booked a pass but was not checked in at the venue.
 */
export const Screen68AlbumLocked: React.FC<Screen68AlbumLockedProps> = ({
  eventTitle = 'NIGHT RIDE 25K',
  onBack,
  onShowTicket,
  onTextHost,
}) => {
  const handleWhatsApp = () => {
    if (onTextHost) {
      onTextHost();
      return;
    }
    const msg = `Hi Stride Collective, I was at ${eventTitle} but wasn't marked checked in. Could you verify my attendance for the Flash Album?`;
    const url = `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`;
    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) Linking.openURL(url);
        else Alert.alert('WhatsApp', 'Connecting to host Stride Collective on WhatsApp (+91 98765 43210)');
      })
      .catch(() => {
        Alert.alert('WhatsApp', 'Connecting to host Stride Collective on WhatsApp (+91 98765 43210)');
      });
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

        <Text style={styles.eventTitleHeader} numberOfLines={1}>
          {eventTitle.toUpperCase()}
        </Text>

        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Blurred Photo Grid Illustration Container */}
        <View style={styles.gridPreviewWrap}>
          {/* 3x2 Matrix of blurred/dim album photos */}
          <View style={styles.blurredGrid}>
            {Array.from({ length: 6 }).map((_, i) => (
              <View key={`blur-photo-${i}`} style={styles.gridCell}>
                <Svg width="100%" height="100%" viewBox="0 0 90 90">
                  <Rect width="90" height="90" fill={i % 2 === 0 ? '#181920' : '#101116'} rx="6" />
                  <Circle cx="45" cy="40" r="18" fill="#FFF2DC" opacity="0.12" />
                  <Path d="M0,60 Q45,45 90,60 L90,90 L0,90 Z" fill="#08090C" opacity="0.7" />
                </Svg>
              </View>
            ))}
          </View>

          {/* Center Lock Badge */}
          <View style={styles.lockBadgeCircle}>
            <Ionicons name="lock-closed" size={26} color="#08090C" />
          </View>
        </View>

        {/* Display Headline */}
        <View style={styles.headlineWrap}>
          <Text style={styles.headlineCream}>OPENS AT</Text>
          <Text style={styles.headlineOrange}>CHECK-IN</Text>
        </View>

        {/* Explanatory Context Copy */}
        <View style={styles.copyBox}>
          <Text style={styles.mainParagraph}>
            This album is only for people who checked in as attendees. You have a ticket, but you were not checked in.
          </Text>

          <Text style={styles.subParagraph}>
            Were you at the event? Ask the host to check you in or send you photos directly.
          </Text>
        </View>

        {/* Action Button 1: Text Host on WhatsApp */}
        <TouchableOpacity
          onPress={handleWhatsApp}
          style={styles.textHostBtn}
          activeOpacity={0.88}
        >
          <Text style={styles.textHostBtnText}>TEXT THE HOST ON WHATSAPP  →</Text>
        </TouchableOpacity>

        {/* Action Button 2: Show My Ticket */}
        <TouchableOpacity
          onPress={onShowTicket || onBack}
          style={styles.showTicketBtn}
          activeOpacity={0.8}
        >
          <Text style={styles.showTicketBtnText}>Show my ticket</Text>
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
    paddingBottom: 14,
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
  eventTitleHeader: {
    fontFamily: 'Anton_400Regular',
    fontSize: 15,
    color: '#FFF2DC',
    letterSpacing: 0.6,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 40,
    alignItems: 'center',
  },
  gridPreviewWrap: {
    width: '100%',
    height: 210,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#0E0F14',
    borderWidth: 1,
    borderColor: '#1E2028',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  blurredGrid: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    flexWrap: 'wrap',
    opacity: 0.5,
  },
  gridCell: {
    width: '33.333%',
    height: '50%',
    padding: 3,
  },
  lockBadgeCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFF2DC',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  headlineWrap: {
    alignItems: 'center',
    marginBottom: 16,
  },
  headlineCream: {
    fontFamily: 'Anton_400Regular',
    fontSize: 40,
    lineHeight: 42,
    color: '#FFF2DC',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  headlineOrange: {
    fontFamily: 'Anton_400Regular',
    fontSize: 40,
    lineHeight: 42,
    color: '#FF6B00',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  copyBox: {
    width: '100%',
    marginBottom: 28,
  },
  mainParagraph: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 12.5,
    color: '#D4D4D8',
    lineHeight: 18,
    textAlign: 'center',
    marginBottom: 12,
  },
  subParagraph: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11.5,
    color: '#8E8E93',
    lineHeight: 16,
    textAlign: 'center',
  },
  textHostBtn: {
    width: '100%',
    height: 52,
    backgroundColor: '#FFF2DC',
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  textHostBtnText: {
    fontFamily: 'Anton_400Regular',
    fontSize: 15,
    color: '#08090C',
    letterSpacing: 0.8,
  },
  showTicketBtn: {
    width: '100%',
    height: 48,
    borderRadius: 24,
    borderWidth: 1.2,
    borderColor: '#333338',
    justifyContent: 'center',
    alignItems: 'center',
  },
  showTicketBtnText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 12.5,
    color: '#FFF2DC',
    letterSpacing: 0.3,
  },
});
