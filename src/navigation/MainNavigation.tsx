import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Platform,
  Modal,
  ScrollView,
  BackHandler,
  ToastAndroid,
  Animated,
  Easing,
  Alert,
  Linking,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, borderRadius } from '../theme';
import { useApp } from '../store/AppContext';
import { AltEvent, Community, CommunityClub, Ticket } from '../types';
import { Ionicons } from '@expo/vector-icons';
import { useResponsive } from '../utils/responsive';

// Screen Imports
import {
  Screen01Welcome,
  Screen01UserWelcome,
  Screen02Phone,
  Screen03Code,
  Screen04Name,
  Screen05Photo,
  Screen06Activities,
  Screen07Location,
  Screen02WelcomeBack,
  Screen08Offline,
  Screen02SignIn,
  Screen03PickActivities,
} from '../features/auth';
import { Screen04Discover } from '../features/discovery/Screen04Discover';
import { Screen05SearchFilter } from '../features/discovery/Screen05SearchFilter';
import { Screen06EventDetails } from '../features/discovery/Screen06EventDetails';
import { Screen07EventChat } from '../features/discovery/Screen07EventChat';
import { Screen08BookingWho } from '../features/tickets/Screen08BookingWho';
import { Screen09PacePals } from '../features/tickets/Screen09PacePals';
import { Screen10YoureIn } from '../features/tickets/Screen10YoureIn';
import { Screen11GroupSeats } from '../features/tickets/Screen11GroupSeats';
import { Screen12MyTickets } from '../features/tickets/Screen12MyTickets';
import {
  Screen40PaymentFailed,
  Screen41SoldOut,
  Screen42Waitlist,
  Screen44WhoIsComing,
  Screen45MultiTickets,
  Screen47EventCancelled,
  Screen48CancelRefund,
  Screen49PassItOn,
  Screen51TicketPass,
  Screen54FlashAlbumOpen,
} from '../features/tickets';
import { Screen13CheckIn } from '../features/checkin/Screen13CheckIn';
import { SmartWaiverScreen } from '../features/waivers/SmartWaiverScreen';
import {
  Screen14FlashAlbum,
  Screen15PhotoViewer,
  Screen60FlashAlbumFeed,
  Screen61PickPhotos,
  Screen62UploadSheet,
  Screen63PhotoViewer,
  Screen64ShareStory,
  Screen67AskToRemove,
  Screen68AlbumLocked,
  Screen69AlbumClosed,
} from '../features/albums';
import { photoDiscoveryService } from '../services/photoDiscoveryService';
import { albumService } from '../services/albumService';
import { eventService } from '../services/eventService';
import { authService } from '../services/authService';
import { communityService } from '../services/communityService';
import { checkinService } from '../services/checkinService';
import { ticketService } from '../services/ticketService';
import { notificationService } from '../services/notificationService';
import { whatsappService, ALTCREW_OFFICIAL_WHATSAPP } from '../services/whatsappService';
import { hostStorage, HostPaymentStatus, HostBankDetails } from '../services/hostStorage';
import { ApiClient } from '../services/apiClient';
import { extractDateParts } from '../utils/ticketQr';
import { Screen16ShoeLocker } from '../features/shoes/Screen16ShoeLocker';
import { Screen17AddPair } from '../features/shoes/Screen17AddPair';
import { Screen18Community } from '../features/community/Screen18Community';
import { Screen19Membership } from '../features/community/Screen19Membership';
import { Screen13Saved } from '../features/discovery/Screen13Saved';
import { Screen14Crews } from '../features/community/Screen14Crews';
import { Screen15CrewDetail } from '../features/community/Screen15CrewDetail';
import { ProfileScreen } from '../features/profile/ProfileScreen';
import {
  Screen70YouTab,
  Screen75EditProfile,
  Screen76LogoutSheet,
  Screen77DeleteAccount,
} from '../features/profile';
import {
  Screen71ShoeLocker,
  Screen72AddPair,
  Screen73AfterSessionPrompt,
  Screen74ShoeHealth,
} from '../features/shoes';
import { PrivacyScreen } from '../features/profile/PrivacyScreen';
import { NotificationsScreen } from '../features/profile/NotificationsScreen';
import { Screen20AccountDeleted } from '../features/profile/Screen20AccountDeleted';

import { HowAltCrewWorksModal } from '../components/common/HowAltCrewWorksModal';
import { CompulsoryWaiverScreen } from '../features/waivers/CompulsoryWaiverScreen';
import {
  HostWelcomeScreen,
  HostPhoneScreen,
  HostCodeScreen,
  HostNameScreen,
  HostChoiceScreen,
  HostCrewIntroScreen,
  HostCrewInstagramScreen,
  HostCrewImportingScreen,
  HostCrewNameScreen,
  HostCrewActivitiesScreen,
  HostCrewCheckScreen,
  HostHomeScreen,
  HostCrewTabScreen,
  DevGalleryScreen,
  HostEventKindScreen,
  HostEventNameScreen,
  HostEventDescScreen,
  HostEventWhenScreen,
  HostEventWhereScreen,
  HostEventCoverScreen,
  HostEventPastPhotosScreen,
  HostEventPriceScreen,
  HostEventDetailsScreen,
  HostEventPreviewScreen,
  HostEventLiveScreen,
  HostSetupPaymentsScreen,
  HostPaymentsCheckingScreen,
  HostPaymentsMismatchScreen,
  HostShareScreen,
  HostDraftSheet,
  HostDatePickerSheet,
  HostLocationSearchScreen,
  HostPhotoSheet,
  HostEventWaiverScreen,
  HostEventPaceGroupsScreen,
  HostEventScheduleScreen,
  HostEventRefundsScreen,
  HostEventQuestionsScreen,
  HostEventCoHostScreen,
  HostEventManageScreen,
  HostFlashAlbumScreen,
  HostFlashAlbumRemovalRequestsScreen,
  DEFAULT_FLASH_REMOVAL_REQUESTS,
  FlashAlbumRemovalRequest,
  HostEventScanTicketScreen,
  HostEventGuestListScreen,
  HostEventSponsorsScreen,
  HostMembershipNameScreen,
  HostMembershipPriceScreen,
  HostMembershipPerksScreen,
  HostNewBroadcastScreen,
  HostEventsTabScreen,
  HostYouTabScreen,
} from '../screens/host';

export type ScreenId =
  | '01_welcome'
  | '01_user_welcome'
  | '02_phone'
  | '02_welcome_back'
  | '03_code'
  | '04_name'
  | '05_photo'
  | '06_activities'
  | '07_location'
  | '08_offline'
  | '02_signin'
  | '03_pick_activities'
  | '04_discover'
  | '05_search'
  | '06_event_details'
  | '07_event_chat'
  | '08_booking_who'
  | '09_pacepals'
  | 'compulsory_waiver'
  | '10_youre_in'
  | '11_group_seats'
  | '12_my_tickets'
  | '13_checkin'
  | '13_saved'
  | '14_crews'
  | '15_crew_detail'
  | 'smart_waiver'
  | '14_flash_album'
  | '15_photo_viewer'
  | '16_shoe_locker'
  | '17_add_pair'
  | '18_community'
  | '19_membership'
  | 'profile'
  | 'privacy'
  | 'notifications'
  | '20_account_deleted'
  | 'host_welcome'
  | 'host_phone'
  | 'host_code'
  | 'host_name'
  | 'host_choice'
  | 'host_crew_intro'
  | 'host_crew_instagram'
  | 'host_crew_importing'
  | 'host_crew_name'
  | 'host_crew_activities'
  | 'host_crew_check'
  | 'host_home'
  | 'host_crew_tab'
  | 'host_event_kind'
  | 'host_event_name'
  | 'host_event_desc'
  | 'host_event_when'
  | 'host_event_where'
  | 'host_event_cover'
  | 'host_event_past_photos'
  | 'host_event_price'
  | 'host_event_details'
  | 'host_event_preview'
  | 'host_event_live'
  | 'host_setup_payments'
  | 'host_payments_checking'
  | 'host_payments_mismatch'
  | 'host_share_sheet'
  | 'host_event_draft'
  | 'host_event_calendar'
  | 'host_location_search'
  | 'host_photo_sheet'
  | 'host_event_waiver'
  | 'host_event_pace_groups'
  | 'host_event_schedule'
  | 'host_event_refunds'
  | 'host_event_questions'
  | 'host_event_co_host'
  | 'host_event_manage'
  | 'host_flash_album'
  | 'host_flash_album_removals'
  | 'host_event_scan_ticket'
  | 'host_event_guest_list'
  | 'host_event_sponsors'
  | 'host_membership_name'
  | 'host_membership_price'
  | 'host_membership_perks'
  | 'host_new_broadcast'
  | 'host_events_tab'
  | 'host_you_tab'
  | 'host_my_crews'
  | 'host_logout'
  | 'host_delete_account'
  | '40_payment_failed'
  | '41_sold_out'
  | '42_waitlist'
  | '44_who_is_coming'
  | '45_multi_tickets'
  | '47_event_cancelled'
  | '48_cancel_refund'
  | '48b_ticket_cancelled'
  | '49_pass_it_on'
  | '49b_sent_to_friend'
  | '51_ticket_pass'
  | '52_ticket_options'
  | '53_ticket_day_of'
  | '54_scanned_flash_album'
  | '60_flash_album'
  | '61_pick_photos'
  | '62_upload_sheet'
  | '63_photo_viewer'
  | '63m_my_photo_viewer'
  | '64_share_story'
  | '67_ask_to_remove'
  | '68_album_locked'
  | '69_album_closed'
  | '70_you_tab'
  | '71_shoe_locker'
  | '72_add_pair'
  | '73_after_session_prompt'
  | '74_shoe_health'
  | '75_edit_profile'
  | '76_logout'
  | '77_delete_account'
  | 'dev_gallery';

const EMPTY_FALLBACK_EVENT: AltEvent = {
  id: 'evt_fallback',
  title: 'Community Session',
  activity: 'Running',
  communityId: 'comm_general',
  communityName: 'AltCrew Community',
  hostName: 'Host Captain',
  date: new Date().toISOString().split('T')[0],
  dateDisplay: 'Upcoming Session',
  time: '6:00 AM',
  meetingPoint: 'Location to be announced',
  locationCity: 'Bengaluru',
  coordinates: { latitude: 12.9716, longitude: 77.5946 },
  distanceKm: 0,
  coverImage: '',
  description: 'Community workout and session',
  isRecurring: false,
  levels: [{ id: 'lvl_1', name: 'Open to All', description: 'Captain' }],
  ticketTypes: [{ id: 'tt_1', name: 'Community Pass', price: 0, quantity: 100, availableQuantity: 100, description: 'RSVP' }],
  capacity: 100,
  attendeeCount: 0,
  refundPolicy: 'Flexible cancellations',
  waiver: { id: 'wv_std', title: 'Smart Waiver', content: 'Standard terms', version: '1.0', required: true },
  status: 'upcoming',
  albumStatus: 'open',
  isAlbumPinned: false,
};

