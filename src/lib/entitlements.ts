export type EntitlementPlan = "none" | "pack" | "studio";
export type EntitlementStatus = "inactive" | "active" | "past_due" | "canceled";

export type Entitlement = {
  plan: EntitlementPlan;
  status: EntitlementStatus;
  creditsRemaining: number;
  renewsAt: string | null;
};

export function canGenerateCampaign(entitlement: Entitlement | null) {
  return Boolean(entitlement && entitlement.status === "active" && entitlement.creditsRemaining > 0);
}

export function applyCreditPurchase(currentCredits: number, purchasedCredits: number) {
  return Math.max(0, Math.floor(currentCredits)) + Math.max(0, Math.floor(purchasedCredits));
}

export function creditsForPriceKind(kind: "pack" | "studio") {
  return kind === "studio" ? 20 : 1;
}

export function consumeCredit(currentCredits: number) {
  if (currentCredits <= 0) {
    throw new Error("No campaign credits remaining.");
  }
  return currentCredits - 1;
}
