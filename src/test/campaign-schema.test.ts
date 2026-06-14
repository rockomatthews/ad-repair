import { describe, expect, it } from "vitest";

import { sampleCampaignInput, sampleCampaignPack } from "@/lib/campaign/sample";
import { campaignInputSchema, campaignPackSchema } from "@/lib/campaign/schema";

describe("campaign schemas", () => {
  it("accepts the sample campaign input", () => {
    expect(campaignInputSchema.parse(sampleCampaignInput)).toEqual(sampleCampaignInput);
  });

  it("rejects invalid product URLs", () => {
    expect(() => campaignInputSchema.parse({ ...sampleCampaignInput, productUrl: "not-a-url" })).toThrow();
  });

  it("accepts the strict sample campaign pack shape", () => {
    const parsed = campaignPackSchema.parse(sampleCampaignPack);
    expect(parsed.hooks).toHaveLength(12);
    expect(parsed.scripts).toHaveLength(6);
    expect(parsed.shotLists).toHaveLength(3);
    expect(parsed.testPlan).toHaveLength(6);
  });
});