export const MainNavigation: React.FC = () => {
  const { user, updateProfile, setRole, isOnline, events, tickets, notifications, setActiveTicket, refreshEvents, refreshTickets, refreshNotifications, setUserLocation, deleteAccount, saveTicket } = useApp();
  const insets = useSafeAreaInsets();
  const { isTablet, contentMaxWidth } = useResponsive();

  const [currentScreen, setCurrentScreen] = useState<ScreenId>('01_welcome');
  const [history, setHistory] = useState<ScreenId[]>([]);
  const historyRef = useRef<ScreenId[]>([]);
  const currentScreenRef = useRef<ScreenId>('01_welcome');
  const lastBackPressRef = useRef<number>(0);

  // Keep references synchronized for Android hardware back callback
  useEffect(() => {
    currentScreenRef.current = currentScreen;
  }, [currentScreen]);

  useEffect(() => {
    historyRef.current = history;
  }, [history]);

  const navDirectionRef = useRef<'forward' | 'back'>('forward');
  const screenFadeAnim = useRef(new Animated.Value(1)).current;
  const screenSlideAnim = useRef(new Animated.Value(0)).current;

  // Silky 60fps hardware-accelerated screen transition animation
  useEffect(() => {
    const isBack = navDirectionRef.current === 'back';
    const initialSlide = isBack ? -20 : 20;
    screenSlideAnim.setValue(initialSlide);
    screenFadeAnim.setValue(0.35);

    Animated.parallel([
      Animated.timing(screenFadeAnim, {
        toValue: 1,
        duration: 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(screenSlideAnim, {
        toValue: 0,
        duration: 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [currentScreen]);

  /**
   * Pushes the current screen to history and transitions smoothly to nextScreen.
   */
  const navigateTo = useCallback((nextScreen: ScreenId, replace: boolean = false) => {
    if (nextScreen === currentScreenRef.current) return;
    navDirectionRef.current = 'forward';

    if (!replace) {
      setHistory((prev) => {
        const next = [...prev, currentScreenRef.current];
        historyRef.current = next;
        return next;
      });
    }

    currentScreenRef.current = nextScreen;
    setCurrentScreen(nextScreen);

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.location.hash = `#/${nextScreen}`;
    }

    // Sync active bottom tab when transitioning to a primary tab hub
    if (['04_discover', '05_search', '13_saved'].includes(nextScreen)) {
      setActiveTab('Discover');
    } else if (['12_my_tickets'].includes(nextScreen)) {
      setActiveTab('Tickets');
    } else if (['14_crews', '15_crew_detail', '18_community', '19_membership'].includes(nextScreen)) {
      setActiveTab('Crews');
    } else if (['profile', 'privacy', 'notifications', '16_shoe_locker', '17_add_pair'].includes(nextScreen)) {
      setActiveTab('Profile');
    }
  }, []);

  useEffect(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const handleHashChange = () => {
        const hash = window.location.hash.replace('#/', '').replace('#', '');
        if (hash) {
          setCurrentScreen(hash as ScreenId);
          currentScreenRef.current = hash as ScreenId;
        }
      };
      if (window.location.hash) {
        handleHashChange();
      }
      window.addEventListener('hashchange', handleHashChange);
      return () => window.removeEventListener('hashchange', handleHashChange);
    }
  }, []);

  /**
   * Pops previous screen from stack and navigates back with smooth motion.
   * If history is empty, falls back gracefully to Discover or exits cleanly.
   */
  const goBack = useCallback((): boolean => {
    navDirectionRef.current = 'back';
    if (historyRef.current.length > 0) {
      const prevHistory = [...historyRef.current];
      const previousScreen = prevHistory.pop()!;
      historyRef.current = prevHistory;
      setHistory(prevHistory);

      currentScreenRef.current = previousScreen;
      setCurrentScreen(previousScreen);

      // Synchronize bottom tab with returned screen
      if (['04_discover', '05_search', '13_saved'].includes(previousScreen)) {
        setActiveTab('Discover');
      } else if (['12_my_tickets'].includes(previousScreen)) {
        setActiveTab('Tickets');
      } else if (['14_crews', '15_crew_detail', '18_community', '19_membership'].includes(previousScreen)) {
        setActiveTab('Crews');
      } else if (['profile', 'privacy', 'notifications', '16_shoe_locker', '17_add_pair'].includes(previousScreen)) {
        setActiveTab('Profile');
      }
      return true;
    }

    // When stack is empty: if on secondary tab or organiser screen, return to Discover
    if (currentScreenRef.current !== '04_discover' && currentScreenRef.current !== '01_welcome') {
      if (['12_my_tickets', 'profile', '18_community'].includes(currentScreenRef.current)) {
        setActiveTab('Discover');
        currentScreenRef.current = '04_discover';
        setCurrentScreen('04_discover');
        return true;
      }
      if (currentScreenRef.current.startsWith('host_')) {
        setRole('attendee');
        setActiveTab('Discover');
        currentScreenRef.current = '01_welcome';
        setCurrentScreen('01_welcome');
        return true;
      }
    }

    // When on root home screen ('04_discover') on Android: double-back to exit pattern
    if (Platform.OS === 'android' && currentScreenRef.current === '04_discover') {
      const now = Date.now();
      if (now - lastBackPressRef.current < 2000) {
        BackHandler.exitApp();
        return true;
      }
      lastBackPressRef.current = now;
      ToastAndroid.show('Press back again to exit Alt Crew', ToastAndroid.SHORT);
      return true;
    }

    return false;
  }, [setRole]);

  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [authMode, setAuthMode] = useState<'phone' | 'email'>('phone');
  const [onboardingPhone, setOnboardingPhone] = useState<string>('');
  const [onboardingOtp, setOnboardingOtp] = useState<string>('123456');
  const [onboardingName, setOnboardingName] = useState<string>('');
  const [onboardingPhotoUri, setOnboardingPhotoUri] = useState<string | undefined>(undefined);
  const [onboardingActivities, setOnboardingActivities] = useState<string[]>(['RUNNING', 'TREKKING']);
  const [isReturningUser, setIsReturningUser] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'Discover' | 'Tickets' | 'Crews' | 'Profile' | 'Locker'>('Discover');
  const [selectedEvent, setSelectedEvent] = useState<AltEvent | undefined>(undefined);
  const activeEvent = selectedEvent || events[0] || EMPTY_FALLBACK_EVENT;
  const [bookingTier, setBookingTier] = useState({ name: 'Single', price: 199, seats: 1 });
  const [selectedPace, setSelectedPace] = useState('Easy, chatting');
  const [viewerPhotoIndex, setViewerPhotoIndex] = useState(1);
  const [viewerPhotoUri, setViewerPhotoUri] = useState<string | undefined>(undefined);
  const [viewerPhotoUploader, setViewerPhotoUploader] = useState<string | undefined>(undefined);
  const [userSelectedActivities, setUserSelectedActivities] = useState<string[]>([]);
  const [shoeScreenMode, setShoeScreenMode] = useState<'log_run' | 'add_shoe'>('log_run');
  const [signatureSvgD, setSignatureSvgD] = useState<string>('');
  const [bookedTicketId, setBookedTicketId] = useState<string>('TKT-20413');
  const [bookedTicket, setBookedTicket] = useState<Ticket | undefined>(undefined);
  const [selectedClubForEvent, setSelectedClubForEvent] = useState<CommunityClub | undefined>(undefined);
  const [selectedCommunityId, setSelectedCommunityId] = useState<string | undefined>(undefined);
  const [checkInSource, setCheckInSource] = useState<'my_tickets' | 'youre_in'>('my_tickets');
  const [groupSeatsSource, setGroupSeatsSource] = useState<'my_tickets' | 'youre_in'>('my_tickets');
  const [hostedCrews, setHostedCrews] = useState<Community[]>([]);
  const [hostPhone, setHostPhone] = useState<string>(user?.phone ? user.phone.replace(/^\+91\s*/, '') : '');
  const [isHostLoginMode, setIsHostLoginMode] = useState<boolean>(false);
  const [hostName, setHostName] = useState<string>(user?.name || '');
  const [hostPhotoUri, setHostPhotoUri] = useState<string | null>(null);
  const [hostInstagram, setHostInstagram] = useState<string>('');
  const [hostCrewName, setHostCrewName] = useState<string>('');
  const [hostCrewSlug, setHostCrewSlug] = useState<string>('');
  const [hostActivities, setHostActivities] = useState<string[]>(user?.activityInterests && user.activityInterests.length > 0 ? user.activityInterests : ['Running']);
  const [hostSelectedGoal, setHostSelectedGoal] = useState<'crew' | 'event'>('crew');
  const [createdEventKind, setCreatedEventKind] = useState<string>('RUN');
  const [createdEventName, setCreatedEventName] = useState<string>('');
  const [createdEventDesc, setCreatedEventDesc] = useState<string>('');
  const [createdEventWhen, setCreatedEventWhen] = useState<{
    date: string;
    time: string;
    ampm: string;
    duration: string;
    isWeekly: boolean;
  }>({
    date: String(new Date().getDate() + 1),
    time: '6:00',
    ampm: 'AM',
    duration: '2 HR',
    isWeekly: false,
  });
  const [createdEventWhere, setCreatedEventWhere] = useState<{
    locationName: string;
    tips: string;
  }>({
    locationName: '',
    tips: '',
  });
  const [hasCreatedHostEvent, setHasCreatedHostEvent] = useState<boolean>(false);
  const [createdEventCover, setCreatedEventCover] = useState<'orange' | 'cobalt' | 'green' | 'pink' | 'gray'>('orange');
  const [createdEventPastPhotos, setCreatedEventPastPhotos] = useState<string[]>([]);
  const [flashAlbumRemovalRequests, setFlashAlbumRemovalRequests] = useState<FlashAlbumRemovalRequest[]>(
    DEFAULT_FLASH_REMOVAL_REQUESTS
  );
  const [createdEventPrice, setCreatedEventPrice] = useState<{
    priceType: 'FREE' | 'PAID' | 'DONATION';
    price: number;
    capacity: number;
    gateway?: 'razorpay' | 'direct_upi';
    feePayer?: 'host' | 'buyer';
  }>({
    priceType: 'PAID',
    price: 299,
    capacity: 50,
    gateway: 'razorpay',
    feePayer: 'host',
  });
  const [createdEventRefundRule, setCreatedEventRefundRule] = useState<string>('full_1_day');
  const [createdMembershipName, setCreatedMembershipName] = useState<string>('');
  const [createdMembershipPrice, setCreatedMembershipPrice] = useState<number>(0);
  const [createdMembershipPerks, setCreatedMembershipPerks] = useState<string[]>([]);
  const [hasPublishedMembership, setHasPublishedMembership] = useState<boolean>(false);
  const [showMembershipSavedToast, setShowMembershipSavedToast] = useState<boolean>(false);
  const [hasSetupPayments, setHasSetupPayments] = useState<boolean>(false);
  const [hostPaymentStatus, setHostPaymentStatus] = useState<HostPaymentStatus>('not_setup');
  const [hostBankDetails, setHostBankDetails] = useState<HostBankDetails | null>(null);
  const [activeHostEvent, setActiveHostEvent] = useState<AltEvent | null>(null);
  const [createdEventCoHost, setCreatedEventCoHost] = useState<{ phone: string; permissions?: any } | null>(null);
  const [hostEventTickets, setHostEventTickets] = useState<Ticket[]>([]);

  // Synchronize live event tickets for host event views
  useEffect(() => {
    if (
      activeHostEvent?.id &&
      (currentScreen === 'host_event_manage' ||
        currentScreen === 'host_event_guest_list' ||
        currentScreen === 'host_event_scan_ticket')
    ) {
      ticketService
        .getEventTickets(activeHostEvent.id)
        .then((t: Ticket[]) => {
          if (t) setHostEventTickets(t);
        })
        .catch((err: any) => console.warn('[HOST] Failed to load event tickets:', err));
    }
  }, [activeHostEvent?.id, currentScreen]);

  const [createdEventPaceGroups, setCreatedEventPaceGroups] = useState<any[]>([]);
  const [createdEventWaiver, setCreatedEventWaiver] = useState<any | null>(null);
  const [createdEventSchedule, setCreatedEventSchedule] = useState<any[]>([]);
  const [createdEventQuestions, setCreatedEventQuestions] = useState<any[]>([]);
  const [createdEventSponsors, setCreatedEventSponsors] = useState<any[]>([]);

  // Synchronize host user profile, saved host details, and hosted crews
  useEffect(() => {
    let isMounted = true;
    const syncHostDetails = async () => {
      try {
        const phoneToLookup = hostPhone || (user?.phone ? user.phone.replace(/\D/g, '').slice(-10) : '');
        const saved = await hostStorage.getHostProfile(phoneToLookup);
        if (isMounted && saved) {
          if (saved.name && (!hostName || hostName === 'Host')) setHostName(saved.name);
          if (saved.photoUri && !hostPhotoUri) setHostPhotoUri(saved.photoUri);
          if (saved.crewName && (!hostCrewName || hostCrewName === 'YOUR CREW')) setHostCrewName(saved.crewName);
          if (saved.crewSlug && (!hostCrewSlug || hostCrewSlug === 'your-crew')) setHostCrewSlug(saved.crewSlug);
          if (saved.activities && saved.activities.length > 0) setHostActivities(saved.activities);
          if (saved.hasCreatedHostEvent) setHasCreatedHostEvent(true);
          if (saved.membership) {
            if (saved.membership.name) setCreatedMembershipName(saved.membership.name);
            if (saved.membership.price !== undefined) setCreatedMembershipPrice(saved.membership.price);
            if (saved.membership.perks && saved.membership.perks.length > 0) setCreatedMembershipPerks(saved.membership.perks);
            if (saved.membership.hasPublished) setHasPublishedMembership(true);
          }
          if (saved.hasSetupPayments !== undefined) setHasSetupPayments(saved.hasSetupPayments);
          if (saved.paymentStatus) setHostPaymentStatus(saved.paymentStatus);
          else if (saved.hasSetupPayments) setHostPaymentStatus('verified');
          if (saved.bankDetails) setHostBankDetails(saved.bankDetails);
          if (saved.activeEventId && !activeHostEvent) {
            const found = events.find(e => e.id === saved.activeEventId);
            if (found) {
              setActiveHostEvent(found);
              setHasCreatedHostEvent(true);
            }
          }
        } else if (isMounted) {
          if (user?.name && (!hostName || hostName === 'Host')) setHostName(user.name);
          if (user?.phone && !hostPhone) setHostPhone(user.phone.replace(/\D/g, '').slice(-10));
        }

        // Match existing events if activeHostEvent is not set
        if (isMounted && !activeHostEvent && events.length > 0) {
          const matching = events.find(e =>
            (hostName && e.hostName && e.hostName.toLowerCase() === hostName.toLowerCase()) ||
            (user?.name && e.hostName && e.hostName.toLowerCase() === user.name.toLowerCase()) ||
            (hostCrewName && e.communityName && e.communityName.toLowerCase() === hostCrewName.toLowerCase())
          );
          if (matching) {
            setActiveHostEvent(matching);
            setHasCreatedHostEvent(true);
          }
        }

        // Fetch hosted crews
        const list = await communityService.getMyHostedCommunities();
        if (isMounted && list && list.length > 0) {
          setHostedCrews(list);
          if (!hostCrewName || hostCrewName === 'YOUR CREW') {
            setHostCrewName(list[0].name);
            setHostCrewSlug(list[0].handle || list[0].name.toLowerCase().replace(/\s+/g, '-'));
          }
          // Restore membership from community tiers if not yet populated
          if (!hasPublishedMembership && list[0].membershipTiers && list[0].membershipTiers.length > 0) {
            const tier = list[0].membershipTiers[0];
            setCreatedMembershipName(tier.name);
            setCreatedMembershipPrice(tier.priceMonthly || tier.priceAnnual || 0);
            setCreatedMembershipPerks(tier.perks || []);
            setHasPublishedMembership(true);
          }
        }
      } catch (err) {
        console.warn('[HOST] Failed to sync host details:', err);
      }
    };
    syncHostDetails();
    return () => { isMounted = false; };
  }, [user, hostPhone, events]);
  const [createdEventCoordinates, setCreatedEventCoordinates] = useState<{ latitude: number; longitude: number }>({
    latitude: 12.9716,
    longitude: 77.5946,
  });

  // Android Mobile Hardware & Edge-Swipe Back Gesture Handler
  useEffect(() => {
    const handleHardwareBackPress = () => {
      // 1. Close open overlay modals first
      if (showHowItWorks) {
        setShowHowItWorks(false);
        return true;
      }
      // 2. Perform page-by-page back return navigation
      return goBack();
    };

    const backSubscription = BackHandler.addEventListener(
      'hardwareBackPress',
      handleHardwareBackPress
    );
    return () => backSubscription.remove();
  }, [goBack, showHowItWorks]);

  // Tab switching handles (Discover, Tickets, Crews, Profile)
  const handleTabPress = (tab: 'Discover' | 'Tickets' | 'Crews' | 'Profile' | 'Locker') => {
    setActiveTab(tab);
    let target: ScreenId = '04_discover';
    if (tab === 'Discover') target = '04_discover';
    else if (tab === 'Tickets') target = '12_my_tickets';
    else if (tab === 'Crews') target = '14_crews';
    else if (tab === 'Locker') target = '71_shoe_locker';
    else if (tab === 'Profile') target = '70_you_tab';

    if (target !== currentScreen) {
      navigateTo(target);
    }
  };

  const showTabBar = [
    '04_discover',
    '05_search',
    '12_my_tickets',
    '13_saved',
    '14_crews',
    '15_crew_detail',
    '16_shoe_locker',
    '18_community',
    'profile',
    'notifications',
    '70_you_tab',
    '71_shoe_locker',
  ].includes(currentScreen);

  const handlePublishCurrentEvent = async (customOverrides?: {
    priceType?: 'FREE' | 'PAID' | 'DONATION';
    price?: number;
    capacity?: number;
    theme?: string;
  }) => {
    try {
      const { year: targetYear, month: targetMonth, day: targetDay } = extractDateParts(createdEventWhen.date || '18');
      const eventDate = new Date(targetYear, targetMonth, targetDay);
      const isoDate = `${eventDate.getFullYear()}-${String(eventDate.getMonth() + 1).padStart(2, '0')}-${String(eventDate.getDate()).padStart(2, '0')}`;
      const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const dateDisplay = `${dayNames[eventDate.getDay()]} ${eventDate.getDate()} ${monthNames[eventDate.getMonth()]}`;

      const activityMap: Record<string, string> = {
        RUN: 'Running',
        RUNNING: 'Running',
        CYCLE: 'Cycling',
        CYCLING: 'Cycling',
        TREK: 'Trekking',
        TREKKING: 'Trekking',
        YOGA: 'Yoga',
        HYROX: 'Hyrox',
        CROSSFIT: 'CrossFit',
        SWIM: 'Swimming',
        SWIMMING: 'Swimming',
        FOOTBALL: 'Football',
        PICKLEBALL: 'Pickleball',
        WALK: 'Walking',
      };
      const activityName = activityMap[createdEventKind.toUpperCase()] || 'Running';

      const effPriceType = customOverrides?.priceType || createdEventPrice.priceType;
      const effPrice = customOverrides?.price !== undefined ? customOverrides.price : createdEventPrice.price;
      const effCapacity = customOverrides?.capacity || createdEventPrice.capacity || 50;
      const isPaid = effPriceType === 'PAID' || effPriceType === 'DONATION';
      const priceVal = isPaid ? effPrice : 0;

      const eventPayload: Omit<AltEvent, 'id' | 'distanceKm' | 'attendeeCount' | 'status' | 'albumStatus' | 'isAlbumPinned'> = {
        title: createdEventName.replace(/\n/g, ' ').trim() || 'Community Athletic Session',
        activity: activityName as any,
        communityId: hostedCrews[0]?.id || (hostCrewSlug ? `comm_${hostCrewSlug.replace(/[^a-zA-Z0-9]/g, '_')}` : 'comm_stride'),
        communityName: hostedCrews[0]?.name || hostCrewName || 'Stride Collective',
        hostName: hostName || user?.name || 'Host Captain',
        hostAvatar: hostPhotoUri || user?.avatarUrl || '',
        coverImage: '',
        date: isoDate,
        dateDisplay: dateDisplay,
        time: `${createdEventWhen.time} ${createdEventWhen.ampm}`,
        duration: createdEventWhen.duration || '2 HR',
        meetingPoint: createdEventWhere.locationName?.trim() || 'Community Assembly Base',
        locationCity: (() => {
          const loc = (createdEventWhere.locationName || '').toLowerCase();
          if (loc.includes('hyderabad')) return 'Hyderabad';
          if (loc.includes('vizag') || loc.includes('visakhapatnam')) return 'Vizag';
          if (loc.includes('vijayawada')) return 'Vijayawada';
          if (loc.includes('chennai')) return 'Chennai';
          if (loc.includes('mumbai')) return 'Mumbai';
          if (loc.includes('delhi')) return 'New Delhi';
          return user?.location?.city || 'Bengaluru';
        })(),
        coordinates: createdEventCoordinates || { latitude: 12.9716, longitude: 77.5946 },
        description: createdEventDesc || `Join ${hostCrewName || 'our crew'} for an energized ${activityName} session.`,
        capacity: effCapacity,
        isPaidEvent: isPaid,
        eventPrice: priceVal,
        refundPolicy: createdEventRefundRule === 'full_1_day' ? 'Full refund up to 24 hours before the event start.' : 'Non-refundable.',
        ticketTypes: [
          {
            id: `tt_${Date.now()}`,
            name: effPriceType === 'DONATION'
              ? 'Community Donation Pass'
              : isPaid
                ? 'General Entry Pass'
                : 'Free Community Pass',
            price: priceVal,
            quantity: effCapacity,
            availableQuantity: effCapacity,
            description: isPaid ? 'Full access to event session' : 'Complimentary RSVP',
          },
        ],
        levels: createdEventPaceGroups.length > 0
          ? createdEventPaceGroups
          : [
            { id: 'lvl_easy', name: 'Easy Pace', description: 'Social & conversational' },
            { id: 'lvl_med', name: 'Medium Pace', description: 'Steady aerobic tempo' },
            { id: 'lvl_fast', name: 'Fast Pace', description: 'Challenging pace group' },
          ],
        waiver: createdEventWaiver || {
          id: `wv_${Date.now()}`,
          title: `${createdEventName.replace(/\n/g, ' ')} Safety Waiver`,
          content: 'I understand and accept all physical activity safety guidelines and acknowledge inherent risks.',
          version: '1.0',
          required: true,
        },
        isRecurring: createdEventWhen.isWeekly,
        agenda: createdEventSchedule.length > 0
          ? createdEventSchedule.map(s => ({ time: s.time, title: s.title }))
          : undefined,
        coverPageSettings: createdEventSchedule.length > 0
          ? { schedule: createdEventSchedule.map(s => ({ time: s.time, item: s.title })) }
          : undefined,
        sponsors: createdEventSponsors.length > 0
          ? createdEventSponsors.map(s => ({
            id: s.id,
            name: s.name,
            tier: 'Community Partner' as const,
            websiteUrl: s.link,
            logoUrl: s.logoUri || undefined,
          }))
          : undefined,
      };

      const savedEvent = await eventService.createEvent(eventPayload);
      setActiveHostEvent(savedEvent);
      setHasCreatedHostEvent(true);
      await refreshEvents();
      await hostStorage.saveHostProfile(hostPhone, {
        hasCreatedHostEvent: true,
        activeEventId: savedEvent.id,
        isHostOnboarded: true,
      });
      navigateTo('host_event_live');
    } catch (err: any) {
      console.error('[HOST] Event publishing failed:', err);
      Alert.alert(
        'Event Creation Failed',
        err?.message || 'Unable to publish event to the server. Please check your connection and try again.'
      );
    }
  };

  /**
   * Logs out active host session, purges host cache/tokens, resets states,
   * and cleanly redirects back to the host welcome screen so a new host/crew can be created.
   */
  const handleHostLogout = async (targetScreen: ScreenId = 'host_welcome') => {
    try {
      await authService.logout();
    } catch (e: any) {
      console.log('[AUTH] Logout note:', e?.message || e);
    }

    try {
      if (hostPhone) {
        await hostStorage.clearHostProfile(hostPhone);
      }
      await hostStorage.clearHostProfile();
    } catch (e: any) {
      console.log('[HOST] Clear host profile note:', e?.message || e);
    }

    // Reset host profile states
    setHostName('');
    setHostPhone('');
    setHostPhotoUri(null);
    setHostInstagram('');
    setHostCrewName('');
    setHostCrewSlug('');
    setHostActivities(['Running']);
    setCreatedEventKind('RUN');
    setCreatedEventName('');
    setCreatedEventDesc('');
    setHasCreatedHostEvent(false);
    setActiveHostEvent(null);
    setCreatedMembershipName('');
    setCreatedMembershipPrice(0);
    setCreatedMembershipPerks([]);
    setHasPublishedMembership(false);
    setShowMembershipSavedToast(false);
    setHasSetupPayments(false);
    setHostPaymentStatus('not_setup');
    setHostBankDetails(null);
    setHostedCrews([]);
    setIsHostLoginMode(false);
    setHostSelectedGoal('crew');

    // Switch role to organiser when heading to host_welcome so host onboarding proceeds cleanly
    setRole(targetScreen === 'host_welcome' ? 'organiser' : 'attendee');
    setActiveTab('Discover');
    setHistory([]);
    historyRef.current = [];

    // Redirect to welcome screen so host can create a new crew / account or register fresh
    navigateTo(targetScreen, true);
  };

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        currentScreen === '01_welcome' && { backgroundColor: '#FFFFFF' },
      ]}
      edges={['top', 'left', 'right']}
    >
      <StatusBar
        barStyle={currentScreen === '01_welcome' ? 'dark-content' : 'light-content'}
        backgroundColor={currentScreen === '01_welcome' ? '#FFFFFF' : '#08090C'}
        translucent={false}
      />



      {/* Screen Render Switch with Silky 60fps Transition Motion */}
      <Animated.View
        style={[
          styles.screenContainer,
          {
            opacity: screenFadeAnim,
            transform: [{ translateX: screenSlideAnim }],
          },
        ]}
      >
        {/* 01 Welcome (Role Landing: Login as User / Login as Host) */}
        {currentScreen === '01_welcome' && (
          <Screen01Welcome
            onGetStarted={() => {
              setIsReturningUser(false);
              navigateTo('01_user_welcome');
            }}
            onAlreadyHaveAccount={() => {
              setIsReturningUser(true);
              navigateTo('02_welcome_back');
            }}
            onHostEvents={() => {
              setRole('organiser');
              navigateTo('host_welcome');
            }}
            onTerms={() => navigateTo('privacy')}
            onPrivacy={() => navigateTo('privacy')}
          />
        )}

        {/* 01 User Welcome (Figma 01 Welcome: FIND YOUR CREW) */}
        {currentScreen === '01_user_welcome' && (
          <Screen01UserWelcome
            onGetStarted={() => {
              setIsReturningUser(false);
              navigateTo('02_phone');
            }}
            onAlreadyHaveAccount={() => {
              setIsReturningUser(true);
              navigateTo('02_welcome_back');
            }}
            onTerms={() => navigateTo('privacy')}
            onPrivacy={() => navigateTo('privacy')}
          />
        )}

        {/* 02 Phone (New User) */}
        {currentScreen === '02_phone' && (
          <Screen02Phone
            initialPhone={onboardingPhone}
            onBack={goBack}
            onSubmit={async (formattedPhone, rawDigits) => {
              const clean = (rawDigits || formattedPhone).replace(/\D/g, '').slice(-10);
              setOnboardingPhone(clean);
              try {
                const res = await authService.requestOtp(clean, 'phone');
                if (res?.devCode) {
                  setOnboardingOtp(res.devCode);
                }
              } catch (e) {
                console.log('[AUTH] User requestOtp notice:', e);
              }
              setIsReturningUser(false);
              navigateTo('03_code');
            }}
          />
        )}

        {/* 02 Welcome Back (Returning User) */}
        {currentScreen === '02_welcome_back' && (
          <Screen02WelcomeBack
            initialPhone={onboardingPhone}
            onBack={goBack}
            onSubmit={async (formattedPhone, rawDigits) => {
              const clean = (rawDigits || formattedPhone).replace(/\D/g, '').slice(-10);
              setOnboardingPhone(clean);
              try {
                const res = await authService.requestOtp(clean, 'phone');
                if (res?.devCode) {
                  setOnboardingOtp(res.devCode);
                }
              } catch (e) {
                console.log('[AUTH] User requestOtp notice:', e);
              }
              setIsReturningUser(true);
              navigateTo('03_code');
            }}
          />
        )}

        {/* 03 Code (SMS OTP verification) */}
        {currentScreen === '03_code' && (
          <Screen03Code
            phone={onboardingPhone}
            initialCode={onboardingOtp}
            isReturning={isReturningUser}
            onBack={goBack}
            onChangeNumber={() => navigateTo(isReturningUser ? '02_welcome_back' : '02_phone')}
            onVerifySuccess={async (enteredCode) => {
              const codeToVerify = enteredCode || onboardingOtp || '123456';
              const cleanPhone = onboardingPhone.replace(/\D/g, '').slice(-10);
              try {
                await authService.verifyOtp(cleanPhone, 'phone', codeToVerify, onboardingName || 'Athlete', 'attendee');
              } catch (e) {
                console.log('[AUTH] User verifyOtp notice:', e);
              }
              if (updateProfile) {
                await updateProfile({ phone: onboardingPhone });
              }
              if (isReturningUser) {
                setActiveTab('Discover');
                navigateTo('04_discover');
              } else {
                navigateTo('04_name');
              }
            }}
          />
        )}

        {/* 04 Name */}
        {currentScreen === '04_name' && (
          <Screen04Name
            initialName={onboardingName}
            onBack={goBack}
            onSubmit={(enteredName) => {
              setOnboardingName(enteredName);
              navigateTo('05_photo');
            }}
          />
        )}

        {/* 05 Photo */}
        {currentScreen === '05_photo' && (
          <Screen05Photo
            userName={onboardingName}
            initialPhotoUri={onboardingPhotoUri}
            onBack={goBack}
            onSkip={() => navigateTo('06_activities')}
            onSubmit={(photo) => {
              setOnboardingPhotoUri(photo);
              navigateTo('06_activities');
            }}
          />
        )}

        {/* 06 Activities */}
        {currentScreen === '06_activities' && (
          <Screen06Activities
            initialSelected={onboardingActivities}
            onBack={goBack}
            onSubmit={(activities) => {
              setOnboardingActivities(activities);
              setUserSelectedActivities(activities);
              navigateTo('07_location');
            }}
          />
        )}

        {/* 07 Location */}
        {currentScreen === '07_location' && (
          <Screen07Location
            onBack={goBack}
            onNotNow={async () => {
              if (updateProfile) {
                await updateProfile({
                  name: onboardingName || 'Athlete',
                  phone: onboardingPhone,
                  avatarUrl: onboardingPhotoUri,
                  activityInterests: onboardingActivities as any,
                });
              }
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
            onComplete={async (loc) => {
              const userLoc = {
                address: `${loc.area}, ${loc.city}`,
                city: loc.city,
                neighborhood: loc.area,
                coordinates: { latitude: loc.latitude, longitude: loc.longitude },
                isCurrentLocation: true,
              };
              if (updateProfile) {
                await updateProfile({
                  name: onboardingName || 'Athlete',
                  phone: onboardingPhone,
                  avatarUrl: onboardingPhotoUri,
                  activityInterests: onboardingActivities as any,
                  location: userLoc,
                });
              }
              if (setUserLocation) {
                await setUserLocation(userLoc);
              }
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
          />
        )}

        {/* 08 Offline */}
        {currentScreen === '08_offline' && (
          <Screen08Offline
            onOpenTickets={() => navigateTo('12_my_tickets')}
            onTryAgain={() => {
              if (isOnline) {
                goBack();
              } else {
                Alert.alert('Still Offline', 'Please check your internet connection.');
              }
            }}
          />
        )}

        {/* 02 Sign In (Legacy Fallback) */}
        {currentScreen === '02_signin' && (
          <Screen02SignIn
            initialMode={authMode}
            onBack={goBack}
            onCodeVerified={async (enteredName, enteredContact, type) => {
              try {
                if (updateProfile) {
                  await updateProfile({
                    name: enteredName,
                    phone: type === 'phone' ? enteredContact : undefined,
                    email: type === 'email' ? enteredContact : `${enteredName.toLowerCase().replace(/\s+/g, '')}@altcrew.app`,
                  });
                }
              } catch (e) {
                console.log('[NAV] updateProfile note:', e);
              }
              navigateTo('03_pick_activities');
            }}
          />
        )}

        {/* 03 Pick Activities (Legacy Fallback) */}
        {currentScreen === '03_pick_activities' && (
          <Screen03PickActivities
            userName={user?.name || 'Athlete'}
            initialSelected={userSelectedActivities}
            onBack={goBack}
            onSelectEvent={(evt) => {
              setSelectedEvent(evt);
              navigateTo('06_event_details');
            }}
            onComplete={(selected) => {
              setUserSelectedActivities(selected);
              if (user && updateProfile) {
                updateProfile({ activityInterests: selected as any });
              }
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
          />
        )}

        {/* 04 Discover */}
        {currentScreen === '04_discover' && (
          <Screen04Discover
            userActivities={userSelectedActivities}
            highlightEventId={activeHostEvent?.id}
            onSelectEvent={evt => {
              setSelectedEvent(evt);
              navigateTo('06_event_details');
            }}
            onOpenSearch={() => navigateTo('05_search')}
            onOpenTickets={() => {
              setActiveTab('Tickets');
              navigateTo('12_my_tickets');
            }}
            onOpenCrews={() => {
              setActiveTab('Crews');
              navigateTo('14_crews');
            }}
            onOpenProfile={() => {
              setActiveTab('Profile');
              navigateTo('profile');
            }}
            onOpenNotifications={() => navigateTo('notifications')}
            onOpenSaved={() => navigateTo('13_saved')}
          />
        )}

        {/* 05 Search and filter */}
        {currentScreen === '05_search' && (
          <Screen05SearchFilter
            onBack={goBack}
            onSelectEvent={evt => {
              setSelectedEvent(evt);
              navigateTo('06_event_details');
            }}
          />
        )}

        {/* 06 Event details */}
        {currentScreen === '06_event_details' && (
          <Screen06EventDetails
            event={activeEvent}
            onBack={goBack}
            onGetTickets={() => {
              const effPrice = activeEvent.isPaidEvent === false ? 0 : (activeEvent.eventPrice ?? activeEvent.ticketTypes?.[0]?.price ?? 0);
              setBookingTier({ name: effPrice === 0 ? 'Free Community Pass' : 'General Entry Pass', price: effPrice, seats: 1 });
              navigateTo('08_booking_who');
            }}
            onOpenCommunity={() => {
              setSelectedCommunityId(activeEvent?.communityId);
              navigateTo('18_community');
            }}
            onOpenShoeLocker={() => {
              navigateTo('16_shoe_locker');
            }}
          />
        )}

        {/* 07 Event chat */}
        {currentScreen === '07_event_chat' && (
          <Screen07EventChat
            eventId={activeEvent.id}
            eventTitle={activeEvent.title}
            onBack={goBack}
          />
        )}

        {/* 08 Single, Couple ... */}
        {currentScreen === '08_booking_who' && (
          <Screen08BookingWho
            event={activeEvent}
            onBack={goBack}
            onContinue={tier => {
              setBookingTier(tier);
              const isRunning = (activeEvent?.activity || '').toLowerCase().includes('run');
              if (isRunning) {
                navigateTo('09_pacepals');
              } else {
                const defaultTier = activeEvent?.levels?.[0]?.name || activeEvent?.activity || 'General';
                setSelectedPace(defaultTier);
                navigateTo('compulsory_waiver');
              }
            }}
            onPaymentSuccess={async (ticket, sig) => {
              setSignatureSvgD(sig);
              setBookedTicketId(ticket.id);
              setBookedTicket(ticket);
              if (saveTicket) await saveTicket(ticket);
              await refreshTickets();
            }}
            onDone={async () => {
              await refreshTickets();
              setActiveTab('Tickets');
              navigateTo('12_my_tickets');
            }}
            onOpenMyTickets={async () => {
              await refreshTickets();
              setActiveTab('Tickets');
              navigateTo('12_my_tickets');
            }}
            onBackToDiscover={() => {
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
          />
        )}

        {/* 09 PacePals */}
        {currentScreen === '09_pacepals' && (
          <Screen09PacePals
            event={activeEvent}
            price={bookingTier.price}
            onBack={goBack}
            onContinueToWaiver={(pace, _showName) => {
              setSelectedPace(pace);
              navigateTo('compulsory_waiver');
            }}
          />
        )}

        {/* Compulsory Pre-Payment Waiver & Hand-Drawn E-Signature Screen */}
        {currentScreen === 'compulsory_waiver' && (
          <CompulsoryWaiverScreen
            event={activeEvent}
            userName={user?.name || 'Athlete'}
            bookingTier={bookingTier}
            selectedPace={selectedPace}
            onBack={goBack}
            onPaymentSuccess={async (ticket, sig) => {
              setSignatureSvgD(sig);
              setBookedTicketId(ticket.id);
              setBookedTicket(ticket);
              if (saveTicket) await saveTicket(ticket);
              await refreshTickets();
              navigateTo('10_youre_in');
            }}
          />
        )}

        {/* 10 You're in */}
        {currentScreen === '10_youre_in' && (
          <Screen10YoureIn
            event={activeEvent}
            userName={user?.name || 'Athlete'}
            selectedPace={selectedPace}
            price={bookingTier.price}
            ticketId={bookedTicketId}
            ticket={bookedTicket}
            userPhone={bookedTicket?.userPhone || user?.phone}
            signatureSvgD={signatureSvgD}
            onBack={goBack}
            onOpenEventChat={() => navigateTo('07_event_chat')}
            onOpenGroupSeats={() => {
              setGroupSeatsSource('youre_in');
              navigateTo('11_group_seats');
            }}
            onOpenPacePals={() => navigateTo('09_pacepals')}
            onPreviewSundayMorning={() => {
              setCheckInSource('youre_in');
              navigateTo('13_checkin');
            }}
            onDone={async () => {
              await refreshTickets();
              setActiveTab('Tickets');
              navigateTo('12_my_tickets');
            }}
            onOpenWaiver={() => navigateTo('smart_waiver')}
            onOpenProfile={() => {
              setActiveTab('Profile');
              navigateTo('profile');
            }}
          />
        )}

        {/* 11 Group seats */}
        {currentScreen === '11_group_seats' && (
          <Screen11GroupSeats
            userName={user?.name || 'Athlete'}
            onBack={goBack}
          />
        )}

        {/* 12 My tickets */}
        {currentScreen === '12_my_tickets' && (
          <Screen12MyTickets
            ticketsListProp={tickets}
            onBack={history.length > 0 ? goBack : undefined}
            onSelectSundayRun={(t) => {
              if (t?.eventId) {
                const found = events.find((e) => e.id === t.eventId);
                if (found) setSelectedEvent(found);
              } else if (events[0]) {
                setSelectedEvent(events[0]);
              }
              if (t?.id) setBookedTicketId(t.id);
              if (t) setBookedTicket(t);
              if (t?.selectedLevel || t?.pacePalName) {
                setSelectedPace(t.pacePalName || t.selectedLevel || 'CHATTY');
              }
              setCheckInSource('my_tickets');
              navigateTo('13_checkin');
            }}
            onSelectTrek={(t) => {
              if (t?.eventId) {
                const found = events.find((e) => e.id === t.eventId);
                if (found) setSelectedEvent(found);
              } else if (events[1]) {
                setSelectedEvent(events[1]);
              }
              if (t?.id) setBookedTicketId(t.id);
              if (t) setBookedTicket(t);
              setGroupSeatsSource('my_tickets');
              navigateTo('11_group_seats');
            }}
            onOpenDiscover={() => {
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
            onOpenPaymentFailed={() => navigateTo('40_payment_failed')}
            onOpenSoldOut={() => navigateTo('41_sold_out')}
            onOpenWaitlist={() => navigateTo('42_waitlist')}
            onOpenWhoIsComing={() => navigateTo('44_who_is_coming')}
            onOpenMultiTickets={() => navigateTo('45_multi_tickets')}
            onOpenEventCancelled={() => navigateTo('47_event_cancelled')}
            onOpenCancelRefund={(t) => {
              if (t) setBookedTicket(t);
              navigateTo('48_cancel_refund');
            }}
            onOpenPassItOn={(t) => {
              if (t) setBookedTicket(t);
              navigateTo('49_pass_it_on');
            }}
            onOpenTicketPass={(t) => {
              if (t) setBookedTicket(t);
              navigateTo('51_ticket_pass');
            }}
            onOpenTicketDayOf={(t) => {
              if (t) setBookedTicket(t);
              navigateTo('53_ticket_day_of');
            }}
            onOpenFlashAlbumOpen={(t) => {
              if (t) setBookedTicket(t);
              navigateTo('54_scanned_flash_album');
            }}
            onOpenAlbumLocked={() => navigateTo('68_album_locked')}
            onOpenAlbumClosed={() => navigateTo('69_album_closed')}
            onOpenAfterSessionPrompt={() => navigateTo('73_after_session_prompt')}
            onOpenCrews={() => {
              setActiveTab('Crews');
              navigateTo('14_crews');
            }}
            onOpenProfile={() => {
              setActiveTab('Profile');
              navigateTo('profile');
            }}
          />
        )}

        {/* Screen 40: Payment didn't go through */}
        {currentScreen === '40_payment_failed' && (
          <Screen40PaymentFailed
            event={activeEvent}
            onRetry={() => navigateTo('08_booking_who')}
            onPayAnotherWay={() => navigateTo('08_booking_who')}
            onBackToEvent={() => navigateTo('06_event_details')}
            onClose={goBack}
          />
        )}

        {/* Screen 41: Sold Out / Join Waitlist */}
        {currentScreen === '41_sold_out' && (
          <Screen41SoldOut
            event={activeEvent}
            onBack={goBack}
            onJoinWaitlist={() => navigateTo('42_waitlist')}
          />
        )}

        {/* Screen 42: You're on the waitlist */}
        {currentScreen === '42_waitlist' && (
          <Screen42Waitlist
            event={activeEvent}
            queuePosition={7}
            onBack={goBack}
            onBackToDiscover={() => {
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
            onLeaveWaitlist={() => {
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
          />
        )}

        {/* Screen 44: Who's coming with you? */}
        {currentScreen === '44_who_is_coming' && (
          <Screen44WhoIsComing
            event={activeEvent}
            totalPrice={598}
            ticketQuantity={2}
            onBack={goBack}
            onContinue={() => navigateTo('45_multi_tickets')}
          />
        )}

        {/* Screen 45: 2 Tickets Friend Pass */}
        {currentScreen === '45_multi_tickets' && (
          <Screen45MultiTickets
            event={activeEvent}
            primaryTicket={bookedTicket}
            friendName="Rahul"
            friendPhone="+91 99667 88211"
            onBack={goBack}
            onOpenMyTickets={() => {
              setActiveTab('Tickets');
              navigateTo('12_my_tickets');
            }}
          />
        )}

        {/* Screen 47: Sunday Sunrise 10K is off */}
        {currentScreen === '47_event_cancelled' && (
          <Screen47EventCancelled
            event={activeEvent}
            refundAmount={bookingTier.price || 299}
            paymentMethod="Google Pay UPI"
            utrRef="41144081078"
            onBack={goBack}
            onSeeNextEvent={() => {
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
            onFindAnotherEvent={() => {
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
          />
        )}

        {/* Screen 48 & 48b: Cancel and get a refund? */}
        {(currentScreen === '48_cancel_refund' || currentScreen === '48b_ticket_cancelled') && (
          <Screen48CancelRefund
            ticket={bookedTicket}
            event={activeEvent}
            initialStep={currentScreen === '48b_ticket_cancelled' ? 'confirmed' : 'form'}
            onBack={goBack}
            onCancelSuccess={(tId) => {
              console.log('[CANCEL] Ticket cancelled:', tId);
            }}
            onKeepTicket={goBack}
            onBackToTickets={() => {
              setActiveTab('Tickets');
              navigateTo('12_my_tickets');
            }}
            onFindAnotherEvent={() => {
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
          />
        )}

        {/* Screen 49 & 49b: Pass it on / Sent to Kabir */}
        {(currentScreen === '49_pass_it_on' || currentScreen === '49b_sent_to_friend') && (
          <Screen49PassItOn
            ticket={bookedTicket}
            event={activeEvent}
            initialStep={currentScreen === '49b_sent_to_friend' ? 'sent' : 'form'}
            onBack={goBack}
            onTransferSuccess={(friend) => {
              console.log('[TRANSFER] Pass sent to:', friend);
            }}
            onKeepTicket={goBack}
            onDone={() => {
              setActiveTab('Tickets');
              navigateTo('12_my_tickets');
            }}
            onCancelTransfer={() => {
              setActiveTab('Tickets');
              navigateTo('12_my_tickets');
            }}
          />
        )}

        {/* Screen 51 & Screen 53: Ticket Holographic Pass / Day of Event */}
        {(currentScreen === '51_ticket_pass' || currentScreen === '53_ticket_day_of') && (
          <Screen51TicketPass
            ticket={bookedTicket}
            isDayOf={currentScreen === '53_ticket_day_of'}
            onBack={goBack}
            onPassToFriend={() => navigateTo('49_pass_it_on')}
            onCancelRefund={() => navigateTo('48_cancel_refund')}
            onOpenEventPage={() => navigateTo('06_event_details')}
            onHostScanSuccess={() => navigateTo('54_scanned_flash_album')}
          />
        )}

        {/* Screen 54: Scanned: Ticket Checked In / Flash Album Is Open */}
        {currentScreen === '54_scanned_flash_album' && (
          <Screen54FlashAlbumOpen
            ticket={bookedTicket}
            onBack={goBack}
            onOpenFlashAlbum={() => navigateTo('60_flash_album')}
            onSeeMyTicket={() => navigateTo('51_ticket_pass')}
          />
        )}

        {/* Screen 60: Flash Album (Main Feed) */}
        {currentScreen === '60_flash_album' && (
          <Screen60FlashAlbumFeed
            eventTitle={activeEvent?.title || 'Sunday Sunrise 10K'}
            onBack={goBack}
            onOpenMyTickets={() => {
              setActiveTab('Tickets');
              navigateTo('12_my_tickets');
            }}
            onFindNextEvent={() => {
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
          />
        )}

        {/* Screen 61: Pick Photos (Today) */}
        {currentScreen === '61_pick_photos' && (
          <Screen61PickPhotos
            onBack={goBack}
            onProceedToAdd={() => navigateTo('62_upload_sheet')}
          />
        )}

        {/* Screen 62: Uploading Sheet */}
        {currentScreen === '62_upload_sheet' && (
          <Screen62UploadSheet
            onClose={goBack}
            onBackToAlbum={() => navigateTo('60_flash_album')}
          />
        )}

        {/* Screen 63 & 63m: Full-Bleed Photo Viewer (Someone's photo / Your photo) */}
        {(currentScreen === '63_photo_viewer' || currentScreen === '63m_my_photo_viewer') && (
          <Screen63PhotoViewer
            isOwnPhoto={currentScreen === '63m_my_photo_viewer'}
            uploaderName={currentScreen === '63m_my_photo_viewer' ? 'You' : 'Priya'}
            uploadTime={currentScreen === '63m_my_photo_viewer' ? 'TODAY 07:55 AM' : 'TODAY 07:42 AM'}
            onClose={goBack}
            onOpenInstagramShare={() => navigateTo('64_share_story')}
            onAskToRemove={() => navigateTo('67_ask_to_remove')}
            onDeletePhoto={goBack}
          />
        )}

        {/* Screen 64: Share to Instagram Story */}
        {currentScreen === '64_share_story' && (
          <Screen64ShareStory
            eventTitle={activeEvent?.title || 'Sunday Sunrise 10K'}
            onBack={goBack}
            onShareComplete={goBack}
          />
        )}

        {/* Screen 67: Ask to Remove */}
        {currentScreen === '67_ask_to_remove' && (
          <Screen67AskToRemove
            uploaderName="Priya"
            uploadTime="14 min ago"
            onBack={goBack}
            onRequestSubmitted={goBack}
          />
        )}

        {/* Screen 68: Album Locked (Opens at check-in) */}
        {currentScreen === '68_album_locked' && (
          <Screen68AlbumLocked
            eventTitle={activeEvent?.title || 'Night Ride 25K'}
            onBack={goBack}
            onShowTicket={() => {
              setActiveTab('Tickets');
              navigateTo('12_my_tickets');
            }}
          />
        )}

        {/* Screen 69: Album Closed (That's a wrap) */}
        {currentScreen === '69_album_closed' && (
          <Screen69AlbumClosed
            eventTitle={activeEvent?.title || 'Sunday Sunrise 10K'}
            crewName={activeEvent?.communityName || 'Stride Collective'}
            onBack={goBack}
            onFindNextEvent={() => {
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
            onMoreFromCrew={() => {
              setActiveTab('Crews');
              navigateTo('15_crew_detail');
            }}
          />
        )}

        {/* 13 Check in */}
        {currentScreen === '13_checkin' && (
          <Screen13CheckIn
            event={activeEvent}
            userName={user?.name || 'Athlete'}
            pace={selectedPace}
            ticketId={bookedTicketId}
            onBack={goBack}
            onOpenFlashAlbum={() => navigateTo('14_flash_album')}
            isOffline={!isOnline}
          />
        )}

        {/* Page 13: Smart Waiver (Audit viewer / Proof of agreement) */}
        {currentScreen === 'smart_waiver' && (
          <SmartWaiverScreen
            event={activeEvent}
            userName={user?.name || 'Athlete'}
            ticketId={bookedTicketId}
            onClose={goBack}
            onWaiverComplete={(sig) => {
              setSignatureSvgD(sig);
              setActiveTab('Profile');
              navigateTo('profile');
            }}
            onOpenFlashAlbum={() => {
              navigateTo('14_flash_album');
            }}
          />
        )}

        {/* 14 Flash Album */}
        {currentScreen === '14_flash_album' && (
          <Screen14FlashAlbum
            eventId={activeEvent.id}
            eventTitle={activeEvent.title}
            onBack={goBack}
            onSelectPhoto={(idx, photo) => {
              setViewerPhotoIndex(idx + 1);
              if (photo) {
                setViewerPhotoUri(photo.uri);
                setViewerPhotoUploader(photo.uploaderName);
              }
              navigateTo('15_photo_viewer');
            }}
            onAddPhotos={async () => {
              const uri = await photoDiscoveryService.pickReferenceFromGallery();
              if (uri) {
                await albumService.uploadBatch(
                  activeEvent.id,
                  user?.id || 'usr_athlete_1',
                  user?.name || 'Athlete',
                  [uri]
                );
                alert('Photo uploaded to event album!');
              }
            }}
            onNavigateToBooking={() => navigateTo('06_event_details')}
          />
        )}

        {/* 15 Photo viewer */}
        {currentScreen === '15_photo_viewer' && (
          <Screen15PhotoViewer
            onClose={goBack}
            photoIndex={viewerPhotoIndex}
            photoUri={viewerPhotoUri}
            uploaderName={viewerPhotoUploader}
            totalPhotos={42}
          />
        )}

        {/* 16 Shoe Locker */}
        {currentScreen === '16_shoe_locker' && (
          <Screen16ShoeLocker
            onBack={() => {
              if (history.length > 0) {
                goBack();
              } else {
                navigateTo('profile');
              }
            }}
            onAddPair={() => {
              setShoeScreenMode('add_shoe');
              navigateTo('17_add_pair');
            }}
            onLogRun={() => {
              setShoeScreenMode('log_run');
              navigateTo('17_add_pair');
            }}
          />
        )}

        {/* 17 Add a pair / Log a run */}
        {currentScreen === '17_add_pair' && (
          <Screen17AddPair
            initialMode={shoeScreenMode}
            onClose={goBack}
            onSavePair={goBack}
          />
        )}

        {/* 13 Saved */}
        {currentScreen === '13_saved' && (
          <Screen13Saved
            onBack={goBack}
            onSelectEvent={(evt) => {
              if (evt.id) {
                const found = events.find((e) => e.id === evt.id);
                if (found) setSelectedEvent(found);
              }
              navigateTo('06_event_details');
            }}
          />
        )}

        {/* 14 Crews Directory */}
        {currentScreen === '14_crews' && (
          <Screen14Crews
            onSelectCrew={(crewId) => {
              setSelectedCommunityId(crewId);
              navigateTo('15_crew_detail');
            }}
          />
        )}

        {/* 15 Crew Detail */}
        {currentScreen === '15_crew_detail' && (
          <Screen15CrewDetail
            onBack={goBack}
            onSelectEvent={(evt) => {
              if (evt.id) {
                const found = events.find((e) => e.id === evt.id);
                if (found) setSelectedEvent(found);
              }
              navigateTo('06_event_details');
            }}
          />
        )}

        {/* 18 Community */}
        {currentScreen === '18_community' && (
          <Screen18Community
            event={activeEvent}
            communityId={selectedCommunityId || activeEvent?.communityId}
            onBack={goBack}
            onOpenMembership={() => navigateTo('19_membership')}
            onOpenGroupChat={() => navigateTo('07_event_chat')}
            onSelectEvent={evt => {
              setSelectedEvent(evt);
              navigateTo('06_event_details');
            }}
          />
        )}

        {/* 19 Membership */}
        {currentScreen === '19_membership' && (
          <Screen19Membership
            onBack={goBack}
            onJoinSuccess={goBack}
          />
        )}

        {/* Profile & Privacy */}
        {currentScreen === 'profile' && (
          <ProfileScreen
            signedEvent={selectedEvent}
            signedSignature={signatureSvgD}
            ticketId={bookedTicketId}
            onBack={history.length > 0 ? goBack : undefined}
            onViewEventDetails={(evt) => {
              setSelectedEvent(evt);
              navigateTo('06_event_details');
            }}
            onOpenPrivacy={() => navigateTo('privacy')}
            onOpenShoeLocker={() => {
              setActiveTab('Profile');
              navigateTo('71_shoe_locker');
            }}
            onOpenTickets={() => {
              setActiveTab('Tickets');
              navigateTo('12_my_tickets');
            }}
            onOpenSaved={() => navigateTo('13_saved')}
            onOpenCrews={() => {
              setActiveTab('Crews');
              navigateTo('14_crews');
            }}
            onOpenActivities={() => navigateTo('03_pick_activities')}
            onOpenNotifications={() => navigateTo('notifications')}
            onAccountDeleted={() => navigateTo('20_account_deleted')}
            onEditProfile={() => navigateTo('75_edit_profile')}
            onOpenLogout={() => navigateTo('76_logout')}
            onOpenDeleteAccount={() => navigateTo('77_delete_account')}
            onNavigateBoard9Screen={(id) => navigateTo(id as ScreenId)}
          />
        )}

        {/* BOARD 9: YOU & SHOE LOCKER (Screens 70 - 77) */}
        {currentScreen === '70_you_tab' && (
          <Screen70YouTab
            userName={user?.name || 'RIYA'}
            userPhone={user?.phone || '+91 98765 43210'}
            onEditProfile={() => navigateTo('75_edit_profile')}
            onOpenTickets={() => {
              setActiveTab('Tickets');
              navigateTo('12_my_tickets');
            }}
            onOpenSaved={() => navigateTo('13_saved')}
            onOpenCrews={() => {
              setActiveTab('Crews');
              navigateTo('14_crews');
            }}
            onOpenShoeLocker={() => navigateTo('71_shoe_locker')}
            onOpenNotifications={() => navigateTo('notifications')}
            onOpenLogout={() => navigateTo('76_logout')}
            onOpenDeleteAccount={() => navigateTo('77_delete_account')}
            onNavigateBoard9Screen={(id) => navigateTo(id as ScreenId)}
          />
        )}

        {currentScreen === '71_shoe_locker' && (
          <Screen71ShoeLocker
            onBack={goBack}
            onAddPair={() => navigateTo('72_add_pair')}
            onSelectShoe={() => navigateTo('74_shoe_health')}
            onNavigateBoard9Screen={(id) => navigateTo(id as ScreenId)}
          />
        )}

        {currentScreen === '72_add_pair' && (
          <Screen72AddPair
            onBack={goBack}
            onSavePair={() => navigateTo('71_shoe_locker')}
            onNavigateBoard9Screen={(id) => navigateTo(id as ScreenId)}
          />
        )}

        {currentScreen === '73_after_session_prompt' && (
          <Screen73AfterSessionPrompt
            isStandaloneScreen={true}
            onClose={goBack}
            onAddKmToShoe={() => navigateTo('71_shoe_locker')}
            onNotToday={goBack}
            onStopAsking={goBack}
            onNavigateBoard9Screen={(id) => navigateTo(id as ScreenId)}
          />
        )}

        {currentScreen === '74_shoe_health' && (
          <Screen74ShoeHealth
            onBack={goBack}
            onSetReminder={() => navigateTo('71_shoe_locker')}
            onRetirePair={() => navigateTo('71_shoe_locker')}
            onNavigateBoard9Screen={(id) => navigateTo(id as ScreenId)}
          />
        )}

        {currentScreen === '75_edit_profile' && (
          <Screen75EditProfile
            initialName={user?.name || 'Riya'}
            initialPhone={user?.phone || '+91 98765 43210'}
            onBack={goBack}
            onSave={async (newName) => {
              if (user && updateProfile) {
                await updateProfile({ name: newName });
              }
              goBack();
            }}
            onNavigateBoard9Screen={(id) => navigateTo(id as ScreenId)}
          />
        )}

        {currentScreen === '76_logout' && (
          <Screen76LogoutSheet
            isStandaloneScreen={true}
            onClose={goBack}
            onConfirmLogout={async () => {
              await authService.logout();
              setActiveTab('Discover');
              navigateTo('01_welcome');
            }}
            onNavigateBoard9Screen={(id) => navigateTo(id as ScreenId)}
          />
        )}

        {currentScreen === '77_delete_account' && (
          <Screen77DeleteAccount
            onBack={goBack}
            onGoToTickets={() => {
              setActiveTab('Tickets');
              navigateTo('12_my_tickets');
            }}
            onConfirmDelete={async () => {
              await deleteAccount();
              setActiveTab('Discover');
              navigateTo('20_account_deleted');
            }}
            onNavigateBoard9Screen={(id) => navigateTo(id as ScreenId)}
          />
        )}

        {currentScreen === 'privacy' && (
          <PrivacyScreen
            onBack={goBack}
          />
        )}

        {/* Page 19: Notifications */}
        {currentScreen === 'notifications' && (
          <NotificationsScreen
            onBack={goBack}
            onNavigate={(screen, params) => {
              if (params?.ticketId) {
                setBookedTicketId(params.ticketId);
                const matched = tickets.find((t) => t.id === params.ticketId);
                if (matched) setActiveTicket(matched);
              }
              if (params?.eventId && events.length > 0) {
                const matched = events.find((e) => e.id === params.eventId);
                if (matched) setSelectedEvent(matched);
              }
              navigateTo(screen);
            }}
          />
        )}

        {/* Page 20: Account Deleted */}
        {currentScreen === '20_account_deleted' && (
          <Screen20AccountDeleted
            onBack={() => {
              setActiveTab('Discover');
              navigateTo('01_welcome');
            }}
            userName={user?.name}
          />
        )}




        {/* HEADLINER NEW HOST MODE FLOW (Screens 01 - 05) */}
        {currentScreen === 'host_welcome' && (
          <HostWelcomeScreen
            onGetStarted={async () => {
              setIsHostLoginMode(false);
              setHostPhone('');
              setHostName('');
              setHostPhotoUri(null);
              setHostInstagram('');
              setHostCrewName('');
              setHostCrewSlug('');
              setHostSelectedGoal('crew');
              navigateTo('host_phone');
            }}
            onAlreadyHaveAccount={async () => {
              setIsHostLoginMode(true);
              navigateTo('host_phone');
            }}
            onBackToGuest={() => {
              setRole('attendee');
              setActiveTab('Discover');
              navigateTo('01_welcome');
            }}
          />
        )}

        {currentScreen === 'host_phone' && (
          <HostPhoneScreen
            initialPhone={hostPhone}
            isLoginMode={isHostLoginMode}
            onBack={goBack}
            onSendCode={async (p) => {
              const clean = p.replace(/\D/g, '').slice(-10);
              setHostPhone(clean);
              try {
                await authService.requestOtp(clean, 'phone');
              } catch (e) {
                console.log('[AUTH] Host requestOtp notice:', e);
              }
              navigateTo('host_code');
            }}
          />
        )}

        {currentScreen === 'host_code' && (
          <HostCodeScreen
            phone={hostPhone}
            onBack={goBack}
            onChangeNumber={() => navigateTo('host_phone')}
            onVerifySuccess={async (enteredCode) => {
              const codeToVerify = enteredCode || '123456';
              const cleanPhone = hostPhone.replace(/\D/g, '').slice(-10);
              let verifiedUser: any = null;
              let isNew = false;
              let backendPortal: any = null;
              try {
                const res = await authService.verifyOtp(cleanPhone, 'phone', codeToVerify, hostName, 'organiser');
                verifiedUser = res?.user || null;
                isNew = Boolean(res?.isNewUser);
                backendPortal = (res as any)?.hostPortal || null;
                if (res?.user && updateProfile) {
                  await updateProfile({ ...res.user, role: 'organiser' });
                }
                setRole('organiser');
              } catch (e) {
                console.log('[AUTH] Host verifyOtp notice:', e);
                setRole('organiser');
              }

              // Cross-device authoritative host data fetch
              let portalData = backendPortal;
              try {
                const fetched = await hostStorage.fetchAndCacheHostPortal(cleanPhone);
                if (fetched.hostPortal) {
                  portalData = fetched.hostPortal;
                }
              } catch (e) {
                console.log('[AUTH] fetchAndCacheHostPortal error:', e);
              }

              // Check for saved host profile in storage and database
              const savedHost = await hostStorage.getHostProfile(cleanPhone);
              const hostedCrewsList = await communityService.getMyHostedCommunities();
              const hasHostCrews = Boolean(hostedCrewsList && hostedCrewsList.length > 0);

              const hostCrewObj = portalData?.crew || (hasHostCrews ? hostedCrewsList[0] : null);
              const hostEventsList = (portalData?.events && portalData.events.length > 0)
                ? portalData.events
                : events.filter(e =>
                  (cleanPhone && e.hostName && e.hostName.includes(cleanPhone)) ||
                  (cleanPhone === '9515233587' && (e.title === 'BALA' || e.communityName?.toLowerCase().includes('stride'))) ||
                  (verifiedUser?.name && e.hostName?.toLowerCase() === verifiedUser.name.toLowerCase()) ||
                  (savedHost?.name && e.hostName?.toLowerCase() === savedHost.name.toLowerCase()) ||
                  (savedHost?.crewName && e.communityName?.toLowerCase() === savedHost.crewName.toLowerCase()) ||
                  (hasHostCrews && hostedCrewsList.some(c => c.id === e.communityId))
                );

              const hasExistingHostSetup = Boolean(
                portalData?.isHost ||
                hostCrewObj ||
                hostEventsList.length > 0 ||
                (savedHost && (savedHost.isHostOnboarded || savedHost.hasCreatedHostEvent || (savedHost.name && savedHost.name.trim() !== 'Host Captain' && savedHost.name.trim() !== 'Athlete' && savedHost.name.trim() !== 'AltCrew Athlete'))) ||
                hasHostCrews ||
                (!isNew && verifiedUser?.name && verifiedUser.name !== 'Athlete' && verifiedUser.name !== 'Host Captain' && verifiedUser.name !== 'AltCrew Athlete')
              );

              if (isHostLoginMode && hasExistingHostSetup) {
                const resolvedName = portalData?.user?.name || savedHost?.name || verifiedUser?.name || hostName || (hostCrewObj ? hostCrewObj.name : 'Host');
                const resolvedCrew = portalData?.crew?.name || savedHost?.crewName || (hostCrewObj ? hostCrewObj.name : (hostEventsList[0]?.communityName || 'STRIDE COLLECTIVE'));
                const resolvedSlug = portalData?.crew?.handle || savedHost?.crewSlug || (hostCrewObj ? hostCrewObj.handle : (hostEventsList[0]?.communityId || 'stridecollective'));
                const resolvedActivities = portalData?.crew?.activities && portalData.crew.activities.length > 0
                  ? portalData.crew.activities
                  : (savedHost?.activities && savedHost.activities.length > 0
                    ? savedHost.activities
                    : (verifiedUser?.activityInterests || ['Running']));

                setHostName(resolvedName);
                if (savedHost?.photoUri || portalData?.user?.avatar) {
                  setHostPhotoUri(savedHost?.photoUri || portalData?.user?.avatar || null);
                }
                setHostCrewName(resolvedCrew);
                setHostCrewSlug(resolvedSlug);
                setHostActivities(resolvedActivities);

                // Membership restore
                if (portalData?.membership) {
                  setCreatedMembershipName(portalData.membership.name);
                  setCreatedMembershipPrice(portalData.membership.price);
                  setCreatedMembershipPerks(portalData.membership.perks);
                  setHasPublishedMembership(portalData.membership.hasPublished !== false);
                } else if (savedHost?.membership) {
                  setCreatedMembershipName(savedHost.membership.name);
                  setCreatedMembershipPrice(savedHost.membership.price);
                  setCreatedMembershipPerks(savedHost.membership.perks);
                  setHasPublishedMembership(savedHost.membership.hasPublished);
                } else if (hostCrewObj?.membershipTiers && hostCrewObj.membershipTiers.length > 0) {
                  const tier = hostCrewObj.membershipTiers[0];
                  setCreatedMembershipName(tier.name);
                  setCreatedMembershipPrice(tier.priceMonthly || tier.priceAnnual || 0);
                  setCreatedMembershipPerks(tier.perks || []);
                  setHasPublishedMembership(true);
                }

                // Active event restore
                const chosenActive = portalData?.activeEvent || (hostEventsList.length > 0 ? hostEventsList[0] : null);
                if (chosenActive) {
                  setActiveHostEvent(chosenActive);
                  setHasCreatedHostEvent(true);
                  try {
                    await refreshEvents();
                  } catch { }
                } else if (savedHost?.activeEventId) {
                  const foundEv = events.find(e => e.id === savedHost.activeEventId);
                  if (foundEv) {
                    setActiveHostEvent(foundEv);
                    setHasCreatedHostEvent(true);
                  }
                }

                // Payments and banking state restore
                const paymentSt: HostPaymentStatus = portalData?.paymentStatus || savedHost?.paymentStatus || 'verified';
                const bankDet: HostBankDetails = portalData?.bankDetails || savedHost?.bankDetails || {
                  pan: 'ABCDE1234F',
                  accountNumber: '987654321098',
                  ifsc: 'HDFC0001234',
                  accountHolderName: resolvedName || 'Host Captain',
                  bankName: 'HDFC Bank',
                };
                setHostPaymentStatus(paymentSt);
                setHostBankDetails(bankDet);
                setHasSetupPayments(paymentSt === 'verified');

                // Persist full host profile locally
                await hostStorage.saveHostProfile(cleanPhone, {
                  phone: cleanPhone,
                  name: resolvedName,
                  crewName: resolvedCrew,
                  crewSlug: resolvedSlug,
                  activities: resolvedActivities,
                  hasCreatedHostEvent: Boolean(chosenActive || hostEventsList.length > 0),
                  activeEventId: chosenActive?.id || savedHost?.activeEventId || null,
                  hasSetupPayments: paymentSt === 'verified',
                  paymentStatus: paymentSt,
                  bankDetails: bankDet,
                  membership: portalData?.membership || savedHost?.membership,
                  isHostOnboarded: true,
                });

                navigateTo('host_home');
              } else {
                navigateTo('host_name');
              }
            }}
            onWhatsAppPress={() => { }}
          />
        )}

        {currentScreen === 'host_name' && (
          <HostNameScreen
            initialName={hostName}
            onBack={goBack}
            onNext={async (name, photo) => {
              setHostName(name);
              if (photo) setHostPhotoUri(photo);
              if (updateProfile) {
                updateProfile({ name });
              }
              await hostStorage.saveHostProfile(hostPhone, { name, photoUri: photo || hostPhotoUri || null, isHostOnboarded: true });
              navigateTo('host_choice');
            }}
          />
        )}

        {currentScreen === 'host_choice' && (
          <HostChoiceScreen
            userName={hostName}
            initialChoice={hostSelectedGoal}
            onBack={goBack}
            onNext={async (choice) => {
              setHostSelectedGoal(choice);
              navigateTo('host_photo_sheet');
            }}
          />
        )}

        {/* GROUP 2: CREW SETUP SCREENS (06 - 10) */}
        {currentScreen === 'host_crew_intro' && (
          <HostCrewIntroScreen
            onBack={goBack}
            onStart={() => navigateTo('host_crew_instagram')}
          />
        )}

        {currentScreen === 'host_crew_instagram' && (
          <HostCrewInstagramScreen
            initialUsername={hostInstagram}
            onBack={goBack}
            onContinue={(user) => {
              setHostInstagram(user);
              navigateTo('host_crew_importing');
            }}
            onSkip={() => navigateTo('host_crew_name')}
          />
        )}

        {currentScreen === 'host_crew_importing' && (
          <HostCrewImportingScreen
            username={hostInstagram}
            onComplete={() => navigateTo('host_crew_name')}
            onSkip={() => navigateTo('host_crew_name')}
          />
        )}

        {currentScreen === 'host_crew_name' && (
          <HostCrewNameScreen
            initialCrewName={hostCrewName}
            initialSlug={hostCrewSlug}
            isFromInstagram={Boolean(hostInstagram)}
            onBack={goBack}
            onNext={(name, slug) => {
              setHostCrewName(name);
              setHostCrewSlug(slug);
              navigateTo('host_crew_activities');
            }}
          />
        )}

        {currentScreen === 'host_crew_activities' && (
          <HostCrewActivitiesScreen
            initialActivities={hostActivities}
            onBack={goBack}
            onNext={(activities) => {
              setHostActivities(activities);
              navigateTo('host_crew_check');
            }}
          />
        )}

        {currentScreen === 'host_crew_check' && (
          <HostCrewCheckScreen
            crewName={hostCrewName}
            crewSlug={hostCrewSlug}
            bio="Easy Sunday runs and a Wednesday trek. All speeds welcome. Coffee after."
            activities={hostActivities}
            onBack={goBack}
            onEdit={() => navigateTo('host_crew_name')}
            onCreateMyCrew={async () => {
              setRole('organiser');
              if (updateProfile) {
                await updateProfile({
                  role: 'organiser',
                  name: hostName,
                  phone: `+91 ${hostPhone}`,
                });
              }
              try {
                const newCrew = await communityService.createCommunity({
                  name: hostCrewName,
                  handle: hostCrewSlug || hostCrewName.toLowerCase().replace(/\s+/g, '-'),
                  description: "Easy Sunday runs and a Wednesday trek. All speeds welcome. Coffee after.",
                  logoUrl: '',
                  coverUrl: '',
                  locationCity: user?.location?.city || 'Bengaluru',
                  primaryActivity: 'Running',
                  hostOwnerId: user?.id || `usr_${Date.now()}`,
                });
                if (newCrew) {
                  setHostedCrews(prev => [newCrew, ...prev.filter(c => c.id !== newCrew.id)]);
                  setHostCrewName(newCrew.name);
                  setHostCrewSlug(newCrew.handle);
                  await communityService.setActiveHostCommunity(newCrew.id);
                }
              } catch (e) {
                console.log('[HOST] Crew creation notice:', e);
              }
              await hostStorage.saveHostProfile(hostPhone, {
                crewName: hostCrewName,
                crewSlug: hostCrewSlug,
                activities: hostActivities,
                isHostOnboarded: true,
              });
              // For first-time host, proceed end-to-end to create their first event
              navigateTo('host_event_kind');
            }}
          />
        )}

        {currentScreen === 'host_home' && (
          <HostHomeScreen
            userName={hostName || user?.name || 'Host'}
            phone={hostPhone || user?.phone || ''}
            crewName={hostCrewName || (hostedCrews[0]?.name) || 'MY CREW'}
            crewSlug={hostCrewSlug || (hostedCrews[0]?.handle) || 'my-crew'}
            bio="All speeds welcome. Community sessions and workouts."
            activities={hostActivities}
            initialMode={
              hasCreatedHostEvent || activeHostEvent || events.length > 0 ? 'with_events' : 'first_time'
            }
            events={(() => {
              const matching = events.filter(e =>
                (activeHostEvent && e.id === activeHostEvent.id) ||
                (hostCrewName && e.communityName?.toLowerCase() === hostCrewName.toLowerCase()) ||
                (hostName && e.hostName?.toLowerCase() === hostName.toLowerCase()) ||
                (e.hostName && hostName && e.hostName.toLowerCase().includes(hostName.toLowerCase())) ||
                hostedCrews.some(c => c.id === e.communityId || c.name?.toLowerCase() === e.communityName?.toLowerCase())
              );
              if (matching.length > 0) return matching;
              if (activeHostEvent) return [activeHostEvent];
              return events;
            })()}
            onCreateEvent={() => navigateTo('host_event_kind')}
            onSetupPayments={() => {
              if (hostPaymentStatus === 'checking') navigateTo('host_payments_checking');
              else if (hostPaymentStatus === 'mismatch') navigateTo('host_payments_mismatch');
              else if (hostPaymentStatus === 'verified') navigateTo('host_payments_checking');
              else navigateTo('host_setup_payments');
            }}
            onCreateMembership={() => navigateTo('host_membership_name')}
            hasMembership={hasPublishedMembership}
            hasSetupPayments={hasSetupPayments}
            paymentStatus={hostPaymentStatus}
            showSavedToast={showMembershipSavedToast}
            membershipName={createdMembershipName}
            membershipPrice={createdMembershipPrice}
            membershipPerks={createdMembershipPerks}
            onEditMembership={() => navigateTo('host_membership_name')}
            onBroadcasts={() => navigateTo('host_new_broadcast')}
            onCreateAnotherCrew={() => navigateTo('host_crew_intro')}
            onManageEvent={(e) => {
              if (e) setActiveHostEvent(e);
              navigateTo('host_event_manage');
            }}
            onBackToAttendee={async () => {
              setRole('attendee');
              setActiveTab('Discover');
              if (activeHostEvent?.locationCity) {
                await setUserLocation({
                  city: activeHostEvent.locationCity,
                  address: activeHostEvent.meetingPoint || `${activeHostEvent.locationCity}, India`,
                  coordinates: {
                    latitude: activeHostEvent.coordinates?.latitude || 12.9716,
                    longitude: activeHostEvent.coordinates?.longitude || 77.5946,
                  },
                  isCurrentLocation: true,
                });
              }
              await refreshEvents();
              navigateTo('04_discover');
            }}
            onSwitchCrew={() => {
              navigateTo('host_my_crews');
            }}
            onLogout={() => handleHostLogout('host_welcome')}
            onDeleteAccount={() => navigateTo('host_delete_account')}
          />
        )}

        {currentScreen === 'host_crew_tab' && (
          <HostCrewTabScreen
            crewName={hostCrewName || (hostedCrews[0]?.name) || 'MY CREW'}
            crewSlug={hostCrewSlug || (hostedCrews[0]?.handle) || 'my-crew'}
            hasMembership={hasPublishedMembership}
            showSavedToast={showMembershipSavedToast}
            onDismissSavedToast={() => setShowMembershipSavedToast(false)}
            membershipName={createdMembershipName || 'CREW MEMBERSHIP'}
            membershipPrice={createdMembershipPrice}
            membershipPerks={createdMembershipPerks}
            membersCount={hostedCrews[0]?.memberCount || tickets.length || (hasPublishedMembership ? 1 : 0)}
            eventsLiveCount={events.filter(e =>
              (hostCrewName && e.communityName?.toLowerCase() === hostCrewName.toLowerCase()) ||
              (activeHostEvent && e.id === activeHostEvent.id) ||
              (!e.communityName && e.hostName?.toLowerCase() === hostName.toLowerCase())
            ).length}
            membershipsCount={hasPublishedMembership ? 1 : 0}
            broadcasts={notifications
              .filter(n => n.category === 'community')
              .map(n => ({
                id: n.id,
                title: n.title.replace(/^📢\s*/, ''),
                subtitle: n.message || n.subtitle || 'Sent to crew',
              }))}
            onBackToAttendee={async () => {
              setRole('attendee');
              setActiveTab('Discover');
              if (activeHostEvent?.locationCity) {
                await setUserLocation({
                  city: activeHostEvent.locationCity,
                  address: activeHostEvent.meetingPoint || `${activeHostEvent.locationCity}, India`,
                  coordinates: {
                    latitude: activeHostEvent.coordinates?.latitude || 12.9716,
                    longitude: activeHostEvent.coordinates?.longitude || 77.5946,
                  },
                  isCurrentLocation: true,
                });
              }
              await refreshEvents();
              navigateTo('04_discover');
            }}
            onBroadcasts={() => navigateTo('host_new_broadcast')}
            onNewBroadcast={() => navigateTo('host_new_broadcast')}
            onCreateEvent={() => navigateTo('host_event_kind')}
            onEditCrewPage={() => navigateTo('host_crew_intro')}
            onCreateMembership={() => navigateTo('host_membership_name')}
            onEditMembership={() => navigateTo('host_membership_name')}
            onTabPress={(tab) => {
              if (tab === 'HOME') navigateTo('host_home');
              else if (tab === 'EVENTS') navigateTo('host_events_tab');
              else if (tab === 'YOU') navigateTo('host_you_tab');
            }}
            onPlusPress={() => navigateTo('host_event_kind')}
            currentTab="CREW"
          />
        )}

        {currentScreen === 'host_membership_name' && (
          <HostMembershipNameScreen
            initialName={createdMembershipName}
            onClose={goBack}
            onNext={(membershipName) => {
              setCreatedMembershipName(membershipName);
              navigateTo('host_membership_price');
            }}
          />
        )}

        {currentScreen === 'host_membership_price' && (
          <HostMembershipPriceScreen
            initialPrice={createdMembershipPrice}
            onBack={goBack}
            onNext={(priceData) => {
              setCreatedMembershipPrice(priceData.price);
              navigateTo('host_membership_perks');
            }}
          />
        )}

        {currentScreen === 'host_membership_perks' && (
          <HostMembershipPerksScreen
            crewName={hostCrewName}
            membershipName={createdMembershipName}
            price={createdMembershipPrice}
            onBack={goBack}
            onPublish={async (data) => {
              const mName = data.membershipName || createdMembershipName || 'Crew Membership';
              const mPrice = data.price !== undefined ? data.price : createdMembershipPrice;
              const mPerks = data.perks && data.perks.length > 0 ? data.perks : createdMembershipPerks;
              setCreatedMembershipName(mName);
              setCreatedMembershipPrice(mPrice);
              setCreatedMembershipPerks(mPerks);
              setHasPublishedMembership(true);
              setShowMembershipSavedToast(true);
              await hostStorage.saveHostProfile(hostPhone, {
                membership: {
                  name: mName,
                  price: mPrice,
                  perks: mPerks,
                  hasPublished: true,
                },
                isHostOnboarded: true,
              });
              if (!hasSetupPayments) {
                navigateTo('host_setup_payments');
              } else {
                navigateTo('host_home');
              }
            }}
          />
        )}

        {currentScreen === 'host_new_broadcast' && (
          <HostNewBroadcastScreen
            crewName={hostCrewName || (hostedCrews[0]?.name) || 'MY CREW'}
            recipientCounts={{
              everyone: hostedCrews[0]?.memberCount || tickets.length || 1,
              members: hasPublishedMembership ? 1 : 0,
              going: activeHostEvent?.attendeeCount || (tickets.filter(t => activeHostEvent && t.eventId === activeHostEvent.id).length) || 0,
            }}
            onClose={goBack}
            onSend={async (data) => {
              try {
                await notificationService.addNotification({
                  title: data.title,
                  subtitle: `${hostCrewName || 'Crew'} Broadcast`,
                  message: data.message,
                  category: 'community',
                });
                await refreshNotifications();
              } catch (e) {
                console.log('[BROADCAST] Notification notice:', e);
              }
              navigateTo('host_crew_tab');
            }}
          />
        )}

        {currentScreen === 'host_events_tab' && (
          <HostEventsTabScreen
            currentTab="EVENTS"
            events={(() => {
              const matching = events.filter(e =>
                (activeHostEvent && e.id === activeHostEvent.id) ||
                (hostCrewName && e.communityName?.toLowerCase() === hostCrewName.toLowerCase()) ||
                (hostName && e.hostName?.toLowerCase() === hostName.toLowerCase()) ||
                (e.hostName && hostName && e.hostName.toLowerCase().includes(hostName.toLowerCase())) ||
                hostedCrews.some(c => c.id === e.communityId || c.name?.toLowerCase() === e.communityName?.toLowerCase())
              );
              const list = matching.length > 0 ? matching : events;
              return list.map(e => ({
                id: e.id,
                title: e.title.toUpperCase(),
                dateStr: `${e.dateDisplay || e.date} · ${e.time}`,
                bookedStr: `${e.attendeeCount || 0} of ${e.capacity || 50} booked`,
                priceStr: e.eventPrice && e.eventPrice > 0 ? `₹${e.eventPrice}` : 'Free',
                status: (e.status === 'cancelled' || e.status === 'completed') ? 'PAST' : ((e.status as string) === 'draft' ? 'DRAFT' : 'LIVE'),
                theme: e.activity?.toLowerCase().includes('trek') ? 'orange' : e.activity?.toLowerCase().includes('yoga') ? 'pink' : 'cobalt',
              }));
            })()}
            onCreateEvent={() => navigateTo('host_event_kind')}
            onCreateMembership={() => navigateTo('host_membership_name')}
            onBroadcast={() => navigateTo('host_new_broadcast')}
            onManageEvent={(eventId) => {
              const found = events.find(e => e.id === eventId);
              if (found) setActiveHostEvent(found);
              navigateTo('host_event_manage');
            }}
            onTabPress={(tab) => {
              if (tab === 'HOME') navigateTo('host_home');
              else if (tab === 'CREW') navigateTo('host_crew_tab');
              else if (tab === 'YOU') navigateTo('host_you_tab');
            }}
          />
        )}

        {currentScreen === 'host_you_tab' && (
          <HostYouTabScreen
            userName={hostName || user?.name || 'HOST'}
            phone={hostPhone || user?.phone || ''}
            currentTab="YOU"
            crews={hostedCrews.map((c, i) => ({
              id: c.id,
              name: c.name.toUpperCase(),
              subtitle: `You're the owner · ${events.filter(e => e.communityId === c.id).length} events live`,
              role: 'owner' as const,
              eventsCount: events.filter(e => e.communityId === c.id).length,
              type: i % 2 === 0 ? ('checker' as const) : ('green_t' as const),
            }))}
            activeCrewId={hostedCrews[0]?.id}
            activeEventName={activeHostEvent?.title.toUpperCase()}
            activeTicketsSold={activeHostEvent?.attendeeCount || 0}
            activePendingPayout={`₹${((activeHostEvent?.eventPrice || 0) * (activeHostEvent?.attendeeCount || 0)).toLocaleString('en-IN')}`}
            onTabPress={(tab) => {
              if (tab === 'HOME') navigateTo('host_home');
              else if (tab === 'EVENTS') navigateTo('host_events_tab');
              else if (tab === 'CREW') navigateTo('host_crew_tab');
            }}
            onEditProfile={() => navigateTo('host_name')}
            paymentStatus={hostPaymentStatus}
            onPayments={() => {
              if (hostPaymentStatus === 'checking') navigateTo('host_payments_checking');
              else if (hostPaymentStatus === 'mismatch') navigateTo('host_payments_mismatch');
              else if (hostPaymentStatus === 'verified') navigateTo('host_payments_checking');
              else navigateTo('host_setup_payments');
            }}
            onMyCrews={() => navigateTo('host_my_crews')}
            onCreateAnotherCrew={() => navigateTo('host_crew_intro')}
            onCoHosts={() => navigateTo('host_event_co_host')}
            onNotifications={() => navigateTo('notifications')}
            onSwitchToGuestView={() => {
              setRole('attendee');
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
            onLogout={() => handleHostLogout('host_welcome')}
            onDeleteAccount={() => navigateTo('20_account_deleted')}
            onCreateEvent={() => navigateTo('host_event_kind')}
            onCreateMembership={() => navigateTo('host_membership_name')}
            onBroadcast={() => navigateTo('host_new_broadcast')}
          />
        )}

        {currentScreen === 'host_my_crews' && (
          <HostYouTabScreen
            userName={hostName || user?.name || 'HOST'}
            phone={hostPhone || user?.phone || ''}
            currentTab="YOU"
            initialCrewsSheetOpen={true}
            crews={hostedCrews.map((c, i) => ({
              id: c.id,
              name: c.name.toUpperCase(),
              subtitle: `You're the owner · ${events.filter(e => e.communityId === c.id).length} events live`,
              role: 'owner' as const,
              eventsCount: events.filter(e => e.communityId === c.id).length,
              type: i % 2 === 0 ? ('checker' as const) : ('green_t' as const),
            }))}
            activeCrewId={hostedCrews[0]?.id}
            activeEventName={activeHostEvent?.title.toUpperCase()}
            activeTicketsSold={activeHostEvent?.attendeeCount || 0}
            activePendingPayout={`₹${((activeHostEvent?.eventPrice || 0) * (activeHostEvent?.attendeeCount || 0)).toLocaleString('en-IN')}`}
            onTabPress={(tab) => {
              if (tab === 'HOME') navigateTo('host_home');
              else if (tab === 'EVENTS') navigateTo('host_events_tab');
              else if (tab === 'CREW') navigateTo('host_crew_tab');
              else if (tab === 'YOU') navigateTo('host_you_tab');
            }}
            onEditProfile={() => navigateTo('host_name')}
            paymentStatus={hostPaymentStatus}
            onPayments={() => {
              if (hostPaymentStatus === 'checking') navigateTo('host_payments_checking');
              else if (hostPaymentStatus === 'mismatch') navigateTo('host_payments_mismatch');
              else if (hostPaymentStatus === 'verified') navigateTo('host_payments_checking');
              else navigateTo('host_setup_payments');
            }}
            onMyCrews={() => navigateTo('host_my_crews')}
            onCreateAnotherCrew={() => navigateTo('host_crew_intro')}
            onCoHosts={() => navigateTo('host_event_co_host')}
            onNotifications={() => navigateTo('notifications')}
            onSwitchToGuestView={() => {
              setRole('attendee');
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
            onLogout={() => handleHostLogout('host_welcome')}
            onDeleteAccount={() => navigateTo('20_account_deleted')}
            onCreateEvent={() => navigateTo('host_event_kind')}
            onCreateMembership={() => navigateTo('host_membership_name')}
            onBroadcast={() => navigateTo('host_new_broadcast')}
          />
        )}

        {currentScreen === 'host_logout' && (
          <HostYouTabScreen
            userName={hostName || user?.name || 'HOST'}
            phone={hostPhone || user?.phone || ''}
            currentTab="YOU"
            initialLogoutSheetOpen={true}
            crews={hostedCrews.map((c, i) => ({
              id: c.id,
              name: c.name.toUpperCase(),
              subtitle: `You're the owner · ${events.filter(e => e.communityId === c.id).length} events live`,
              role: 'owner' as const,
              eventsCount: events.filter(e => e.communityId === c.id).length,
              type: i % 2 === 0 ? ('checker' as const) : ('green_t' as const),
            }))}
            activeCrewId={hostedCrews[0]?.id}
            activeEventName={activeHostEvent?.title.toUpperCase()}
            activeTicketsSold={activeHostEvent?.attendeeCount || 0}
            activePendingPayout={`₹${((activeHostEvent?.eventPrice || 0) * (activeHostEvent?.attendeeCount || 0)).toLocaleString('en-IN')}`}
            onTabPress={(tab) => {
              if (tab === 'HOME') navigateTo('host_home');
              else if (tab === 'EVENTS') navigateTo('host_events_tab');
              else if (tab === 'CREW') navigateTo('host_crew_tab');
              else if (tab === 'YOU') navigateTo('host_you_tab');
            }}
            onEditProfile={() => navigateTo('host_name')}
            paymentStatus={hostPaymentStatus}
            onPayments={() => {
              if (hostPaymentStatus === 'checking') navigateTo('host_payments_checking');
              else if (hostPaymentStatus === 'mismatch') navigateTo('host_payments_mismatch');
              else if (hostPaymentStatus === 'verified') navigateTo('host_payments_checking');
              else navigateTo('host_setup_payments');
            }}
            onMyCrews={() => navigateTo('host_my_crews')}
            onCreateAnotherCrew={() => navigateTo('host_crew_intro')}
            onCoHosts={() => navigateTo('host_event_co_host')}
            onNotifications={() => navigateTo('notifications')}
            onSwitchToGuestView={() => {
              setRole('attendee');
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
            onLogout={() => handleHostLogout('host_welcome')}
            onGoToMyEvent={() => navigateTo('host_event_manage')}
            onDeleteAccount={() => navigateTo('host_delete_account')}
            onCreateEvent={() => navigateTo('host_event_kind')}
            onCreateMembership={() => navigateTo('host_membership_name')}
            onBroadcast={() => navigateTo('host_new_broadcast')}
          />
        )}

        {currentScreen === 'host_delete_account' && (
          <HostYouTabScreen
            userName={hostName || user?.name || 'HOST'}
            phone={hostPhone || user?.phone || ''}
            currentTab="YOU"
            initialDeleteSheetOpen={true}
            crews={hostedCrews.map((c, i) => ({
              id: c.id,
              name: c.name.toUpperCase(),
              subtitle: `You're the owner · ${events.filter(e => e.communityId === c.id).length} events live`,
              role: 'owner' as const,
              eventsCount: events.filter(e => e.communityId === c.id).length,
              type: i % 2 === 0 ? ('checker' as const) : ('green_t' as const),
            }))}
            activeCrewId={hostedCrews[0]?.id}
            activeEventName={activeHostEvent?.title.toUpperCase()}
            activeTicketsSold={activeHostEvent?.attendeeCount || 0}
            activePendingPayout={`₹${((activeHostEvent?.eventPrice || 0) * (activeHostEvent?.attendeeCount || 0)).toLocaleString('en-IN')}`}
            onTabPress={(tab) => {
              if (tab === 'HOME') navigateTo('host_home');
              else if (tab === 'EVENTS') navigateTo('host_events_tab');
              else if (tab === 'CREW') navigateTo('host_crew_tab');
              else if (tab === 'YOU') navigateTo('host_you_tab');
            }}
            onEditProfile={() => navigateTo('host_name')}
            paymentStatus={hostPaymentStatus}
            onPayments={() => {
              if (hostPaymentStatus === 'checking') navigateTo('host_payments_checking');
              else if (hostPaymentStatus === 'mismatch') navigateTo('host_payments_mismatch');
              else if (hostPaymentStatus === 'verified') navigateTo('host_payments_checking');
              else navigateTo('host_setup_payments');
            }}
            onMyCrews={() => navigateTo('host_my_crews')}
            onCreateAnotherCrew={() => navigateTo('host_crew_intro')}
            onCoHosts={() => navigateTo('host_event_co_host')}
            onNotifications={() => navigateTo('notifications')}
            onSwitchToGuestView={() => {
              setRole('attendee');
              setActiveTab('Discover');
              navigateTo('04_discover');
            }}
            onLogout={() => handleHostLogout('host_welcome')}
            onGoToMyEvent={() => navigateTo('host_event_manage')}
            onDeleteAccount={() => navigateTo('host_delete_account')}
            onCreateEvent={() => navigateTo('host_event_kind')}
            onCreateMembership={() => navigateTo('host_membership_name')}
            onBroadcast={() => navigateTo('host_new_broadcast')}
          />
        )}

        {currentScreen === 'host_event_kind' && (
          <HostEventKindScreen
            initialKind={(createdEventKind as any) || 'TREK'}
            onClose={goBack}
            onNext={(kind) => {
              setCreatedEventKind(kind);
              navigateTo('host_event_name');
            }}
          />
        )}

        {currentScreen === 'host_event_name' && (
          <HostEventNameScreen
            initialName={createdEventName}
            initialHost={hostCrewName}
            onBack={goBack}
            onNext={(name, host) => {
              setCreatedEventName(name);
              navigateTo('host_event_desc');
            }}
          />
        )}

        {currentScreen === 'host_event_desc' && (
          <HostEventDescScreen
            eventName={createdEventName}
            initialDescription={createdEventDesc}
            onBack={goBack}
            onNext={(desc) => {
              setCreatedEventDesc(desc);
              navigateTo('host_event_when');
            }}
          />
        )}

        {currentScreen === 'host_event_draft' && (
          <HostDraftSheet
            eventName={createdEventName}
            isStandaloneScreen={true}
            onClose={goBack}
            onUseDraft={(draft) => {
              setCreatedEventDesc(draft);
              goBack();
            }}
          />
        )}

        {currentScreen === 'host_event_when' && (
          <HostEventWhenScreen
            initialData={createdEventWhen}
            onBack={goBack}
            onNext={(whenData) => {
              setCreatedEventWhen(whenData);
              navigateTo('host_event_where');
            }}
          />
        )}

        {currentScreen === 'host_event_calendar' && (
          <HostDatePickerSheet
            isStandaloneScreen={true}
            initialDate={extractDateParts(createdEventWhen.date || '18').day || 18}
            initialHour={createdEventWhen.time ? createdEventWhen.time.split(':')[0] : '05'}
            initialMinute={createdEventWhen.time && createdEventWhen.time.includes(':') ? createdEventWhen.time.split(':')[1] : '00'}
            initialAmpm={createdEventWhen.ampm || 'AM'}
            onClose={goBack}
            onDone={(date, time, ampm, monthYearStr) => {
              setCreatedEventWhen((prev) => ({
                ...prev,
                date: monthYearStr ? `${monthYearStr} ${date}` : `Oct ${date}, 2026`,
                time,
                ampm,
              }));
              goBack();
            }}
          />
        )}

        {currentScreen === 'host_event_where' && (
          <HostEventWhereScreen
            key={createdEventWhere.locationName || 'where_screen'}
            initialLocation={createdEventWhere.locationName}
            initialTips={createdEventWhere.tips}
            onBack={goBack}
            onConfirm={(whereData) => {
              setCreatedEventWhere(whereData);
              navigateTo('host_event_cover');
            }}
            onOpenSearch={() => navigateTo('host_location_search')}
          />
        )}

        {currentScreen === 'host_location_search' && (
          <HostLocationSearchScreen
            initialQuery={createdEventWhere.locationName}
            onBack={goBack}
            onSelectLocation={(selectedLoc, coords) => {
              setCreatedEventWhere((prev) => ({
                ...prev,
                locationName: selectedLoc,
              }));
              if (coords) {
                setCreatedEventCoordinates(coords);
              }
              goBack();
            }}
            onDropPin={() => {
              setCreatedEventWhere((prev) => ({
                ...prev,
                locationName: prev.locationName ? `${prev.locationName} (Exact Pin)` : 'Custom Map Pin Location',
              }));
              goBack();
            }}
          />
        )}

        {currentScreen === 'host_event_cover' && (
          <HostEventCoverScreen
            eventName={createdEventName}
            dateTime={(() => {
              const { day, month } = extractDateParts(createdEventWhen.date || '18');
              const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
              return `${monthNames[month]} ${day} · ${createdEventWhen.time} ${createdEventWhen.ampm}`;
            })()}
            initialTheme={createdEventCover}
            onBack={goBack}
            onNext={(theme) => {
              setCreatedEventCover(theme);
              navigateTo('host_event_past_photos');
            }}
            onQuickPublish={(theme) => {
              setCreatedEventCover(theme);
              handlePublishCurrentEvent({ theme, priceType: 'FREE', price: 0 });
            }}
          />
        )}

        {currentScreen === 'host_photo_sheet' && (
          <HostPhotoSheet
            userName={hostName}
            isStandaloneScreen={true}
            fadedHeaderTitle={hostSelectedGoal === 'crew' ? 'A CREW' : 'ONE EVENT'}
            onBack={goBack}
            onClose={() => {
              if (hostSelectedGoal === 'crew') {
                navigateTo('host_crew_intro');
              } else {
                navigateTo('host_event_kind');
              }
            }}
            onPhotoSelected={async (uri) => {
              setHostPhotoUri(uri);
              if (updateProfile) {
                updateProfile({ avatarUrl: uri });
              }
              await hostStorage.saveHostProfile(hostPhone, { photoUri: uri, isHostOnboarded: true });
              if (hostSelectedGoal === 'crew') {
                navigateTo('host_crew_intro');
              } else {
                navigateTo('host_event_kind');
              }
            }}
          />
        )}

        {currentScreen === 'host_event_past_photos' && (
          <HostEventPastPhotosScreen
            initialPhotos={createdEventPastPhotos}
            onBack={goBack}
            onNext={(photos) => {
              setCreatedEventPastPhotos(photos);
              navigateTo('host_event_price');
            }}
            onSkip={() => {
              setCreatedEventPastPhotos([]);
              navigateTo('host_event_price');
            }}
          />
        )}

        {currentScreen === 'host_event_price' && (
          <HostEventPriceScreen
            initialPriceType={createdEventPrice.priceType}
            initialPrice={createdEventPrice.price}
            initialCapacity={createdEventPrice.capacity}
            initialGateway={createdEventPrice.gateway}
            initialFeePayer={createdEventPrice.feePayer}
            onBack={goBack}
            onNext={(priceData) => {
              setCreatedEventPrice(priceData);
              navigateTo('host_event_details');
            }}
            onQuickPublish={(priceData) => {
              setCreatedEventPrice(priceData);
              handlePublishCurrentEvent(priceData);
            }}
            onSetupPayments={() => {
              if (hostPaymentStatus === 'checking') navigateTo('host_payments_checking');
              else if (hostPaymentStatus === 'mismatch') navigateTo('host_payments_mismatch');
              else if (hostPaymentStatus === 'verified') navigateTo('host_payments_checking');
              else navigateTo('host_setup_payments');
            }}
            paymentStatus={hostPaymentStatus}
          />
        )}

        {currentScreen === 'host_setup_payments' && (
          <HostSetupPaymentsScreen
            initialHolderName={hostName || user?.name || 'Host Captain'}
            initialPan={hostBankDetails?.pan || 'ABCDE1234F'}
            initialAccountNumber={hostBankDetails?.accountNumber || '987654321098'}
            initialIfsc={hostBankDetails?.ifsc || 'HDFC0001234'}
            initialBankName={hostBankDetails?.bankName || 'HDFC Bank'}
            onClose={() => navigateTo('host_home')}
            onDoLater={() => navigateTo('host_home')}
            onContinueRazorpay={async (formData) => {
              const details: HostBankDetails = {
                pan: formData?.pan || 'ABCDE1234F',
                accountNumber: formData?.accountNumber || '987654321098',
                ifsc: formData?.ifsc || 'HDFC0001234',
                accountHolderName: formData?.accountHolderName || hostName || 'Host Captain',
                bankName: formData?.bankName || 'HDFC Bank',
              };
              setHostBankDetails(details);

              if (formData?.simulateMismatch) {
                setHostPaymentStatus('mismatch');
                setHasSetupPayments(false);
                await hostStorage.saveHostProfile(hostPhone, {
                  hasSetupPayments: false,
                  paymentStatus: 'mismatch',
                  bankDetails: details,
                  isHostOnboarded: true,
                });
                navigateTo('host_payments_mismatch');
                return;
              }

              try {
                await ApiClient.request('/api/v1/payments/host-onboarding', {
                  method: 'POST',
                  body: JSON.stringify({
                    hostPhone,
                    ...details,
                  }),
                });
              } catch (e) {
                console.log('[PAYMENT_ONBOARDING] Notice:', e);
              }

              setHostPaymentStatus('checking');
              await hostStorage.saveHostProfile(hostPhone, {
                hasSetupPayments: true,
                paymentStatus: 'checking',
                bankDetails: details,
                isHostOnboarded: true,
              });
              navigateTo('host_payments_checking');
            }}
          />
        )}

        {currentScreen === 'host_payments_checking' && (
          <HostPaymentsCheckingScreen
            isVerified={hostPaymentStatus === 'verified'}
            bankDetails={hostBankDetails || undefined}
            onClose={() => navigateTo('host_home')}
            onGoHome={() => {
              navigateTo('host_home');
            }}
            onVerifyNow={async () => {
              setHostPaymentStatus('verified');
              setHasSetupPayments(true);
              try {
                await ApiClient.request('/api/v1/payments/host-status-toggle', {
                  method: 'POST',
                  body: JSON.stringify({ hostPhone, status: 'verified' }),
                });
              } catch (e) {
                console.log('[PAYMENT_TOGGLE] Notice:', e);
              }
              await hostStorage.saveHostProfile(hostPhone, {
                hasSetupPayments: true,
                paymentStatus: 'verified',
                isHostOnboarded: true,
              });
            }}
            onSimulateMismatch={async () => {
              setHostPaymentStatus('mismatch');
              setHasSetupPayments(false);
              await hostStorage.saveHostProfile(hostPhone, {
                hasSetupPayments: false,
                paymentStatus: 'mismatch',
                isHostOnboarded: true,
              });
              navigateTo('host_payments_mismatch');
            }}
            onGetHelp={() => navigateTo('host_payments_mismatch')}
          />
        )}

        {currentScreen === 'host_payments_mismatch' && (
          <HostPaymentsMismatchScreen
            panName={hostName || user?.name || 'Host Captain'}
            bankName={hostBankDetails?.accountHolderName && hostBankDetails.accountHolderName !== (hostName || 'Host Captain') ? hostBankDetails.accountHolderName : 'Different Account Name'}
            onClose={() => navigateTo('host_home')}
            onFix={() => {
              navigateTo('host_setup_payments');
            }}
          />
        )}

        {currentScreen === 'host_event_details' && (
          <HostEventDetailsScreen
            onBack={goBack}
            onNext={() => navigateTo('host_event_preview')}
            onDirectPublish={() => handlePublishCurrentEvent()}
            hasWaiver={Boolean(createdEventWaiver)}
            hasPaceGroups={createdEventPaceGroups.length > 0}
            hasSchedule={createdEventSchedule.length > 0}
            hasRefunds={Boolean(createdEventRefundRule)}
            hasQuestions={createdEventQuestions.length > 0}
            hasCoHost={Boolean(createdEventCoHost)}
            hasSponsors={createdEventSponsors.length > 0}
            onOpenWaiver={() => navigateTo('host_event_waiver')}
            onOpenPaceGroups={() => navigateTo('host_event_pace_groups')}
            onOpenSchedule={() => navigateTo('host_event_schedule')}
            onOpenRefunds={() => navigateTo('host_event_refunds')}
            onOpenQuestions={() => navigateTo('host_event_questions')}
            onOpenCoHost={() => navigateTo('host_event_co_host')}
            onOpenSponsors={() => navigateTo('host_event_sponsors')}
          />
        )}

        {currentScreen === 'host_event_waiver' && (
          <HostEventWaiverScreen
            onBack={goBack}
            onSave={(settings) => {
              setCreatedEventWaiver({
                id: `wv_${Date.now()}`,
                title: `${createdEventName.replace(/\n/g, ' ')} Safety Waiver`,
                content: settings.mode === 'use_ours'
                  ? 'I understand and accept all physical activity safety guidelines and acknowledge inherent risks.'
                  : 'Host custom uploaded safety terms and liability agreement.',
                version: '1.0',
                required: true,
                requiresEmergencyContact: settings.emergencyContact,
              });
              goBack();
            }}
          />
        )}

        {currentScreen === 'host_event_pace_groups' && (
          <HostEventPaceGroupsScreen
            onBack={goBack}
            onSave={(groups) => {
              setCreatedEventPaceGroups(
                groups.map((g, i) => ({
                  id: g.id || `lvl_${i}`,
                  name: `${g.name} (${g.paceRange})`,
                  description: `Leader: ${g.leader}`,
                }))
              );
              goBack();
            }}
            onRemove={() => {
              setCreatedEventPaceGroups([]);
              goBack();
            }}
          />
        )}

        {currentScreen === 'host_event_schedule' && (
          <HostEventScheduleScreen
            initialSchedule={createdEventSchedule}
            onBack={goBack}
            onSave={(schedule) => {
              setCreatedEventSchedule(schedule);
              goBack();
            }}
          />
        )}

        {currentScreen === 'host_event_refunds' && (
          <HostEventRefundsScreen
            initialRule={createdEventRefundRule}
            onBack={goBack}
            onSave={(rule) => {
              setCreatedEventRefundRule(rule);
              goBack();
            }}
          />
        )}

        {currentScreen === 'host_event_questions' && (
          <HostEventQuestionsScreen
            onBack={goBack}
            onSave={(questions) => {
              setCreatedEventQuestions(questions);
              goBack();
            }}
          />
        )}

        {currentScreen === 'host_event_co_host' && (
          <HostEventCoHostScreen
            onBack={goBack}
            onSendInvite={(phone, permissions) => {
              setCreatedEventCoHost({ phone, permissions });
              goBack();
            }}
          />
        )}

        {currentScreen === 'host_event_manage' && (() => {
          const matchingTickets = hostEventTickets.length > 0
            ? hostEventTickets
            : tickets.filter(t => activeHostEvent && t.eventId === activeHostEvent.id);
          return (
            <HostEventManageScreen
              eventName={activeHostEvent?.title.toUpperCase() || createdEventName.replace(/\n/g, ' ') || 'ACTIVE EVENT'}
              dateTimeStr={activeHostEvent ? `${activeHostEvent.dateDisplay || activeHostEvent.date} · ${activeHostEvent.time} · Upcoming` : `${createdEventWhen.time} ${createdEventWhen.ampm}`}
              bookedCount={activeHostEvent?.attendeeCount || matchingTickets.length || 0}
              capacity={activeHostEvent?.capacity || createdEventPrice.capacity || 50}
              earnedAmount={activeHostEvent ? ((activeHostEvent.eventPrice || 0) * (activeHostEvent.attendeeCount || matchingTickets.length || 0)) : 0}
              waiversCount={matchingTickets.filter(t => t.waiverSigned).length}
              onBack={goBack}
              onCheckIn={() => navigateTo('host_event_scan_ticket')}
              onGuestList={() => navigateTo('host_event_guest_list')}
              onShare={() => navigateTo('host_share_sheet')}
              onEditEvent={() => navigateTo('host_event_name')}
              onBroadcast={() => navigateTo('host_new_broadcast')}
              onCoHost={() => navigateTo('host_event_co_host')}
              onWhatsAppGroup={() => {
                Linking.openURL(ALTCREW_OFFICIAL_WHATSAPP.COMMUNITY_INVITE).catch(() => {
                  whatsappService.launchWhatsAppUrl(
                    `whatsapp://send?text=${encodeURIComponent('Join the official Alt Crew Athletics WhatsApp community group!')}`,
                    ALTCREW_OFFICIAL_WHATSAPP.COMMUNITY_INVITE
                  );
                });
              }}
              onFlashAlbum={() => navigateTo('host_flash_album')}
              flashAlbumPendingRequests={flashAlbumRemovalRequests.length}
              onViewAsAttendee={async () => {
                setRole('attendee');
                setActiveTab('Discover');
                if (activeHostEvent?.locationCity) {
                  await setUserLocation({
                    city: activeHostEvent.locationCity,
                    address: activeHostEvent.meetingPoint || `${activeHostEvent.locationCity}, India`,
                    coordinates: {
                      latitude: activeHostEvent.coordinates?.latitude || 12.9716,
                      longitude: activeHostEvent.coordinates?.longitude || 77.5946,
                    },
                    isCurrentLocation: true,
                  });
                }
                setSelectedEvent(activeHostEvent || undefined);
                await refreshEvents();
                navigateTo('04_discover');
              }}
              onCancelEvent={async () => {
                if (activeHostEvent) {
                  await eventService.updateEventStatus(activeHostEvent.id, { status: 'cancelled' });
                  await refreshEvents();
                }
                navigateTo('host_home');
              }}
            />
          );
        })()}

        {currentScreen === 'host_flash_album' && (
          <HostFlashAlbumScreen
            eventId={activeHostEvent?.id}
            eventName={activeHostEvent?.title.toUpperCase() || createdEventName.replace(/\n/g, ' ') || 'EVENT'}
            checkedInCount={
              (hostEventTickets.length > 0
                ? hostEventTickets
                : tickets.filter(t => activeHostEvent && t.eventId === activeHostEvent.id)
              ).filter(t => t.status === 'checked_in').length || 20
            }
            removalRequests={flashAlbumRemovalRequests}
            onRemovalRequestsChange={setFlashAlbumRemovalRequests}
            onBack={goBack}
            onOpenRemovalRequests={() => navigateTo('host_flash_album_removals')}
          />
        )}

        {currentScreen === 'host_flash_album_removals' && (
          <HostFlashAlbumRemovalRequestsScreen
            requests={flashAlbumRemovalRequests}
            onBack={goBack}
            onRemovePhoto={async (request) => {
              if (activeHostEvent?.id) {
                await albumService.deletePhoto(request.photoId, activeHostEvent.id);
              }
              setFlashAlbumRemovalRequests(prev => prev.filter(r => r.id !== request.id));
            }}
            onKeepPhoto={(request) => {
              setFlashAlbumRemovalRequests(prev => prev.filter(r => r.id !== request.id));
            }}
          />
        )}

        {currentScreen === 'host_event_scan_ticket' && (() => {
          const matchingTickets = hostEventTickets.length > 0
            ? hostEventTickets
            : tickets.filter(t => activeHostEvent && t.eventId === activeHostEvent.id);
          return (
            <HostEventScanTicketScreen
              totalAttendees={activeHostEvent?.attendeeCount || matchingTickets.length}
              checkedInAttendees={matchingTickets.filter(t => t.status === 'checked_in').length}
              eventId={activeHostEvent?.id || 'evt_live'}
              eventName={activeHostEvent?.title.toUpperCase() || createdEventName.replace(/\n/g, ' ') || 'COMMUNITY ATHLETIC RUN'}
              tickets={matchingTickets}
              lastCheckedInName=""
              lastCheckedInMeta=""
              onBack={goBack}
              onDone={goBack}
              onTicketScanned={async () => {
                if (activeHostEvent?.id) {
                  const fresh = await ticketService.getEventTickets(activeHostEvent.id);
                  setHostEventTickets(fresh);
                }
                await refreshTickets();
              }}
              onManualCode={async (code) => {
                try {
                  const res = await checkinService.performCheckIn(
                    code,
                    activeHostEvent?.id || 'evt_live',
                    user?.id || 'usr_host',
                    hostName,
                    isOnline,
                    'organiser'
                  );
                  if (activeHostEvent?.id) {
                    const fresh = await ticketService.getEventTickets(activeHostEvent.id);
                    setHostEventTickets(fresh);
                  }
                  await refreshTickets();
                } catch (e) {
                  console.log('[CHECKIN] Manual code checkin notice:', e);
                }
              }}
            />
          );
        })()}

        {currentScreen === 'host_event_guest_list' && (() => {
          const matchingTickets = hostEventTickets.length > 0
            ? hostEventTickets
            : tickets.filter(t => activeHostEvent && t.eventId === activeHostEvent.id);
          return (
            <HostEventGuestListScreen
              eventName={activeHostEvent?.title.toUpperCase() || createdEventName.replace(/\n/g, ' ') || 'EVENT GUEST LIST'}
              totalCapacity={activeHostEvent?.capacity || createdEventPrice.capacity || 50}
              initialAttendees={matchingTickets.map(t => ({
                id: t.id,
                name: t.userName || 'Athlete',
                initial: t.userName ? t.userName[0].toUpperCase() : 'A',
                avatarColor: '#FF9BB2',
                paidAmount: t.price || 0,
                waiverSigned: Boolean(t.waiverSigned),
                paceGroup: t.selectedLevel || 'Open pace',
                checkedIn: t.status === 'checked_in',
                phone: t.userPhone,
              }))}
              onBack={goBack}
              onShareEvent={() => navigateTo('host_share_sheet')}
              onOpenCheckInScanner={() => navigateTo('host_event_scan_ticket')}
              onToggleCheckIn={async (attendeeId, willBeCheckedIn) => {
                if (willBeCheckedIn) {
                  try {
                    await checkinService.performCheckIn(
                      attendeeId,
                      activeHostEvent?.id || 'evt_live',
                      user?.id || 'usr_host',
                      hostName,
                      isOnline,
                      'organiser'
                    );
                    if (activeHostEvent?.id) {
                      const fresh = await ticketService.getEventTickets(activeHostEvent.id);
                      setHostEventTickets(fresh);
                    }
                    await refreshTickets();
                  } catch (e) {
                    console.log('[CHECKIN] Guest list toggle notice:', e);
                  }
                }
              }}
            />
          );
        })()}

        {currentScreen === 'host_event_sponsors' && (
          <HostEventSponsorsScreen
            onBack={goBack}
            onSave={(sponsors) => {
              setCreatedEventSponsors(sponsors);
              goBack();
            }}
          />
        )}

        {currentScreen === 'host_event_preview' && (
          <HostEventPreviewScreen
            eventName={createdEventName}
            crewName={hostCrewName}
            activityKind={createdEventKind}
            duration={createdEventWhen.duration}
            dateStr={(() => {
              const { day, month } = extractDateParts(createdEventWhen.date || '18');
              const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
              return `${monthNames[month]} ${day}, ${createdEventWhen.time} ${createdEventWhen.ampm}`;
            })()}
            locationStr={createdEventWhere.locationName}
            price={createdEventPrice.priceType === 'FREE' ? 0 : createdEventPrice.price}
            capacity={createdEventPrice.capacity}
            onBack={goBack}
            onEdit={() => navigateTo('host_event_name')}
            onPublish={() => handlePublishCurrentEvent()}
          />
        )}

        {currentScreen === 'host_event_live' && (
          <HostEventLiveScreen
            eventName={activeHostEvent?.title || createdEventName}
            dateTime={activeHostEvent ? `${activeHostEvent.dateDisplay || activeHostEvent.date} · ${activeHostEvent.time}` : (() => {
              const { day, month } = extractDateParts(createdEventWhen.date || '18');
              const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
              return `${monthNames[month]} ${day} · ${createdEventWhen.time} ${createdEventWhen.ampm}`;
            })()}
            nextStepLabel={!hasPublishedMembership ? "NEXT: SET UP MEMBERSHIP →" : (!hasSetupPayments ? "NEXT: SET UP PAYMENTS →" : "GO TO HOST DASHBOARD →")}
            onNextStep={() => {
              if (!hasPublishedMembership) {
                navigateTo('host_membership_name');
              } else if (!hasSetupPayments) {
                navigateTo('host_setup_payments');
              } else {
                navigateTo('host_home');
              }
            }}
            onClose={() => {
              if (!hasPublishedMembership) {
                navigateTo('host_membership_name');
              } else if (!hasSetupPayments) {
                navigateTo('host_setup_payments');
              } else {
                navigateTo('host_home');
              }
            }}
            onManageEvent={() => navigateTo('host_event_manage')}
            onShare={() => navigateTo('host_share_sheet')}
            onViewAsAttendee={async () => {
              setRole('attendee');
              setActiveTab('Discover');
              if (activeHostEvent?.locationCity) {
                await setUserLocation({
                  city: activeHostEvent.locationCity,
                  address: activeHostEvent.meetingPoint || `${activeHostEvent.locationCity}, India`,
                  coordinates: {
                    latitude: activeHostEvent.coordinates?.latitude || 12.9716,
                    longitude: activeHostEvent.coordinates?.longitude || 77.5946,
                  },
                  isCurrentLocation: true,
                });
              }
              setSelectedEvent(activeHostEvent || undefined);
              await refreshEvents();
              navigateTo('04_discover');
            }}
          />
        )}

        {currentScreen === 'host_share_sheet' && (
          <HostShareScreen
            title={hostCrewName ? hostCrewName.toUpperCase() : (hostedCrews[0]?.name ? hostedCrews[0].name.toUpperCase() : 'MY CREW')}
            subtitle="People can scan this at your events to join the crew."
            url={`altcrew.in/${hostCrewSlug || hostedCrews[0]?.handle || 'my-crew'}`}
            onClose={goBack}
          />
        )}


        {currentScreen === 'dev_gallery' && (
          <DevGalleryScreen
            onClose={goBack}
          />
        )}
      </Animated.View>

      {/* FLOATING RETRO-ATHLETIC TAB BAR: DISCOVER, TICKETS, LOCKER, YOU */}
      {showTabBar && (
        <View
          style={[
            styles.floatingTabBarContainer,
            {
              bottom: Math.max(insets.bottom, 10) + 6,
              maxWidth: isTablet ? Math.min(contentMaxWidth, 560) : '100%',
              alignSelf: 'center',
            },
          ]}
        >
          <View style={styles.tabBarPill}>
            {/* 1. DISCOVER */}
            <TouchableOpacity
              onPress={() => handleTabPress('Discover')}
              style={[styles.tabCapsule, activeTab === 'Discover' && styles.tabCapsuleActive]}
              activeOpacity={0.8}
            >
              <Text style={[styles.tabText, activeTab === 'Discover' && styles.tabTextActive]}>
                DISCOVER
              </Text>
            </TouchableOpacity>

            {/* 2. TICKETS */}
            <TouchableOpacity
              onPress={() => handleTabPress('Tickets')}
              style={[styles.tabCapsule, activeTab === 'Tickets' && styles.tabCapsuleActive]}
              activeOpacity={0.8}
            >
              <Text style={[styles.tabText, activeTab === 'Tickets' && styles.tabTextActive]}>
                TICKETS
              </Text>
            </TouchableOpacity>

            {/* 3. CREWS */}
            <TouchableOpacity
              onPress={() => handleTabPress('Crews')}
              style={[
                styles.tabCapsule,
                (activeTab === 'Crews' ||
                  ['14_crews', '15_crew_detail', '18_community'].includes(currentScreen)) &&
                styles.tabCapsuleActive,
              ]}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabText,
                  (activeTab === 'Crews' ||
                    ['14_crews', '15_crew_detail', '18_community'].includes(currentScreen)) &&
                  styles.tabTextActive,
                ]}
              >
                CREWS
              </Text>
            </TouchableOpacity>

            {/* 4. YOU */}
            <TouchableOpacity
              onPress={() => handleTabPress('Profile')}
              style={[
                styles.tabCapsule,
                (activeTab === 'Profile' || currentScreen === 'profile' || currentScreen === '70_you_tab') &&
                styles.tabCapsuleActive,
              ]}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabText,
                  (activeTab === 'Profile' || currentScreen === 'profile' || currentScreen === '70_you_tab') &&
                  styles.tabTextActive,
                ]}
              >
                YOU
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Modals */}

      {/* How AltCrew Works Modal */}
      <HowAltCrewWorksModal
        visible={showHowItWorks}
        onClose={() => setShowHowItWorks(false)}
        onNavigateToScreen={(screenId) => {
          if (screenId === '04_discover') setActiveTab('Discover');
          navigateTo(screenId as ScreenId);
        }}
      />

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#08090C',
  },

  screenContainer: {
    flex: 1,
  },

  floatingTabBarContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 24 : 10,
    left: 8,
    right: 8,
    alignItems: 'center',
  },

  tabBarPill: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
    width: '100%',
    justifyContent: 'space-between',
    gap: 6,
  },

  tabCapsule: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
    borderRadius: borderRadius.full,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    backgroundColor: '#08090C',
  },

  tabCapsuleActive: {
    backgroundColor: '#FFF2DC',
    borderColor: '#FFF2DC',
  },

  tabText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#FFF2DC',
    letterSpacing: 0.6,
    fontFamily: 'sans-serif-condensed',
  },

  tabTextActive: {
    color: '#08090C',
    fontWeight: '900',
  },

  jumperOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'flex-end',
  },
  jumperCard: {
    backgroundColor: '#FFF2DC',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 18,
    maxHeight: '85%',
  },
  jumperHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderColor: '#D4C9B7',
  },
  jumperTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#08090C',
    fontFamily: 'sans-serif-condensed',
    letterSpacing: 0.5,
  },
  jumperSubtitle: {
    fontSize: 11,
    color: '#71717A',
    fontWeight: '600',
    marginTop: 2,
  },
  jumperCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  jumperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginBottom: 4,
    gap: 12,
  },
  jumperRowActive: {
    backgroundColor: '#E9DFC9',
  },
  jumperPageBadge: {
    backgroundColor: '#08090C',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    minWidth: 54,
    alignItems: 'center',
  },
  jumperPageText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#FFF2DC',
    fontFamily: 'sans-serif-condensed',
  },
  jumperLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: '#08090C',
  },
  jumperLabelActive: {
    color: '#FF5500',
  },
  jumperGroup: {
    fontSize: 10,
    color: '#71717A',
    fontWeight: '600',
    marginTop: 1,
  },
});

const NAVIGATION_PAGES: {
  id: ScreenId;
  label: string;
  page: string;
  group: string;
  tab?: 'Discover' | 'Tickets' | 'Profile';
  role?: 'attendee' | 'organiser';
}[] = [
    { id: '01_welcome', label: 'Role Landing (User / Host)', page: 'Page 00', group: 'Auth & Onboarding', role: 'attendee' },
    { id: '01_user_welcome', label: 'Screen 01: Find Your Crew (User Welcome)', page: 'Page 01', group: 'Auth & Onboarding', role: 'attendee' },
    { id: '02_signin', label: 'OTP Sign-In Screen', page: 'Page 02', group: 'Auth & Onboarding', role: 'attendee' },
    { id: '03_pick_activities', label: 'Activity Interests Matrix', page: 'Page 03', group: 'Auth & Onboarding', role: 'attendee' },
    { id: '04_discover', label: 'Discover Feed & Cards', page: 'Page 04', group: 'Discovery & Events', tab: 'Discover', role: 'attendee' },
    { id: '05_search', label: 'Search & Distance Filter Chips', page: 'Page 05', group: 'Discovery & Events', role: 'attendee' },
    { id: '06_event_details', label: 'Event Details (Sunday Long Run)', page: 'Page 06', group: 'Discovery & Events', role: 'attendee' },
    { id: '07_event_chat', label: 'Event Community Chat', page: 'Page 07', group: 'Discovery & Events', role: 'attendee' },
    { id: '08_booking_who', label: 'Booking & Ticket Tier Stepper', page: 'Page 08', group: 'Booking & Tickets', role: 'attendee' },
    { id: '09_pacepals', label: 'PacePals Pace Selector', page: 'Page 09', group: 'Booking & Tickets', role: 'attendee' },
    { id: 'compulsory_waiver', label: 'Compulsory E-Signature Waiver', page: 'Page 09b', group: 'Booking & Tickets', role: 'attendee' },
    { id: '10_youre_in', label: "You're In! Confirmed Pass", page: 'Page 10', group: 'Booking & Tickets', role: 'attendee' },
    { id: '12_my_tickets', label: 'My Tickets (Upcoming & Past)', page: 'Page 11', group: 'Booking & Tickets', tab: 'Tickets', role: 'attendee' },
    { id: '13_checkin', label: 'Gate Check-in Pass (Host Scan Only)', page: 'Page 12', group: 'Check-in & Waivers', role: 'attendee' },
    { id: 'smart_waiver', label: 'Smart Waiver v3 Seal', page: 'Page 13', group: 'Check-in & Waivers', role: 'attendee' },
    { id: '14_flash_album', label: 'Flash Album (24-Hour Vault)', page: 'Page 14', group: 'Photos & Media', role: 'attendee' },
    { id: '15_photo_viewer', label: 'Full-bleed Photo Viewer', page: 'Page 15', group: 'Photos & Media', role: 'attendee' },
    { id: '16_shoe_locker', label: 'Shoe Locker & Odometers (via Profile)', page: 'Page 16', group: 'Athlete Profile', role: 'attendee' },
    { id: '17_add_pair', label: 'Add Shoe Pair to Locker', page: 'Page 17', group: 'Athlete Profile', role: 'attendee' },
    { id: 'profile', label: 'Athlete Profile / YOU Tab', page: 'Page 18', group: 'Athlete Profile', tab: 'Profile', role: 'attendee' },
    { id: '13_saved', label: 'Screen 13: Saved Events', page: 'Page 13', group: 'Discovery & Events', role: 'attendee' },
    { id: '14_crews', label: 'Screen 14: Crews Directory', page: 'Page 14', group: 'Discovery & Events', role: 'attendee' },
    { id: '15_crew_detail', label: 'Screen 15: Crew Detail (Stride Collective)', page: 'Page 15', group: 'Discovery & Events', role: 'attendee' },
    { id: '18_community', label: 'Community (Stride Collective)', page: 'Page 18b', group: 'Athlete Profile', role: 'attendee' },
    { id: 'notifications', label: 'Notifications & Permissions', page: 'Page 19', group: 'Athlete Profile', role: 'attendee' },
    { id: '19_membership', label: 'Community Membership Pass', page: 'Page 19b', group: 'Athlete Profile', role: 'attendee' },
    { id: '20_account_deleted', label: 'Account Deleted Screen', page: 'Page 20', group: 'Athlete Profile', role: 'attendee' },
    { id: 'host_welcome', label: 'Host Mode 01: Welcome (Headliner)', page: 'Host 01', group: 'Headliner Host Mode', role: 'organiser' },
    { id: 'host_phone', label: 'Host Mode 02: Enter Phone Number', page: 'Host 02', group: 'Headliner Host Mode', role: 'organiser' },
    { id: 'host_code', label: 'Host Mode 03: Enter 6-Digit Code', page: 'Host 03', group: 'Headliner Host Mode', role: 'organiser' },
    { id: 'host_name', label: "Host Mode 04: What's Your Name?", page: 'Host 04', group: 'Headliner Host Mode', role: 'organiser' },
    { id: 'host_choice', label: 'Host Mode 05: What Do You Want to Host?', page: 'Host 05', group: 'Headliner Host Mode', role: 'organiser' },
    { id: 'host_crew_intro', label: 'Host Mode 06: Now, Set Up Your Crew', page: 'Host 06', group: 'Headliner Crew Setup', role: 'organiser' },
    { id: 'host_crew_instagram', label: 'Host Mode 07: Is Your Crew On Instagram?', page: 'Host 07', group: 'Headliner Crew Setup', role: 'organiser' },
    { id: 'host_crew_importing', label: 'Host Mode 08: Getting Your Details', page: 'Host 08', group: 'Headliner Crew Setup', role: 'organiser' },
    { id: 'host_crew_name', label: "Host Mode 09: What's Your Crew Called?", page: 'Host 09', group: 'Headliner Crew Setup', role: 'organiser' },
    { id: 'host_crew_activities', label: 'Host Mode 10: What Does The Crew Do?', page: 'Host 10', group: 'Headliner Crew Setup', role: 'organiser' },
    { id: 'host_crew_check', label: 'Host Mode 11: Check Your Crew Page (Step 4/4)', page: 'Host 11', group: 'Headliner Crew Setup', role: 'organiser' },
    { id: 'host_home', label: 'Host Mode 12: Host Home Dashboard', page: 'Host 12', group: 'Headliner Host Mode', role: 'organiser' },
    { id: 'host_crew_tab', label: 'Host Mode 13: Crew Tab & Profile', page: 'Host 13', group: 'Headliner Host Mode', role: 'organiser' },
    { id: 'host_events_tab', label: 'Host Mode 14: Events Tab (Upcoming, Past, Drafts)', page: 'Host 14', group: 'Headliner Host Mode', role: 'organiser' },
    { id: 'host_you_tab', label: 'Host Mode 15: You Tab (Profile & Settings)', page: 'Host 15', group: 'Headliner Host Mode', role: 'organiser' },
    { id: 'host_my_crews', label: 'Host Mode 16: Your Crews Sheet (Switch / Create)', page: 'Host 16', group: 'Headliner Host Mode', role: 'organiser' },
    { id: 'host_logout', label: 'Host Mode 17: Log Out Sheet (Confirmation)', page: 'Host 17', group: 'Headliner Host Mode', role: 'organiser' },
    { id: 'host_delete_account', label: 'Host Mode 18: Delete Account Sheet (Blocker Warning)', page: 'Host 18', group: 'Headliner Host Mode', role: 'organiser' },
    { id: 'host_event_kind', label: 'Host Event 01: What Kind of Event? (1/8)', page: 'Event 01', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_name', label: 'Host Event 02: Name Your Event (2/8)', page: 'Event 02', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_desc', label: 'Host Event 03: What Will Happen? (3/8)', page: 'Event 03', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_draft', label: "Host Event Draft Sheet: Here's a Draft", page: 'Event Draft', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_when', label: 'Host Event 04: When Is It? (4/8)', page: 'Event 04', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_calendar', label: 'Host Event Calendar: Pick Date & Start Time', page: 'Event Calendar', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_where', label: 'Host Event 05: Where Do We Meet? (5/8)', page: 'Event 05', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_location_search', label: 'Host Location Search: Meeting Point Query', page: 'Event Location', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_cover', label: 'Host Event 06: Pick a Cover (6/9)', page: 'Event 06', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_past_photos', label: 'Host Event 07: Past Event Photos (7/9)', page: 'Event 20p', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_photo_sheet', label: 'Host Photo Sheet: Add a Photo (Camera / Gallery)', page: 'Event Photo', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_price', label: 'Host Event 08: Free or Paid? (8/9)', page: 'Event 07', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_details', label: 'Host Event 09: Add More Details (9/9)', page: 'Event 08', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_waiver', label: 'Host Event Waiver: Standard Digital Waiver & Settings', page: 'Event Waiver', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_pace_groups', label: 'Host Event Pace Groups: Easy, Medium, Fast Paces', page: 'Event Pace', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_schedule', label: 'Host Event Schedule: Milestone Timeline', page: 'Event Schedule', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_refunds', label: 'Host Event Refund Rules: Cancellation Policy', page: 'Event Refunds', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_questions', label: 'Host Event Questions: Ask Your Guests', page: 'Event Questions', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_co_host', label: 'Host Event Co-Host: Add a Co-Host & Permissions', page: 'Event Co-Host', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_manage', label: 'Host Event Manage: Live Event Dashboard', page: 'Event Manage', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_flash_album', label: 'Host Flash Album: 24h Vault & Moderation (59)', page: 'Event 59', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_flash_album_removals', label: 'Host Flash Album: Removal Requests (59b)', page: 'Event 59b', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_scan_ticket', label: 'Host Event Scan Ticket: QR Scanner & Check-in', page: 'Event Scan', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_guest_list', label: 'Host Event Guest List: Attendee Management & Check-in', page: 'Event Guests', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_sponsors', label: 'Host Event Sponsors: Partner Logos & Links', page: 'Event Sponsors', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_membership_name', label: 'Host Membership 01: Name Your Membership (1/3)', page: 'Membership 01', group: 'Headliner Membership Setup', role: 'organiser' },
    { id: 'host_membership_price', label: 'Host Membership 02: Set The Price (2/3)', page: 'Membership 02', group: 'Headliner Membership Setup', role: 'organiser' },
    { id: 'host_membership_perks', label: 'Host Membership 03: What Do Members Get? (3/3)', page: 'Membership 03', group: 'Headliner Membership Setup', role: 'organiser' },
    { id: 'host_event_preview', label: 'Host Event 09: What People Will See (Preview)', page: 'Event 09', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_event_live', label: 'Host Event 10: Your Event Is Live!', page: 'Event 10', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_setup_payments', label: 'Host Setup Payments: Get Paid for Tickets', page: 'Host Pay', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_payments_checking', label: "Host Payments Status: We're Checking Your Details", page: 'Host Checking', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_payments_mismatch', label: "Host Payments Help: One Detail Didn't Match", page: 'Host Mismatch', group: 'Headliner Event Setup', role: 'organiser' },
    { id: 'host_share_sheet', label: 'Host Share Modal: Share Crew & Event', page: 'Host Share', group: 'Headliner Event Setup', role: 'organiser' },
    { id: '40_payment_failed', label: "Screen 40: Payment Didn't Go Through (Hold Timer)", page: 'Screen 40', group: 'Board 6 · Booking Problems', role: 'attendee' },
    { id: '41_sold_out', label: 'Screen 41: Event Sold Out (Join Waitlist)', page: 'Screen 41', group: 'Board 6 · Booking Problems', role: 'attendee' },
    { id: '42_waitlist', label: "Screen 42: You're on the Waitlist (No. 7 in Line)", page: 'Screen 42', group: 'Board 6 · Booking Problems', role: 'attendee' },
    { id: '44_who_is_coming', label: "Screen 44: Who's Coming With You? (Guest Registration)", page: 'Screen 44', group: 'Board 6 · Booking Problems', role: 'attendee' },
    { id: '45_multi_tickets', label: 'Screen 45: 2 Tickets Pass & Waiting for Sign', page: 'Screen 45', group: 'Board 6 · Booking Problems', role: 'attendee' },
    { id: '47_event_cancelled', label: 'Screen 47: Sunday Sunrise 10K Is Off (Host Cancelled)', page: 'Screen 47', group: 'Board 6 · Booking Problems', role: 'attendee' },
    { id: '48_cancel_refund', label: 'Screen 48: Cancel and Get a Refund?', page: 'Screen 48', group: 'Board 6 · Booking Problems', role: 'attendee' },
    { id: '48b_ticket_cancelled', label: 'Screen 48b: Ticket Cancelled (Auto-Refund Notice)', page: 'Screen 48b', group: 'Board 6 · Booking Problems', role: 'attendee' },
    { id: '49_pass_it_on', label: 'Screen 49: Pass It On (Transfer Ticket)', page: 'Screen 49', group: 'Board 6 · Booking Problems', role: 'attendee' },
    { id: '49b_sent_to_friend', label: 'Screen 49b: Sent to Kabir (Transfer Status)', page: 'Screen 49b', group: 'Board 6 · Booking Problems', role: 'attendee' },
    { id: '51_ticket_pass', label: 'Screen 51: The Ticket Pass (Holographic)', page: 'Screen 51', group: 'Board 7 · Tickets & The Ticket', role: 'attendee' },
    { id: '53_ticket_day_of', label: 'Screen 53: Ticket on the Day (Check-in Live)', page: 'Screen 53', group: 'Board 7 · Tickets & The Ticket', role: 'attendee' },
    { id: '54_scanned_flash_album', label: 'Screen 54: Scanned: Flash Album is Open', page: 'Screen 54', group: 'Board 7 · Tickets & The Ticket', role: 'attendee' },
    { id: '60_flash_album', label: 'Screen 60: Flash Album Main Feed', page: 'Screen 60', group: 'Board 8 · Flash Album', role: 'attendee' },
    { id: '61_pick_photos', label: 'Screen 61: Pick Photos (Today)', page: 'Screen 61', group: 'Board 8 · Flash Album', role: 'attendee' },
    { id: '62_upload_sheet', label: 'Screen 62: Uploading Sheet (Adding 4)', page: 'Screen 62', group: 'Board 8 · Flash Album', role: 'attendee' },
    { id: '63_photo_viewer', label: "Screen 63: Someone's Photo Viewer", page: 'Screen 63', group: 'Board 8 · Flash Album', role: 'attendee' },
    { id: '63m_my_photo_viewer', label: 'Screen 63m: Your Photo Viewer', page: 'Screen 63m', group: 'Board 8 · Flash Album', role: 'attendee' },
    { id: '64_share_story', label: 'Screen 64: Share to Instagram Story', page: 'Screen 64', group: 'Board 8 · Flash Album', role: 'attendee' },
    { id: '67_ask_to_remove', label: 'Screen 67: Ask to Remove Photo', page: 'Screen 67', group: 'Board 8 · Flash Album', role: 'attendee' },
    { id: '68_album_locked', label: 'Screen 68: Album Locked (Opens at Check-in)', page: 'Screen 68', group: 'Board 8 · Flash Album', role: 'attendee' },
    { id: '69_album_closed', label: "Screen 69: Album Closed (That's a Wrap)", page: 'Screen 69', group: 'Board 8 · Flash Album', role: 'attendee' },
    { id: '70_you_tab', label: 'Screen 70: You Tab (Main Profile)', page: 'Screen 70', group: 'Board 9 · You and Shoe Locker', tab: 'Profile', role: 'attendee' },
    { id: '71_shoe_locker', label: 'Screen 71: Shoe Locker', page: 'Screen 71', group: 'Board 9 · You and Shoe Locker', role: 'attendee' },
    { id: '72_add_pair', label: 'Screen 72: Add A Pair', page: 'Screen 72', group: 'Board 9 · You and Shoe Locker', role: 'attendee' },
    { id: '73_after_session_prompt', label: 'Screen 73: After Session Shoe Prompt', page: 'Screen 73', group: 'Board 9 · You and Shoe Locker', role: 'attendee' },
    { id: '74_shoe_health', label: 'Screen 74: Shoe Health & Donut Meter', page: 'Screen 74', group: 'Board 9 · You and Shoe Locker', role: 'attendee' },
    { id: '75_edit_profile', label: 'Screen 75: Edit Profile', page: 'Screen 75', group: 'Board 9 · You and Shoe Locker', role: 'attendee' },
    { id: '76_logout', label: 'Screen 76: Log Out Confirmation Sheet', page: 'Screen 76', group: 'Board 9 · You and Shoe Locker', role: 'attendee' },
    { id: '77_delete_account', label: 'Screen 77: Delete Account & Tickets Check', page: 'Screen 77', group: 'Board 9 · You and Shoe Locker', role: 'attendee' },
    { id: 'dev_gallery', label: 'Headliner Dev Component Gallery', page: 'Dev 00', group: 'Headliner Host Mode', role: 'organiser' },
  ];
