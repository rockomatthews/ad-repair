import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ExternalLink, LogOut } from "lucide-react";

import { AuthForm } from "@/components/auth-form";
import { CampaignWizard } from "@/components/campaign-wizard";
import { CheckoutButtons } from "@/components/checkout-buttons";
import { parseCampaignPack } from "@/lib/campaign/schema";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const params = await searchParams;
  let supabase;

  try {
    supabase = await createSupabaseServerClient();
  } catch {
    return (
      <DashboardShell>
        <div className="panel max-w-2xl p-5">
          <h1 className="text-2xl font-semibold">Connect Supabase env vars</h1>
          <p className="mt-3 leading-7 text-[#5f5b52]">
            Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to run auth and the campaign desk.
          </p>
        </div>
      </DashboardShell>
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <DashboardShell>
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <Link href="/" className="nav-link inline-flex px-0">
              <ArrowLeft className="size-4" />
              Back to site
            </Link>
            <h1 className="mt-8 text-4xl font-semibold tracking-normal">Sign in to monetize the campaign desk.</h1>
            <p className="mt-4 max-w-2xl leading-7 text-[#5f5b52]">
              The dashboard stores paid credits, generated campaign packs, and share links for creators.
            </p>
          </div>
          <AuthForm />
        </div>
      </DashboardShell>
    );
  }

  const [{ data: entitlement }, { data: campaigns }] = await Promise.all([
    supabase
      .from("entitlements")
      .select("plan,status,credits_remaining,renews_at")
      .eq("user_id", user.id)
      .maybeSingle(),
    supabase
      .from("campaigns")
      .select("id,share_slug,input,output,created_at,status")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  const creditsRemaining = entitlement?.credits_remaining ?? 0;

  if (params.checkout === "success") {
    redirect("/dashboard");
  }

  return (
    <DashboardShell>
      <div className="grid gap-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link href="/" className="nav-link inline-flex px-0">
              <ArrowLeft className="size-4" />
              Back to site
            </Link>
            <h1 className="mt-4 text-4xl font-semibold tracking-normal">Campaign desk</h1>
            <p className="mt-2 text-[#5f5b52]">{user.email}</p>
          </div>
          <form action="/api/auth/signout" method="post">
            <button className="btn-secondary h-10 px-3">
              <LogOut className="size-4" />
              Sign out
            </button>
          </form>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.68fr_0.32fr]">
          <CampaignWizard creditsRemaining={creditsRemaining} />
          <aside className="grid content-start gap-5">
            <section className="panel p-5">
              <h2 className="text-xl font-semibold">Credits and checkout</h2>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Metric label="Credits" value={String(creditsRemaining)} />
                <Metric label="Plan" value={entitlement?.plan ?? "none"} />
              </div>
              <p className="mt-4 text-sm leading-6 text-[#5f5b52]">
                One campaign pack spends one credit. Studio resets to 20 credits when Stripe renews the subscription.
              </p>
              <div className="mt-5">
                <CheckoutButtons />
              </div>
            </section>

            <section className="panel p-5">
              <h2 className="text-xl font-semibold">Recent packs</h2>
              <div className="mt-4 grid gap-3">
                {(campaigns ?? []).length === 0 ? (
                  <p className="text-sm leading-6 text-[#5f5b52]">Generated packs will appear here.</p>
                ) : (
                  campaigns?.map((campaign) => {
                    const pack = parseCampaignPack(campaign.output);
                    return (
                      <Link
                        key={campaign.id}
                        href={`/brief/${campaign.share_slug}`}
                        className="rounded-md border border-black/10 bg-white p-3 text-sm hover:border-black/25"
                        target="_blank"
                      >
                        <span className="font-medium">{pack.campaignName}</span>
                        <span className="mt-1 flex items-center gap-1 text-[#5f5b52]">
                          Public brief
                          <ExternalLink className="size-3" />
                        </span>
                      </Link>
                    );
                  })
                )}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </DashboardShell>
  );
}

function DashboardShell({ children }: { children: React.ReactNode }) {
  return <main className="min-h-screen bg-[#f7f5ef] px-5 py-8 text-[#161513] sm:px-8">{children}</main>;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-black/10 bg-white p-3">
      <div className="font-mono text-2xl font-semibold">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-[0.14em] text-[#5f5b52]">{label}</div>
    </div>
  );
}
