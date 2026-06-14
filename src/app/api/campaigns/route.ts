import { nanoid } from "nanoid";
import { NextResponse } from "next/server";

import { generateCampaignPack } from "@/lib/campaign/generator";
import { campaignInputSchema } from "@/lib/campaign/schema";
import { canGenerateCampaign } from "@/lib/entitlements";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const input = campaignInputSchema.safeParse(body);

  if (!input.success) {
    return NextResponse.json({ error: "Invalid campaign input.", issues: input.error.issues }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Sign in before generating a campaign pack." }, { status: 401 });
  }

  const admin = createSupabaseAdminClient();
  const { data: entitlement, error: entitlementError } = await admin
    .from("entitlements")
    .select("plan,status,credits_remaining,renews_at")
    .eq("user_id", user.id)
    .maybeSingle();

  if (entitlementError) {
    return NextResponse.json({ error: "Could not load entitlement." }, { status: 500 });
  }

  const normalizedEntitlement = entitlement
    ? {
        plan: entitlement.plan,
        status: entitlement.status,
        creditsRemaining: entitlement.credits_remaining,
        renewsAt: entitlement.renews_at,
      }
    : null;

  if (!canGenerateCampaign(normalizedEntitlement)) {
    return NextResponse.json({ error: "Buy a campaign pack or start Studio before generating.", checkoutRequired: true }, { status: 402 });
  }

  const shareSlug = nanoid(10);

  try {
    const result = await generateCampaignPack(input.data);

    const { data: campaign, error: insertError } = await admin
      .from("campaigns")
      .insert({
        user_id: user.id,
        share_slug: shareSlug,
        input: input.data,
        output: result.pack,
        raw_output: result.raw,
        status: "complete",
        public_share_enabled: true,
      })
      .select("id,share_slug,output,created_at")
      .single();

    if (insertError || !campaign) {
      throw insertError ?? new Error("Campaign insert failed.");
    }

    const { error: consumeError } = await admin.rpc("consume_campaign_credit", { p_user_id: user.id });
    if (consumeError) {
      throw consumeError;
    }

    await admin.from("campaign_events").insert({
      user_id: user.id,
      campaign_id: campaign.id,
      event_type: "generated",
      metadata: { platform: input.data.platform, productName: input.data.productName },
    });

    return NextResponse.json({ campaign });
  } catch (error) {
    await admin.from("campaign_events").insert({
      user_id: user.id,
      event_type: "generation_failed",
      metadata: {
        message: error instanceof Error ? error.message : "Unknown generation error",
        productName: input.data.productName,
      },
    });

    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate campaign." },
      { status: 500 },
    );
  }
}
