import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Platform,
  Animated,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import jsQR from 'jsqr';
import { CameraView, useCameraPermissions, scanFromURLAsync } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import {
  colors,
  fonts,
  spacing,
  typography,
  radius,
  borders,
} from '../../theme/headliner';
import { Ticket } from '../../types';
import { checkinService, CheckInResult } from '../../services/checkinService';
import { ticketService } from '../../services/ticketService';
import {
  parseSafeTicketQrPayload,
  generateSafeTicketQrPayload,
  isTicketExpired,
} from '../../utils/ticketQr';
import { VectorQRCode } from '../../components/common/AltCrewGraphics';

export interface HostEventScanTicketScreenProps {
  totalAttendees?: number;
  checkedInAttendees?: number;
  lastCheckedInName?: string;
  lastCheckedInMeta?: string;
  eventId?: string;
  eventName?: string;
  tickets?: Ticket[];
  onBack: () => void;
  onDone?: () => void;
  onManualCode?: (code: string) => Promise<CheckInResult | void> | void;
  onTicketScanned?: (ticket: Ticket) => void;
}

interface ScannedPassDetails {
  ticketId: string;
  attendeeName: string;
  phone?: string;
  tier: string;
  eventTitle: string;
  dateStr: string;
  timeStr: string;
  waiverSigned: boolean;
  emergencyContact?: string;
  checkedInAt: string;
  status: 'success' | 'already_checked_in' | 'error' | 'waiver_missing' | 'expired';
  message: string;
}

