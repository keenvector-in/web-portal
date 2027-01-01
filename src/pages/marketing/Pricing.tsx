import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion } from "motion/react";
import { ChevronDown, Link } from "@keenvector/kvcl";
import { Seo } from "../../components/Seo";
import { PageHero } from "../../components/site/PageHero";
import { FinalCta } from "../../components/site/sections";
import { Badge, Btn, Check16, Display, Eyebrow, Wrap } from "../../components/site/ui";
import { ANNUAL_DISCOUNT, WALLET_TOPUP_MAX, WALLET_TOPUP_MIN, contactTiers, pricingPlans, usageRates, type ContactTier } from "../../config/pricing";
import { faqs } from "../../data/marketingContent";

const rupees = (n: number) => `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

/** Counts from the previous price to the new one; jumps straight there under reduced motion. */
function Price({ v }: { v: number }) {
  const [n, setN] = useState(v);
  const from = useRef(v);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(v);
      from.current = v;
      return;
    }
    const c = animate(from.current, v, { duration: 0.55, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => { from.current = x; setN(Math.round(x)); } });
    return () => c.stop();
  }, [v]);
  return <>{rupees(n)}</>;
}

/** Segmented control whose pill slides to the chosen option. */
function Segmented<T extends string>({ id, label, value, options, onChange }: { id: string; label: string; value: T; options: [T, ReactNode][]; onChange: (v: T) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex max-w-full overflow-x-auto rounded-full border border-kv-line bg-white p-1">
      {options.map(([v, l]) => (
        <button key={v} type="button" role="radio" aria-checked={v === value} onClick={() => onChange(v)} className={`relative whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition-colors sm:px-[18px] ${v === value ? "text-white" : "text-kv-muted"}`}>
          {v === value ? <motion.span layoutId={id} transition={{ type: "spring", stiffness: 420, damping: 36 }} className="absolute inset-0 rounded-full bg-kv-brand" /> : null}
          <span className="relative">{l}</span>
        </button>
      ))}
    </div>
  );
}

const QUESTIONS = [
  { q: "Which channels work today?", a: "WhatsApp, Instagram (DMs and comments), website chat and email. SMS is coming soon and is not in any plan yet." },
  ...faqs,
];

export function Pricing() {
  const [cycle, setCycle] = useState<"annual" | "monthly">("annual");
  const [tier, setTier] = useState<ContactTier>("1,000");
  return (
    <>
      <Seo title="Pricing" description="Plans priced by monthly active contacts. Every plan includes the shared inbox for WhatsApp, Instagram, website chat and email." />
      <PageHero scene="stack" value={tier} lines={["Pay for the people", "you talk to."]} text="Plans are priced by monthly active contacts. Every plan includes the shared inbox for all four live channels.">
        <Segmented id="pr-cycle" label="Billing cycle" value={cycle} onChange={setCycle} options={[["annual", <>Yearly <span className={cycle === "annual" ? "" : "text-kv-ok"}>−{ANNUAL_DISCOUNT * 100}%</span></>], ["monthly", "Monthly"]]} />
      </PageHero>
      <section className="py-16 md:py-24">
        <Wrap>
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <p className="font-semibold">Monthly active contacts</p>
            <Segmented id="pr-tier" label="Monthly active contacts" value={tier} onChange={setTier} options={contactTiers.map((t) => [t, t])} />
            <p className="text-sm text-kv-muted">More than 10,000? <Link to="/contact" className="font-semibold text-kv-brand">Talk to us</Link></p>
          </div>
          <div className="grid items-stretch gap-6 md:grid-cols-3">
            {pricingPlans.map((p) => {
              const m = p.prices[tier];
              const eff = cycle === "annual" ? Math.round(m * (1 - ANNUAL_DISCOUNT)) : m;
              return (
                <div key={p.name} className={`flex flex-col rounded-3xl p-6 md:p-7 ${p.featured ? "bg-kv-ink text-white" : "border border-kv-line bg-white text-kv-ink"}`}>
                  <div className="flex items-center gap-2"><h2 className="m-0 font-display text-2xl font-semibold tracking-[-0.03em]">{p.name}</h2>{p.featured ? <Badge tone="teal">Most picked</Badge> : null}</div>
                  <p className={`mt-1.5 min-h-11 text-[14.5px] ${p.featured ? "text-[rgba(226,232,255,.7)]" : "text-kv-muted"}`}>{p.tagline}</p>
                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="font-display text-[44px] font-extrabold tracking-[-0.03em]"><Price v={eff} /></span>
                    <span className="opacity-60">/month</span>
                  </div>
                  <p className="min-h-5 text-[13px] opacity-60">{cycle === "annual" ? `${rupees(eff * 12)} billed yearly` : "billed monthly"}</p>
                  <div className="mt-6">{p.cta === "Talk to us" ? <Btn kind={p.featured ? "light" : "primary"} to="/contact">Talk to us</Btn> : <Btn kind={p.featured ? "light" : "primary"} to="/register">{p.cta}</Btn>}</div>
                  <p className="mb-3 mt-8 text-[13px] opacity-60">{p.featuresLead}</p>
                  <div className="grid gap-2.5 text-[15px]">{p.features.map((f) => <Check16 key={f} light={p.featured}>{f}</Check16>)}</div>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-kv-muted">Billing isn't switched on yet. You pay nothing until we email you, before it starts.</p>

          <div className="mt-20 grid gap-8 md:mt-28 md:grid-cols-[.7fr_1.3fr] md:gap-16">
            <div>
              <Eyebrow>Per message</Eyebrow>
              <Display size="md">What each message costs.</Display>
              <p className="mt-4 leading-relaxed text-kv-muted">On top of your plan, each message sent automatically, by a workflow, a campaign or the API, is charged per channel from a prepaid wallet. Replies your team types in the Inbox carry no KeenVector fee; on WhatsApp, Meta's own charges can still apply. Top up from {rupees(WALLET_TOPUP_MIN)} to {rupees(WALLET_TOPUP_MAX)} at a time.</p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-kv-line bg-white">
              {usageRates.map((r) => (
                <div key={r.channel} className="grid gap-1 border-t border-kv-line px-5 py-4 first:border-t-0 sm:grid-cols-[160px_110px_1fr] sm:gap-6">
                  <b>{r.channel}</b>
                  <span className="font-semibold">{rupees(r.perMessage)}</span>
                  <span className="text-[14.5px] text-kv-muted">{r.note}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20 grid gap-6 md:mt-28 md:grid-cols-[.7fr_1.3fr] md:gap-16">
            <Display size="md">Before you ask.</Display>
            <div>
              {QUESTIONS.map(({ q, a }) => (
                <details key={q} className="group border-b border-kv-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                    {q}
                    <ChevronDown size={20} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden />
                  </summary>
                  <p className="pb-5 leading-relaxed text-kv-muted">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </Wrap>
      </section>
      <FinalCta />
    </>
  );
}
