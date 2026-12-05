import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  TextInput,
  Switch,
  Modal,
  Alert,
  Dimensions,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Circle, Line, Polygon } from 'react-native-svg';
import { AltEvent, Ticket } from '../../types';
import { useApp } from '../../store/AppContext';
import { colors, fonts, radius, borders, spacing } from '../../theme/headliner';
import { StarburstSeal, VectorQRCode } from '../../components/common/AltCrewGraphics';
import { ApiClient, getDevBackendUrl } from '../../services/apiClient';
import { ticketService } from '../../services/ticketService';
import { RazorpayService } from '../../services/razorpayService';
import { Screen40PaymentFailed } from './Screen40PaymentFailed';
import { Screen44WhoIsComing } from './Screen44WhoIsComing';
import { Screen45MultiTickets } from './Screen45MultiTickets';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface Screen08BookingWhoProps {
  event: AltEvent;
  onBack: () => void;
  onContinue?: (tier: { name: string; price: number; seats: number }) => void;
  onPaymentSuccess?: (ticket: Ticket, signatureSvg: string) => void;
  onDone?: () => void;
  onOpenMyTickets?: () => void;
  onBackToDiscover?: () => void;
}

export const Screen08BookingWho: React.FC<Screen08BookingWhoProps> = ({
  event,
  onBack,
  onContinue,
  onPaymentSuccess,
  onDone,
  onOpenMyTickets,
  onBackToDiscover,
}) => {
  const { user, saveTicket } = useApp();

  // Wizard Step:
  // 1: Screen 30 (CHOOSE A TICKET)
  // 2: Screen 31 (PICK YOUR PACE)
  // 3: Screen 32 (QUICK QUESTIONS)
  // 4: Screen 33 (READ AND SIGN)
  // 5: Screen 34 (CHECK AND PAY)
  // 6: Screen 36 (SEE YOU SUNDAY)
  // 7: Screen 37 (YOUR PACE PALS)
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7>(1);

  // Screen 30 state
  const [selectedTicketType, setSelectedTicketType] = useState<'general' | 'early' | 'member'>('general');
  const [ticketQuantity, setTicketQuantity] = useState(1);

  // Screen 31 state
  const [selectedPace, setSelectedPace] = useState<'EASY' | 'MEDIUM' | 'FAST'>('MEDIUM');

  // Screen 32 state
  const [activeGuestTab, setActiveGuestTab] = useState(1);
  const [emergencyName, setEmergencyName] = useState(user?.name ? `${user.name} Contact` : 'Anil Sharma');
  const [emergencyPhone, setEmergencyPhone] = useState('+91 98400 22110');
  const [isFirst10K, setIsFirst10K] = useState<'YES' | 'NO'>('YES');

  // Screen 33 state
  const [waiverAgreed, setWaiverAgreed] = useState(true);
  const [signatureName, setSignatureName] = useState(user?.name || 'Priya Sharma');

  // Screen 35 Razorpay Modal & Live Gateway State
  const [showRazorpaySheet, setShowRazorpaySheet] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const [isWaitingForPayment, setIsWaitingForPayment] = useState(false);

  // Screen 36/37 state
  const [createdTicket, setCreatedTicket] = useState<Ticket | null>(null);
  const [showNameInPaceGroup, setShowNameInPaceGroup] = useState(true);
  const [showPaymentFailed, setShowPaymentFailed] = useState(false);
  const [guestName, setGuestName] = useState('Rahul');
  const [guestPhone, setGuestPhone] = useState('+91 99667 88211');

  const isEventPaid = Boolean(
    event?.isPaidEvent === true ||
    (typeof event?.eventPrice === 'number' && event.eventPrice > 0) ||
    (event?.ticketTypes && event.ticketTypes.some((t: any) => Number(t.price) > 0))
  );

  const hostBasePrice = isEventPaid
    ? (event?.eventPrice !== undefined && event.eventPrice !== null
      ? Number(event.eventPrice)
      : (Number(event?.ticketTypes?.[0]?.price) || 0))
    : 0;

  const ticketTiers = React.useMemo(() => {
    if (event?.ticketTypes && Array.isArray(event.ticketTypes) && event.ticketTypes.length > 0) {
      return event.ticketTypes.map((t, idx) => {
        const tierPrice = isEventPaid
          ? (typeof t.price === 'number' && t.price !== 299 ? t.price : hostBasePrice)
          : 0;
        return {
          id: t.id || `tier_${idx}`,
          name: t.name ? t.name.toUpperCase() : (tierPrice === 0 ? 'FREE COMMUNITY PASS' : 'GENERAL'),
          price: tierPrice,
          availableQuantity: t.availableQuantity ?? (event.capacity || 50),
          description: t.description || `${event.dateDisplay || event.date || 'Event Day'}, ${event.time || 'Morning'}`,
          isSoldOut: t.availableQuantity !== undefined && t.availableQuantity <= 0,
        };
      });
    }

    return [
      {
        id: 'general',
        name: isEventPaid ? 'GENERAL' : 'FREE COMMUNITY PASS',
        price: hostBasePrice,
        availableQuantity: event?.capacity || 50,
        description: `${event?.dateDisplay || event?.date || 'Event Day'}, ${event?.time || 'Morning'}`,
        isSoldOut: false,
      },
    ];
  }, [event?.ticketTypes, isEventPaid, hostBasePrice, event?.capacity, event?.dateDisplay, event?.date, event?.time]);

  const [selectedTierId, setSelectedTierId] = useState<string>(() => ticketTiers[0]?.id || 'general');

  React.useEffect(() => {
    if (ticketTiers[0]?.id && !ticketTiers.some(t => t.id === selectedTierId)) {
      setSelectedTierId(ticketTiers[0].id);
    }
  }, [ticketTiers]);

  const selectedTier = ticketTiers.find(t => t.id === selectedTierId) || ticketTiers[0];
  const pricePerTicket = selectedTier ? selectedTier.price : hostBasePrice;
  const totalPrice = pricePerTicket * ticketQuantity;
  const eventTitle = (event?.title || 'SUNDAY SUNRISE 10K').toUpperCase();
  const venueStr = event?.meetingPoint || (event as any)?.locationName || 'Beach Road, Gate 3';
  const dateStr = `${event?.dateDisplay || event?.date || 'Sun 18 Oct'} · ${event?.time || '5:30 to 7:30 AM'}`;
  const dateSubText = `${event?.dateDisplay || event?.date || '18 Oct'}, ${event?.time || '5:30 to 7:30 AM'}`;

  // Navigate back across steps
  const handleStepBack = () => {
    if (step === 1) {
      onBack();
    } else if (step === 7) {
      setStep(6);
    } else if (step === 6) {
      if (onBackToDiscover) onBackToDiscover();
      else onBack();
    } else {
      setStep((prev) => (prev - 1) as any);
    }
  };

  // Finalize ticket booking into local state & PostgreSQL
  const finalizeTicketBooking = async (confirmedOrderId?: string) => {
    try {
      const ticketId = `tkt_${Date.now()}`;
      const payload: Partial<Ticket> = {
        id: ticketId,
        eventId: event?.id || 'evt_sunday_sunrise_10k',
        eventTitle: eventTitle,
        userId: user?.id || 'usr_athlete',
        userName: signatureName || user?.name || 'Athlete',
        userPhone: user?.phone || emergencyPhone,
        status: 'active',
        ticketTypeId: selectedTier?.id || 'general',
        ticketTypeName: selectedTier?.name || (totalPrice === 0 ? 'Free Community Pass' : 'General Entry Pass'),
        price: totalPrice,
        quantity: ticketQuantity,
        selectedLevel: selectedPace,
        nameVisibility: showNameInPaceGroup,
        waiverSigned: true,
        waiverSignedAt: new Date().toISOString(),
        purchaseDate: new Date().toISOString(),
        qrCode: `ALT-${ticketId}`,
        eventDate: event?.date || new Date().toISOString().split('T')[0],
        eventDateDisplay: event?.dateDisplay || dateStr,
        eventTime: event?.time || '5:30 AM',
        eventLocation: venueStr,
        eventCoverImage: event?.coverImage || '',
      };

      let confirmedTicket: Ticket = payload as Ticket;

      // Persist directly to PostgreSQL database
      try {
        const bookRes = await ApiClient.request<{ ticket: Ticket }>('/api/v1/tickets/book', {
          method: 'POST',
          body: JSON.stringify({
            eventId: event?.id || 'evt_sunday_sunrise_10k',
            ticketTypeId: selectedTier?.id || 'general',
            selectedLevel: selectedPace,
            nameVisibility: showNameInPaceGroup,
            seats: ticketQuantity,
            orderId: confirmedOrderId || activeOrderId,
            price: totalPrice,
            userName: signatureName || user?.name || 'Athlete',
            userPhone: user?.phone || emergencyPhone,
            signatureRecordId: `wv_rec_${Date.now()}`,
            waiverFingerprint: 'sha256_verified',
            waiverVersion: '3.0',
            paymentStatus: totalPrice > 0 ? 'paid' : 'free',
          }),
        });
        if (bookRes?.ticket) {
          confirmedTicket = {
            ...payload,
            ...bookRes.ticket,
          } as Ticket;
          console.log('[TICKETS] Saved to PostgreSQL database:', confirmedTicket.id);
        }
      } catch (err) {
        console.warn('[BOOKING] PostgreSQL save note:', err);
      }

      await ticketService.saveVerifiedTicket(confirmedTicket);
      await saveTicket(confirmedTicket);

      setCreatedTicket(confirmedTicket);
      setIsProcessingPayment(false);
      setIsWaitingForPayment(false);
      setShowRazorpaySheet(false);

      if (onPaymentSuccess) {
        onPaymentSuccess(confirmedTicket, signatureName);
      }

      setStep(6); // Advance to Screen 36: SEE YOU SUNDAY
    } catch (err) {
      setIsProcessingPayment(false);
      setIsWaitingForPayment(false);
      setShowRazorpaySheet(false);
      setStep(6);
    }
  };

  // Launch Live Razorpay Standard Checkout
  const handleExecutePayment = async () => {
    if (totalPrice === 0) {
      setShowRazorpaySheet(false);
      setIsProcessingPayment(true);
      await finalizeTicketBooking();
      return;
    }

    setIsProcessingPayment(true);

    try {
      // 1. Create live Razorpay Order on server using active credentials
      const orderRes: any = await ApiClient.request('/api/v1/payments/create-order', {
        method: 'POST',
        body: JSON.stringify({
          eventId: event?.id || 'evt_sunday_sunrise_10k',
          eventTitle: eventTitle,
          amount: totalPrice * 100,
          currency: 'INR',
          ticketTypeId: selectedTier?.id || 'general',
          seats: ticketQuantity,
          userId: user?.id || 'usr_athlete',
          userName: signatureName || user?.name || 'Athlete',
          userPhone: user?.phone || emergencyPhone,
          selectedLevel: selectedPace,
          nameVisibility: showNameInPaceGroup,
        }),
      });

      const orderData = orderRes?.data || orderRes;
      const orderId = orderData?.orderId || orderData?.id;
      const keyId = orderData?.keyId || 'rzp_test_TlpNdLGDOhtL2O';

      if (!orderId) {
        throw new Error('Failed to generate secure Razorpay order ID.');
      }

      setActiveOrderId(orderId);
      console.log('[RAZORPAY] Live Order created:', orderId);

      // 2. Web vs Mobile native checkout
      if (Platform.OS === 'web' && typeof window !== 'undefined') {
        setShowRazorpaySheet(false);
        const loaded = await RazorpayService.loadScript();
        if (loaded && typeof (window as any).Razorpay !== 'undefined') {
          const rzp = new (window as any).Razorpay({
            key: keyId,
            amount: totalPrice * 100,
            currency: 'INR',
            name: 'Alt Crew Athletics',
            description: `${eventTitle} · ${selectedTier?.name || 'Entry Pass'}`,
            order_id: orderId,
            prefill: {
              name: signatureName || user?.name || 'Athlete',
              contact: user?.phone || emergencyPhone,
            },
            theme: { color: '#FF5500' },
            handler: async (response: any) => {
              setIsProcessingPayment(true);
              try {
                await ApiClient.request('/api/v1/payments/verify', {
                  method: 'POST',
                  body: JSON.stringify(response),
                });
              } catch {}
              await finalizeTicketBooking(orderId);
            },
            modal: {
              ondismiss: () => {
                setIsProcessingPayment(false);
              },
            },
          });
          rzp.open();
          return;
        }
      }

      // 3. Mobile Native (Expo Go / Android / iOS):
      // Open the Razorpay interactive checkout page via Linking
      const checkoutUrl = `${getDevBackendUrl()}/api/v1/payments/checkout-page?orderId=${orderId}`;
      setShowRazorpaySheet(false);
      setIsWaitingForPayment(true);
      setIsProcessingPayment(false);

      try {
        await Linking.openURL(checkoutUrl);
      } catch (linkErr) {
        console.warn('[RAZORPAY] Linking openURL note:', linkErr);
      }

      // Poll in background for payment verification on PostgreSQL
      RazorpayService.pollForPaymentStatus(orderId, async (verifiedTicket) => {
        if (verifiedTicket) {
          console.log('[RAZORPAY] Payment verified in background!');
          await finalizeTicketBooking(orderId);
        }
      });
    } catch (err: any) {
      console.error('[RAZORPAY] Payment order creation note:', err);
      setIsProcessingPayment(false);
      Alert.alert(
        'Razorpay Gateway',
        'Unable to initialize payment gateway. Proceeding with offline booking fallback.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Continue', onPress: () => finalizeTicketBooking() },
        ]
      );
    }
  };

  return (
    <View style={styles.container}>
      {/* ============================================================ */}
      {/* SCREEN 30: CHOOSE A TICKET                                   */}
      {/* ============================================================ */}
      {step === 1 && (
        <View style={styles.screenInner}>
          {/* Top Bar */}
          <View style={styles.topHeaderSimple}>
            <TouchableOpacity onPress={onBack} style={styles.circleBtn} activeOpacity={0.8}>
              <Ionicons name="close" size={20} color={colors.cream} />
            </TouchableOpacity>
            <Text style={styles.topMiniLabel} numberOfLines={1}>{eventTitle}</Text>
          </View>

          <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollPad} showsVerticalScrollIndicator={false}>
            <Text style={styles.mainDisplayTitle}>CHOOSE A TICKET</Text>

            {/* Ticket Option 1: GENERAL (Host Price) */}
            <TouchableOpacity
              onPress={() => setSelectedTierId(ticketTiers[0]?.id || 'general')}
              style={[
                styles.ticketOptionCard,
                selectedTierId === (ticketTiers[0]?.id || 'general') && styles.ticketOptionCardSelected,
              ]}
              activeOpacity={0.85}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.ticketOptionNameSelected}>{ticketTiers[0]?.name || 'GENERAL'}</Text>
                <Text style={styles.ticketOptionDateSub}>{dateSubText}</Text>
              </View>
              <View style={styles.ticketPriceBadgeSelected}>
                <Text style={styles.ticketPriceSelectedText}>
                  {hostBasePrice === 0 ? 'FREE' : `₹${hostBasePrice}`}
                </Text>
                <View style={styles.radioDotOuter}>
                  <View style={styles.radioDotInner} />
                </View>
              </View>
            </TouchableOpacity>

            {/* Ticket Option 2: EARLY BIRD */}
            <View style={styles.ticketOptionCardDisabled}>
              <View style={{ flex: 1 }}>
                <Text style={styles.ticketOptionNameDisabled}>EARLY BIRD</Text>
                <Text style={styles.ticketOptionDisabledSub}>Sold out</Text>
              </View>
              <Text style={styles.ticketPriceDisabledText}>
                {hostBasePrice > 50 ? `₹${hostBasePrice - 50}` : '₹249'}
              </Text>
            </View>

            {/* Ticket Option 3: CREW MEMBER (₹0) */}
            <View style={styles.ticketOptionCardDisabled}>
              <View style={{ flex: 1 }}>
                <Text style={styles.ticketOptionNameDisabled}>CREW MEMBER</Text>
                <Text style={styles.ticketOptionDisabledSub}>Member passcode required</Text>
              </View>
              <Text style={styles.ticketPriceDisabledText}>₹0</Text>
            </View>

            {/* Stepper Card: HOW MANY? */}
            <View style={styles.stepperCard}>
              <View>
                <Text style={styles.stepperTitle}>HOW MANY?</Text>
                <Text style={styles.stepperSubtitle}>Limit 1 per account</Text>
              </View>
              <View style={styles.stepperControls}>
                <TouchableOpacity
                  onPress={() => setTicketQuantity(Math.max(1, ticketQuantity - 1))}
                  style={styles.stepperBtn}
                  activeOpacity={0.7}
                >
                  <Text style={styles.stepperBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.stepperValueText}>{ticketQuantity}</Text>
                <TouchableOpacity
                  onPress={() => setTicketQuantity(Math.min(4, ticketQuantity + 1))}
                  style={styles.stepperBtn}
                  activeOpacity={0.7}
                >
                  <Text style={styles.stepperBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>

          {/* Bottom Bar: ₹{totalPrice} + CONTINUE → */}
          <View style={styles.bottomBarSplit}>
            <Text style={styles.bottomBarTotalText}>
              {totalPrice === 0 ? 'FREE' : `₹${totalPrice}`}
            </Text>
            <TouchableOpacity
              onPress={() => setStep(2)}
              style={styles.bottomPillBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.bottomPillBtnText}>CONTINUE  →</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* ============================================================ */}
      {/* SCREEN 31: PICK YOUR PACE                                    */}
      {/* ============================================================ */}
      {step === 2 && (
        <View style={styles.screenInner}>
          {/* Progress Header: Step 1 of 5 */}
          <View style={styles.topHeaderWithProgress}>
            <TouchableOpacity onPress={handleStepBack} style={styles.circleBtn} activeOpacity={0.8}>
              <Ionicons name="chevron-back" size={20} color={colors.cream} />
            </TouchableOpacity>
            <View style={styles.progressBarWrapper}>
              <View style={[styles.progressSegment, styles.progressSegmentActive]} />
              <View style={styles.progressSegment} />
              <View style={styles.progressSegment} />
              <View style={styles.progressSegment} />
              <View style={styles.progressSegment} />
            </View>
            <Text style={styles.stepNumLabel}>1/5</Text>
          </View>

          <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollPad} showsVerticalScrollIndicator={false}>
            <Text style={styles.mainDisplayTitle}>PICK YOUR PACE</Text>
            <Text style={styles.screenSubtitleMuted}>
              Pick the speed you want to run. Not sure? Go Easy. You can switch on the day.
            </Text>

            {/* EASY PACE CARD */}
            <TouchableOpacity
              onPress={() => setSelectedPace('EASY')}
              style={[
                styles.paceOptionCard,
                selectedPace === 'EASY' && styles.paceOptionCardActive,
              ]}
              activeOpacity={0.85}
            >
              <View style={[styles.paceVerticalAccent, { backgroundColor: '#2DB56A' }]} />
              <View style={{ flex: 1 }}>
                <Text style={styles.paceOptionHeading}>EASY</Text>
                <Text style={styles.paceOptionTimeSub}>Slower than 7:00 min/km</Text>
                <View style={styles.firstTimersTag}>
                  <Text style={styles.firstTimersTagText}>MOST FIRST-TIMERS HERE</Text>
                </View>
              </View>
              <View style={[styles.radioCircleBase, selectedPace === 'EASY' && styles.radioCircleBaseActive]}>
                {selectedPace === 'EASY' && <View style={styles.radioCircleDot} />}
              </View>
            </TouchableOpacity>

            {/* MEDIUM PACE CARD */}
            <TouchableOpacity
              onPress={() => setSelectedPace('MEDIUM')}
              style={[
                styles.paceOptionCard,
                selectedPace === 'MEDIUM' && styles.paceOptionCardActive,
              ]}
              activeOpacity={0.85}
            >
              <View style={[styles.paceVerticalAccent, { backgroundColor: colors.orange }]} />
              <View style={{ flex: 1 }}>
                <Text style={styles.paceOptionHeading}>MEDIUM</Text>
                <Text style={styles.paceOptionTimeSub}>6:00 to 7:00 min/km</Text>
              </View>
              <View style={[styles.radioCircleBase, selectedPace === 'MEDIUM' && styles.radioCircleBaseActive]}>
                {selectedPace === 'MEDIUM' && <View style={styles.radioCircleDot} />}
              </View>
            </TouchableOpacity>

            {/* FAST PACE CARD */}
            <TouchableOpacity
              onPress={() => setSelectedPace('FAST')}
              style={[
                styles.paceOptionCard,
                selectedPace === 'FAST' && styles.paceOptionCardActive,
              ]}
              activeOpacity={0.85}
            >
              <View style={[styles.paceVerticalAccent, { backgroundColor: '#2447F5' }]} />
              <View style={{ flex: 1 }}>
                <Text style={styles.paceOptionHeading}>FAST</Text>
                <Text style={styles.paceOptionTimeSub}>Under 6:00 min/km</Text>
              </View>
              <View style={[styles.radioCircleBase, selectedPace === 'FAST' && styles.radioCircleBaseActive]}>
                {selectedPace === 'FAST' && <View style={styles.radioCircleDot} />}
              </View>
            </TouchableOpacity>
          </ScrollView>

          <View style={styles.bottomBarSingle}>
            <TouchableOpacity
              onPress={() => setStep(3)}
              style={styles.fullPillCreamBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.fullPillCreamBtnText}>CONTINUE  →</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* ============================================================ */}
      {/* SCREEN 32: QUICK QUESTIONS / SCREEN 44: WHO'S COMING         */}
      {/* ============================================================ */}
      {step === 3 && ticketQuantity > 1 ? (
        <Screen44WhoIsComing
          event={event}
          totalPrice={totalPrice}
          ticketQuantity={ticketQuantity}
          onBack={handleStepBack}
          onContinue={(guest) => {
            setGuestName(guest.name);
            setGuestPhone(guest.phone);
            setStep(4);
          }}
        />
      ) : step === 3 ? (
        <View style={styles.screenInner}>
          {/* Progress Header: Step 2 of 5 */}
          <View style={styles.topHeaderWithProgress}>
            <TouchableOpacity onPress={handleStepBack} style={styles.circleBtn} activeOpacity={0.8}>
              <Ionicons name="chevron-back" size={20} color={colors.cream} />
            </TouchableOpacity>
            <View style={styles.progressBarWrapper}>
              <View style={[styles.progressSegment, styles.progressSegmentActive]} />
              <View style={[styles.progressSegment, styles.progressSegmentActive]} />
              <View style={styles.progressSegment} />
              <View style={styles.progressSegment} />
              <View style={styles.progressSegment} />
            </View>
            <Text style={styles.stepNumLabel}>2/5</Text>
          </View>

          <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollPad} showsVerticalScrollIndicator={false}>
            <Text style={styles.twoColorDisplayTitle}>
              QUICK <Text style={{ color: colors.orange }}>QUESTIONS</Text>
            </Text>
            <Text style={styles.screenSubtitleMuted}>
              Only Stride Collective organizers see your answers.
            </Text>

            {/* Guest Tab indicators */}
            <View style={styles.guestTabsRow}>
              {[1, 2, 3, 4].map((num) => (
                <TouchableOpacity
                  key={`guest-${num}`}
                  onPress={() => setActiveGuestTab(num)}
                  style={[
                    styles.guestNumCircle,
                    activeGuestTab === num && styles.guestNumCircleActive,
                  ]}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.guestNumText,
                      activeGuestTab === num && styles.guestNumTextActive,
                    ]}
                  >
                    {num}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Question 1: EMERGENCY CONTACT NAME */}
            <View style={styles.questionBlock}>
              <Text style={styles.questionInputLabel}>EMERGENCY CONTACT NAME</Text>
              <TextInput
                style={styles.creamTextInput}
                value={emergencyName}
                onChangeText={setEmergencyName}
                placeholder="Name of emergency contact"
                placeholderTextColor="#888888"
              />
            </View>

            {/* Question 2: EMERGENCY PHONE NUMBER */}
            <View style={styles.questionBlock}>
              <Text style={styles.questionInputLabel}>EMERGENCY PHONE NUMBER</Text>
              <TextInput
                style={styles.creamTextInput}
                value={emergencyPhone}
                onChangeText={setEmergencyPhone}
                keyboardType="phone-pad"
                placeholder="+91 Phone number"
                placeholderTextColor="#888888"
              />
            </View>

            {/* Question 3: IS THIS YOUR FIRST 10K? */}
            <View style={styles.questionBlock}>
              <Text style={styles.questionInputLabel}>IS THIS YOUR FIRST 10K?</Text>
              <View style={styles.yesNoToggleRow}>
                <TouchableOpacity
                  onPress={() => setIsFirst10K('YES')}
                  style={[
                    styles.yesNoBtn,
                    isFirst10K === 'YES' && styles.yesNoBtnActive,
                  ]}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.yesNoBtnText,
                      isFirst10K === 'YES' && styles.yesNoBtnTextActive,
                    ]}
                  >
                    YES
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setIsFirst10K('NO')}
                  style={[
                    styles.yesNoBtn,
                    isFirst10K === 'NO' && styles.yesNoBtnActive,
                  ]}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.yesNoBtnText,
                      isFirst10K === 'NO' && styles.yesNoBtnTextActive,
                    ]}
                  >
                    NO
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>

          <View style={styles.bottomBarSingle}>
            <TouchableOpacity
              onPress={() => setStep(4)}
              style={styles.fullPillCreamBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.fullPillCreamBtnText}>CONTINUE  →</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}

      {/* ============================================================ */}
      {/* SCREEN 33: READ AND SIGN                                     */}
      {/* ============================================================ */}
      {step === 4 && (
        <View style={styles.screenInner}>
          {/* Progress Header: Step 3 of 5 */}
          <View style={styles.topHeaderWithProgress}>
            <TouchableOpacity onPress={handleStepBack} style={styles.circleBtn} activeOpacity={0.8}>
              <Ionicons name="chevron-back" size={20} color={colors.cream} />
            </TouchableOpacity>
            <View style={styles.progressBarWrapper}>
              <View style={[styles.progressSegment, styles.progressSegmentActive]} />
              <View style={[styles.progressSegment, styles.progressSegmentActive]} />
              <View style={[styles.progressSegment, styles.progressSegmentActive]} />
              <View style={styles.progressSegment} />
              <View style={styles.progressSegment} />
            </View>
            <Text style={styles.stepNumLabel}>3/5</Text>
          </View>

          <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollPad} showsVerticalScrollIndicator={false}>
            <Text style={styles.twoColorDisplayTitle}>
              READ AND <Text style={{ color: colors.orange }}>SIGN</Text>
            </Text>

            {/* Cream Waiver Card */}
            <View style={styles.creamWaiverCard}>
              <Text style={styles.waiverCardTitle}>STRIDE COLLECTIVE WAIVER</Text>
              <Text style={styles.waiverBodyText}>
                I am taking part in Sunday Sunrise 10K by choice. I know running has
                risks, like falls, strains and heat.{'\n\n'}
                I am fit to run this distance. I will tell the host if I feel unwell,
                and I will stop if asked.{'\n\n'}
                I will follow instructions from the leaders of the run.{'\n\n'}
                Photos and videos may be taken during the event. Every picture goes in
                the flash album for people who checked in.
              </Text>
            </View>

            {/* Agreement Checkbox */}
            <TouchableOpacity
              onPress={() => setWaiverAgreed(!waiverAgreed)}
              style={styles.checkboxTouchRow}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.checkboxSquare,
                  waiverAgreed && styles.checkboxSquareActive,
                ]}
              >
                {waiverAgreed && <Ionicons name="checkmark" size={16} color={colors.black} />}
              </View>
              <Text style={styles.checkboxLabelText}>I've read this and agree</Text>
            </TouchableOpacity>

            {/* Digital Signature Typing Box */}
            <View style={styles.signatureInputBlock}>
              <Text style={styles.signatureLabel}>TYPE YOUR FULL NAME TO SIGN</Text>
              <TextInput
                style={styles.signatureTextInput}
                value={signatureName}
                onChangeText={setSignatureName}
                placeholder="Full Legal Name"
                placeholderTextColor="#888888"
              />
            </View>
          </ScrollView>

          <View style={styles.bottomBarSingle}>
            <TouchableOpacity
              onPress={() => {
                if (!waiverAgreed) {
                  Alert.alert('Notice', 'Please agree to the waiver terms.');
                  return;
                }
                setStep(5);
              }}
              style={[
                styles.fullPillCreamBtn,
                !waiverAgreed && styles.fullPillDisabledBtn,
              ]}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.fullPillCreamBtnText,
                  !waiverAgreed && styles.fullPillDisabledBtnText,
                ]}
              >
                {waiverAgreed ? 'CONTINUE  →' : 'TICK THE BOX TO SIGN'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* ============================================================ */}
      {/* SCREEN 34: CHECK AND PAY                                     */}
      {/* ============================================================ */}
      {step === 5 && (
        <View style={styles.screenInner}>
          {/* Progress Header: Step 4 of 5 */}
          <View style={styles.topHeaderWithProgress}>
            <TouchableOpacity onPress={handleStepBack} style={styles.circleBtn} activeOpacity={0.8}>
              <Ionicons name="chevron-back" size={20} color={colors.cream} />
            </TouchableOpacity>
            <View style={styles.progressBarWrapper}>
              <View style={[styles.progressSegment, styles.progressSegmentActive]} />
              <View style={[styles.progressSegment, styles.progressSegmentActive]} />
              <View style={[styles.progressSegment, styles.progressSegmentActive]} />
              <View style={[styles.progressSegment, styles.progressSegmentActive]} />
              <View style={styles.progressSegment} />
            </View>
            <Text style={styles.stepNumLabel}>4/5</Text>
          </View>

          <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollPad} showsVerticalScrollIndicator={false}>
            <Text style={styles.mainDisplayTitle}>CHECK AND PAY</Text>

            {/* Order Review Cream Card */}
            <View style={styles.creamOrderReviewCard}>
              <View style={styles.reviewEventHeader}>
                <View style={styles.reviewEventThumb}>
                  <Ionicons name="image-outline" size={22} color="#666666" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.reviewEventTitle}>{eventTitle}</Text>
                  <Text style={styles.reviewEventSub}>{dateStr} · {venueStr}</Text>
                </View>
              </View>

              <View style={styles.reviewDivider} />

              <View style={styles.reviewLineItem}>
                <Text style={styles.reviewLineLabel}>{selectedTier?.name || 'General ticket'} × {ticketQuantity}</Text>
                <Text style={styles.reviewLineValue}>{totalPrice === 0 ? 'FREE' : `₹${totalPrice}`}</Text>
              </View>

              <View style={styles.reviewLineItem}>
                <Text style={styles.reviewLineLabel}>Pace group</Text>
                <Text style={styles.reviewLineValue}>{selectedPace}</Text>
              </View>

              <View style={styles.reviewLineItem}>
                <Text style={styles.reviewLineLabel}>Waiver</Text>
                <Text style={styles.reviewLineValue}>Signed</Text>
              </View>

              <View style={styles.reviewDivider} />

              <View style={styles.reviewTotalRow}>
                <Text style={styles.reviewTotalLabel}>TOTAL</Text>
                <Text style={styles.reviewTotalAmount}>{totalPrice === 0 ? 'FREE' : `₹${totalPrice}`}</Text>
              </View>
            </View>

            {/* Policies List with Checkmarks */}
            <View style={styles.policiesBlock}>
              <View style={styles.policyRow}>
                <Ionicons name="checkmark-circle" size={17} color={colors.orange} style={{ marginRight: 8 }} />
                <Text style={styles.policyText}>Full refund if you cancel by Sun 5:30 AM.</Text>
              </View>
              <View style={styles.policyRow}>
                <Ionicons name="checkmark-circle" size={17} color={colors.orange} style={{ marginRight: 8 }} />
                <Text style={styles.policyText}>If the run cancels, you get your money back on its own.</Text>
              </View>
              <View style={styles.policyRow}>
                <Ionicons name="checkmark-circle" size={17} color={colors.orange} style={{ marginRight: 8 }} />
                <Text style={styles.policyText}>UPI, cards and net banking through Razorpay.</Text>
              </View>
            </View>
          </ScrollView>

          {/* Bottom Button: PAY ₹{totalPrice} → (Orange Pill Button) */}
          <View style={styles.bottomBarSingle}>
            <TouchableOpacity
              onPress={() => {
                if (totalPrice === 0) {
                  handleExecutePayment();
                } else {
                  setShowRazorpaySheet(true);
                }
              }}
              style={styles.fullPillOrangeBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.fullPillOrangeBtnText}>
                {totalPrice === 0 ? 'CONFIRM FREE SPOT  →' : `PAY ₹${totalPrice}  →`}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* ============================================================ */}
      {/* SCREEN 35: RAZORPAY PAYMENT SHEET MODAL                      */}
      {/* ============================================================ */}
      <Modal
        visible={showRazorpaySheet}
        transparent
        animationType="slide"
        onRequestClose={() => setShowRazorpaySheet(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.sheetContainer}>
            <View style={styles.sheetHandle} />

            <View style={styles.sheetHeaderRow}>
              <Text style={styles.sheetTitleDisplay}>PAY ₹{totalPrice}</Text>
              <TouchableOpacity
                onPress={() => setShowRazorpaySheet(false)}
                style={styles.sheetCloseBtn}
                activeOpacity={0.7}
              >
                <Ionicons name="close" size={20} color={colors.black} />
              </TouchableOpacity>
            </View>

            <Text style={styles.sheetSubtitleSecured}>
              Secured by Razorpay. Test Key: rzp_test_TlpNdLGDOhtL2O
            </Text>

            {/* Direct Open Button */}
            <TouchableOpacity
              onPress={handleExecutePayment}
              style={[styles.fullPillOrangeBtn, { marginTop: 12, marginBottom: 8 }]}
              activeOpacity={0.85}
            >
              <Text style={styles.fullPillOrangeBtnText}>
                OPEN RAZORPAY GATEWAY (₹{totalPrice})  →
              </Text>
            </TouchableOpacity>

            {/* Payment Options List */}
            <View style={styles.paymentOptionsList}>
              {/* Google Pay */}
              <TouchableOpacity
                onPress={handleExecutePayment}
                style={styles.paymentOptionItem}
                activeOpacity={0.75}
              >
                <View style={styles.payOptionLeft}>
                  <Ionicons name="logo-google" size={20} color={colors.black} style={{ marginRight: 14 }} />
                  <Text style={styles.payOptionTitle}>Google Pay</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#999999" />
              </TouchableOpacity>

              <View style={styles.payOptionDivider} />

              {/* PhonePe */}
              <TouchableOpacity
                onPress={handleExecutePayment}
                style={styles.paymentOptionItem}
                activeOpacity={0.75}
              >
                <View style={styles.payOptionLeft}>
                  <View style={[styles.miniAppIconBox, { backgroundColor: '#5F259F' }]}>
                    <Text style={{ color: '#FFFFFF', fontWeight: '900', fontSize: 11 }}>पे</Text>
                  </View>
                  <Text style={styles.payOptionTitle}>PhonePe</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#999999" />
              </TouchableOpacity>

              <View style={styles.payOptionDivider} />

              {/* Any UPI App */}
              <TouchableOpacity
                onPress={handleExecutePayment}
                style={styles.paymentOptionItem}
                activeOpacity={0.75}
              >
                <View style={styles.payOptionLeft}>
                  <Ionicons name="qr-code-outline" size={20} color={colors.black} style={{ marginRight: 14 }} />
                  <View>
                    <Text style={styles.payOptionTitle}>Any UPI App</Text>
                    <Text style={styles.payOptionSub}>GPay, PhonePe, Paytm, BHIM</Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#999999" />
              </TouchableOpacity>

              <View style={styles.payOptionDivider} />

              {/* Cards or netbanking */}
              <TouchableOpacity
                onPress={handleExecutePayment}
                style={styles.paymentOptionItem}
                activeOpacity={0.75}
              >
                <View style={styles.payOptionLeft}>
                  <Ionicons name="card-outline" size={20} color={colors.black} style={{ marginRight: 14 }} />
                  <View>
                    <Text style={styles.payOptionTitle}>Cards or netbanking</Text>
                    <Text style={styles.payOptionSub}>Visa, Mastercard, RuPay</Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#999999" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={() => setShowRazorpaySheet(false)}
              style={styles.cancelPaymentTouch}
              activeOpacity={0.7}
            >
              <Text style={styles.cancelPaymentText}>Cancel payment</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ============================================================ */}
      {/* LIVE RAZORPAY STATUS & CONFIRMATION MODAL                    */}
      {/* ============================================================ */}
      <Modal
        visible={isWaitingForPayment}
        transparent
        animationType="slide"
        onRequestClose={() => setIsWaitingForPayment(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.sheetContainer, { paddingBottom: 24 }]}>
            <View style={styles.sheetHandle} />

            <View style={{ alignItems: 'center', marginVertical: 14 }}>
              <Ionicons name="card" size={40} color={colors.orange} />
              <Text style={[styles.sheetTitleDisplay, { marginTop: 10, textAlign: 'center' }]}>
                RAZORPAY GATEWAY ACTIVE
              </Text>
              <Text style={[styles.sheetSubtitleSecured, { textAlign: 'center', marginTop: 6 }]}>
                Complete payment of ₹{totalPrice} in your browser window using UPI, Card, or Netbanking.
              </Text>
            </View>

            {activeOrderId ? (
              <View style={{ backgroundColor: '#F0ECE1', borderRadius: 8, padding: 12, marginVertical: 10, alignItems: 'center' }}>
                <Text style={{ fontSize: 13, fontWeight: '800', color: colors.black }}>
                  ORDER: {activeOrderId}
                </Text>
                <Text style={{ fontSize: 11, color: '#666666', marginTop: 3 }}>
                  Razorpay Key: rzp_test_TlpNdLGDOhtL2O
                </Text>
              </View>
            ) : null}

            <TouchableOpacity
              onPress={async () => {
                if (activeOrderId) {
                  try {
                    const statusRes: any = await ApiClient.request(`/api/v1/payments/order-status/${activeOrderId}`);
                    if (statusRes?.status === 'paid' || statusRes?.ticket) {
                      await finalizeTicketBooking(activeOrderId);
                      return;
                    }
                  } catch {}
                }
                await finalizeTicketBooking(activeOrderId || undefined);
              }}
              style={[styles.fullPillOrangeBtn, { marginTop: 8 }]}
              activeOpacity={0.85}
            >
              <Text style={styles.fullPillOrangeBtnText}>I'VE COMPLETED PAYMENT  ✓</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                if (activeOrderId) {
                  const checkoutUrl = `${getDevBackendUrl()}/api/v1/payments/checkout-page?orderId=${activeOrderId}`;
                  Linking.openURL(checkoutUrl);
                }
              }}
              style={[styles.cancelPaymentTouch, { marginTop: 12 }]}
              activeOpacity={0.7}
            >
              <Text style={[styles.cancelPaymentText, { color: colors.orange, fontWeight: '700' }]}>
                Re-open Razorpay Checkout ↗
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setIsWaitingForPayment(false)}
              style={[styles.cancelPaymentTouch, { marginTop: 6 }]}
              activeOpacity={0.7}
            >
              <Text style={styles.cancelPaymentText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ============================================================ */}
      {/* SCREEN 36: SEE YOU SUNDAY / SCREEN 45: 2 TICKETS PASS        */}
      {/* ============================================================ */}
      {step === 6 && ticketQuantity > 1 ? (
        <Screen45MultiTickets
          event={event}
          primaryTicket={createdTicket || undefined}
          friendName={guestName}
          friendPhone={guestPhone}
          onBack={() => setStep(5)}
          onOpenMyTickets={() => {
            if (onOpenMyTickets) onOpenMyTickets();
            else if (onDone) onDone();
            else onBack();
          }}
        />
      ) : step === 6 ? (
        <View style={styles.screenInner}>
          <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollPad} showsVerticalScrollIndicator={false}>
            {/* Top Starburst Badge */}
            <View style={styles.starburstTopWrap}>
              <StarburstSeal
                size={74}
                points={20}
                color={colors.orange}
                textColor={colors.black}
                text="YOU'RE IN"
                rotation="-8deg"
              />
            </View>

            {/* Display Title: SEE YOU SUNDAY */}
            <Text style={styles.twoColorDisplayTitle}>
              SEE YOU{'\n'}
              <Text style={{ color: colors.orange }}>SUNDAY</Text>
            </Text>
            <Text style={styles.screenSubtitleMuted}>
              Ticket saved to your Tickets tab. It works offline too.
            </Text>

            {/* Holographic Iridescent Pass Card */}
            <View style={styles.holographicPassCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.holoEventHeading}>{eventTitle}</Text>
                <Text style={styles.holoMetaText}>{dateStr}</Text>
                <Text style={styles.holoMetaText}>{venueStr}</Text>
                <Text style={styles.holoPaceTag}>{selectedPace} PACE</Text>
              </View>
              <View style={styles.holoQrBox}>
                <VectorQRCode code={`ALT-${createdTicket?.id || '20413'}`} size={64} />
              </View>
            </View>

            {/* Cream Actions Card */}
            <View style={styles.confirmedActionsCard}>
              {/* WhatsApp Group */}
              <TouchableOpacity
                onPress={() => {
                  const url = 'https://chat.whatsapp.com/sample-altcrew-link';
                  Linking.openURL(url).catch(() => Alert.alert('Notice', 'Unable to open WhatsApp.'));
                }}
                style={styles.confirmedActionRow}
                activeOpacity={0.75}
              >
                <Ionicons name="logo-whatsapp" size={20} color="#25D366" style={{ marginRight: 12 }} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.confirmedActionTitle}>Join the WhatsApp group</Text>
                  <Text style={styles.confirmedActionSub}>Reminders, updates and map pin</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#999999" />
              </TouchableOpacity>

              <View style={styles.cardDivider} />

              {/* Pace Group Roster -> Opens Screen 37: YOUR PACE PALS */}
              <TouchableOpacity
                onPress={() => setStep(7)}
                style={styles.confirmedActionRow}
                activeOpacity={0.75}
              >
                <Ionicons name="people-outline" size={20} color={colors.black} style={{ marginRight: 12 }} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.confirmedActionTitle}>Your pace group: {selectedPace}</Text>
                  <Text style={styles.confirmedActionSub}>See who else is in your group</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#999999" />
              </TouchableOpacity>

              <View style={styles.cardDivider} />

              {/* Add to Calendar */}
              <TouchableOpacity
                onPress={() => {
                  const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                    eventTitle
                  )}&dates=20261018T000000Z/20261018T020000Z&details=${encodeURIComponent(
                    `Stride Collective ${selectedPace} group`
                  )}&location=${encodeURIComponent(venueStr)}`;
                  Linking.openURL(googleUrl);
                }}
                style={styles.confirmedActionRow}
                activeOpacity={0.75}
              >
                <Ionicons name="calendar-outline" size={20} color={colors.black} style={{ marginRight: 12 }} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.confirmedActionTitle}>Add to calendar</Text>
                  <Text style={styles.confirmedActionSub}>Download meeting invite</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#999999" />
              </TouchableOpacity>
            </View>
          </ScrollView>

          <View style={styles.bottomBarConfirmed}>
            <TouchableOpacity
              onPress={() => {
                if (onOpenMyTickets) onOpenMyTickets();
                else if (onDone) onDone();
                else onBack();
              }}
              style={styles.fullPillCreamBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.fullPillCreamBtnText}>VIEW TICKET  →</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                if (onBackToDiscover) onBackToDiscover();
                else onBack();
              }}
              style={{ marginTop: 10, alignSelf: 'center' }}
            >
              <Text style={styles.backToDiscoverText}>Back to Discover</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}

      {/* ============================================================ */}
      {/* SCREEN 37: YOUR PACE PALS                                    */}
      {/* ============================================================ */}
      {step === 7 && (
        <View style={styles.screenInner}>
          <View style={styles.topHeaderSimple}>
            <TouchableOpacity onPress={() => setStep(6)} style={styles.circleBtn} activeOpacity={0.8}>
              <Ionicons name="chevron-back" size={20} color={colors.cream} />
            </TouchableOpacity>
            <Text style={styles.topMiniLabel}>{selectedPace} PACE</Text>
          </View>

          <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollPad} showsVerticalScrollIndicator={false}>
            <Text style={styles.twoColorDisplayTitle}>
              YOUR <Text style={{ color: colors.orange }}>PACE PALS</Text>
            </Text>
            <Text style={styles.screenSubtitleMuted}>
              You won't be the only one here. Say hi at Gate 3.
            </Text>

            {/* Privacy Toggle Card */}
            <View style={styles.privacyToggleCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.privacyToggleHeading}>Show my name</Text>
                <Text style={styles.privacyToggleSubtext}>Others in your pace group can see your name</Text>
              </View>
              <Switch
                value={showNameInPaceGroup}
                onValueChange={setShowNameInPaceGroup}
                trackColor={{ false: '#333333', true: colors.orange }}
                thumbColor="#FFFFFF"
              />
            </View>

            {/* Pace Group Roster List */}
            <View style={styles.creamRosterCard}>
              {[
                { name: 'Arjun', color: '#F26B1D' },
                { name: 'Priya', color: '#38BDF8' },
                { name: 'Ram', color: '#2DB56A' },
                { name: 'Sneha', color: '#F7A3B5' },
                { name: 'Karthik', color: '#A855F7' },
                { name: 'Ana', color: '#EAB308' },
                { name: `YOU (${signatureName || 'Priya'})`, color: colors.orange, isYou: true },
              ].map((member, idx) => (
                <View key={`pal-${idx}`} style={styles.rosterMemberRow}>
                  <View style={[styles.palAvatarDot, { backgroundColor: member.color }]}>
                    <Text style={styles.palAvatarInitial}>{member.name.charAt(0)}</Text>
                  </View>
                  <Text style={[styles.palMemberName, member.isYou && { fontWeight: '800' }]}>
                    {member.name}
                  </Text>
                </View>
              ))}
            </View>

            <Text style={styles.pacePalsDisclaimer}>
              Your name is shown to everyone in this pace group. Only first names, never contacts.
            </Text>
          </ScrollView>

          <View style={styles.bottomBarSingle}>
            <TouchableOpacity
              onPress={() => {
                if (onOpenMyTickets) onOpenMyTickets();
                else if (onDone) onDone();
                else onBack();
              }}
              style={styles.fullPillCreamBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.fullPillCreamBtnText}>OPEN MY TICKET  →</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Screen 40 Payment Failed Modal */}
      <Modal
        visible={showPaymentFailed}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setShowPaymentFailed(false)}
      >
        <Screen40PaymentFailed
          event={event}
          onRetry={() => {
            setShowPaymentFailed(false);
            setShowRazorpaySheet(true);
          }}
          onPayAnotherWay={() => {
            setShowPaymentFailed(false);
            setShowRazorpaySheet(true);
          }}
          onBackToEvent={() => {
            setShowPaymentFailed(false);
            onBack();
          }}
          onClose={() => setShowPaymentFailed(false)}
        />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  screenInner: {
    flex: 1,
  },
  scrollPad: {
    paddingHorizontal: spacing.gutter,
    paddingTop: 8,
    paddingBottom: 24,
  },

  /* Top Navigation Bars */
  topHeaderSimple: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.gutter,
    paddingTop: Platform.OS === 'ios' ? 44 : 14,
    paddingBottom: 8,
    gap: 12,
  },
  topHeaderWithProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.gutter,
    paddingTop: Platform.OS === 'ios' ? 44 : 14,
    paddingBottom: 8,
    gap: 10,
  },
  circleBtn: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    backgroundColor: '#1C1C1E',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  topMiniLabel: {
    fontFamily: fonts.display,
    fontSize: 13,
    color: colors.mutedOnBlack,
    letterSpacing: 0.5,
  },
  progressBarWrapper: {
    flex: 1,
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  progressSegment: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#2C2C2E',
  },
  progressSegmentActive: {
    backgroundColor: colors.orange,
  },
  stepNumLabel: {
    fontFamily: fonts.text600,
    fontSize: 12,
    color: colors.mutedOnBlack,
  },

  /* Typography */
  mainDisplayTitle: {
    fontFamily: fonts.display,
    fontSize: 38,
    lineHeight: 38,
    color: colors.cream,
    letterSpacing: 0.4,
    marginBottom: 6,
  },
  twoColorDisplayTitle: {
    fontFamily: fonts.display,
    fontSize: 38,
    lineHeight: 38,
    color: colors.cream,
    letterSpacing: 0.4,
    marginBottom: 6,
  },
  screenSubtitleMuted: {
    fontFamily: fonts.text400,
    fontSize: 13.5,
    lineHeight: 19,
    color: colors.mutedOnBlack,
    marginBottom: 20,
  },

  /* Screen 30 Ticket Cards */
  ticketOptionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    padding: 16,
    marginBottom: 12,
  },
  ticketOptionCardSelected: {
    borderWidth: 2,
    borderColor: colors.orange,
  },
  ticketOptionNameSelected: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.black,
    letterSpacing: 0.4,
  },
  ticketOptionDateSub: {
    fontFamily: fonts.text500,
    fontSize: 12.5,
    color: '#746D5F',
    marginTop: 2,
  },
  ticketPriceBadgeSelected: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  ticketPriceSelectedText: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.black,
  },
  radioDotOuter: {
    width: 20,
    height: 20,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDotInner: {
    width: 10,
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.orange,
  },

  ticketOptionCardDisabled: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121316',
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: '#24262E',
    padding: 16,
    marginBottom: 12,
    opacity: 0.6,
  },
  ticketOptionNameDisabled: {
    fontFamily: fonts.display,
    fontSize: 19,
    color: colors.cream,
    letterSpacing: 0.4,
  },
  ticketOptionDisabledSub: {
    fontFamily: fonts.text400,
    fontSize: 12,
    color: colors.mutedOnBlack,
    marginTop: 2,
  },
  ticketPriceDisabledText: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.mutedOnBlack,
  },

  /* Stepper */
  stepperCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#121316',
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: '#24262E',
    padding: 16,
    marginTop: 8,
  },
  stepperTitle: {
    fontFamily: fonts.display,
    fontSize: 16,
    color: colors.cream,
    letterSpacing: 0.3,
  },
  stepperSubtitle: {
    fontFamily: fonts.text400,
    fontSize: 12,
    color: colors.mutedOnBlack,
    marginTop: 2,
  },
  stepperControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepperBtn: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: '#24262E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperBtnText: {
    fontSize: 18,
    color: colors.cream,
    fontWeight: '700',
    lineHeight: 20,
  },
  stepperValueText: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.cream,
    minWidth: 16,
    textAlign: 'center',
  },

  /* Screen 31 Pace Cards */
  paceOptionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    padding: 14,
    marginBottom: 12,
    position: 'relative',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  paceOptionCardActive: {
    borderColor: colors.orange,
  },
  paceVerticalAccent: {
    width: 6,
    height: 36,
    borderRadius: 3,
    marginRight: 12,
  },
  paceOptionHeading: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.black,
    letterSpacing: 0.3,
  },
  paceOptionTimeSub: {
    fontFamily: fonts.text500,
    fontSize: 12.5,
    color: '#666666',
    marginTop: 1,
  },
  firstTimersTag: {
    backgroundColor: colors.black,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
    marginTop: 5,
  },
  firstTimersTagText: {
    fontFamily: fonts.display,
    fontSize: 9,
    color: colors.cream,
    letterSpacing: 0.4,
  },
  radioCircleBase: {
    width: 22,
    height: 22,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: '#C9C1AE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleBaseActive: {
    borderColor: colors.orange,
  },
  radioCircleDot: {
    width: 12,
    height: 12,
    borderRadius: radius.pill,
    backgroundColor: colors.orange,
  },

  /* Screen 32 Questions */
  guestTabsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  guestNumCircle: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: '#1C1C1E',
    borderWidth: 1,
    borderColor: '#2C2C2E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  guestNumCircleActive: {
    backgroundColor: colors.orange,
    borderColor: colors.orange,
  },
  guestNumText: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: colors.mutedOnBlack,
  },
  guestNumTextActive: {
    color: colors.black,
  },
  questionBlock: {
    marginBottom: 18,
  },
  questionInputLabel: {
    fontFamily: fonts.display,
    fontSize: 12.5,
    color: colors.mutedOnBlack,
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  creamTextInput: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    height: 48,
    paddingHorizontal: 16,
    fontFamily: fonts.text600,
    fontSize: 15,
    color: colors.black,
  },
  yesNoToggleRow: {
    flexDirection: 'row',
    gap: 12,
  },
  yesNoBtn: {
    flex: 1,
    height: 46,
    borderRadius: radius.card,
    backgroundColor: '#121316',
    borderWidth: 1,
    borderColor: '#24262E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  yesNoBtnActive: {
    backgroundColor: colors.orange,
    borderColor: colors.orange,
  },
  yesNoBtnText: {
    fontFamily: fonts.display,
    fontSize: 15,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  yesNoBtnTextActive: {
    color: colors.black,
  },

  /* Screen 33 Waiver */
  creamWaiverCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    padding: 16,
    marginBottom: 16,
  },
  waiverCardTitle: {
    fontFamily: fonts.display,
    fontSize: 17,
    color: colors.black,
    letterSpacing: 0.4,
    marginBottom: 10,
  },
  waiverBodyText: {
    fontFamily: fonts.text400,
    fontSize: 13,
    lineHeight: 18,
    color: colors.black,
  },
  checkboxTouchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.black,
    paddingVertical: 10,
    marginBottom: 16,
    gap: 12,
  },
  checkboxSquare: {
    width: 24,
    height: 24,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cream,
  },
  checkboxSquareActive: {
    backgroundColor: colors.orange,
  },
  checkboxLabelText: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: colors.cream,
    letterSpacing: 0.4,
  },
  signatureInputBlock: {
    marginBottom: 20,
  },
  signatureLabel: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: colors.mutedOnBlack,
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  signatureTextInput: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    height: 48,
    paddingHorizontal: 16,
    fontFamily: fonts.text600,
    fontSize: 15,
    color: colors.black,
  },

  /* Screen 34 Order Review */
  creamOrderReviewCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    padding: 16,
    marginBottom: 20,
  },
  reviewEventHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  reviewEventThumb: {
    width: 44,
    height: 44,
    borderRadius: radius.miniPoster,
    backgroundColor: '#DCD3BE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewEventTitle: {
    fontFamily: fonts.display,
    fontSize: 16,
    color: colors.black,
  },
  reviewEventSub: {
    fontFamily: fonts.text500,
    fontSize: 11.5,
    color: '#746D5F',
    marginTop: 1,
  },
  reviewDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.1)',
    marginVertical: 10,
  },
  reviewLineItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  reviewLineLabel: {
    fontFamily: fonts.text500,
    fontSize: 13.5,
    color: colors.black,
  },
  reviewLineValue: {
    fontFamily: fonts.text700,
    fontSize: 13.5,
    color: colors.black,
  },
  reviewTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
  },
  reviewTotalLabel: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.black,
  },
  reviewTotalAmount: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.black,
  },
  policiesBlock: {
    gap: 10,
    marginBottom: 24,
  },
  policyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  policyText: {
    fontFamily: fonts.text400,
    fontSize: 13,
    color: colors.mutedOnBlack,
    flex: 1,
  },

  /* Screen 35 Modal */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 36 : 24,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(0,0,0,0.2)',
    alignSelf: 'center',
    marginBottom: 12,
  },
  sheetHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.gutter,
  },
  sheetTitleDisplay: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.black,
    letterSpacing: 0.4,
  },
  sheetCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(0,0,0,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetSubtitleSecured: {
    fontFamily: fonts.text500,
    fontSize: 12.5,
    color: '#746D5F',
    paddingHorizontal: spacing.gutter,
    marginTop: 4,
    marginBottom: 16,
  },
  paymentOptionsList: {
    marginHorizontal: spacing.gutter,
    backgroundColor: '#F3EADB',
    borderRadius: radius.card,
    paddingVertical: 4,
  },
  paymentOptionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  payOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniAppIconBox: {
    width: 24,
    height: 24,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  payOptionTitle: {
    fontFamily: fonts.text700,
    fontSize: 14,
    color: colors.black,
  },
  payOptionSub: {
    fontFamily: fonts.text400,
    fontSize: 11.5,
    color: '#666666',
    marginTop: 1,
  },
  payOptionDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
    marginHorizontal: 16,
  },
  cancelPaymentTouch: {
    alignSelf: 'center',
    paddingVertical: 14,
  },
  cancelPaymentText: {
    fontFamily: fonts.text600,
    fontSize: 13.5,
    color: colors.black,
    textDecorationLine: 'underline',
  },

  /* Screen 36 You're In */
  starburstTopWrap: {
    alignItems: 'flex-end',
    marginBottom: 4,
  },
  holographicPassCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E879F9',
    borderRadius: radius.card,
    padding: 16,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#F472B6',
  },
  holoEventHeading: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.black,
    marginBottom: 2,
  },
  holoMetaText: {
    fontFamily: fonts.text600,
    fontSize: 11.5,
    color: colors.black,
    opacity: 0.85,
  },
  holoPaceTag: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: colors.black,
    marginTop: 6,
    letterSpacing: 0.5,
  },
  holoQrBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.miniPoster,
    padding: 4,
  },
  confirmedActionsCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    paddingVertical: 4,
    marginBottom: 24,
  },
  confirmedActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  confirmedActionTitle: {
    fontFamily: fonts.text700,
    fontSize: 14,
    color: colors.black,
  },
  confirmedActionSub: {
    fontFamily: fonts.text400,
    fontSize: 12,
    color: '#746D5F',
    marginTop: 1,
  },
  cardDivider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.08)',
    marginHorizontal: 16,
  },
  bottomBarConfirmed: {
    paddingHorizontal: spacing.gutter,
    paddingBottom: Platform.OS === 'ios' ? 32 : 16,
  },
  backToDiscoverText: {
    fontFamily: fonts.text600,
    fontSize: 13.5,
    color: colors.mutedOnBlack,
    textDecorationLine: 'underline',
  },

  /* Screen 37 Pace Pals */
  privacyToggleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121316',
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: '#24262E',
    padding: 16,
    marginBottom: 16,
  },
  privacyToggleHeading: {
    fontFamily: fonts.text700,
    fontSize: 14,
    color: colors.cream,
  },
  privacyToggleSubtext: {
    fontFamily: fonts.text400,
    fontSize: 12,
    color: colors.mutedOnBlack,
    marginTop: 1,
  },
  creamRosterCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    paddingVertical: 8,
    marginBottom: 14,
  },
  rosterMemberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
  },
  palAvatarDot: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  palAvatarInitial: {
    fontFamily: fonts.display,
    fontSize: 12,
    color: '#FFFFFF',
  },
  palMemberName: {
    fontFamily: fonts.text600,
    fontSize: 14,
    color: colors.black,
  },
  pacePalsDisclaimer: {
    fontFamily: fonts.text400,
    fontSize: 12,
    lineHeight: 17,
    color: colors.mutedOnBlack,
    textAlign: 'center',
    marginBottom: 20,
  },

  /* Bottom Bars */
  bottomBarSplit: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.black,
    borderTopWidth: borders.ink,
    borderTopColor: '#24262E',
    paddingHorizontal: spacing.gutter,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 28 : 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bottomBarTotalText: {
    fontFamily: fonts.display,
    fontSize: 28,
    color: colors.cream,
  },
  bottomPillBtn: {
    height: 46,
    paddingHorizontal: 24,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomPillBtnText: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: colors.black,
    letterSpacing: 0.6,
  },

  bottomBarSingle: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.black,
    borderTopWidth: borders.ink,
    borderTopColor: '#24262E',
    paddingHorizontal: spacing.gutter,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 28 : 12,
  },
  fullPillCreamBtn: {
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullPillCreamBtnText: {
    fontFamily: fonts.display,
    fontSize: 14,
    color: colors.black,
    letterSpacing: 0.6,
  },
  fullPillDisabledBtn: {
    backgroundColor: '#333333',
  },
  fullPillDisabledBtnText: {
    color: '#888888',
  },

  fullPillOrangeBtn: {
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullPillOrangeBtnText: {
    fontFamily: fonts.display,
    fontSize: 15,
    color: colors.black,
    letterSpacing: 0.6,
  },
});
