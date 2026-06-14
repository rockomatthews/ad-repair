import Link from "next/link";
import { ExternalLink } from "lucide-react";

import type { CampaignPack } from "@/lib/campaign/schema";

export function CampaignPackView({ pack, shareSlug }: { pack: CampaignPack; shareSlug?: string }) {
  return (
    <div className="grid gap-5">
      <section className="panel p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">{pack.campaignName}</h2>
            <p className="mt-2 max-w-3xl leading-7 text-[#5f5b52]">{pack.positioning}</p>
          </div>
          {shareSlug ? (
            <Link href={`/brief/${shareSlug}`} className="btn-secondary h-10 shrink-0 px-3" target="_blank">
              Public brief
              <ExternalLink className="size-4" />
            </Link>
          ) : null}
        </div>
      </section>

      <Section title="Hooks">
        <div className="grid gap-3 md:grid-cols-2">
          {pack.hooks.map((hook, index) => (
            <article key={`${hook.text}-${index}`} className="rounded-md border border-black/10 bg-white p-4">
              <div className="font-mono text-xs text-[#d84c35]">#{index + 1} {hook.angle}</div>
              <p className="mt-2 font-medium leading-6">{hook.text}</p>
              <p className="mt-2 text-sm text-[#5f5b52]">{hook.bestFor}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Creator Scripts">
        <div className="grid gap-4">
          {pack.scripts.map((script) => (
            <article key={script.title} className="rounded-md border border-black/10 bg-white p-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-semibold">{script.title}</h3>
                <span className="text-sm text-[#5f5b52]">{script.creatorPersona} · {script.durationSeconds}s</span>
              </div>
              <ol className="mt-4 grid gap-2 text-sm leading-6 text-[#34312c]">
                {script.script.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ol>
              <div className="mt-4 flex flex-wrap gap-2">
                {script.filmingNotes.map((note) => (
                  <span key={note} className="rounded-md bg-[#f7f5ef] px-2 py-1 text-xs text-[#5f5b52]">{note}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <div className="grid gap-5 lg:grid-cols-2">
        <Section title="Shot Lists">
          <div className="grid gap-3">
            {pack.shotLists.map((shotList) => (
              <article key={shotList.concept} className="rounded-md border border-black/10 bg-white p-4">
                <h3 className="font-semibold">{shotList.concept}</h3>
                <ul className="mt-3 grid gap-2 text-sm text-[#5f5b52]">
                  {shotList.shots.map((shot) => (
                    <li key={shot}>• {shot}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section title="Captions and Compliance">
          <div className="grid gap-3">
            {pack.captions.map((caption) => (
              <article key={caption.primaryCaption} className="rounded-md border border-black/10 bg-white p-4 text-sm leading-6">
                <p>{caption.primaryCaption}</p>
                <p className="mt-2 font-medium">{caption.shortCaption}</p>
                <p className="mt-2 text-[#5f5b52]">{caption.disclosure}</p>
              </article>
            ))}
          </div>
        </Section>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Section title="Outreach Email">
          <article className="rounded-md border border-black/10 bg-white p-4">
            <p className="font-semibold">{pack.outreachEmail.subject}</p>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[#5f5b52]">{pack.outreachEmail.body}</p>
          </article>
        </Section>

        <Section title="Landing Page Angle">
          <article className="rounded-md border border-black/10 bg-white p-4 text-sm leading-6 text-[#5f5b52]">
            {pack.landingPageAngle}
          </article>
        </Section>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Section title="Usage Rights Checklist">
          <Checklist items={pack.usageRightsChecklist} />
        </Section>
        <Section title="Test Order">
          <div className="grid gap-3">
            {pack.testPlan.map((item) => (
              <article key={item.priority} className="rounded-md border border-black/10 bg-white p-4">
                <div className="font-mono text-xs text-[#d84c35]">Priority {item.priority}</div>
                <p className="mt-2 font-medium">{item.hypothesis}</p>
                <p className="mt-2 text-sm text-[#5f5b52]">{item.creativeVariable} · {item.successMetric}</p>
              </article>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="panel p-5">
      <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#5f5b52]">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-md border border-black/10 bg-white px-3 py-2 text-sm text-[#5f5b52]">
          {item}
        </li>
      ))}
    </ul>
  );
}
