"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Check, ChevronDown, CircleAlert, LoaderCircle, Mail, Phone } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useForm, type FieldError } from "react-hook-form";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { track } from "@/lib/analytics";
import { submitForm, type SubmitStatus } from "@/lib/submit";
import { budgetOptions, contactSchema, timelineOptions, type ContactData, type ContactInput } from "@/lib/validation";
import { cn } from "@/lib/utils";

type Status = { kind: "idle" } | { kind: "submitting" } | { kind: "success"; name: string } | { kind: "error"; reason: Exclude<SubmitStatus, "success"> };

const errorCopy: Record<Exclude<SubmitStatus, "success">, string> = {
  invalid: "Some details didn’t pass our checks. Please review the form and try again.",
  rate_limited: "We’ve received several submissions from your connection. Please wait a few minutes and try again.",
  not_configured: "Our online form is temporarily unavailable. Your details are still here — please email or call us directly.",
  error: "Your message couldn’t be sent just now. Your details are still here — please try again.",
};

const inputBase =
  "w-full rounded-2xl border bg-white/[0.04] px-5 text-base text-white placeholder:text-white/60 transition-[border-color,background-color,box-shadow] focus:bg-white/[0.06] focus:outline-none focus-visible:border-lime focus-visible:shadow-[0_0_0_3px_rgba(219,249,93,0.25)]";

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
  className,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: FieldError;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline gap-2 text-sm font-semibold text-white">
        {label}
        {required ? (
          <span className="text-lime" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="font-normal text-subtle">(optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-subtle">
          {hint}
        </p>
      )}
      {error?.message && (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-sm font-medium text-[#ffb4a8]">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {error.message}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, error?: FieldError, hint?: boolean) {
  if (error) return `${id}-error`;
  return hint ? `${id}-hint` : undefined;
}

export function ContactForm() {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const startedAt = useRef<number>(0);
  const started = useRef(false);
  const alertRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    reset,
    formState: { errors, isSubmitted },
  } = useForm<ContactInput, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", company: "", email: "", phone: "", budget: "", timeline: "", message: "", website: "" },
  });

  useEffect(() => {
    startedAt.current = Date.now();
    // Pre-select the service when arriving from a "Flip My Growth" button.
    const slug = new URLSearchParams(window.location.search).get("service");
    const match = services.find((s) => s.slug === slug);
    if (match) setValue("service", match.title as ContactInput["service"]);
  }, [setValue]);

  useEffect(() => {
    if (status.kind === "error") alertRef.current?.focus();
    if (status.kind === "success") successRef.current?.focus();
  }, [status]);

  const onFirstInteraction = () => {
    if (started.current) return;
    started.current = true;
    track("contact_form_start");
  };

  const onSubmit = async (data: ContactData) => {
    setStatus({ kind: "submitting" });
    const result = await submitForm("contact", { ...data, startedAt: startedAt.current });
    if (result === "success") {
      track("contact_form_submit", { service: data.service, budget: data.budget || "not provided" });
      setStatus({ kind: "success", name: data.name.split(" ")[0] });
      reset();
    } else {
      track("contact_form_error", { reason: result });
      setStatus({ kind: "error", reason: result });
    }
  };

  const mailtoFallback = () => {
    const v = getValues();
    const body = [
      `Name: ${v.name ?? ""}`,
      `Brand/Company: ${v.company ?? ""}`,
      `Email: ${v.email ?? ""}`,
      v.phone ? `Phone: ${v.phone}` : "",
      `Service: ${v.service ?? ""}`,
      v.budget ? `Monthly budget: ${v.budget}` : "",
      v.timeline ? `Preferred start: ${v.timeline}` : "",
      "",
      v.message ?? "",
    ]
      .filter((line) => line !== "")
      .join("\n");
    return `mailto:${company.email}?subject=${encodeURIComponent("Start my growth flip")}&body=${encodeURIComponent(body.slice(0, 1800))}`;
  };

  if (status.kind === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="py-6 text-center outline-none">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-lime text-abyss shadow-[0_0_40px_rgba(219,249,93,0.5)]">
          <Check aria-hidden="true" className="size-8" strokeWidth={3} />
        </span>
        <h3 className="mt-6 font-display text-3xl font-bold text-white">Flip started, {status.name}.</h3>
        <p className="mx-auto mt-3 max-w-md text-lg text-muted">
          Thanks for reaching out. Your enquiry is with our team and we’ll be in touch using the details you provided.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-8 inline-flex min-h-12 items-center rounded-full border border-white/20 px-6 font-semibold text-white transition-colors hover:border-lime hover:text-lime"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const submitting = status.kind === "submitting";
  const errorCount = Object.keys(errors).length;

  return (
    <form onSubmit={(event) => handleSubmit(onSubmit)(event)} onFocusCapture={onFirstInteraction} noValidate aria-describedby={`${uid}-required-note`}>
      <noscript>
        <p className="mb-6 rounded-2xl border border-line p-4 text-muted">
          This form needs JavaScript. Please email{" "}
          <a className="text-lime underline" href={`mailto:${company.email}`}>
            {company.email}
          </a>{" "}
          or call {company.phone.display}.
        </p>
      </noscript>

      <p id={`${uid}-required-note`} className="mb-6 text-sm text-subtle">
        Fields marked <span className="text-lime">*</span> are required.
      </p>

      {status.kind === "error" && (
        <div ref={alertRef} tabIndex={-1} role="alert" className="mb-6 rounded-2xl border border-[#ffb4a8]/40 bg-[#ffb4a8]/[0.08] p-5 outline-none">
          <p className="flex items-start gap-2 font-semibold text-white">
            <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#ffb4a8]" />
            {errorCopy[status.reason]}
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a href={mailtoFallback()} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 font-semibold text-white hover:bg-white/15">
              <Mail aria-hidden="true" className="size-4" /> Email my details instead
            </a>
            <a href={`tel:${company.phone.e164}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 font-semibold text-white hover:bg-white/15">
              <Phone aria-hidden="true" className="size-4" /> Call {company.phone.display}
            </a>
          </div>
        </div>
      )}

      {isSubmitted && errorCount > 0 && status.kind !== "error" && (
        <p role="alert" className="mb-6 rounded-2xl border border-[#ffb4a8]/40 bg-[#ffb4a8]/[0.08] p-4 font-medium text-white">
          Please check the {errorCount === 1 ? "highlighted field" : `${errorCount} highlighted fields`} below.
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id("name")} label="Your Name" required error={errors.name}>
          <input
            id={id("name")}
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy(id("name"), errors.name)}
            className={cn(inputBase, "min-h-14", errors.name ? "border-[#ffb4a8]/70" : "border-white/15")}
            {...register("name")}
          />
        </Field>

        <Field id={id("company")} label="Brand/Company" required error={errors.company}>
          <input
            id={id("company")}
            type="text"
            autoComplete="organization"
            required
            aria-invalid={Boolean(errors.company)}
            aria-describedby={describedBy(id("company"), errors.company)}
            className={cn(inputBase, "min-h-14", errors.company ? "border-[#ffb4a8]/70" : "border-white/15")}
            {...register("company")}
          />
        </Field>

        <Field id={id("email")} label="Email" required error={errors.email}>
          <input
            id={id("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy(id("email"), errors.email)}
            className={cn(inputBase, "min-h-14", errors.email ? "border-[#ffb4a8]/70" : "border-white/15")}
            {...register("email")}
          />
        </Field>

        <Field id={id("phone")} label="Phone Number" error={errors.phone}>
          <input
            id={id("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy(id("phone"), errors.phone)}
            className={cn(inputBase, "min-h-14", errors.phone ? "border-[#ffb4a8]/70" : "border-white/15")}
            {...register("phone")}
          />
        </Field>

        <Field id={id("service")} label="Service Interested In" required error={errors.service} className="sm:col-span-2">
          <div className="relative">
            <select
              id={id("service")}
              required
              defaultValue=""
              aria-invalid={Boolean(errors.service)}
              aria-describedby={describedBy(id("service"), errors.service)}
              className={cn(inputBase, "min-h-14 appearance-none pr-12", errors.service ? "border-[#ffb4a8]/70" : "border-white/15")}
              {...register("service")}
            >
              <option value="" disabled>
                Select a service
              </option>
              {services.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-5 top-1/2 size-5 -translate-y-1/2 text-lime" />
          </div>
        </Field>

        <Field id={id("budget")} label="Monthly marketing budget" error={errors.budget}>
          <div className="relative">
            <select
              id={id("budget")}
              aria-describedby={describedBy(id("budget"), errors.budget)}
              className={cn(inputBase, "min-h-14 appearance-none border-white/15 pr-12")}
              {...register("budget")}
            >
              <option value="">Choose a range</option>
              {budgetOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-5 top-1/2 size-5 -translate-y-1/2 text-lime" />
          </div>
        </Field>

        <Field id={id("timeline")} label="Preferred start time" error={errors.timeline}>
          <div className="relative">
            <select
              id={id("timeline")}
              aria-describedby={describedBy(id("timeline"), errors.timeline)}
              className={cn(inputBase, "min-h-14 appearance-none border-white/15 pr-12")}
              {...register("timeline")}
            >
              <option value="">Choose a timeframe</option>
              {timelineOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-5 top-1/2 size-5 -translate-y-1/2 text-lime" />
          </div>
        </Field>

        <Field
          id={id("message")}
          label="Tell Us About Your Goals"
          required
          error={errors.message}
          hint="What would a successful flip look like for your brand?"
          className="sm:col-span-2"
        >
          <textarea
            id={id("message")}
            rows={6}
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describedBy(id("message"), errors.message, true)}
            className={cn(inputBase, "min-h-40 resize-y py-4", errors.message ? "border-[#ffb4a8]/70" : "border-white/15")}
            {...register("message")}
          />
        </Field>

        {/* Honeypot — invisible to people and assistive tech; bots tend to fill it. */}
        <div aria-hidden="true" className="absolute left-[-10000px] top-auto size-px overflow-hidden">
          <label htmlFor={id("website")}>Website</label>
          <input id={id("website")} type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              id={id("consent")}
              type="checkbox"
              required
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? `${id("consent")}-error` : undefined}
              className="mt-1 size-5 shrink-0 cursor-pointer appearance-none rounded-md border border-white/30 bg-white/[0.04] bg-center bg-no-repeat transition-colors checked:border-lime checked:bg-lime checked:bg-[url('data:image/svg+xml;utf8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%23001A1C%22%20stroke-width=%224%22%3E%3Cpath%20d=%22M5%2013l4%204L19%207%22/%3E%3C/svg%3E')] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              {...register("consent")}
            />
            <label htmlFor={id("consent")} className="text-sm leading-relaxed text-muted">
              I agree to {company.name} using these details to respond to my enquiry.
              {company.privacyPolicyUrl && (
                <>
                  {" "}
                  Read our{" "}
                  <a href={company.privacyPolicyUrl} className="text-lime underline">
                    Privacy Policy
                  </a>
                  .
                </>
              )}{" "}
              <span className="text-lime" aria-hidden="true">
                *
              </span>
            </label>
          </div>
          {errors.consent?.message && (
            <p id={`${id("consent")}-error`} className="mt-2 flex items-start gap-1.5 text-sm font-medium text-[#ffb4a8]">
              <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {errors.consent.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        aria-disabled={submitting}
        data-track-ignore
        className="group/btn mt-9 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-lime px-8 text-base font-semibold text-abyss shadow-[0_0_0_1px_rgba(219,249,93,0.4),0_18px_40px_-18px_rgba(219,249,93,0.55)] transition-[box-shadow,transform] hover:shadow-[0_0_0_1px_rgba(219,249,93,0.7),0_22px_50px_-16px_rgba(219,249,93,0.7)] active:scale-[0.99] disabled:opacity-75 sm:w-auto"
      >
        {submitting ? (
          <>
            <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Start My Growth Flip
            <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-abyss text-lime transition-transform duration-500 group-hover/btn:rotate-45">
              <ArrowUpRight className="size-4" strokeWidth={2.5} />
            </span>
          </>
        )}
      </button>
      <p aria-live="polite" className="sr-only">
        {submitting ? "Sending your enquiry…" : ""}
      </p>
    </form>
  );
}
