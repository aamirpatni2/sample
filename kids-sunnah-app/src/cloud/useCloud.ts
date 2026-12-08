import { useEffect, useRef, useState } from 'react';
import type { Family } from '../family';
import { TEST_MODE } from '../family';
import { configureBilling } from '../billing';
import { markActive, claimDevice, cloudEnabled, onUser, pullOrPush, pushFamily, signOut, watchFamily, type CloudUser } from './cloud';

/** Connects the family to the parent's account: load on sign-in, save on every change, one device at a time. */
export function useCloud(fam: Family, setFam: (f: Family) => void) {
  const [user, setUser] = useState<CloudUser | null>(null);
  const [ready, setReady] = useState(false);     // cloud data loaded for this user
  const [kicked, setKicked] = useState(false);   // signed out because another device signed in
  const famRef = useRef(fam); famRef.current = fam;

  useEffect(() => {
    if (!cloudEnabled()) return;
    let stopWatch: (() => void) | undefined;
    let stopAuth: (() => void) | undefined;
    onUser(async (u) => {
      stopWatch?.(); stopWatch = undefined;
      setUser(u); setReady(false);
      if (!u) return;
      const merged = await pullOrPush(u.uid, famRef.current);
      setFam(merged);
      await claimDevice(u.uid);
      void markActive(u.uid).catch(() => {});
      void configureBilling(u.uid).catch(() => {});
      setReady(true);
      stopWatch = await watchFamily(u.uid, ({ otherDevice, premium }) => {
        if (otherDevice) {
          setKicked(true);
          setFam({ ...famRef.current, unlocked: TEST_MODE });
          void signOut();
          return;
        }
        if (premium && !famRef.current.unlocked) setFam({ ...famRef.current, unlocked: true });
      });
    }).then((s) => { stopAuth = s; });
    return () => { stopWatch?.(); stopAuth?.(); };
  }, []);

  // Save changes to the account (debounced).
  useEffect(() => {
    if (!user || !ready) return;
    const t = setTimeout(() => { void pushFamily(user.uid, fam).catch(() => { /* offline: Firestore retries */ }); }, 1500);
    return () => clearTimeout(t);
  }, [fam, user, ready]);

  return { enabled: cloudEnabled(), user, kicked, clearKicked: () => setKicked(false) };
}
