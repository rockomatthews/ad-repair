import { z } from "zod";

const siteEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
});

export function getSiteUrl(requestUrl?: string) {
  if (requestUrl) return new URL(requestUrl).origin;
  const env = siteEnvSchema.parse({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  });
  return env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}
