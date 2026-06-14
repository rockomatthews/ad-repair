import { describe, expect, it } from "vitest";

import { checkoutKindFromPriceId, purchasedCreditsForKind, subscriptionStatusFromStripe } from "@/lib/stripe/entitlements";

describe("stripe entitlement helpers", () => {
  it("maps configured price ids to product kinds", () => {
    expect(checkoutKindFromPriceId("price_pack", { pack: "price_pack", studio: "price_studio" })).toBe("pack");
    expect(checkoutKindFromPriceId("price_studio", { pack: "price_pack", studio: "price_studio" })).toBe("studio");
    expect(checkoutKindFromPriceId("price_other", { pack: "price_pack", studio: "price_studio" })).toBeNull();
  });

  it("maps subscription statuses into entitlement statuses", () => {
    expect(subscriptionStatusFromStripe("active")).toBe("active");
    expect(subscriptionStatusFromStripe("trialing")).toBe("active");
    expect(subscriptionStatusFromStripe("past_due")).toBe("past_due");
    expect(subscriptionStatusFromStripe("canceled")).toBe("canceled");
  });

  it("returns the expected credits for each checkout kind", () => {
    expect(purchasedCreditsForKind("pack")).toBe(1);
    expect(purchasedCreditsForKind("studio")).toBe(20);
  });
});
