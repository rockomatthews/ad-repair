import type Stripe from "stripe";

import { creditsForPriceKind, type EntitlementStatus } from "@/lib/entitlements";

export type CheckoutKind = "pack" | "studio";

export function checkoutKindFromPriceId(priceId: string | null | undefined, prices: { pack: string; studio: string }): CheckoutKind | null {
  if (!priceId) return null;
  if (priceId === prices.pack) return "pack";
  if (priceId === prices.studio) return "studio";
  return null;
}

export function subscriptionStatusFromStripe(status: Stripe.Subscription.Status): EntitlementStatus {
  if (status === "active" || status === "trialing") return "active";
  if (status === "past_due" || status === "unpaid") return "past_due";
  return "canceled";
}

export function purchasedCreditsForKind(kind: CheckoutKind) {
  return creditsForPriceKind(kind);
}
