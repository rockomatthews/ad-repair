import { z } from "zod";

export const campaignInputSchema = z.object({
  productName: z.string().trim().min(2).max(90),
  productUrl: z.string().trim().url().max(500),
  audience: z.string().trim().min(10).max(360),
  offer: z.string().trim().min(4).max(220),
  platform: z.enum(["TikTok", "Instagram Reels", "YouTube Shorts", "Meta Ads", "Mixed short-form"]),
  brandVoice: z.string().trim().min(4).max(180),
  creatorType: z.string().trim().min(4).max(180),
  budgetRange: z.enum(["Under $1k", "$1k-$5k", "$5k-$15k", "$15k+"]),
});

export const hookSchema = z.object({
  text: z.string().min(8),
  angle: z.string().min(3),
  bestFor: z.string().min(3),
});

export const scriptSchema = z.object({
  title: z.string().min(4),
  creatorPersona: z.string().min(4),
  durationSeconds: z.number().int().min(10).max(90),
  script: z.array(z.string().min(4)).min(3).max(8),
  filmingNotes: z.array(z.string().min(4)).min(2).max(6),
});

export const shotListSchema = z.object({
  concept: z.string().min(4),
  shots: z.array(z.string().min(4)).min(4).max(8),
});

export const captionSetSchema = z.object({
  primaryCaption: z.string().min(8),
  shortCaption: z.string().min(8),
  disclosure: z.string().min(5),
});

export const testPlanItemSchema = z.object({
  priority: z.number().int().min(1).max(6),
  hypothesis: z.string().min(8),
  creativeVariable: z.string().min(4),
  successMetric: z.string().min(4),
});

export const campaignPackSchema = z.object({
  campaignName: z.string().min(4),
  positioning: z.string().min(12),
  hooks: z.array(hookSchema).length(12),
  scripts: z.array(scriptSchema).length(6),
  shotLists: z.array(shotListSchema).length(3),
  captions: z.array(captionSetSchema).min(3).max(6),
  outreachEmail: z.object({
    subject: z.string().min(4),
    body: z.string().min(40),
  }),
  landingPageAngle: z.string().min(20),
  usageRightsChecklist: z.array(z.string().min(5)).min(5).max(10),
  complianceNotes: z.array(z.string().min(5)).min(3).max(8),
  testPlan: z.array(testPlanItemSchema).length(6),
});

export type CampaignInput = z.infer<typeof campaignInputSchema>;
export type CampaignPack = z.infer<typeof campaignPackSchema>;

export function parseCampaignInput(input: unknown): CampaignInput {
  return campaignInputSchema.parse(input);
}

export function parseCampaignPack(input: unknown): CampaignPack {
  return campaignPackSchema.parse(input);
}
