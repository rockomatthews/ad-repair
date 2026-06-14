import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  DollarSign,
  Film,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { sampleCampaignPack } from "@/lib/campaign/sample";

const proofPoints = [
  "Creator ad spend is racing toward budget-line status",
  "Built for human creator execution, not fake influencer feeds",
  "One paid pack creates scripts, shots, outreach, and test order",
];

const workflow = [
  {
    icon: Sparkles,
    title: "Feed the campaign desk",
    body: "Add the product, audience, offer, target platform, creator style, and budget range.",
  },
  {
    icon: Film,
    title: "Get production-ready angles",
    body: "AdPair returns hooks, scripts, shots, captions, FTC notes, and the first tests to run.",
  },
  {
    icon: Mail,
    title: "Send the creator brief",
    body: "Share a clean brief page with creators so they can film quickly without losing authenticity.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#161513]">
      <header className="sticky top-0 z-30 border-b border-black/10 bg-[#f7f5ef]/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3 font-semibold">
            <span className="grid size-9 place-items-center rounded-md bg-[#161513] text-sm text-white">
              AP
            </span>
            <span>AdPair AI</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/dashboard" className="nav-link hidden sm:inline-flex">
              Dashboard
            </Link>
            <Link href="/dashboard" className="btn-primary">
              Start a pack
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </nav>
      </header>

      <section className="relative overflow-hidden border-b border-black/10 bg-[#f7f5ef]">
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl grid-cols-1 items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-18">
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-balance text-5xl font-semibold leading-[0.96] tracking-normal sm:text-6xl lg:text-7xl">
              Paid creator ads, briefed before lunch.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#5f5b52]">
              Sell human creator campaigns at AI speed. AdPair turns a DTC
              product and offer into scripts, shot lists, outreach, compliance
              notes, and a ranked test plan.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/dashboard" className="btn-primary h-12 px-5">
                Generate a $29 pack
                <ArrowRight className="size-4" />
              </Link>
              <a href="#pricing" className="btn-secondary h-12 px-5">
                See pricing
              </a>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-[#5f5b52] sm:grid-cols-3">
              {proofPoints.map((point) => (
                <div key={point} className="flex items-start gap-2">
                  <BadgeCheck className="mt-0.5 size-4 shrink-0 text-[#1f7a59]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-[430px] lg:min-h-[620px]">
            <Image
              src="/assets/creator-ad-desk.png"
              alt="Creator ad campaign planning desk with product samples, phone storyboards, and a laptop dashboard."
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="rounded-[10px] object-cover shadow-[0_30px_80px_rgba(22,21,19,0.22)]"
            />
            <div className="absolute bottom-5 left-5 right-5 grid gap-3 rounded-lg border border-white/55 bg-white/78 p-4 shadow-2xl backdrop-blur-md sm:grid-cols-3">
              <Metric value="12" label="hooks" />
              <Metric value="6" label="creator scripts" />
              <Metric value="3" label="shot paths" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-semibold">The productized service wedge</h2>
            <p className="mt-4 max-w-xl leading-7 text-[#5f5b52]">
              You can sell the pack itself, use it as a lead magnet for agency
              retainers, or bundle it with creator sourcing. The first version
              monetizes immediately because buyers already understand the pain:
              creator ads work, but briefing and testing them is slow.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {workflow.map((item) => (
              <article key={item.title} className="border-l border-black/15 pl-5">
                <item.icon className="size-6 text-[#d84c35]" />
                <h3 className="mt-5 font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5f5b52]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#161513] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-3xl font-semibold">A sample pack brands can act on.</h2>
            <p className="mt-4 max-w-xl leading-7 text-white/68">
              Every output is structured for production: hooks for editors,
              scripts for creators, shots for filming, copy for distribution,
              and a test plan for the buyer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Tag icon={DollarSign} label="$29 one-pack checkout" />
              <Tag icon={ShieldCheck} label="FTC and usage-rights notes" />
              <Tag icon={ClipboardCheck} label="Shareable creator brief" />
            </div>
          </div>
          <div className="grid gap-4">
            <PreviewSection title="Hooks" items={sampleCampaignPack.hooks.slice(0, 4).map((hook) => hook.text)} />
            <PreviewSection
              title="First test"
              items={[
                sampleCampaignPack.testPlan[0]?.hypothesis ?? "",
                sampleCampaignPack.landingPageAngle,
              ]}
            />
          </div>
        </div>
      </section>

      <section id="pricing" className="border-b border-black/10 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-2">
          <PricingCard
            name="Campaign Pack"
            price="$29"
            cadence="one-time"
            description="Buy one complete creator ad pack and brief page."
            cta="Buy a pack"
            href="/dashboard?checkout=pack"
            features={["1 generation credit", "Shareable creator brief", "Hooks, scripts, shots, captions"]}
          />
          <PricingCard
            name="Studio"
            price="$99"
            cadence="monthly"
            description="Run a weekly creator testing machine for multiple products."
            cta="Start studio"
            href="/dashboard?checkout=studio"
            features={["20 monthly credits", "Stripe subscription entitlement", "Best for agencies and DTC operators"]}
            featured
          />
        </div>
      </section>

      <footer className="bg-[#f7f5ef] px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-[#5f5b52] sm:flex-row sm:items-center sm:justify-between">
          <span>AdPair AI. Human creator execution at AI speed.</span>
          <Link href="/dashboard" className="font-medium text-[#161513]">
            Open campaign desk
          </Link>
        </div>
      </footer>
    </main>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-mono text-2xl font-semibold text-[#161513]">{value}</div>
      <div className="text-xs uppercase tracking-[0.14em] text-[#5f5b52]">{label}</div>
    </div>
  );
}

function Tag({ icon: Icon, label }: { icon: typeof DollarSign; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-md border border-white/18 px-3 py-2 text-sm text-white/80">
      <Icon className="size-4 text-[#58c198]" />
      {label}
    </span>
  );
}

function PreviewSection({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="rounded-lg border border-white/12 bg-white/[0.06] p-5">
      <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#58c198]">{title}</h3>
      <ul className="mt-4 grid gap-3">
        {items.filter(Boolean).map((item) => (
          <li key={item} className="rounded-md bg-white/[0.06] p-3 text-sm leading-6 text-white/78">
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

function PricingCard({
  name,
  price,
  cadence,
  description,
  cta,
  href,
  features,
  featured = false,
}: {
  name: string;
  price: string;
  cadence: string;
  description: string;
  cta: string;
  href: string;
  features: string[];
  featured?: boolean;
}) {
  return (
    <article className={featured ? "pricing-card pricing-card-featured" : "pricing-card"}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold">{name}</h3>
          <p className="mt-2 text-sm leading-6 text-[#5f5b52]">{description}</p>
        </div>
        {featured ? <span className="rounded-md bg-[#d84c35] px-2 py-1 text-xs font-semibold text-white">Best margin</span> : null}
      </div>
      <div className="mt-8 flex items-end gap-2">
        <span className="text-5xl font-semibold">{price}</span>
        <span className="pb-2 text-sm text-[#5f5b52]">{cadence}</span>
      </div>
      <ul className="mt-8 grid gap-3 text-sm">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <BadgeCheck className="size-4 text-[#1f7a59]" />
            {feature}
          </li>
        ))}
      </ul>
      <Link href={href} className="btn-primary mt-8 h-12 w-full justify-center">
        {cta}
        <ArrowRight className="size-4" />
      </Link>
    </article>
  );
}
