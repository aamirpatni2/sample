// Admin panel data. Uses Firebase when the keys are set; otherwise shows demo data
// so the panel can be reviewed before the client's Firebase project exists.
import { callFn, cloudEnabled, load } from '../cloud/cloud';

export type Role = 'owner' | 'editor' | 'viewer';
export type Stats = {
  users: number; children: number; paid: number; free: number; purchases: number; newThisWeek: number;
  dau: number; wau: number; mau: number;
  lessonsCompleted: number; gameStars: number; sunnahsConfirmed: number; badgesEarned: number;
  topLessons: [string, number][]; at?: string;
};
export type Admin = { uid: string; email: string; role: Role };
export type Note = { id: string; title: string; body: string; at: string };

export const demo = !cloudEnabled();

const DEMO_STATS: Stats = {
  users: 1240, children: 2310, paid: 318, free: 922, purchases: 341, newThisWeek: 96,
  dau: 412, wau: 803, mau: 1105,
  lessonsCompleted: 18450, gameStars: 47210, sunnahsConfirmed: 66380, badgesEarned: 3920,
  topLessons: [['wake', 1180], ['wudu', 1102], ['miswak', 1040], ['eat', 990], ['sleep', 951], ['salah', 702], ['masjid', 655], ['clothes', 610]],
  at: new Date().toISOString(),
};
let demoAdmins: Admin[] = [{ uid: '1', email: 'owner@example.com', role: 'owner' }, { uid: '2', email: 'editor@example.com', role: 'editor' }];
let demoNotes: Note[] = [{ id: '1', title: 'Jumu‘ah Mubarak 🌙', body: 'Today is Friday — read Surah Al-Kahf and send salawat!', at: new Date(Date.now() - 86400000 * 3).toISOString() }];

export async function adminSignIn() {
  if (demo) return { email: 'owner@example.com', role: 'owner' as Role };
  const { auth, a, fs, db } = await load();
  if (!a.currentUser) await auth.signInWithPopup(a, new auth.GoogleAuthProvider());
  const u = a.currentUser!;
  const d = await fs.getDoc(fs.doc(db, 'admins', u.uid));
  return { email: u.email || '', role: d.exists() ? (d.data().role as Role) : null };
}

export async function adminSignOut() {
  if (demo) return;
  const { auth, a } = await load();
  await auth.signOut(a);
}

export async function getStats(): Promise<Stats | null> {
  if (demo) return DEMO_STATS;
  const { fs, db } = await load();
  const d = await fs.getDoc(fs.doc(db, 'stats', 'latest'));
  if (!d.exists()) return null;
  const x = d.data();
  return { ...(x as Stats), at: x.at?.toDate?.().toISOString() };
}

export async function refreshStats() {
  if (demo) return;
  await callFn('refreshStats', {});
}

export async function listNotes(): Promise<Note[]> {
  if (demo) return demoNotes;
  const { fs, db } = await load();
  const q = await fs.getDocs(fs.query(fs.collection(db, 'notifications'), fs.orderBy('at', 'desc'), fs.limit(30)));
  return q.docs.map((d) => ({ id: d.id, title: d.data().title, body: d.data().body, at: d.data().at?.toDate?.().toISOString() || '' }));
}

export async function sendNote(title: string, body: string) {
  if (demo) { demoNotes = [{ id: String(Date.now()), title, body, at: new Date().toISOString() }, ...demoNotes]; return; }
  await callFn('sendPush', { title, body });
}

export async function listAdmins(): Promise<Admin[]> {
  if (demo) return demoAdmins;
  const { fs, db } = await load();
  const q = await fs.getDocs(fs.collection(db, 'admins'));
  return q.docs.map((d) => ({ uid: d.id, email: d.data().email || d.id, role: d.data().role }));
}

export async function setRole(email: string, role: Role | null) {
  if (demo) {
    demoAdmins = demoAdmins.filter((x) => x.email !== email);
    if (role) demoAdmins = [...demoAdmins, { uid: email, email, role }];
    return;
  }
  await callFn('setAdminRole', { email, role });
}
