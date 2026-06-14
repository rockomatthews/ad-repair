import { describe, expect, it } from "vitest";

import { applyCreditPurchase, canGenerateCampaign, consumeCredit, creditsForPriceKind } from "@/lib/entitlements";

describe("entitlements", () => {
  it("gates generation on active credits", () => {
    expect(canGenerateCampaign({ plan: "pack", status: "active", creditsRemaining: 1, renewsAt: null })).toBe(true);
    expect(canGenerateCampaign({ plan: "pack", status: "active", creditsRemaining: 0, renewsAt: null })).toBe(false);
    expect(canGenerateCampaign({ plan: "studio", status: "past_due", creditsRemaining: 20, renewsAt: null })).toBe(false);
  });

  it("maps product kinds to credit amounts", () => {
    expect(creditsForPriceKind("pack")).toBe(1);
    expect(creditsForPriceKind("studio")).toBe(20);
  });

  it("adds purchases and consumes one credit", () => {
    expect(applyCreditPurchase(2, 20)).toBe(22);
    expect(consumeCredit(2)).toBe(1);
    expect(() => consumeCredit(0)).toThrow("No campaign credits remaining.");
  });
});
