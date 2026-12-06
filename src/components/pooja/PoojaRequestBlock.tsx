import { useEffect, useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { StoreBadges } from "@/components/site/StoreBadges";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  poojaRequestSurveySent,
  poojaRequestSurveyShown,
  type PoojaRequestFields,
} from "@/lib/poojaRequestSurvey";
import { trackEvent } from "@/lib/tracking";

const EMPTY: PoojaRequestFields = { name: "", phone: "", pooja: "", address: "", timeline: "" };

function capture(event: string, props: Record<string, unknown>): boolean {
  const posthog = window.posthog;
  if (typeof posthog?.capture !== "function") return false;
  posthog.capture(event, props);
  return true;
}

function fieldsValid(fields: PoojaRequestFields): boolean {
  const digits = fields.phone.replace(/\D/g, "");
  return (
    fields.name.trim().length >= 2 &&
    digits.length >= 10 &&
    digits.length <= 15 &&
    fields.pooja.trim().length >= 2 &&
    fields.address.trim().length >= 5 &&
    fields.timeline.trim().length >= 2
  );
}

const labelClass = "font-mono text-[10px] uppercase tracking-[0.18em] text-clay";

/** The request form, divider, and store badges. `home` uses the homepage type styles. */
export function PoojaRequestBlock({ variant = "page" }: { variant?: "page" | "home" }) {
  const [fields, setFields] = useState<PoojaRequestFields>(EMPTY);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const valid = useMemo(() => fieldsValid(fields), [fields]);
  const home = variant === "home";
  const play = home ? "home_pooja_play" : "pooja_request_play";
  const ios = home ? "home_pooja_ios" : "pooja_request_ios";

  useEffect(() => {
    capture("survey shown", poojaRequestSurveyShown());
  }, []);

  const set = (key: keyof PoojaRequestFields) => (value: string) =>
    setFields((prev) => ({ ...prev, [key]: value }));

  const send = () => {
    if (!valid) return;
    const saved = capture("survey sent", poojaRequestSurveySent(fields, crypto.randomUUID()));
    if (!saved) {
      setError("Couldn't save your request. Please try again.");
      return;
    }
    trackEvent("pooja_request_sent");
    setError("");
    setSent(true);
  };

  const badges = <StoreBadges playContent={play} iosContent={ios} />;

  if (home) {
    return (
      <div className="pooja-request">
        <p className="eyebrow">Pooja</p>
        <h2 style={{ marginTop: "var(--space-4)" }}>Request a pooja</h2>
        <p className="lede" style={{ marginTop: "var(--space-5)" }}>
          Name the pooja, where you are, and when you need it. We use this to confirm timing and next steps.
        </p>
        {sent ? (
          <div className="thanks">
            <h2>Request received</h2>
            <p className="body" style={{ marginTop: "var(--space-3)" }}>
              We'll get back to you about timing and what happens next.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <Field label="Name" value={fields.name} placeholder="Your name" autoComplete="name" maxLength={120} onChange={set("name")} />
            <Field label="Phone" value={fields.phone} placeholder="10-digit mobile number" autoComplete="tel" maxLength={20} type="tel" onChange={set("phone")} />
            <Field label="Pooja name" value={fields.pooja} placeholder="e.g. Satyanarayan, Rudrabhishek" maxLength={160} onChange={set("pooja")} />
            <Field label="Address" value={fields.address} placeholder="Where the pooja should be performed" maxLength={400} multiline onChange={set("address")} />
            <Field label="Timeline" value={fields.timeline} placeholder="When do you need it? e.g. this Saturday" maxLength={120} onChange={set("timeline")} />
            {error ? <p className="error">{error}</p> : null}
            <button type="submit" className="btn btn--primary" disabled={!valid}>
              Submit request
            </button>
          </form>
        )}
        <div className="rule" role="separator" />
        <p className="eyebrow">The app</p>
        <h2 style={{ marginTop: "var(--space-4)" }}>Start with Peak</h2>
        <p className="body" style={{ marginTop: "var(--space-4)" }}>
          Daily guidance from your chart. Install Peak and ask what to do next.
        </p>
        {badges}
      </div>
    );
  }

  return (
    <>
      <p className="eyebrow mb-4">Pooja</p>
      <h1 className="font-display text-4xl leading-tight text-ink md:text-5xl">Request a pooja</h1>
      <p className="mt-6 text-base leading-relaxed text-muted-foreground">
        Name the pooja, where you are, and when you need it. We use this to confirm timing and next steps.
      </p>
      {sent ? (
        <div className="mt-12 border border-gold bg-gold/5 p-6 md:p-8">
          <CheckCircle2 className="h-6 w-6 text-gold" />
          <h2 className="mt-4 font-display text-2xl text-ink">Request received</h2>
          <p className="mt-3 text-muted-foreground">We'll get back to you about timing and what happens next.</p>
        </div>
      ) : (
        <form
          className="mt-12 space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <label className="block">
            <span className={labelClass}>Name</span>
            <Input value={fields.name} maxLength={120} autoComplete="name" placeholder="Your name" onChange={(e) => set("name")(e.target.value)} className="mt-2 rounded-none" required />
          </label>
          <label className="block">
            <span className={labelClass}>Phone</span>
            <Input type="tel" inputMode="tel" autoComplete="tel" value={fields.phone} maxLength={20} placeholder="10-digit mobile number" onChange={(e) => set("phone")(e.target.value)} className="mt-2 rounded-none" required />
          </label>
          <label className="block">
            <span className={labelClass}>Pooja name</span>
            <Input value={fields.pooja} maxLength={160} placeholder="e.g. Satyanarayan, Rudrabhishek, Griha Pravesh" onChange={(e) => set("pooja")(e.target.value)} className="mt-2 rounded-none" required />
          </label>
          <label className="block">
            <span className={labelClass}>Address</span>
            <Textarea value={fields.address} maxLength={400} rows={3} autoComplete="street-address" placeholder="Where the pooja should be performed" onChange={(e) => set("address")(e.target.value)} className="mt-2 rounded-none" required />
          </label>
          <label className="block">
            <span className={labelClass}>Timeline</span>
            <Input value={fields.timeline} maxLength={120} placeholder="When do you need it? e.g. this Saturday" onChange={(e) => set("timeline")(e.target.value)} className="mt-2 rounded-none" required />
          </label>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <button type="submit" disabled={!valid} className="inline-flex items-center justify-center bg-ink px-7 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-parchment transition-colors hover:bg-gold hover:text-ink disabled:cursor-not-allowed disabled:opacity-50">
            Submit request
          </button>
        </form>
      )}
      <div className="gold-rule my-16 h-px" role="separator" />
      <section aria-label="Get the Peak app">
        <p className="eyebrow mb-4">The app</p>
        <h2 className="font-display text-3xl leading-tight text-ink">Start with Peak</h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Daily guidance from your chart. Install Peak and ask what to do next.
        </p>
        <div className="mt-8">{badges}</div>
      </section>
    </>
  );
}

function Field({
  label,
  value,
  placeholder,
  onChange,
  maxLength,
  autoComplete,
  type = "text",
  multiline = false,
}: {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  maxLength: number;
  autoComplete?: string;
  type?: string;
  multiline?: boolean;
}) {
  return (
    <label>
      {label}
      {multiline ? (
        <textarea value={value} maxLength={maxLength} rows={3} autoComplete={autoComplete} placeholder={placeholder} required onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input type={type} inputMode={type === "tel" ? "tel" : undefined} value={value} maxLength={maxLength} autoComplete={autoComplete} placeholder={placeholder} required onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}
