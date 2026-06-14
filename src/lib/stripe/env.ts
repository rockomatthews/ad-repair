import { z } from "zod";

const stripeEnvSchema = z.object({
  STRIPE_SECRET_KEY: z.string().min(10),
  STRIPE_PRICE_PACK: z.string().min(4),
  STRIPE_PRICE_STUDIO: z.string().min(4),
});

const stripeWebhookEnvSchema = stripeEnvSchema.extend({
  STRIPE_WEBHOOK_SECRET: z.string().min(10),
});

export function getStripeEnv() {
  return stripeEnvSchema.parse({
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
    STRIPE_PRICE_PACK: process.env.STRIPE_PRICE_PACK,
    STRIPE_PRICE_STUDIO: process.env.STRIPE_PRICE_STUDIO,
  });
}

export function getStripeWebhookEnv() {
  return stripeWebhookEnvSchema.parse({
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
    STRIPE_PRICE_PACK: process.env.STRIPE_PRICE_PACK,
    STRIPE_PRICE_STUDIO: process.env.STRIPE_PRICE_STUDIO,
    STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
  });
}
