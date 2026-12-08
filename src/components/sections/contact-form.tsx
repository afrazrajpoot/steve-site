"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2Icon, Loader2Icon, SendIcon } from "lucide-react";
import { enquiryTypes, type EnquiryType } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ENQUIRY_EVENT } from "@/components/enquiry-link";

/**
 * Static export means no server: submissions go to Web3Forms
 * (https://web3forms.com), which emails Steve and filters spam.
 * Set NEXT_PUBLIC_WEB3FORMS_KEY at build time. The access key is designed to be public.
 * A honeypot field ("botcheck") catches simple bots; Turnstile can be added later.
 */
const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

export function ContactForm() {
  const [enquiry, setEnquiry] = React.useState<EnquiryType | "">("");
  const [status, setStatus] = React.useState<Status>("idle");
  const [errors, setErrors] = React.useState<Errors>({});
  const formRef = React.useRef<HTMLFormElement>(null);
  const successRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onEnquiry = (e: Event) => {
      const type = (e as CustomEvent<EnquiryType>).detail;
      setEnquiry(type);
      setStatus((s) => (s === "success" ? "idle" : s));
    };
    window.addEventListener(ENQUIRY_EVENT, onEnquiry);
    return () => window.removeEventListener(ENQUIRY_EVENT, onEnquiry);
  }, []);

  React.useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function validate(data: FormData): Errors {
    const next: Errors = {};
    if (!String(data.get("name") ?? "").trim()) next.name = "Please enter your name.";
    const email = String(data.get("email") ?? "").trim();
    if (!email) next.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email address.";
    if (String(data.get("message") ?? "").trim().length < 10)
      next.message = "Please add a short message (at least 10 characters).";
    return next;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const v = validate(data);
    setErrors(v);
    if (Object.keys(v).length) return;

    setStatus("submitting");
    try {
      if (process.env.NEXT_PUBLIC_CONTACT_DEMO === "1") {
        // Preview builds only: pretend the submission succeeded.
        await new Promise((r) => setTimeout(r, 600));
        formRef.current?.reset();
        setEnquiry("");
        setStatus("success");
        return;
      }
      if (!ACCESS_KEY) throw new Error("Contact form is not configured (NEXT_PUBLIC_WEB3FORMS_KEY).");
      const label = enquiryTypes.find((t) => t.value === enquiry)?.label ?? "General";
      data.set("access_key", ACCESS_KEY);
      data.set("enquiry_type", label);
      data.set("subject", `Website enquiry (${label}) from ${data.get("name")}`);
      data.set("from_name", "stevetout.com");
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("Submission failed");
      formRef.current?.reset();
      setEnquiry("");
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex min-h-[26rem] flex-col items-center justify-center text-center outline-none"
      >
        <CheckCircle2Icon className="size-12 text-link" aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-semibold">Thank you, your message is on its way.</h3>
        <p className="mt-3 max-w-sm text-muted-foreground">
          I read every message personally and will get back to you within a few business days.
        </p>
        <Button variant="outline" className="mt-8" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  const field = "grid gap-2";
  const err = (id: keyof Errors) =>
    errors[id] ? (
      <p id={`${id}-error`} className="text-sm text-destructive">
        {errors[id]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className={field}>
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {err("name")}
        </div>
        <div className={field}>
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {err("email")}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className={field}>
          <Label htmlFor="organization">
            Organization <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Input id="organization" name="organization" autoComplete="organization" />
        </div>
        <div className={field}>
          <Label htmlFor="enquiry">Enquiry Type</Label>
          <Select value={enquiry} onValueChange={(v) => setEnquiry(v as EnquiryType)}>
            <SelectTrigger id="enquiry" aria-label="Enquiry Type">
              <SelectValue placeholder="Select a type" />
            </SelectTrigger>
            <SelectContent>
              {enquiryTypes.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className={field}>
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {err("message")}
      </div>
      {/* Honeypot: hidden from people, tempting to bots. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {status === "error" ? (
        <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          Sorry, something went wrong sending your message. Please try again, or reach me on LinkedIn.
        </p>
      ) : null}

      <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          Your details are only used to reply to you. See the{" "}
          <Link href="/privacy" className="text-link underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
        <Button type="submit" size="lg" disabled={status === "submitting"} className="shrink-0">
          {status === "submitting" ? <Loader2Icon className="animate-spin" /> : <SendIcon />}
          {status === "submitting" ? "Sending…" : "Send Message"}
        </Button>
      </div>
    </form>
  );
}
