import React from 'react';
import { LogBox, Platform, View, ActivityIndicator } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Anton_400Regular } from '@expo-google-fonts/anton';
import {
  Archivo_400Regular,
  Archivo_500Medium,
  Archivo_600SemiBold,
  Archivo_700Bold,
  Archivo_800ExtraBold,
} from '@expo-google-fonts/archivo';
import { AppProvider } from './src/store/AppContext';
import { MainNavigation } from './src/navigation/MainNavigation';
import { ErrorBoundary } from './src/components/common/ErrorBoundary';

// Web Desktop Style Reset (Ensures dark inputs, transparent autofill, no white boxes)
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  const existing = document.getElementById('altcrew-web-desktop-styles');
  if (!existing) {
    const style = document.createElement('style');
    style.id = 'altcrew-web-desktop-styles';
    style.textContent = `
      * {
        box-sizing: border-box;
      }
      *:focus, *:focus-visible {
        outline: none !important;
        box-shadow: none !important;
      }
      body, html {
        background-color: #08090C !important;
        margin: 0;
        padding: 0;
        overflow-x: hidden;
      }
      input, textarea, select {
        background-color: transparent !important;
        color: inherit !important;
        outline: none !important;
        border: none !important;
        box-shadow: none !important;
      }
      input:-webkit-autofill,
      input:-webkit-autofill:hover, 
      input:-webkit-autofill:focus {
        -webkit-text-fill-color: #08090C !important;
        -webkit-box-shadow: 0 0 0px 1000px transparent inset !important;
        transition: background-color 5000s ease-in-out 0s;
      }
    `;
    document.head.appendChild(style);
  }
}

// Ignore transient office Wi-Fi reconnect and benign warnings
LogBox.ignoreLogs([
  'Cannot connect to Expo CLI',
  'SafeAreaView has been deprecated',
  'source.uri should not be an empty string',
  'Backend profile update fallback',
  'Backend currently offline',
  'ApiError: Backend currently offline',
  'Backend pre-booking waiver dispatch fallback',
  'Backend requestOtp unavailable',
  'Backend verifyOtp unavailable',
  'Backend ticket reservation unavailable',
  'Backend logout',
  'Backend deleteAccount',
  'Request to /api/v1/',
  'timed out after',
]);

// Production Global JS Exception Handler
if (typeof globalThis !== 'undefined' && (globalThis as any).ErrorUtils) {
  const originalHandler = (globalThis as any).ErrorUtils.getGlobalHandler();
  (globalThis as any).ErrorUtils.setGlobalHandler((error: any, isFatal?: boolean) => {
    console.error('[GLOBAL_EXCEPTION_TRAP]', isFatal ? '[FATAL]' : '[NON-FATAL]', error);
    if (originalHandler) {
      originalHandler(error, isFatal);
    }
  });
}

export default function App() {
  const [fontsLoaded] = useFonts({
    Anton_400Regular,
    Archivo_400Regular,
    Archivo_500Medium,
    Archivo_600SemiBold,
    Archivo_700Bold,
    Archivo_800ExtraBold,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: '#000000', alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#F26B1D" />
      </View>
    );
  }

  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <AppProvider>
          <StatusBar style="light" />
          <MainNavigation />
        </AppProvider>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}
