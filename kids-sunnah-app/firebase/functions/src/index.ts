// Server code for Sunnah Saathi (Firebase Cloud Functions).
import { initializeApp } from 'firebase-admin/app';
import { getFirestore, FieldValue, Timestamp } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';
import { getAuth } from 'firebase-admin/auth';
import { onRequest, onCall, HttpsError, type CallableRequest } from 'firebase-functions/v2/https';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { defineSecret } from 'firebase-functions/params';

initializeApp();
const db = getFirestore();
const REVENUECAT_AUTH = defineSecret('REVENUECAT_WEBHOOK_AUTH');

type Role = 'owner' | 'editor' | 'viewer';
async function roleOf(uid?: string): Promise<Role | null> {
  if (!uid) return null;
  const d = await db.doc(`admins/${uid}`).get();
  return d.exists ? (d.data()!.role as Role) : null;
}
async function need(req: CallableRequest, roles: Role[]) {
  const r = await roleOf(req.auth?.uid);
  if (!r || !roles.includes(r)) throw new HttpsError('permission-denied', 'Not allowed');
  return r;
}

// 1) Store purchases: RevenueCat calls this webhook. app_user_id = Firebase uid.
export const revenuecatWebhook = onRequest({ secrets: [REVENUECAT_AUTH] }, async (req, res) => {
  if (req.headers.authorization !== `Bearer ${REVENUECAT_AUTH.value()}`) { res.status(401).send('no'); return; }
  const e = req.body?.event;
  if (!e?.app_user_id) { res.status(400).send('bad'); return; }
  const active = ['INITIAL_PURCHASE', 'RENEWAL', 'UNCANCELLATION', 'NON_RENEWING_PURCHASE', 'PRODUCT_CHANGE'].includes(e.type);
  const ended = e.type === 'EXPIRATION';
  if (active || ended) {
    await db.doc(`families/${e.app_user_id}`).set({ premium: active, premiumProduct: e.product_id || null, premiumUpdated: FieldValue.serverTimestamp() }, { merge: true });
  }
  await db.collection('purchases').add({ uid: e.app_user_id, type: e.type, product: e.product_id || null, store: e.store || null,
    price: e.price_in_purchased_currency ?? null, currency: e.currency ?? null, at: FieldValue.serverTimestamp() });
  res.send('ok');
});

// 2) Push notification to all users (admin panel). Devices subscribe to the "all" topic.
export const sendPush = onCall(async (req) => {
  await need(req, ['owner', 'editor']);
  const { title, body } = req.data as { title: string; body: string };
  if (!title || !body) throw new HttpsError('invalid-argument', 'title and body required');
  const id = await getMessaging().send({ topic: 'all', notification: { title, body } });
  await db.collection('notifications').add({ title, body, by: req.auth!.uid, messageId: id, at: FieldValue.serverTimestamp() });
  return { ok: true };
});

// 3) Admin roles: only the owner can add/change/remove admins (by email).
export const setAdminRole = onCall(async (req) => {
  await need(req, ['owner']);
  const { email, role } = req.data as { email: string; role: Role | null };
  const user = await getAuth().getUserByEmail(email).catch(() => null);
  if (!user) throw new HttpsError('not-found', 'This email has not signed in yet');
  if (role) await db.doc(`admins/${user.uid}`).set({ role, email, at: FieldValue.serverTimestamp() });
  else await db.doc(`admins/${user.uid}`).delete();
  return { ok: true };
});

// 4) Statistics for the admin panel, computed every night (and on demand by an admin).
async function computeStats() {
  const now = new Date();
  const day = (d: number) => new Date(now.getTime() - d * 86400000).toLocaleDateString('en-CA');
  const countActive = async (days: number) => {
    const ids = new Set<string>();
    for (let i = 0; i < days; i++) (await db.collection(`activity/${day(i)}/users`).select().get()).forEach((d) => ids.add(d.id));
    return ids.size;
  };
  const fams = await db.collection('families').get();
  let children = 0, paid = 0, newWeek = 0;
  const weekAgo = Timestamp.fromMillis(now.getTime() - 7 * 86400000);
  let lessons = 0, confirmed = 0, gameStars = 0, badges = 0;
  const lessonCount: Record<string, number> = {};
  for (const f of fams.docs) {
    const d = f.data();
    children += (d.children || []).length;
    if (d.premium) paid++;
    if (d.createdAt && d.createdAt > weekAgo) newWeek++;
    const prog = await f.ref.collection('progress').get();
    prog.forEach((p) => {
      const x = p.data();
      for (const [stop, s] of Object.entries(x.stars || {})) { lessons++; gameStars += Number(s) || 0; lessonCount[stop] = (lessonCount[stop] || 0) + 1; }
      for (const v of Object.values(x.diary || {}) as { confirmed?: string[] }[]) confirmed += v.confirmed?.length || 0;
      badges += (x.badgesSeen || []).length;
    });
  }
  const purchases = (await db.collection('purchases').where('type', 'in', ['INITIAL_PURCHASE', 'NON_RENEWING_PURCHASE']).count().get()).data().count;
  const stats = {
    at: FieldValue.serverTimestamp(),
    users: fams.size, children, paid, free: fams.size - paid, purchases, newThisWeek: newWeek,
    dau: await countActive(1), wau: await countActive(7), mau: await countActive(30),
    lessonsCompleted: lessons, gameStars, sunnahsConfirmed: confirmed, badgesEarned: badges,
    topLessons: Object.entries(lessonCount).sort((a, b) => b[1] - a[1]).slice(0, 10),
  };
  await db.doc('stats/latest').set(stats);
  await db.doc(`stats/day-${day(0)}`).set(stats);
  return stats;
}
export const dailyStats = onSchedule({ schedule: 'every day 02:00', timeZone: 'Asia/Karachi' }, async () => { await computeStats(); });
export const refreshStats = onCall(async (req) => { await need(req, ['owner', 'editor', 'viewer']); await computeStats(); return { ok: true }; });
