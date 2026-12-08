// Cloud layer: parent login (Google / Apple), family sync, backup, one active device.
// It switches on only when the Firebase keys are present (.env: VITE_FIREBASE_*);
// without them the app keeps working fully offline on the device, as before.
//
// Firestore layout
//   families/{uid}                 { children, goal, premium, session, updatedAt }
//   families/{uid}/progress/{cid}  Progress of one child
//   admins/{uid}                   { role: 'owner' | 'editor' | 'viewer' }  (admin panel)
// `premium` is written only by the server (store purchase webhook); see firestore.rules.
import type { Family } from '../family';
import type { Progress } from '../progress';

const env = import.meta.env;
const config = {
  apiKey: env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: env.VITE_FIREBASE_SENDER_ID as string | undefined,
  appId: env.VITE_FIREBASE_APP_ID as string | undefined,
};

export const cloudEnabled = () => !!config.apiKey && !!config.projectId;

export type CloudUser = { uid: string; name: string; email: string };

// A random id kept on this device, used for the "one device at a time" rule.
export function deviceId(): string {
  const k = 'ekdin.device';
  let id = localStorage.getItem(k);
  if (!id) { id = crypto.randomUUID(); localStorage.setItem(k, id); }
  return id;
}

// Firebase is loaded only when used, so the offline app stays small.
let sdk: Promise<{
  app: typeof import('firebase/app'); auth: typeof import('firebase/auth'); fs: typeof import('firebase/firestore');
  a: import('firebase/auth').Auth; db: import('firebase/firestore').Firestore;
}> | null = null;

export function load() {
  if (!sdk) sdk = (async () => {
    const [app, auth, fs] = await Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/firestore')]);
    const fb = app.initializeApp(config as Record<string, string>);
    const { Capacitor } = await import('@capacitor/core');
    // Inside the phone app the WebView needs IndexedDB persistence to stay signed in.
    const a = Capacitor.isNativePlatform() ? auth.initializeAuth(fb, { persistence: auth.indexedDBLocalPersistence }) : auth.getAuth(fb);
    // Offline cache: lessons and diary work without internet and sync later.
    const db = fs.initializeFirestore(fb, { localCache: fs.persistentLocalCache() });
    return { app, auth, fs, a, db };
  })();
  return sdk;
}

export async function onUser(cb: (u: CloudUser | null) => void) {
  if (!cloudEnabled()) { cb(null); return () => {}; }
  const { auth, a } = await load();
  return auth.onAuthStateChanged(a, (u) => cb(u ? { uid: u.uid, name: u.displayName || '', email: u.email || '' } : null));
}

export async function signIn(provider: 'google' | 'apple') {
  const { auth, a } = await load();
  const { Capacitor } = await import('@capacitor/core');
  if (Capacitor.isNativePlatform()) {
    // Phone app: native Google / Apple sign-in sheet, then sign in to Firebase with its token.
    const { FirebaseAuthentication } = await import('@capacitor-firebase/authentication');
    if (provider === 'google') {
      const r = await FirebaseAuthentication.signInWithGoogle({ skipNativeAuth: true });
      await auth.signInWithCredential(a, auth.GoogleAuthProvider.credential(r.credential?.idToken));
    } else {
      const r = await FirebaseAuthentication.signInWithApple({ skipNativeAuth: true });
      const cred = new auth.OAuthProvider('apple.com').credential({ idToken: r.credential?.idToken, rawNonce: r.credential?.nonce });
      await auth.signInWithCredential(a, cred);
    }
    return;
  }
  const p = provider === 'google' ? new auth.GoogleAuthProvider() : new auth.OAuthProvider('apple.com');
  if (p instanceof auth.OAuthProvider) { p.addScope('email'); p.addScope('name'); }
  await auth.signInWithPopup(a, p);
}

export async function signOut() {
  const { auth, a } = await load();
  await auth.signOut(a);
}

export async function deleteAccount(uid: string) {
  const { fs, db, a } = await load();
  const snap = await fs.getDocs(fs.collection(db, 'families', uid, 'progress'));
  await Promise.all(snap.docs.map((d) => fs.deleteDoc(d.ref)));
  await fs.deleteDoc(fs.doc(db, 'families', uid));
  await a.currentUser?.delete();
}

type FamilyDoc = Pick<Family, 'children' | 'goal'> & { premium?: boolean; session?: { device: string; at: number } };

/** First sign-in on a device: upload local data if the account is new, otherwise load the account's data. */
export async function pullOrPush(uid: string, local: Family): Promise<Family> {
  const { fs, db } = await load();
  const ref = fs.doc(db, 'families', uid);
  const snap = await fs.getDoc(ref);
  if (!snap.exists()) {
    await pushFamily(uid, local, true);
    return local;
  }
  const d = snap.data() as FamilyDoc;
  const progress = await fs.getDocs(fs.collection(db, 'families', uid, 'progress'));
  const data: Record<string, Progress> = {};
  progress.forEach((p) => { data[p.id] = p.data() as Progress; });
  const children = d.children || [];
  return {
    ...local, children, goal: d.goal || local.goal, data,
    active: children.some((c) => c.id === local.active) ? local.active : children[0]?.id || null,
    unlocked: local.unlocked || !!d.premium,
  };
}

/** Save the family (children, goal) and every child's progress. */
export async function pushFamily(uid: string, f: Family, first = false) {
  const { fs, db } = await load();
  const batch = fs.writeBatch(db);
  const base: Record<string, unknown> = { children: f.children, goal: f.goal, updatedAt: fs.serverTimestamp() };
  if (first) base.createdAt = fs.serverTimestamp();
  batch.set(fs.doc(db, 'families', uid), base, { merge: true });
  for (const c of f.children) if (f.data[c.id]) batch.set(fs.doc(db, 'families', uid, 'progress', c.id), f.data[c.id]);
  await batch.commit();
}

/** Claim this device as the one active device of the account. */
export async function claimDevice(uid: string) {
  const { fs, db } = await load();
  await fs.setDoc(fs.doc(db, 'families', uid), { session: { device: deviceId(), at: Date.now() } }, { merge: true });
}

/**
 * Watch the family document: tells when another device has taken over the account
 * (the client rule: one device signed in at a time) and when premium changes after a purchase.
 */
export async function watchFamily(uid: string, cb: (e: { otherDevice: boolean; premium: boolean }) => void) {
  const { fs, db } = await load();
  return fs.onSnapshot(fs.doc(db, 'families', uid), (s) => {
    const d = s.data() as FamilyDoc | undefined;
    if (!d) return;
    cb({ otherDevice: !!d.session && d.session.device !== deviceId(), premium: !!d.premium });
  });
}

/** Once a day: record that this family used the app (for daily/weekly/monthly active users). */
export async function markActive(uid: string) {
  const day = new Date().toLocaleDateString('en-CA');
  const k = 'ekdin.active.' + uid;
  if (localStorage.getItem(k) === day) return;
  const { fs, db } = await load();
  await fs.setDoc(fs.doc(db, 'activity', day, 'users', uid), { at: fs.serverTimestamp() });
  localStorage.setItem(k, day);
}

/** Call a Cloud Function (admin panel). */
export async function callFn<T = unknown>(name: string, data: unknown): Promise<T> {
  const fns = await import('firebase/functions');
  const app = (await import('firebase/app')).getApp();
  await load();
  const r = await fns.httpsCallable(fns.getFunctions(app), name)(data);
  return r.data as T;
}
