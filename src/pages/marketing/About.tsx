import { Clock, HeartHandshake, ShieldCheck } from "@keenvector/kvcl";
import { Seo } from "../../components/Seo";
import { PageHero } from "../../components/site/PageHero";
import { FinalCta, TechProvider } from "../../components/site/sections";
import { Badge, SectionHead, Wrap } from "../../components/site/ui";
import { site } from "../../config/site";

const PRINCIPLES = [
  { I: ShieldCheck, t: "Honest about what works", s: 'We only list what you can use today. SMS is coming soon, so we say "coming soon".' },
  { I: HeartHandshake, t: "Your accounts stay yours", s: "You connect WhatsApp and Instagram through Meta's own signup. The accounts are in your name." },
  { I: Clock, t: "Built for chat-first businesses", s: "Clinics, coaching institutes, D2C brands and local shops that sell over chat, starting in India." },
];
const LIVE = ["WhatsApp, Instagram DMs and comments, website chat, email", "Auto-replies on Instagram and WhatsApp", "AI assistant trained on your documents", "Leads and contacts", "WhatsApp template approval", "Website builder", "Message API and webhooks"];

export function About() {
  return (
    <>
      <Seo title="About" description="What KeenVector is, the problem it solves, and how to reach us." />
      <PageHero scene="gather" lines={["Every customer", "gets an answer."]} text="KeenVector is a business communication platform: one inbox for the conversations your customers already start on WhatsApp, Instagram, your website and email." />
      <section className="py-16 md:py-24">
        <Wrap>
          <p className="m-0 max-w-[760px] text-xl font-medium leading-normal tracking-[-0.01em] text-kv-ink md:text-[28px] md:leading-[1.4]">Small businesses lose customers in unread DMs, missed WhatsApps and one phone passed around the shop. We are building one place to answer all of them, quickly and honestly.</p>
        </Wrap>
      </section>
      <section className="pb-20 md:pb-32">
        <Wrap className="grid gap-6 md:grid-cols-3">
          {PRINCIPLES.map(({ I, t, s }) => (
            <div key={t} className="rounded-3xl bg-white p-7 shadow-[0_1px_2px_rgba(18,19,23,.06)]">
              <span className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-kv-brand text-white"><I size={21} aria-hidden /></span>
              <h2 className="m-0 font-display text-[22px] font-semibold tracking-[-0.03em]">{t}</h2>
              <p className="mt-2 leading-relaxed text-kv-muted">{s}</p>
            </div>
          ))}
        </Wrap>
      </section>
      <section className="bg-white py-20 md:py-28">
        <Wrap className="grid gap-8 md:grid-cols-2 md:gap-16">
          <SectionHead title="Live now, and what's next." text="A plain list, so you know exactly what you're signing up for." />
          <div className="grid content-start gap-3">
            {LIVE.map((l) => <div key={l} className="flex items-center gap-3 rounded-[14px] border border-kv-line p-4 font-medium"><Badge tone="ok">Live</Badge>{l}</div>)}
            <div className="flex items-center gap-3 rounded-[14px] border border-dashed border-kv-line p-4 font-medium text-kv-muted"><Badge tone="grey">Coming soon</Badge>SMS</div>
          </div>
        </Wrap>
      </section>
      <section className="bg-white pb-20 md:pb-28">
        <Wrap>
          <p className="max-w-[70ch] text-[15px] leading-relaxed text-kv-muted">
            {site.legal.name} is {site.legal.entity} ({site.legal.udyam}), based in {site.legal.location}. Write to us at{" "}
            <a href={`mailto:${site.supportEmail}`} className="font-semibold text-kv-brand">{site.supportEmail}</a>.
          </p>
        </Wrap>
      </section>
      <TechProvider />
      <FinalCta />
    </>
  );
}
