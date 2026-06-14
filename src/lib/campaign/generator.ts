import { zodTextFormat } from "openai/helpers/zod";

import { getOpenAIClient, getOpenAIModel } from "@/lib/ai/openai";
import { campaignPackSchema, type CampaignInput, type CampaignPack } from "@/lib/campaign/schema";

export type CampaignGenerationResult = {
  pack: CampaignPack;
  raw: unknown;
};

export type CampaignGenerator = (input: CampaignInput) => Promise<CampaignGenerationResult>;

const systemPrompt = [
  "You are AdPair AI, a senior creator-ad strategist for Shopify and DTC brands.",
  "You create production-ready briefs for human creators. Do not create fake influencer identity concepts.",
  "Every output should be specific, commercially useful, platform-aware, and safe for paid social.",
  "Avoid medical, financial, or guaranteed outcome claims unless the user supplied compliant substantiation.",
  "Write in plain English. No markdown. No placeholders except creator outreach personalization tokens such as [Creator].",
].join(" ");

export async function generateCampaignPack(input: CampaignInput): Promise<CampaignGenerationResult> {
  return generateWithRetry(input, false).catch(() => generateWithRetry(input, true));
}

async function generateWithRetry(input: CampaignInput, repairMode: boolean): Promise<CampaignGenerationResult> {
  const response = await getOpenAIClient().responses.parse({
    model: getOpenAIModel(),
    input: [
      { role: "system", content: systemPrompt },
      {
        role: "user",
        content: [
          repairMode ? "Repair the previous attempt by returning only valid structured campaign output." : "Create a creator ad campaign pack.",
          `Product: ${input.productName}`,
          `Product URL for context only, not a website audit: ${input.productUrl}`,
          `Audience: ${input.audience}`,
          `Offer: ${input.offer}`,
          `Platform: ${input.platform}`,
          `Brand voice: ${input.brandVoice}`,
          `Creator type: ${input.creatorType}`,
          `Budget range: ${input.budgetRange}`,
          "Return exactly 12 hooks, 6 scripts, 3 shot lists, 3 to 6 caption sets, 5 to 10 usage-rights checklist items, 3 to 8 compliance notes, and 6 ranked test-plan items.",
        ].join("\n"),
      },
    ],
    text: {
      format: zodTextFormat(campaignPackSchema, "campaign_pack"),
    },
  });

  if (!response.output_parsed) {
    throw new Error("OpenAI returned no parsed campaign pack.");
  }

  return {
    pack: response.output_parsed,
    raw: response,
  };
}
