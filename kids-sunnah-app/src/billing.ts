// Purchases through RevenueCat (Google Play Billing / Apple In-App Purchase).
// One entitlement "premium" unlocks everything. The purchase is tied to the parent's
// Firebase account (appUserID = uid), so it also works on their other phone and on the web.
// RevenueCat then calls our server (revenuecatWebhook) which sets `premium` on the family.
import { Capacitor } from '@capacitor/core';

export type PlanId = 'monthly' | 'yearly' | 'lifetime';
export type Plan = { id: PlanId; price: string; trial: boolean; best?: boolean };

// Shown until the store prices load (the stores show local prices, e.g. PKR).
export const PLANS: Plan[] = [
  { id: 'monthly', price: '$1.99', trial: true },
  { id: 'yearly', price: '$18.99', trial: true, best: true },
  { id: 'lifetime', price: '$48.99', trial: false },
];

const PKG: Record<PlanId, string> = { monthly: 'MONTHLY', yearly: 'ANNUAL', lifetime: 'LIFETIME' };
const ENTITLEMENT = 'premium';
const env = import.meta.env;
const apiKey = () => (Capacitor.getPlatform() === 'ios' ? env.VITE_RC_IOS_KEY : env.VITE_RC_ANDROID_KEY) as string | undefined;

let configuredFor: string | null = null;
export const billingReady = () => Capacitor.isNativePlatform() && !!apiKey();
export const billingNeedsLogin = () => billingReady() && !configuredFor;

const rc = () => import('@revenuecat/purchases-capacitor').then((m) => m.Purchases);

/** Called after the parent signs in. */
export async function configureBilling(uid: string) {
  if (!billingReady() || configuredFor === uid) return;
  const P = await rc();
  if (configuredFor) await P.logIn({ appUserID: uid });
  else await P.configure({ apiKey: apiKey()!, appUserID: uid });
  configuredFor = uid;
}

/** Real store prices, e.g. "Rs 550". */
export async function storePrices(): Promise<Partial<Record<PlanId, string>>> {
  if (!billingReady() || !configuredFor) return {};
  const o = await (await rc()).getOfferings();
  const out: Partial<Record<PlanId, string>> = {};
  for (const id of Object.keys(PKG) as PlanId[]) {
    const p = o.current?.availablePackages.find((x) => x.packageType === PKG[id]);
    if (p) out[id] = p.product.priceString;
  }
  return out;
}

/** Starts the store purchase. Resolves true when premium is active. */
export async function purchase(plan: PlanId): Promise<boolean> {
  if (!billingReady() || !configuredFor) return false;
  const P = await rc();
  const o = await P.getOfferings();
  const pkg = o.current?.availablePackages.find((x) => x.packageType === PKG[plan]);
  if (!pkg) return false;
  try {
    const r = await P.purchasePackage({ aPackage: pkg });
    return !!r.customerInfo.entitlements.active[ENTITLEMENT];
  } catch { return false; } // cancelled or failed
}

export async function restore(): Promise<boolean> {
  if (!billingReady() || !configuredFor) return false;
  const r = await (await rc()).restorePurchases();
  return !!r.customerInfo.entitlements.active[ENTITLEMENT];
}
