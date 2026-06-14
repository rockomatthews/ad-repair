import Stripe from "stripe";
import { NextResponse } from "next/server";

import { applyCreditPurchase } from "@/lib/entitlements";
import { getStripeWebhookEnv } from "@/lib/stripe/env";
import { checkoutKindFromPriceId, purchasedCreditsForKind, subscriptionStatusFromStripe } from "@/lib/stripe/entitlements";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header." }, { status: 400 });
  }

  const env = getStripeWebhookEnv();
  const stripe = new Stripe(env.STRIPE_SECRET_KEY);
  const rawBody = await request.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, env.STRIPE_WEBHOOK_SECRET);
  } catch {
    return NextResponse.json({ error: "Invalid Stripe webhook signature." }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.user_id ?? session.client_reference_id;
      const kind = session.metadata?.kind === "studio" ? "studio" : "pack";

      if (userId) {
        const { data: existing } = await admin
          .from("entitlements")
          .select("credits_remaining")
          .eq("user_id", userId)
          .maybeSingle();

        await admin.from("entitlements").upsert(
          {
            user_id: userId,
            stripe_customer_id: typeof session.customer === "string" ? session.customer : session.customer?.id ?? null,
            stripe_subscription_id:
              typeof session.subscription === "string" ? session.subscription : session.subscription?.id ?? null,
            plan: kind,
            status: "active",
            credits_remaining: applyCreditPurchase(existing?.credits_remaining ?? 0, purchasedCreditsForKind(kind)),
            renews_at: null,
          },
          { onConflict: "user_id" },
        );

        await admin.from("campaign_events").insert({
          user_id: userId,
          event_type: "checkout_completed",
          metadata: { kind, stripeSessionId: session.id },
        });
      }
    }

    if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
      const subscription = event.data.object as Stripe.Subscription;
      const userId = subscription.metadata?.user_id;
      const priceId = subscription.items.data[0]?.price.id;
      const kind = checkoutKindFromPriceId(priceId, { pack: env.STRIPE_PRICE_PACK, studio: env.STRIPE_PRICE_STUDIO }) ?? "studio";

      if (userId) {
        const status = event.type === "customer.subscription.deleted" ? "canceled" : subscriptionStatusFromStripe(subscription.status);
        const periodEnd = subscription.items.data[0]?.current_period_end;

        await admin.from("entitlements").upsert(
          {
            user_id: userId,
            stripe_customer_id: typeof subscription.customer === "string" ? subscription.customer : subscription.customer.id,
            stripe_subscription_id: subscription.id,
            plan: kind,
            status,
            credits_remaining: status === "active" ? purchasedCreditsForKind(kind) : 0,
            renews_at: periodEnd ? new Date(periodEnd * 1000).toISOString() : null,
          },
          { onConflict: "user_id" },
        );

        await admin.from("campaign_events").insert({
          user_id: userId,
          event_type: "subscription_synced",
          metadata: { kind, status, stripeSubscriptionId: subscription.id },
        });
      }
    }
  } catch (error) {
    console.error("[stripe webhook] handler failed", error);
    return NextResponse.json({ error: "Webhook handler failed." }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
