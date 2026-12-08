import type { CapacitorConfig } from '@capacitor/cli';

// appId must match the Google Play package name and the Apple bundle ID.
// Placeholder until the client confirms the final name.
const config: CapacitorConfig = {
  appId: 'com.sunnahsaathi.app',
  appName: 'Sunnah Saathi',
  webDir: 'dist',
  plugins: {
    FirebaseAuthentication: { skipNativeAuth: true, providers: ['google.com', 'apple.com'] },
    LocalNotifications: { smallIcon: 'ic_stat_icon', iconColor: '#0e6b6b' },
  },
};
export default config;
