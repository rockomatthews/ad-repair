import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { CampaignPackView } from "@/components/campaign-pack-view";
import { parseCampaignPack } from "@/lib/campaign/schema";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function BriefPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const admin = createSupabaseAdminClient();

  const { data: campaign } = await admin
    .from("campaigns")
    .select("share_slug,output,public_share_enabled,created_at")
    .eq("share_slug", slug)
    .eq("public_share_enabled", true)
    .maybeSingle();

  if (!campaign) {
    notFound();
  }

  const pack = parseCampaignPack(campaign.output);

  return (
    <main className="min-h-screen bg-[#f7f5ef] px-5 py-8 text-[#161513] sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="nav-link inline-flex px-0">
            <ArrowLeft className="size-4" />
            AdPair AI
          </Link>
          <span className="text-sm text-[#5f5b52]">Creator brief · share link</span>
        </div>
        <CampaignPackView pack={pack} />
      </div>
    </main>
  );
}
