import Stripe from "stripe";
import { z } from "zod";
import { NextResponse } from "next/server";

import { getSiteUrl } from "@/lib/site-env";
import { getStripeEnv } from "@/lib/stripe/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const checkoutSchema = z.object({
  kind: z.enum(["pack", "studio"]),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid checkout request." }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return NextResponse.json({ error: "Sign in before checkout." }, { status: 401 });
  }

  const env = getStripeEnv();
  const stripe = new Stripe(env.STRIPE_SECRET_KEY);
  const price = parsed.data.kind === "studio" ? env.STRIPE_PRICE_STUDIO : env.STRIPE_PRICE_PACK;
  const origin = getSiteUrl(request.url);

  const session = await stripe.checkout.sessions.create({
    mode: parsed.data.kind === "studio" ? "subscription" : "payment",
    customer_email: user.email,
    client_reference_id: user.id,
    line_items: [{ price, quantity: 1 }],
    success_url: `${origin}/dashboard?checkout=success`,
    cancel_url: `${origin}/dashboard?checkout=cancelled`,
    metadata: {
      user_id: user.id,
      kind: parsed.data.kind,
    },
    subscription_data:
      parsed.data.kind === "studio"
        ? {
            metadata: {
              user_id: user.id,
              kind: parsed.data.kind,
            },
          }
        : undefined,
  });

  if (!session.url) {
    return NextResponse.json({ error: "Stripe did not return a checkout URL." }, { status: 500 });
  }

  return NextResponse.json({ url: session.url });
}
