// Push notifications from the admin panel: phone apps subscribe to the "all" topic.
import { cloudEnabled } from './cloud';

export async function enablePush() {
  if (!cloudEnabled()) return; // Firebase not set up yet (e.g. preview builds)
  const { Capacitor } = await import('@capacitor/core');
  if (!Capacitor.isNativePlatform()) return;
  const { FirebaseMessaging } = await import('@capacitor-firebase/messaging');
  const perm = await FirebaseMessaging.requestPermissions();
  if (perm.receive !== 'granted') return;
  await FirebaseMessaging.subscribeToTopic({ topic: 'all' });
}
