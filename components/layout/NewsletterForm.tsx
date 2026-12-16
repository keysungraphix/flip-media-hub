"use client";

import { useId, useState } from "react";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { company } from "@/data/company";
import { track } from "@/lib/analytics";
import { submitForm, type SubmitStatus } from "@/lib/submit";

type State = { status: "idle" } | { status: "submitting" } | { status: "done" } | { status: "error"; message: string };

const errorMessages: Record<Exclude<SubmitStatus, "success">, string> = {
  invalid: "That email address doesn’t look right. Please check it and try again.",
  rate_limited: "Too many attempts. Please wait a few minutes and try again.",
  not_configured: `Sign-ups are temporarily unavailable. Email ${company.email} and we’ll add you.`,
  error: "Something went wrong on our side. Please try again.",
};

export function NewsletterForm() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [state, setState] = useState<State>({ status: "idle" });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Lightweight client check (keeps Zod out of every page's bundle); the API route
    // re-validates with the full schema.
    const value = email.trim();
    if (!value) return setFieldError("Please enter your email address.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) || value.length > 160) {
      return setFieldError("Please enter a valid email address.");
    }
    setFieldError(null);
    setState({ status: "submitting" });
    const result = await submitForm("newsletter", { email: value, website: honeypot });
    if (result === "success") {
      setState({ status: "done" });
      track("newsletter_signup", { location: "footer" });
    } else {
      // Keep the typed email so nothing is lost; the user can simply retry.
      setState({ status: "error", message: errorMessages[result] });
    }
  }

  if (state.status === "done") {
    return (
      <p role="status" className="flex items-start gap-3 rounded-2xl border border-line bg-lime/[0.06] p-4 text-sm text-white">
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-lime text-abyss">
          <Check className="size-3.5" aria-hidden="true" strokeWidth={3} />
        </span>
        You’re in. Welcome to The Flip — watch your inbox for growth insights.
      </p>
    );
  }

  const errorId = `${id}-error`;
  const message = fieldError ?? (state.status === "error" ? state.message : null);

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3">
      <div className="flex flex-col gap-2 xs:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          required
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(message)}
          aria-describedby={message ? errorId : `${id}-consent`}
          className="min-h-12 w-full min-w-0 flex-1 rounded-full border border-white/15 bg-white/[0.04] px-5 text-white placeholder:text-white/60 transition-colors focus:border-lime focus:outline-none focus-visible:outline-2 focus-visible:outline-lime"
        />
        {/* Honeypot — hidden from people and assistive technology */}
        <div aria-hidden="true" className="absolute left-[-10000px] top-auto size-px overflow-hidden">
          <label htmlFor={`${id}-website`}>Website</label>
          <input
            id={`${id}-website`}
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>
        <button
          type="submit"
          disabled={state.status === "submitting"}
          data-track-ignore
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 font-semibold text-abyss transition-transform active:scale-[0.98] disabled:opacity-70"
        >
          {state.status === "submitting" ? (
            <>
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
              Joining…
            </>
          ) : (
            <>
              Join
              <ArrowRight className="size-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      <p id={errorId} role="alert" className="min-h-0 text-sm font-medium text-[#ffb4a8] empty:hidden">
        {message}
      </p>
      <p id={`${id}-consent`} className="text-xs leading-relaxed text-subtle">
        By joining, you agree to receive marketing emails from {company.name}. You can unsubscribe at any time.
        {company.privacyPolicyUrl && (
          <>
            {" "}
            See our{" "}
            <a href={company.privacyPolicyUrl} className="underline hover:text-lime">
              Privacy Policy
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
