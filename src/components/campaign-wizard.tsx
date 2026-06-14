"use client";

import { useMemo, useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

import { CampaignPackView } from "@/components/campaign-pack-view";
import { sampleCampaignInput } from "@/lib/campaign/sample";
import type { CampaignInput, CampaignPack } from "@/lib/campaign/schema";

type CampaignResponse = {
  campaign?: {
    id: string;
    share_slug: string;
    output: CampaignPack;
    created_at: string;
  };
  error?: string;
  checkoutRequired?: boolean;
};

const platforms: CampaignInput["platform"][] = ["TikTok", "Instagram Reels", "YouTube Shorts", "Meta Ads", "Mixed short-form"];
const budgets: CampaignInput["budgetRange"][] = ["Under $1k", "$1k-$5k", "$5k-$15k", "$15k+"];

export function CampaignWizard({ creditsRemaining }: { creditsRemaining: number }) {
  const [form, setForm] = useState<CampaignInput>(sampleCampaignInput);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [campaign, setCampaign] = useState<CampaignResponse["campaign"] | null>(null);

  const canGenerate = useMemo(() => creditsRemaining > 0, [creditsRemaining]);

  function update<K extends keyof CampaignInput>(key: K, value: CampaignInput[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsGenerating(true);
    setError(null);
    setCampaign(null);

    const response = await fetch("/api/campaigns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const payload = (await response.json().catch(() => null)) as CampaignResponse | null;

    setIsGenerating(false);
    if (!response.ok || !payload?.campaign) {
      setError(payload?.error ?? "Generation failed.");
      return;
    }
    setCampaign(payload.campaign);
  }

  return (
    <div className="grid gap-5">
      <form onSubmit={submit} className="panel grid gap-5 p-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold">Campaign wizard</h2>
            <p className="mt-1 text-sm text-[#5f5b52]">Draft inputs freely. Generation spends one credit.</p>
          </div>
          <span className="rounded-md bg-[#161513] px-3 py-2 font-mono text-sm text-white">{creditsRemaining} credits</span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="label">
            Product name
            <input className="field" value={form.productName} onChange={(event) => update("productName", event.target.value)} />
          </label>
          <label className="label">
            Product URL
            <input className="field" value={form.productUrl} onChange={(event) => update("productUrl", event.target.value)} />
          </label>
        </div>

        <label className="label">
          Audience
          <textarea className="field min-h-24" value={form.audience} onChange={(event) => update("audience", event.target.value)} />
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="label">
            Offer
            <input className="field" value={form.offer} onChange={(event) => update("offer", event.target.value)} />
          </label>
          <label className="label">
            Platform
            <select className="field" value={form.platform} onChange={(event) => update("platform", event.target.value as CampaignInput["platform"])}>
              {platforms.map((platform) => (
                <option key={platform}>{platform}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="label">
            Brand voice
            <input className="field" value={form.brandVoice} onChange={(event) => update("brandVoice", event.target.value)} />
          </label>
          <label className="label">
            Creator type
            <input className="field" value={form.creatorType} onChange={(event) => update("creatorType", event.target.value)} />
          </label>
        </div>

        <label className="label">
          Budget range
          <select className="field" value={form.budgetRange} onChange={(event) => update("budgetRange", event.target.value as CampaignInput["budgetRange"])}>
            {budgets.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </label>

        <button className="btn-primary h-12 px-5" disabled={isGenerating || !canGenerate}>
          {isGenerating ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
          {isGenerating ? "Generating pack..." : canGenerate ? "Generate campaign pack" : "Buy credits to generate"}
        </button>
        {error ? <p className="text-sm text-[#b42318]">{error}</p> : null}
      </form>

      {campaign ? <CampaignPackView pack={campaign.output} shareSlug={campaign.share_slug} /> : null}
    </div>
  );
}
