// Purchases. In the store apps this talks to RevenueCat (Google Play Billing / Apple IAP);
// one entitlement "premium" unlocks everything. Prices shown are placeholders until the
// real store products are loaded (the stores show local prices, e.g. PKR).
export type PlanId = 'monthly' | 'yearly' | 'lifetime';
export type Plan = { id: PlanId; price: string; trial: boolean; best?: boolean };

export const PLANS: Plan[] = [
  { id: 'monthly', price: '$1.99', trial: true },
  { id: 'yearly', price: '$18.99', trial: true, best: true },
  { id: 'lifetime', price: '$48.99', trial: false },
];

export const billingReady = () => false; // true once RevenueCat is configured in the native app

/** Starts the store purchase. Resolves true when the premium entitlement is active. */
export async function purchase(_plan: PlanId): Promise<boolean> {
  if (!billingReady()) return false;
  return false; // wired to RevenueCat Purchases.purchasePackage in phase 3
}

export async function restore(): Promise<boolean> {
  if (!billingReady()) return false;
  return false; // RevenueCat Purchases.restorePurchases
}