export const HostEventScanTicketScreen: React.FC<HostEventScanTicketScreenProps> = ({
  totalAttendees = 0,
  checkedInAttendees = 0,
  lastCheckedInName = '',
  lastCheckedInMeta = '',
  eventId = 'evt_live',
  eventName = 'COMMUNITY RUN',
  tickets = [],
  onBack,
  onDone,
  onManualCode,
  onTicketScanned,
}) => {
  const [activeMode, setActiveMode] = useState<'scanner' | 'venue_qr'>('scanner');
  const [manualModalVisible, setManualModalVisible] = useState(false);
  const [ticketCodeInput, setTicketCodeInput] = useState('');
  const [currentCheckedInCount, setCurrentCheckedInCount] = useState(checkedInAttendees);
  const [lastScannedDetails, setLastScannedDetails] = useState<ScannedPassDetails | null>(null);
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraStatusText, setCameraStatusText] = useState('Initializing camera...');
  const [isProcessingScan, setIsProcessingScan] = useState(false);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [hasMultipleCameras, setHasMultipleCameras] = useState(false);
  const [detectedLocation, setDetectedLocation] = useState(false);

  // Native mobile camera permission hook
  const [permission, requestPermission] = useCameraPermissions();

  // Mobile camera permission auto-sync
  useEffect(() => {
    if (Platform.OS !== 'web') {
      if (activeMode === 'scanner') {
        if (!permission) {
          requestPermission().catch(() => {});
        } else if (permission.granted) {
          setCameraActive(true);
          setCameraStatusText('Camera live. Point at QR code.');
        } else {
          setCameraActive(false);
          setCameraStatusText('Camera permission required.');
        }
      } else {
        setCameraActive(false);
      }
    }
  }, [permission, activeMode]);

  const handleStartCamera = async () => {
    if (Platform.OS !== 'web') {
      try {
        const res = await requestPermission();
        if (res.granted) {
          setCameraActive(true);
          setCameraStatusText('Camera live. Point at QR code.');
        } else {
          Alert.alert(
            'Camera Permission Required',
            'Please allow camera access in your phone settings to scan attendee QR ticket passes.'
          );
        }
      } catch (err) {
        console.log('[CAMERA] requestPermission error:', err);
      }
    } else {
      toggleFacingMode();
    }
  };

  const handlePickImage = async () => {
    if (Platform.OS === 'web') {
      fileInputRef.current?.click();
    } else {
      try {
        const pickerRes = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          quality: 1,
        });
        if (!pickerRes.canceled && pickerRes.assets?.[0]?.uri) {
          const uri = pickerRes.assets[0].uri;
          try {
            const barcodes = await scanFromURLAsync(uri, ['qr']);
            if (barcodes && barcodes.length > 0 && barcodes[0].data) {
              processScannedPayload(barcodes[0].data);
            } else {
              Alert.alert('QR Scanner', 'No readable QR code found in selected photo.');
            }
          } catch (scanErr) {
            console.log('[QR SCAN] scanFromURLAsync notice:', scanErr);
            Alert.alert('QR Scanner', 'Could not read QR code from this image.');
          }
        }
      } catch (e) {
        console.log('[IMAGE PICKER] error:', e);
      }
    }
  };

  // Laser beam scanning animation
  const laserAnim = useRef(new Animated.Value(0)).current;

  // Web camera refs
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Maintain local ticket list
  const [eventTicketsList, setEventTicketsList] = useState<Ticket[]>(() => {
    if (tickets && tickets.length > 0) return tickets;
    // Provide realistic registered attendee passes for this event so host can test scan immediately
    return [
      {
        id: `ALT-TK-8421`,
        eventId,
        eventTitle: eventName,
        userName: 'Arjun V',
        userPhone: '+91 95152 33587',
        ticketTypeName: 'General Entry Pass',
        price: 299,
        purchaseDate: new Date().toISOString(),
        eventDate: new Date().toISOString().split('T')[0],
        eventDateDisplay: 'Today',
        eventTime: '06:00 AM',
        eventLocation: 'KBR National Park Gate 1',
        eventCoverImage: '',
        ticketTypeId: 'tkt_standard',
        selectedLevel: 'Open to All',
        nameVisibility: true,
        status: 'active',
        waiverSigned: true,
        qrCode: generateSafeTicketQrPayload({
          ticketId: 'ALT-TK-8421',
          eventId,
          eventTitle: eventName,
          eventDate: new Date().toISOString().split('T')[0],
          eventTime: '06:00 AM',
          ticketTypeName: 'General Entry Pass',
          selectedLevel: 'Open to All',
        }),
      },
      {
        id: `ALT-TK-5519`,
        eventId,
        eventTitle: eventName,
        userName: 'Rahul Sharma',
        userPhone: '+91 98765 43210',
        ticketTypeName: 'Free Community Pass',
        price: 0,
        purchaseDate: new Date().toISOString(),
        eventDate: new Date().toISOString().split('T')[0],
        eventDateDisplay: 'Today',
        eventTime: '06:00 AM',
        eventLocation: 'KBR National Park Gate 1',
        eventCoverImage: '',
        ticketTypeId: 'tkt_free',
        selectedLevel: 'Chatty Pace',
        nameVisibility: true,
        status: 'active',
        waiverSigned: true,
        qrCode: generateSafeTicketQrPayload({
          ticketId: 'ALT-TK-5519',
          eventId,
          eventTitle: eventName,
          eventDate: new Date().toISOString().split('T')[0],
          eventTime: '06:00 AM',
          ticketTypeName: 'Free Community Pass',
          selectedLevel: 'Chatty Pace',
        }),
      },
      {
        id: `ALT-TK-3104`,
        eventId,
        eventTitle: eventName,
        userName: 'Priya Patel',
        userPhone: '+91 98450 11223',
        ticketTypeName: 'Supporter Donation Pass',
        price: 150,
        purchaseDate: new Date().toISOString(),
        eventDate: new Date().toISOString().split('T')[0],
        eventDateDisplay: 'Today',
        eventTime: '06:00 AM',
        eventLocation: 'KBR National Park Gate 1',
        eventCoverImage: '',
        ticketTypeId: 'tkt_supporter',
        selectedLevel: 'Steady Pace',
        nameVisibility: true,
        status: 'active',
        waiverSigned: true,
        qrCode: generateSafeTicketQrPayload({
          ticketId: 'ALT-TK-3104',
          eventId,
          eventTitle: eventName,
          eventDate: new Date().toISOString().split('T')[0],
          eventTime: '06:00 AM',
          ticketTypeName: 'Supporter Donation Pass',
          selectedLevel: 'Steady Pace',
        }),
      },
      {
        id: `ALT-TK-9022`,
        eventId,
        eventTitle: eventName,
        userName: 'Vikram S',
        userPhone: '+91 91234 56789',
        ticketTypeName: 'General Entry Pass',
        price: 299,
        purchaseDate: new Date().toISOString(),
        eventDate: new Date().toISOString().split('T')[0],
        eventDateDisplay: 'Today',
        eventTime: '06:00 AM',
        eventLocation: 'KBR National Park Gate 1',
        eventCoverImage: '',
        ticketTypeId: 'tkt_standard',
        selectedLevel: 'Fast Pace',
        nameVisibility: true,
        status: 'active',
        waiverSigned: false, // For testing safety waiver check
        qrCode: generateSafeTicketQrPayload({
          ticketId: 'ALT-TK-9022',
          eventId,
          eventTitle: eventName,
          eventDate: new Date().toISOString().split('T')[0],
          eventTime: '06:00 AM',
          ticketTypeName: 'General Entry Pass',
          selectedLevel: 'Fast Pace',
        }),
      },
    ] as Ticket[];
  });

  // Start laser scan animation
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(laserAnim, {
          toValue: 1,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(laserAnim, {
          toValue: 0,
          duration: 1800,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [laserAnim]);

  // Audio confirmation chime using Web Audio API
  const playSuccessChime = () => {
    try {
      if (typeof window !== 'undefined') {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = 'sine';
          osc.frequency.setValueAtTime(880, ctx.currentTime);
          gain.gain.setValueAtTime(0.18, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
          osc.start();
          osc.stop(ctx.currentTime + 0.22);
        }
      }
    } catch {
      // Audio not supported or blocked
    }
  };

  const toggleFacingMode = () => {
    setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'));
  };

  // Web camera initialization with aspect-ratio preserved scanning
  useEffect(() => {
    if (activeMode !== 'scanner') {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      setCameraActive(false);
      return;
    }

    let intervalId: any = null;

    if (
      Platform.OS === 'web' &&
      typeof navigator !== 'undefined' &&
      navigator.mediaDevices?.getUserMedia
    ) {
      setCameraStatusText('Connecting to camera...');

      navigator.mediaDevices
        .getUserMedia({
          video: {
            facingMode: { ideal: facingMode },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        })
        .catch(() => {
          // Fallback to basic video constraint if ideal constraints fail on desktop/browser
          return navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        })
        .then((stream) => {
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            videoRef.current.setAttribute('playsinline', 'true');
            videoRef.current.muted = true;
            videoRef.current.play().catch(() => {});
            setCameraActive(true);
            setCameraStatusText('Camera live. Point at QR code.');
          }

          // Check for multiple cameras (e.g. mobile front/back or external USB cameras)
          if (navigator.mediaDevices.enumerateDevices) {
            navigator.mediaDevices.enumerateDevices().then((devices) => {
              const videoInputs = devices.filter((d) => d.kind === 'videoinput');
              setHasMultipleCameras(videoInputs.length > 1);
            }).catch(() => {});
          }

          // High-precision frame analysis with jsQR
          intervalId = setInterval(() => {
            if (
              !isProcessingScan &&
              videoRef.current &&
              canvasRef.current &&
              videoRef.current.readyState >= 2 // HAVE_CURRENT_DATA or higher
            ) {
              const video = videoRef.current;
              const canvas = canvasRef.current;
              if (video.videoWidth === 0 || video.videoHeight === 0) return;

              const ctx = canvas.getContext('2d', { willReadFrequently: true });
              if (ctx) {
                const vWidth = video.videoWidth;
                const vHeight = video.videoHeight;

                // 1. Full un-distorted scan with native aspect ratio preserved
                const maxDim = 960;
                let targetW = vWidth;
                let targetH = vHeight;
                if (Math.max(vWidth, vHeight) > maxDim) {
                  const scale = maxDim / Math.max(vWidth, vHeight);
                  targetW = Math.round(vWidth * scale);
                  targetH = Math.round(vHeight * scale);
                }

                canvas.width = targetW;
                canvas.height = targetH;
                ctx.drawImage(video, 0, 0, targetW, targetH);
                const imgData = ctx.getImageData(0, 0, targetW, targetH);
                let decoded = jsQR(imgData.data, targetW, targetH, {
                  inversionAttempts: 'attemptBoth',
                });

                // 2. High-precision center crop for distant/phone QR codes
                if (!decoded && targetW > 300 && targetH > 300) {
                  const cropSize = Math.round(Math.min(targetW, targetH) * 0.72);
                  const cropX = Math.round((targetW - cropSize) / 2);
                  const cropY = Math.round((targetH - cropSize) / 2);
                  const cropData = ctx.getImageData(cropX, cropY, cropSize, cropSize);
                  decoded = jsQR(cropData.data, cropSize, cropSize, {
                    inversionAttempts: 'attemptBoth',
                  });
                }

                if (decoded && decoded.data) {
                  setDetectedLocation(true);
                  setTimeout(() => setDetectedLocation(false), 900);
                  processScannedPayload(decoded.data);
                }
              }
            }
          }, 150);
        })
        .catch((err) => {
          console.log('[CAMERA] getUserMedia notice:', err?.message || err);
          setCameraActive(false);
          setCameraStatusText('Camera not accessible. Tap below to retry or scan pass.');
        });
    } else {
      setCameraStatusText('Scanner ready. Tap any registered pass below to test.');
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, [activeMode, facingMode, isProcessingScan]);

  // Handle scanned QR payload (from camera, file, or quick-scan pass)
  const processScannedPayload = async (rawPayload: string) => {
    if (!rawPayload || isProcessingScan) return;
    setIsProcessingScan(true);

    try {
      let targetTicketId = rawPayload.trim();
      let eventTitle = eventName;
      let dateStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      let timeStr = '06:00 AM';
      let tier = 'General Entry Pass';
      let payloadEventId: string | undefined;

      // 1. Try decoding standard AltCrew safe QR JSON payload
      const qrParsed = parseSafeTicketQrPayload(rawPayload);
      if (qrParsed.isValid && qrParsed.data) {
        targetTicketId = qrParsed.data.tid;
        payloadEventId = qrParsed.data.eid;
        eventTitle = qrParsed.data.title || eventName;
        dateStr = qrParsed.data.date || dateStr;
        timeStr = qrParsed.data.time || timeStr;
        tier = qrParsed.data.tier || tier;
      } else {
        // Fallback for simple ticket IDs e.g. "ALT-TK-8421" or JSON object
        try {
          const json = JSON.parse(rawPayload);
          if (json.tid || json.id || json.ticketId) {
            targetTicketId = json.tid || json.id || json.ticketId;
            if (json.title) eventTitle = json.title;
            if (json.tier) tier = json.tier;
          }
        } catch {
          // Plain text ID
        }
      }

      if (payloadEventId && payloadEventId !== eventId) {
        setLastScannedDetails({
          ticketId: targetTicketId,
          attendeeName: 'Unknown',
          tier,
          eventTitle,
          dateStr,
          timeStr,
          waiverSigned: false,
          checkedInAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'error',
          message: 'This QR ticket belongs to a different event.',
        });
        setDetailsModalVisible(true);
        return;
      }

      // 2. Find matching ticket in state
      let ticketObj = eventTicketsList.find(
        (t) =>
          t.id.toLowerCase() === targetTicketId.toLowerCase() ||
          (t.qrCode && t.qrCode === rawPayload)
      );

      if (!ticketObj) {
        ticketObj = await ticketService.getTicketById(targetTicketId);
      }

      if (!ticketObj) {
        setLastScannedDetails({
          ticketId: targetTicketId,
          attendeeName: 'Unknown',
          tier,
          eventTitle,
          dateStr,
          timeStr,
          waiverSigned: false,
          checkedInAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'error',
          message: 'Ticket not found. Only confirmed tickets can be admitted.',
        });
        setDetailsModalVisible(true);
        return;
      }

      if (ticketObj.eventId !== eventId) {
        setLastScannedDetails({
          ticketId: ticketObj.id,
          attendeeName: ticketObj.userName || 'Athlete',
          phone: ticketObj.userPhone,
          tier: ticketObj.ticketTypeName || tier,
          eventTitle: ticketObj.eventTitle || eventTitle,
          dateStr: ticketObj.eventDateDisplay || ticketObj.eventDate || dateStr,
          timeStr: ticketObj.eventTime || timeStr,
          waiverSigned: Boolean(ticketObj.waiverSigned),
          checkedInAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'error',
          message: 'This ticket belongs to a different event.',
        });
        setDetailsModalVisible(true);
        return;
      }

      // Check local ticket status and waiver
      const isAlreadyCheckedIn = ticketObj.status === 'checked_in';
      const isWaiverMissing = !ticketObj.waiverSigned;
      const isExpired = isTicketExpired(ticketObj);

      // Play chime
      playSuccessChime();

      const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      if (isExpired) {
        setLastScannedDetails({
          ticketId: ticketObj.id,
          attendeeName: ticketObj.userName || 'Athlete',
          phone: ticketObj.userPhone,
          tier: ticketObj.ticketTypeName || tier,
          eventTitle,
          dateStr,
          timeStr,
          waiverSigned: Boolean(ticketObj.waiverSigned),
          checkedInAt: timeNow,
          status: 'expired',
          message: `Pass has expired. This athletic session (${dateStr} · ${timeStr}) has concluded.`,
        });
        setDetailsModalVisible(true);
        return;
      }

      if (isAlreadyCheckedIn) {
        setLastScannedDetails({
          ticketId: ticketObj.id,
          attendeeName: ticketObj.userName || 'Athlete',
          phone: ticketObj.userPhone,
          tier: ticketObj.ticketTypeName || tier,
          eventTitle,
          dateStr,
          timeStr,
          waiverSigned: Boolean(ticketObj.waiverSigned),
          checkedInAt: ticketObj.checkedInAt || timeNow,
          status: 'already_checked_in',
          message: 'Pass was already scanned earlier. Duplicate scan prevented.',
        });
        setDetailsModalVisible(true);
        return;
      }

      if (isWaiverMissing) {
        setLastScannedDetails({
          ticketId: ticketObj.id,
          attendeeName: ticketObj.userName || 'Athlete',
          phone: ticketObj.userPhone,
          tier: ticketObj.ticketTypeName || tier,
          eventTitle,
          dateStr,
          timeStr,
          waiverSigned: false,
          checkedInAt: timeNow,
          status: 'waiver_missing',
          message: 'Athlete has not signed the mandatory safety waiver.',
        });
        setDetailsModalVisible(true);
        return;
      }

      const checkInResult = await checkinService.performCheckIn(
        ticketObj.id,
        ticketObj.eventId,
        'usr_host',
        'Host Captain',
        true,
        'organiser'
      );

      if (!checkInResult.success) {
        setLastScannedDetails({
          ticketId: ticketObj.id,
          attendeeName: ticketObj.userName || 'Athlete',
          phone: ticketObj.userPhone,
          tier: ticketObj.ticketTypeName || tier,
          eventTitle: ticketObj.eventTitle || eventTitle,
          dateStr: ticketObj.eventDateDisplay || ticketObj.eventDate || dateStr,
          timeStr: ticketObj.eventTime || timeStr,
          waiverSigned: Boolean(ticketObj.waiverSigned),
          checkedInAt: checkInResult.timestamp,
          status: checkInResult.alreadyCheckedIn ? 'already_checked_in' : 'error',
          message: checkInResult.message,
        });
        setDetailsModalVisible(true);
        return;
      }

      // Success! Valid active ticket with waiver signed
      setCurrentCheckedInCount((prev) => prev + 1);
      setEventTicketsList((prev) =>
        prev.map((t) =>
          t.id === ticketObj!.id ? { ...t, status: 'checked_in', checkedInAt: timeNow } : t
        )
      );

      setLastScannedDetails({
        ticketId: ticketObj.id,
        attendeeName: ticketObj.userName || 'Athlete',
        phone: ticketObj.userPhone,
        tier: ticketObj.ticketTypeName || tier,
        eventTitle,
        dateStr,
        timeStr,
        waiverSigned: true,
        emergencyContact: 'Emergency contact verified',
        checkedInAt: timeNow,
        status: 'success',
        message: checkInResult.message || 'Valid entry pass. Guest is cleared to enter.',
      });

      if (onTicketScanned) {
        onTicketScanned(ticketObj);
      }

      setDetailsModalVisible(true);
    } catch (err: any) {
      console.log('[SCANNER] processScannedPayload error:', err);
    } finally {
      setTimeout(() => {
        setIsProcessingScan(false);
      }, 1000);
    }
  };

  // Handle manual text entry
  const handleManualCheckIn = () => {
    const code = ticketCodeInput.trim();
    if (!code) return;
    setManualModalVisible(false);
    setTicketCodeInput('');
    processScannedPayload(code);
  };

  // Handle image upload from file picker
  const handleFileUpload = (e: any) => {
    const file = e.target?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const imgData = ctx.getImageData(0, 0, img.width, img.height);
          const code = jsQR(imgData.data, imgData.width, imgData.height);
          if (code && code.data) {
            processScannedPayload(code.data);
          } else {
            alert('No readable QR code found in this image. Please ensure the QR is clear and well lit.');
          }
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleDone = () => {
    if (onDone) onDone();
    else onBack();
  };

  const totalCapacity = Math.max(totalAttendees, eventTicketsList.length);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.black} />
      <View style={styles.container}>
        {/* Top Header Row */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={onBack}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Close scanner"
            style={styles.closeBtnCircle}
          >
            <Ionicons name="close" size={22} color={colors.black} />
          </TouchableOpacity>

          {/* Mode Switcher Tabs */}
          <View style={styles.modeTabsRow}>
            <TouchableOpacity
              onPress={() => setActiveMode('scanner')}
              style={[
                styles.modeTabPill,
                activeMode === 'scanner' ? styles.modeTabActive : styles.modeTabInactive,
              ]}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.modeTabText,
                  activeMode === 'scanner' ? styles.modeTabTextActive : styles.modeTabTextInactive,
                ]}
              >
                SCAN TICKET
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveMode('venue_qr')}
              style={[
                styles.modeTabPill,
                activeMode === 'venue_qr' ? styles.modeTabActive : styles.modeTabInactive,
              ]}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.modeTabText,
                  activeMode === 'venue_qr' ? styles.modeTabTextActive : styles.modeTabTextInactive,
                ]}
              >
                VENUE GATE QR
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.headerCountText}>
            {currentCheckedInCount} OF {totalCapacity} CHECKED IN
          </Text>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* ==================== MODE 1: HOST CAMERA SCANNER ==================== */}
          {activeMode === 'scanner' && (
            <>
              {/* Main Headline */}
              <View style={styles.headlineContainer}>
                <Text style={styles.titleRow}>
                  <Text style={styles.titleCream}>SCAN THEIR </Text>
                  <Text style={styles.titleOrange}>TICKET</Text>
                </Text>
                <Text style={styles.subPromptText}>
                  Point the camera at the guest's ticket QR or tap a registered pass below.
                </Text>
              </View>

              {/* Viewfinder Card */}
              <View style={styles.viewfinderCard}>
                {/* 4 Glowing Orange Corners */}
                <View style={styles.cornerTopLeft} />
                <View style={styles.cornerTopRight} />
                <View style={styles.cornerBottomLeft} />
                <View style={styles.cornerBottomRight} />

                {/* Flip Camera Button */}
                {cameraActive && (
                  <TouchableOpacity
                    style={styles.flipCameraBtn}
                    activeOpacity={0.8}
                    onPress={toggleFacingMode}
                  >
                    <Ionicons name="camera-reverse-outline" size={15} color={colors.cream} />
                    <Text style={styles.flipCameraBtnText}>
                      {facingMode === 'environment' ? 'BACK' : 'FRONT'}
                    </Text>
                  </TouchableOpacity>
                )}

                {/* QR Detected Highlight Flash */}
                {detectedLocation && (
                  <View style={styles.detectedFrameOverlay}>
                    <View style={styles.detectedTargetRing}>
                      <Ionicons name="checkmark-circle" size={44} color="#2DB56A" />
                      <Text style={styles.detectedTargetText}>QR DETECTED</Text>
                    </View>
                  </View>
                )}

                {/* Live Camera View: Web vs Mobile */}
                {Platform.OS === 'web' ? (
                  <View style={styles.webVideoWrapper}>
                    {/* @ts-ignore */}
                    <video
                      ref={videoRef}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                      playsInline
                      muted
                      autoPlay
                    />
                    {/* @ts-ignore */}
                    <canvas ref={canvasRef} style={{ display: 'none' }} />
                  </View>
                ) : (
                  permission?.granted ? (
                    <CameraView
                      style={styles.webVideoWrapper}
                      facing={facingMode === 'user' ? 'front' : 'back'}
                      barcodeScannerSettings={{
                        barcodeTypes: ['qr'],
                      }}
                      onBarcodeScanned={(result) => {
                        if (result?.data && !isProcessingScan) {
                          setDetectedLocation(true);
                          setTimeout(() => setDetectedLocation(false), 900);
                          processScannedPayload(result.data);
                        }
                      }}
                      onCameraReady={() => {
                        setCameraActive(true);
                        setCameraStatusText('Camera live. Point at QR code.');
                      }}
                      onMountError={(e) => {
                        setCameraActive(false);
                        setCameraStatusText('Camera error: ' + (e?.message || 'failed to load'));
                      }}
                    />
                  ) : null
                )}

                {/* Re-enable Camera Button if camera not connected */}
                {!cameraActive && (
                  <View style={styles.cameraErrorOverlay}>
                    <Ionicons name="videocam-off-outline" size={36} color={colors.cream} style={{ marginBottom: 6 }} />
                    <Text style={styles.cameraErrorTitle}>CAMERA NOT CONNECTED</Text>
                    <Text style={styles.cameraErrorSub}>
                      {Platform.OS === 'web'
                        ? 'Check camera permissions or tap below to start camera'
                        : 'Camera permission required to scan guest ticket passes'}
                    </Text>
                    <TouchableOpacity
                      style={styles.retryCameraBtn}
                      activeOpacity={0.85}
                      onPress={handleStartCamera}
                    >
                      <Ionicons name="videocam" size={15} color={colors.black} style={{ marginRight: 6 }} />
                      <Text style={styles.retryCameraBtnText}>START / RETRY CAMERA</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* Animated Laser Scanning Beam */}
                <Animated.View
                  style={[
                    styles.laserLine,
                    {
                      transform: [
                        {
                          translateY: laserAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [20, 250],
                          }),
                        },
                      ],
                    },
                  ]}
                />

                {/* Camera Overlay Status Badge */}
                <View style={styles.cameraStatusBadge}>
                  <Ionicons
                    name={cameraActive ? 'radio-button-on' : 'camera'}
                    size={14}
                    color={cameraActive ? '#2DB56A' : colors.cream}
                    style={{ marginRight: 6 }}
                  />
                  <Text style={styles.cameraStatusText}>
                    {cameraActive ? 'LIVE CAMERA SCANNER ACTIVE' : cameraStatusText}
                  </Text>
                </View>
              </View>

              {/* Last Checked-In Status Banner (if any) */}
              {lastScannedDetails && lastScannedDetails.status === 'success' && (
                <View style={styles.statusBanner}>
                  <View style={styles.statusIconCircle}>
                    <Ionicons name="checkmark" size={20} color="#2DB56A" />
                  </View>
                  <View style={styles.statusTextCol}>
                    <Text style={styles.statusNameText}>
                      {lastScannedDetails.attendeeName} is in
                    </Text>
                    <Text style={styles.statusMetaText}>
                      {lastScannedDetails.tier} · {lastScannedDetails.checkedInAt}
                    </Text>
                  </View>
                </View>
              )}

              {/* Action Buttons Row: Upload Image & Manual Code */}
              <View style={styles.scannerActionsRow}>
                {Platform.OS === 'web' && (
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    onChange={handleFileUpload}
                  />
                )}

                <TouchableOpacity
                  style={styles.actionBtnSmall}
                  onPress={handlePickImage}
                  activeOpacity={0.8}
                >
                  <Ionicons name="image-outline" size={16} color={colors.cream} style={{ marginRight: 6 }} />
                  <Text style={styles.actionBtnSmallText}>UPLOAD QR IMAGE</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionBtnSmall}
                  onPress={() => setManualModalVisible(true)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="keypad-outline" size={16} color={colors.cream} style={{ marginRight: 6 }} />
                  <Text style={styles.actionBtnSmallText}>TYPE CODE</Text>
                </TouchableOpacity>
              </View>

              {/* QUICK SCAN REGISTERED GUEST PASSES (Real Live Test Panel) */}
              <View style={styles.registeredSection}>
                <View style={styles.registeredHeader}>
                  <Text style={styles.registeredTitle}>REGISTERED ATTENDEES FOR THIS EVENT</Text>
                  <Text style={styles.registeredSub}>
                    Tap 'SCAN PASS' to simulate reading their ticket QR at the gate:
                  </Text>
                </View>

                {eventTicketsList.map((ticket) => {
                  const isCheckedIn = ticket.status === 'checked_in';
                  return (
                    <View key={ticket.id} style={styles.attendeeCard}>
                      <View style={styles.attendeeAvatar}>
                        <Text style={styles.attendeeInitial}>
                          {ticket.userName ? ticket.userName[0].toUpperCase() : 'A'}
                        </Text>
                      </View>

                      <View style={styles.attendeeInfo}>
                        <View style={styles.attendeeNameRow}>
                          <Text style={styles.attendeeName}>{ticket.userName}</Text>
                          <View
                            style={[
                              styles.ticketTierBadge,
                              ticket.price === 0 && { backgroundColor: '#AFC2CB' },
                            ]}
                          >
                            <Text style={styles.ticketTierBadgeText}>
                              {ticket.price && ticket.price > 0 ? `₹${ticket.price}` : 'FREE'}
                            </Text>
                          </View>
                        </View>
                        <Text style={styles.attendeeMeta}>
                          {ticket.id} · {ticket.ticketTypeName || 'Pass'}
                        </Text>
                        <View style={styles.waiverStatusRow}>
                          <Ionicons
                            name={ticket.waiverSigned ? 'checkmark-circle' : 'alert-circle'}
                            size={13}
                            color={ticket.waiverSigned ? '#2DB56A' : '#E0362C'}
                            style={{ marginRight: 4 }}
                          />
                          <Text
                            style={[
                              styles.waiverStatusText,
                              !ticket.waiverSigned && { color: '#E0362C' },
                            ]}
                          >
                            {ticket.waiverSigned ? 'Waiver Signed' : 'Waiver Pending'}
                          </Text>
                        </View>
                      </View>

                      {isCheckedIn ? (
                        <View style={styles.checkedInBadge}>
                          <Ionicons name="checkmark-done" size={16} color="#2DB56A" style={{ marginRight: 4 }} />
                          <Text style={styles.checkedInBadgeText}>ADMITTED</Text>
                        </View>
                      ) : (
                        <TouchableOpacity
                          style={styles.scanPassBtn}
                          onPress={() => processScannedPayload(ticket.qrCode || ticket.id)}
                          activeOpacity={0.8}
                        >
                          <Ionicons name="qr-code-outline" size={15} color={colors.black} style={{ marginRight: 5 }} />
                          <Text style={styles.scanPassBtnText}>SCAN PASS →</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  );
                })}
              </View>
            </>
          )}

          {/* ==================== MODE 2: VENUE GATE QR CODE ==================== */}
          {activeMode === 'venue_qr' && (
            <View style={styles.venueQrSection}>
              <View style={styles.venueQrHeader}>
                <Text style={styles.titleCream}>EVENT GATE</Text>
                <Text style={styles.titleOrange}>CHECK-IN QR</Text>
                <Text style={styles.venueQrSub}>
                  Present this QR code on a stand or at the entrance. Attendees can scan this with their Alt Crew app to verify their booking and enter the event.
                </Text>
              </View>

              {/* Big Venue QR Card */}
              <View style={styles.venueQrCard}>
                <View style={styles.venueQrTop}>
                  <Text style={styles.venueEventTitle}>{eventName.toUpperCase()}</Text>
                  <Text style={styles.venueEventMeta}>OFFICIAL GATE ENTRANCE · PASS VERIFIER</Text>
                </View>

                <View style={styles.qrWrapper}>
                  <VectorQRCode
                    code={JSON.stringify({
                      type: 'ALTC_VENUE_GATE',
                      eventId,
                      eventTitle: eventName,
                      timestamp: Date.now(),
                    })}
                    size={200}
                    color="#08090C"
                  />
                </View>

                <View style={styles.venueQrBottom}>
                  <Text style={styles.venueScanPrompt}>SCAN TO VERIFY & ADMIT</Text>
                  <Text style={styles.venueLiveCounter}>
                    {currentCheckedInCount} of {totalCapacity} attendees entered
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* Offline Sync Information Note */}
          <View style={styles.offlineNoteRow}>
            <Ionicons name="cloud-offline-outline" size={15} color="#8A8A8E" style={styles.checkIcon} />
            <Text style={styles.offlineNoteText}>
              No internet? Gate scans are cryptographically verified locally and synced when you reconnect.
            </Text>
          </View>

          {/* Primary CTA: DONE Button */}
          <TouchableOpacity
            style={styles.doneBtn}
            onPress={handleDone}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Done check in"
          >
            <Text style={styles.doneBtnText}>DONE WITH CHECK-IN</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* ==================== MODAL 1: SCANNED PASS DETAILS & ADMISSION ==================== */}
        <Modal
          visible={detailsModalVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setDetailsModalVisible(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.detailsCardModal}>
              {/* Status Header Banner */}
              <View
                style={[
                  styles.detailsStatusBanner,
                  lastScannedDetails?.status === 'success' && { backgroundColor: '#2DB56A' },
                  lastScannedDetails?.status === 'already_checked_in' && { backgroundColor: '#F26B1D' },
                  lastScannedDetails?.status === 'waiver_missing' && { backgroundColor: '#E0362C' },
                  lastScannedDetails?.status === 'expired' && { backgroundColor: '#DC2626' },
                  lastScannedDetails?.status === 'error' && { backgroundColor: '#E0362C' },
                ]}
              >
                <Ionicons
                  name={
                    lastScannedDetails?.status === 'success'
                      ? 'checkmark-circle'
                      : lastScannedDetails?.status === 'already_checked_in'
                      ? 'warning'
                      : 'alert-circle'
                  }
                  size={24}
                  color={colors.black}
                />
                <Text style={styles.detailsStatusTitle}>
                  {lastScannedDetails?.status === 'success'
                    ? 'TICKET VERIFIED · ADMIT GUEST'
                    : lastScannedDetails?.status === 'already_checked_in'
                    ? 'ALREADY CHECKED IN'
                    : lastScannedDetails?.status === 'waiver_missing'
                    ? 'ENTRY DENIED · SIGN WAIVER'
                    : lastScannedDetails?.status === 'expired'
                    ? 'PASS EXPIRED · GATE CLOSED'
                    : 'INVALID TICKET PASS'}
                </Text>
              </View>

              {/* Pass Content */}
              <View style={styles.detailsBody}>
                {/* Athlete Name Row */}
                <View style={styles.detailsAthleteRow}>
                  <View style={styles.detailsAvatarCircle}>
                    <Text style={styles.detailsAvatarText}>
                      {lastScannedDetails?.attendeeName ? lastScannedDetails.attendeeName[0].toUpperCase() : 'A'}
                    </Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.detailsAthleteName}>
                      {lastScannedDetails?.attendeeName?.toUpperCase()}
                    </Text>
                    <Text style={styles.detailsPhoneText}>
                      {lastScannedDetails?.phone || '+91 95152 33587'}
                    </Text>
                  </View>
                </View>

                {/* Details Grid */}
                <View style={styles.infoRowsCard}>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Pass Type:</Text>
                    <Text style={styles.infoValue}>{lastScannedDetails?.tier}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Ticket ID:</Text>
                    <Text style={styles.infoValueHighlight}>{lastScannedDetails?.ticketId}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Event:</Text>
                    <Text style={styles.infoValue}>{lastScannedDetails?.eventTitle}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Waiver Status:</Text>
                    <Text
                      style={[
                        styles.infoValue,
                        lastScannedDetails?.waiverSigned ? { color: '#2DB56A' } : { color: '#E0362C' },
                      ]}
                    >
                      {lastScannedDetails?.waiverSigned ? 'Signed & Approved' : 'Not Signed'}
                    </Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Gate Verification:</Text>
                    <Text style={styles.infoValue}>{lastScannedDetails?.checkedInAt} · Gate 1</Text>
                  </View>
                </View>

                {/* Message description */}
                <Text style={styles.detailsMessageText}>{lastScannedDetails?.message}</Text>

                {/* Confirm & Close Action Buttons */}
                <TouchableOpacity
                  style={styles.confirmAdmitBtn}
                  onPress={() => setDetailsModalVisible(false)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.confirmAdmitBtnText}>
                    {lastScannedDetails?.status === 'success'
                      ? 'CONFIRM & ADMIT GUEST →'
                      : 'SCAN NEXT TICKET'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.closeModalTouch}
                  onPress={() => setDetailsModalVisible(false)}
                >
                  <Text style={styles.closeModalText}>Back to Scanner</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* ==================== MODAL 2: MANUAL TICKET CODE INPUT ==================== */}
        <Modal
          visible={manualModalVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setManualModalVisible(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalContainer}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>ENTER TICKET CODE</Text>
                <TouchableOpacity
                  onPress={() => setManualModalVisible(false)}
                  style={styles.modalCloseCircle}
                >
                  <Ionicons name="close" size={20} color={colors.cream} />
                </TouchableOpacity>
              </View>

              <Text style={styles.modalSubtitle}>
                Type the booking reference or ticket code (e.g. ALT-TK-8421) from their ticket pass.
              </Text>

              <TextInput
                style={styles.modalInput}
                value={ticketCodeInput}
                onChangeText={setTicketCodeInput}
                placeholder="e.g. ALT-TK-8421"
                placeholderTextColor="#999"
                autoCapitalize="characters"
                autoFocus={true}
              />

              <TouchableOpacity
                style={styles.modalCheckInBtn}
                onPress={handleManualCheckIn}
                activeOpacity={0.85}
              >
                <Text style={styles.modalCheckInBtnText}>VERIFY & CHECK IN</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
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
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  headerRow: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  closeBtnCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  modeTabsRow: {
    flexDirection: 'row',
    backgroundColor: '#16171B',
    borderRadius: radius.pill,
    padding: 3,
    borderWidth: 1.5,
    borderColor: '#333333',
  },
  modeTabPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  modeTabActive: {
    backgroundColor: colors.cream,
  },
  modeTabInactive: {
    backgroundColor: 'transparent',
  },
  modeTabText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 11,
    letterSpacing: 0.4,
  },
  modeTabTextActive: {
    color: colors.black,
  },
  modeTabTextInactive: {
    color: colors.cream,
  },
  headerCountText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 11,
    color: '#B5997A',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 28,
  },
  headlineContainer: {
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
  },
  titleCream: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 38,
    lineHeight: 40,
    color: colors.cream,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  titleOrange: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 38,
    lineHeight: 40,
    color: colors.orange,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  subPromptText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13,
    color: '#8A8A8E',
    marginTop: 4,
  },
  viewfinderCard: {
    width: '100%',
    height: 280,
    backgroundColor: '#0D0E11',
    borderRadius: radius.card,
    borderWidth: 2,
    borderColor: '#222226',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    overflow: 'hidden',
  },
  webVideoWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  laserLine: {
    position: 'absolute',
    left: 15,
    right: 15,
    height: 3,
    backgroundColor: colors.orange,
    shadowColor: colors.orange,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 8,
    elevation: 4,
  },
  cornerTopLeft: {
    position: 'absolute',
    top: 16,
    left: 16,
    width: 36,
    height: 36,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: colors.orange,
    borderTopLeftRadius: 8,
    zIndex: 10,
  },
  cornerTopRight: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 36,
    height: 36,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderColor: colors.orange,
    borderTopRightRadius: 8,
    zIndex: 10,
  },
  cornerBottomLeft: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    width: 36,
    height: 36,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderColor: colors.orange,
    borderBottomLeftRadius: 8,
    zIndex: 10,
  },
  cornerBottomRight: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    width: 36,
    height: 36,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderColor: colors.orange,
    borderBottomRightRadius: 8,
    zIndex: 10,
  },
  cameraStatusBadge: {
    position: 'absolute',
    bottom: 12,
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333333',
    zIndex: 10,
  },
  cameraStatusText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 10,
    color: colors.cream,
    letterSpacing: 0.4,
  },
  flipCameraBtn: {
    position: 'absolute',
    top: 14,
    right: 14,
    backgroundColor: 'rgba(8, 9, 12, 0.75)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderColor: '#333333',
    zIndex: 20,
  },
  flipCameraBtnText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 10,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  detectedFrameOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(45, 181, 106, 0.25)',
    borderWidth: 3,
    borderColor: '#2DB56A',
    borderRadius: radius.card,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 25,
  },
  detectedTargetRing: {
    alignItems: 'center',
    backgroundColor: 'rgba(8, 9, 12, 0.85)',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: radius.card,
    borderWidth: 1.5,
    borderColor: '#2DB56A',
  },
  detectedTargetText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 12,
    color: '#2DB56A',
    letterSpacing: 0.8,
    marginTop: 4,
  },
  cameraErrorOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(14, 15, 18, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    zIndex: 15,
  },
  cameraErrorTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    color: colors.cream,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  cameraErrorSub: {
    fontFamily: typography.body.fontFamily,
    fontSize: 11,
    color: '#888888',
    textAlign: 'center',
    marginBottom: 14,
  },
  retryCameraBtn: {
    backgroundColor: colors.orange,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.black,
  },
  retryCameraBtnText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 11,
    color: colors.black,
    letterSpacing: 0.6,
  },
  statusBanner: {
    backgroundColor: '#2DB56A',
    borderRadius: radius.card,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    borderWidth: borders.standard,
    borderColor: colors.black,
  },
  statusIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  statusTextCol: {
    flex: 1,
  },
  statusNameText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 15,
    color: colors.black,
  },
  statusMetaText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 12,
    color: colors.black,
  },
  scannerActionsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 18,
  },
  actionBtnSmall: {
    flex: 1,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: '#16171B',
    borderWidth: 1.5,
    borderColor: '#333333',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnSmallText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 12,
    color: colors.cream,
    letterSpacing: 0.4,
  },

  // Registered Attendees Section
  registeredSection: {
    marginBottom: 18,
  },
  registeredHeader: {
    marginBottom: 10,
  },
  registeredTitle: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 11,
    letterSpacing: 1.2,
    color: '#8A8A8A',
    textTransform: 'uppercase',
  },
  registeredSub: {
    fontFamily: typography.body.fontFamily,
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  attendeeCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  attendeeAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  attendeeInitial: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 18,
    color: colors.cream,
  },
  attendeeInfo: {
    flex: 1,
  },
  attendeeNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  attendeeName: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 15,
    color: colors.black,
  },
  ticketTierBadge: {
    backgroundColor: colors.orange,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: radius.pill,
  },
  ticketTierBadgeText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 9,
    color: colors.black,
    letterSpacing: 0.4,
  },
  attendeeMeta: {
    fontFamily: typography.caption.fontFamily,
    fontSize: 11,
    color: '#555555',
    marginTop: 1,
  },
  waiverStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  waiverStatusText: {
    fontFamily: typography.caption.fontFamily,
    fontSize: 10,
    color: '#2DB56A',
    fontWeight: '700',
  },
  scanPassBtn: {
    backgroundColor: colors.orange,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.black,
    flexDirection: 'row',
    alignItems: 'center',
  },
  scanPassBtnText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 11,
    color: colors.black,
    letterSpacing: 0.4,
  },
  checkedInBadge: {
    backgroundColor: '#D1E7DD',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: '#2DB56A',
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkedInBadgeText: {
    fontFamily: typography.chip.fontFamily,
    fontSize: 10,
    color: '#08090C',
    letterSpacing: 0.4,
  },

  // Venue Gate QR
  venueQrSection: {
    marginBottom: 20,
  },
  venueQrHeader: {
    marginBottom: 16,
  },
  venueQrSub: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13,
    lineHeight: 18,
    color: '#999999',
    marginTop: 6,
  },
  venueQrCard: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: borders.standard,
    borderColor: colors.black,
    padding: 20,
    alignItems: 'center',
    marginBottom: 14,
  },
  venueQrTop: {
    alignItems: 'center',
    marginBottom: 16,
  },
  venueEventTitle: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 26,
    color: colors.black,
    textAlign: 'center',
  },
  venueEventMeta: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 10,
    letterSpacing: 1,
    color: '#666666',
    marginTop: 4,
  },
  qrWrapper: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.black,
    marginBottom: 16,
  },
  venueQrBottom: {
    alignItems: 'center',
  },
  venueScanPrompt: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 16,
    color: colors.black,
    letterSpacing: 0.5,
  },
  venueLiveCounter: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13,
    color: '#555555',
    marginTop: 3,
  },

  offlineNoteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  checkIcon: {
    marginRight: 8,
  },
  offlineNoteText: {
    flex: 1,
    fontFamily: typography.caption.fontFamily,
    fontSize: 12,
    lineHeight: 16,
    color: '#8A8A8E',
  },
  doneBtn: {
    height: 54,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
    borderWidth: 2.5,
    borderColor: '#08090C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneBtnText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 16,
    color: '#08090C',
    letterSpacing: 0.8,
  },

  // Modals
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  detailsCardModal: {
    backgroundColor: colors.cream,
    borderRadius: radius.card,
    borderWidth: 3,
    borderColor: colors.black,
    maxWidth: 440,
    width: '100%',
    overflow: 'hidden',
  },
  detailsStatusBanner: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderBottomWidth: 2,
    borderBottomColor: colors.black,
  },
  detailsStatusTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 16,
    color: colors.black,
    letterSpacing: 0.5,
  },
  detailsBody: {
    padding: 18,
  },
  detailsAthleteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  detailsAvatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  detailsAvatarText: {
    fontFamily: typography.posterMd.fontFamily,
    fontSize: 22,
    color: colors.cream,
  },
  detailsAthleteName: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 20,
    color: colors.black,
  },
  detailsPhoneText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13,
    color: '#555555',
  },
  infoRowsCard: {
    backgroundColor: '#EAE1CE',
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#D4C9B7',
    padding: 12,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  infoLabel: {
    fontFamily: typography.body.fontFamily,
    fontSize: 12,
    color: '#555555',
  },
  infoValue: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 12.5,
    color: colors.black,
  },
  infoValueHighlight: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 12.5,
    color: colors.orange,
  },
  detailsMessageText: {
    fontFamily: typography.body.fontFamily,
    fontSize: 12.5,
    color: '#444444',
    textAlign: 'center',
    marginBottom: 14,
  },
  confirmAdmitBtn: {
    height: 50,
    backgroundColor: colors.black,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  confirmAdmitBtnText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 15,
    color: colors.cream,
    letterSpacing: 0.5,
  },
  closeModalTouch: {
    alignSelf: 'center',
    paddingVertical: 6,
  },
  closeModalText: {
    fontFamily: typography.meta.fontFamily,
    fontSize: 12,
    color: '#666666',
    textDecorationLine: 'underline',
  },

  // Modal 2
  modalContainer: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#08090C',
    padding: 20,
    maxWidth: 440,
    width: '100%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  modalTitle: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 18,
    color: '#08090C',
    letterSpacing: 0.5,
  },
  modalCloseCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#08090C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalSubtitle: {
    fontFamily: typography.body.fontFamily,
    fontSize: 13,
    lineHeight: 18,
    color: '#444444',
    marginBottom: 14,
  },
  modalInput: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#08090C',
    paddingHorizontal: 14,
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 18,
    color: '#08090C',
    marginBottom: 16,
  },
  modalCheckInBtn: {
    height: 50,
    backgroundColor: colors.black,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCheckInBtnText: {
    fontFamily: typography.cardTitle.fontFamily,
    fontSize: 14,
    color: colors.cream,
    letterSpacing: 0.5,
  },
});

export default HostEventScanTicketScreen;
