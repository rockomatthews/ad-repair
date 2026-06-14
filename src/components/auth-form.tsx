"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export function AuthForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const supabase = createSupabaseBrowserClient();
    const origin = window.location.origin;
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${origin}/auth/callback?next=/dashboard`,
      },
    });

    setIsSubmitting(false);
    setMessage(error ? error.message : "Check your email for the sign-in link.");
  }

  return (
    <form onSubmit={submit} className="panel grid gap-4 p-5">
      <div>
        <h2 className="text-xl font-semibold">Open your campaign desk</h2>
        <p className="mt-2 text-sm leading-6 text-[#5f5b52]">
          Sign in with email to buy credits, generate packs, and keep a shareable brief history.
        </p>
      </div>
      <label className="label">
        Email
        <input
          className="field"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="founder@brand.com"
          required
        />
      </label>
      <button className="btn-primary h-11 px-4" disabled={isSubmitting}>
        <Mail className="size-4" />
        {isSubmitting ? "Sending..." : "Send magic link"}
      </button>
      {message ? <p className="text-sm text-[#5f5b52]">{message}</p> : null}
    </form>
  );
}
