"use client";

import { useState } from "react";
import { ArrowRight, CreditCard } from "lucide-react";

export function CheckoutButtons() {
  const [loadingKind, setLoadingKind] = useState<"pack" | "studio" | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function startCheckout(kind: "pack" | "studio") {
    setLoadingKind(kind);
    setError(null);

    const response = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind }),
    });
    const payload = (await response.json().catch(() => null)) as { url?: string; error?: string } | null;

    if (!response.ok || !payload?.url) {
      setError(payload?.error ?? "Checkout failed.");
      setLoadingKind(null);
      return;
    }

    window.location.href = payload.url;
  }

  return (
    <div className="grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <button className="btn-secondary h-11 px-4" onClick={() => startCheckout("pack")} disabled={loadingKind !== null}>
          <CreditCard className="size-4" />
          {loadingKind === "pack" ? "Opening..." : "$29 pack"}
        </button>
        <button className="btn-primary h-11 px-4" onClick={() => startCheckout("studio")} disabled={loadingKind !== null}>
          Studio $99/mo
          <ArrowRight className="size-4" />
        </button>
      </div>
      {error ? <p className="text-sm text-[#b42318]">{error}</p> : null}
    </div>
  );
}
