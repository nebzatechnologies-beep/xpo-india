import type { CapacitorConfig } from '@capacitor/cli';

/**
 * XPO India — Android (Capacitor) wrapper.
 *
 * The app is full-stack Next.js (API routes, SSR, middleware), so it cannot be a
 * static export. Instead the native shell loads the deployed site via `server.url`
 * and ships a small branded fallback bundle (mobile/www) for the loading/offline
 * state. Override the URL per environment with CAP_SERVER_URL (e.g. a staging host
 * or the Firebase default domain) without editing this file.
 */
const serverUrl = process.env.CAP_SERVER_URL || 'https://xpoindia.com';

const config: CapacitorConfig = {
  appId: 'com.xpoindia.app',
  appName: 'XPO India',
  webDir: 'mobile/www',
  server: {
    url: serverUrl,
    cleartext: false,
    androidScheme: 'https',
    // Keep navigation to the XPO domains inside the app; everything else
    // (payment gateways, WhatsApp, tel:) opens in the system browser/app.
    allowNavigation: ['xpoindia.com', '*.xpoindia.com', '*.web.app', '*.firebaseapp.com'],
  },
  android: {
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#F6F6F4',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#FFFFFF',
    },
  },
};

export default config;
