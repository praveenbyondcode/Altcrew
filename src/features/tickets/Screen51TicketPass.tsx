import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Linking,
  Alert,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HolographicVerticalPass } from '../../components/common/HolographicTicket';
import { Ticket } from '../../types';
import { googleMapsService } from '../../services/googleMapsService';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface Screen51TicketPassProps {
  ticket?: Ticket;
  isDayOf?: boolean; // When true, displays Screen 53 "Ticket on the day"
  onBack: () => void;
  onOpenOptions?: () => void;
  onPassToFriend?: () => void;
  onCancelRefund?: () => void;
  onOpenEventPage?: () => void;
  onHostScanSuccess?: () => void; // Transitions to Screen 54 (Scanned: Flash Album is open)
}

/**
 * Screen 51: The Ticket Pass (Holographic Glowing Vertical Card)
 * Screen 52: Ticket Options (Bottom Sheet Modal)
 * Screen 53: Ticket on the Day (Near Venue / Check-In Live with Neon Aura)
 */
export const Screen51TicketPass: React.FC<Screen51TicketPassProps> = ({
  ticket,
  isDayOf: initialIsDayOf = false,
  onBack,
  onPassToFriend,
  onCancelRefund,
  onOpenEventPage,
  onHostScanSuccess,
}) => {
  const [isDayOf, setIsDayOf] = useState<boolean>(initialIsDayOf);
  const [optionsModalVisible, setOptionsModalVisible] = useState<boolean>(false);

  // Fallback defaults matching Board 7 mockups
  const eventTitle = ticket?.eventTitle || 'Sunday Sunrise 10K';
  const attendeeName = ticket?.userName || 'PRIYA S.';
  const meetGate = ticket?.eventLocation?.includes('Gate')
    ? ticket.eventLocation
    : 'GATE 3';
  const qrCodeValue = ticket?.qrCode || 'SC-SUNRISE-10K-PRIYA-7701';

  const handleDirections = () => {
    const query = 'Beach Road, Gate 3, Mumbai';
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Directions', 'Opening directions to Beach Road, Gate 3');
    });
  };

  const handleAddToCalendar = () => {
    Alert.alert(
      'Added to Calendar',
      'Sunday Sunrise 10K (Sun 18 Oct, 5:30 AM) has been added to your calendar with reminder 1 hour prior.',
      [{ text: 'OK' }]
    );
  };

  const handleAskHostWhatsApp = () => {
    const url = 'https://wa.me/919876543210?text=Hi%20Stride%20Collective%2C%20I%20have%20a%20question%20about%20Sunday%20Sunrise%2010K';
    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          Linking.openURL(url);
        } else {
          Alert.alert('WhatsApp', 'Connecting to host Stride Collective on WhatsApp (+91 98765 43210)');
        }
      })
      .catch(() => {
        Alert.alert('WhatsApp', 'Connecting to host Stride Collective on WhatsApp (+91 98765 43210)');
      });
  };

  return (
    <View style={styles.container}>
      {/* Top Header Bar */}
      <View style={styles.topBar}>
        {/* Left: Circular Cream Back Button */}
        <TouchableOpacity
          onPress={onBack}
          style={styles.circleBtn}
          activeOpacity={0.8}
          accessibilityLabel="Back"
        >
          <Ionicons name="chevron-back" size={20} color="#08090C" />
        </TouchableOpacity>

        {/* Center: Title or Screen 53 Check-in Live Pill */}
        {isDayOf ? (
          <View style={styles.checkInLivePill}>
            <View style={styles.liveDotPulsing} />
            <Text style={styles.checkInLiveText}>Check-in open · 200 m from Gate 3</Text>
          </View>
        ) : (
          <Text style={styles.headerTitle}>YOUR TICKET</Text>
        )}

        {/* Right: Circular Cream Menu / Mode Toggle Button */}
        <TouchableOpacity
          onPress={() => setOptionsModalVisible(true)}
          style={styles.circleBtn}
          activeOpacity={0.8}
          accessibilityLabel="Options"
        >
          <Ionicons name="ellipsis-horizontal" size={20} color="#08090C" />
        </TouchableOpacity>
      </View>

      {/* Screen 51 / 53 Mode Switcher Strip (Allows user & reviewer to preview both states!) */}
      <View style={styles.screenToggleStrip}>
        <TouchableOpacity
          onPress={() => setIsDayOf(false)}
          style={[styles.modeTogglePill, !isDayOf && styles.modeToggleActive]}
          activeOpacity={0.7}
        >
          <Text style={[styles.modeToggleText, !isDayOf && styles.modeToggleActiveText]}>
            51 · YOUR TICKET
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setIsDayOf(true)}
          style={[styles.modeTogglePill, isDayOf && styles.modeToggleActive]}
          activeOpacity={0.7}
        >
          <Text style={[styles.modeToggleText, isDayOf && styles.modeToggleActiveText]}>
            53 · DAY OF EVENT
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* The Holographic Ticket Pass */}
        <View style={styles.passContainer}>
          <HolographicVerticalPass
            crewName="STRIDE COLLECTIVE"
            title1="SUNDAY"
            title2="SUNRISE"
            title3="10K"
            admitLabel="ADMIT ONE · GENERAL"
            date="SUN 18 OCT"
            start="5:30 AM"
            meet="GATE 3"
            pace="MEDIUM"
            name={attendeeName}
            price="₹299"
            qrValue={qrCodeValue}
            serialNumber={`SC-0112\n-7701`}
            isGlowing={isDayOf}
          />
        </View>

        {/* Bottom Actions for Screen 51 vs Screen 53 */}
        {!isDayOf ? (
          /* Screen 51: Directions & Options Buttons + Offline Note */
          <View style={styles.screen51Bottom}>
            <View style={styles.buttonRow}>
              <TouchableOpacity
                onPress={handleDirections}
                style={styles.pillActionBtn}
                activeOpacity={0.85}
              >
                <Text style={styles.pillActionText}>Directions</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setOptionsModalVisible(true)}
                style={styles.pillActionBtn}
                activeOpacity={0.85}
              >
                <Text style={styles.pillActionText}>Options</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.footerNoteText}>
              Works offline. Turn your brightness up at the gate.
            </Text>
          </View>
        ) : (
          /* Screen 53: Day-of Instructions & Host Scan Prototype Trigger */
          <View style={styles.screen53Bottom}>
            <Text style={styles.showQrText}>
              Show the QR code to Arjun or any co-host.
            </Text>

            <TouchableOpacity
              onPress={() => {
                if (onHostScanSuccess) {
                  onHostScanSuccess();
                } else {
                  Alert.alert('Scanned by Host', 'Ticket checked in! Flipping over to Flash Album...');
                }
              }}
              style={styles.hostScanPrototypeBtn}
              activeOpacity={0.8}
            >
              <Text style={styles.hostScanPrototypeText}>
                Prototype: host scans this ticket
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Screen 52: Ticket Options Bottom Sheet Modal */}
      <Modal
        visible={optionsModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setOptionsModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setOptionsModalVisible(false)}
        >
          <TouchableOpacity
            style={styles.sheetContainer}
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            {/* Sheet Pull Handle */}
            <View style={styles.sheetHandle} />

            {/* Sheet Header: TICKET (black) OPTIONS (orange) + Close X Button */}
            <View style={styles.sheetHeaderRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.sheetHeaderBlack}>TICKET </Text>
                <Text style={styles.sheetHeaderOrange}>OPTIONS</Text>
              </View>

              <TouchableOpacity
                onPress={() => setOptionsModalVisible(false)}
                style={styles.sheetCloseBtn}
                activeOpacity={0.7}
              >
                <Ionicons name="close" size={18} color="#FFF2DC" />
              </TouchableOpacity>
            </View>

            {/* Options List Container Box */}
            <View style={styles.optionsListCard}>
              {/* 1. Get directions */}
              <TouchableOpacity
                style={styles.optionRow}
                onPress={() => {
                  setOptionsModalVisible(false);
                  handleDirections();
                }}
                activeOpacity={0.7}
              >
                <View style={styles.optionIconCircle}>
                  <Ionicons name="navigate-outline" size={17} color="#FFF2DC" />
                </View>
                <View style={styles.optionTextWrap}>
                  <Text style={styles.optionTitle}>Get directions</Text>
                  <Text style={styles.optionSub}>Beach Road, Gate 3</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#8E8E93" />
              </TouchableOpacity>

              {/* 2. Add to calendar */}
              <TouchableOpacity
                style={styles.optionRow}
                onPress={() => {
                  setOptionsModalVisible(false);
                  handleAddToCalendar();
                }}
                activeOpacity={0.7}
              >
                <View style={styles.optionIconCircle}>
                  <Ionicons name="calendar-outline" size={17} color="#FFF2DC" />
                </View>
                <View style={styles.optionTextWrap}>
                  <Text style={styles.optionTitle}>Add to calendar</Text>
                  <Text style={styles.optionSub}>Sun 18 Oct, 5:30 AM</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#8E8E93" />
              </TouchableOpacity>

              {/* 3. Pass it to a friend */}
              <TouchableOpacity
                style={styles.optionRow}
                onPress={() => {
                  setOptionsModalVisible(false);
                  if (onPassToFriend) {
                    onPassToFriend();
                  }
                }}
                activeOpacity={0.7}
              >
                <View style={styles.optionIconCircle}>
                  <Ionicons name="paper-plane-outline" size={17} color="#FFF2DC" />
                </View>
                <View style={styles.optionTextWrap}>
                  <Text style={styles.optionTitle}>Pass it to a friend</Text>
                  <Text style={styles.optionSub}>Works until the start</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#8E8E93" />
              </TouchableOpacity>

              {/* 4. Cancel for a refund */}
              <TouchableOpacity
                style={styles.optionRow}
                onPress={() => {
                  setOptionsModalVisible(false);
                  if (onCancelRefund) {
                    onCancelRefund();
                  }
                }}
                activeOpacity={0.7}
              >
                <View style={styles.optionIconCircle}>
                  <Ionicons name="receipt-outline" size={17} color="#FFF2DC" />
                </View>
                <View style={styles.optionTextWrap}>
                  <Text style={styles.optionTitle}>Cancel for a refund</Text>
                  <Text style={styles.optionSub}>Full refund till Sun 5:30 AM</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#8E8E93" />
              </TouchableOpacity>

              {/* 5. Ask the host on WhatsApp */}
              <TouchableOpacity
                style={styles.optionRow}
                onPress={() => {
                  setOptionsModalVisible(false);
                  handleAskHostWhatsApp();
                }}
                activeOpacity={0.7}
              >
                <View style={styles.optionIconCircle}>
                  <Ionicons name="logo-whatsapp" size={17} color="#FFF2DC" />
                </View>
                <View style={styles.optionTextWrap}>
                  <Text style={styles.optionTitle}>Ask the host on WhatsApp</Text>
                  <Text style={styles.optionSub}>Stride Collective</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#8E8E93" />
              </TouchableOpacity>

              {/* 6. Event page */}
              <TouchableOpacity
                style={[styles.optionRow, { borderBottomWidth: 0 }]}
                onPress={() => {
                  setOptionsModalVisible(false);
                  if (onOpenEventPage) {
                    onOpenEventPage();
                  }
                }}
                activeOpacity={0.7}
              >
                <View style={styles.optionIconCircle}>
                  <Ionicons name="information-circle-outline" size={17} color="#FFF2DC" />
                </View>
                <View style={styles.optionTextWrap}>
                  <Text style={styles.optionTitle}>Event page</Text>
                  <Text style={styles.optionSub}>Details, plan, pace groups</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#8E8E93" />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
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
    paddingBottom: 8,
  },
  circleBtn: {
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
  headerTitle: {
    fontFamily: 'Anton_400Regular',
    fontSize: 16,
    color: '#FFF2DC',
    letterSpacing: 0.8,
  },
  checkInLivePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B00',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    maxWidth: SCREEN_WIDTH * 0.65,
  },
  liveDotPulsing: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#08090C',
    marginRight: 7,
  },
  checkInLiveText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11,
    color: '#08090C',
    letterSpacing: 0.2,
  },

  // Interactive mode switcher strip
  screenToggleStrip: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 6,
    backgroundColor: '#000000',
  },
  modeTogglePill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#141519',
  },
  modeToggleActive: {
    backgroundColor: '#FFF2DC',
  },
  modeToggleText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 9.5,
    color: '#8E8E93',
    letterSpacing: 0.4,
  },
  modeToggleActiveText: {
    color: '#08090C',
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 36,
    alignItems: 'center',
  },
  passContainer: {
    marginVertical: 10,
    alignItems: 'center',
  },

  // Screen 51 Bottom
  screen51Bottom: {
    width: '100%',
    alignItems: 'center',
    marginTop: 14,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    width: '100%',
    paddingHorizontal: 20,
  },
  pillActionBtn: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#000000',
    borderWidth: 1.2,
    borderColor: '#333338',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pillActionText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 13,
    color: '#FFF2DC',
    letterSpacing: 0.3,
  },
  footerNoteText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11,
    color: '#8E8E93',
    letterSpacing: 0.2,
    marginTop: 14,
    textAlign: 'center',
  },

  // Screen 53 Bottom
  screen53Bottom: {
    width: '100%',
    alignItems: 'center',
    marginTop: 14,
  },
  showQrText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 12,
    color: '#FFF2DC',
    letterSpacing: 0.3,
    marginBottom: 14,
    textAlign: 'center',
  },
  hostScanPrototypeBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1.2,
    borderColor: '#666',
    borderStyle: 'dashed',
    backgroundColor: '#111216',
  },
  hostScanPrototypeText: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 11,
    color: '#CCCCCC',
    letterSpacing: 0.3,
  },

  // Screen 52 Modal Bottom Sheet
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: '#FFF2DC',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 36,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D1C7B7',
    alignSelf: 'center',
    marginBottom: 16,
  },
  sheetHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sheetHeaderBlack: {
    fontFamily: 'Anton_400Regular',
    fontSize: 24,
    color: '#08090C',
    letterSpacing: 0.4,
  },
  sheetHeaderOrange: {
    fontFamily: 'Anton_400Regular',
    fontSize: 24,
    color: '#FF6B00',
    letterSpacing: 0.4,
  },
  sheetCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#08090C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionsListCard: {
    backgroundColor: '#F8F1E5',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8DEC9',
    overflow: 'hidden',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E8DEC9',
  },
  optionIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#08090C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionTextWrap: {
    flex: 1,
  },
  optionTitle: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 13,
    color: '#08090C',
    marginBottom: 2,
  },
  optionSub: {
    fontFamily: 'Archivo_700Bold',
    fontSize: 10.5,
    color: '#777777',
  },
});
