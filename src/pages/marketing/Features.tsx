import { useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Seo } from "../../components/Seo";
import { PageHero } from "../../components/site/PageHero";
import { AutoReplies, Developers, FinalCta, TechProvider, WebsiteBuilder } from "../../components/site/sections";
import { InboxLive } from "../../components/site/live/InboxLive";
import { PeopleLive } from "../../components/site/live/PeopleLive";
import { TemplatesLive } from "../../components/site/live/TemplatesLive";
import { DocsMock } from "../../components/site/mocks";
import { BrowserFrame, Btn, Check16, Display, Eyebrow, Lead, Scaled, Wrap } from "../../components/site/ui";

/** Text beside a product screen, alternating sides. */
function FeatureBlock({ id, eyebrow, title, text, points, url, screen, flip }: { id: string; eyebrow: string; title: string; text: string; points: string[]; url?: string; screen: ReactNode; flip?: boolean }) {
  return (
    <section id={id} className="scroll-mt-36 py-16 md:py-24">
      <Wrap className={`grid items-center gap-10 md:gap-16 ${flip ? "md:grid-cols-[1.25fr_.75fr]" : "md:grid-cols-[.75fr_1.25fr]"}`}>
        <div className={flip ? "md:order-2" : ""}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <Display size="md">{title}</Display>
          <Lead className="mt-5 !text-base md:!text-[17px]">{text}</Lead>
          <div className="mt-6 grid gap-2.5">{points.map((p) => <Check16 key={p}>{p}</Check16>)}</div>
        </div>
        <div className={flip ? "md:order-1" : ""}>
          {url ? <BrowserFrame url={url}><Scaled w={1200} h={760}>{screen}</Scaled></BrowserFrame> : screen}
        </div>
      </Wrap>
    </section>
  );
}

const SUBNAV: [string, string][] = [["inbox", "Inbox"], ["auto-replies", "Auto-replies"], ["ai", "AI assistant"], ["leads", "Leads"], ["templates", "Templates"], ["website", "Website"], ["developers", "API"]];

/** Sticky row of section links; the one in view gets a sliding pill. */
function SubNav() {
  const [on, setOn] = useState(SUBNAV[0][0]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(e.target.id)), { rootMargin: "-45% 0px -55% 0px" });
    SUBNAV.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <div className="sticky top-20 z-40 -mt-7 flex justify-center px-3 md:top-[84px]">
      <nav aria-label="Features" className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-kv-line bg-white/85 p-1.5 shadow-[0_1px_2px_rgba(18,19,23,.06)] backdrop-blur-md [scrollbar-width:none]">
        {SUBNAV.map(([id, l]) => (
          <button key={id} type="button" aria-current={on === id ? "true" : undefined} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })} className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${on === id ? "text-white" : "text-kv-muted"}`}>
            {on === id ? <motion.span layoutId="sub-pill" transition={{ type: "spring", stiffness: 420, damping: 36 }} className="absolute inset-0 rounded-full bg-kv-brand" /> : null}
            <span className="relative">{l}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export function Features() {
  return (
    <>
      <Seo title="Features" description="One inbox for WhatsApp, Instagram, website chat and email, with auto-replies, an AI assistant, leads, templates and a website." />
      <PageHero scene="chat" lines={["Everything a", "chat-first business", "runs on."]} text="One inbox for WhatsApp, Instagram, website chat and email. Auto-replies, an AI assistant, leads, templates and a website, all under one login.">
        <div className="flex flex-wrap gap-3"><Btn to="/register">Get started</Btn><Btn kind="ghost" to="/pricing">See pricing</Btn></div>
      </PageHero>
      <SubNav />
      <FeatureBlock id="inbox" eyebrow="Shared inbox" title="Every channel, one conversation per customer." text="WhatsApp, Instagram DMs, website chat and email side by side. Your whole team replies from the browser, on the channel the customer used." points={["Reply as a team from any browser", "One contact per person across every channel", "Works on any laptop, no phone passed around"]} screen={<InboxLive />} />
      <AutoReplies dark />
      <FeatureBlock id="ai" flip eyebrow="AI assistant" title="Trained on your documents, answering in your voice." text="Upload your fees, timings and FAQs. The assistant answers on your website chat and in auto-replies, and hands the chat to your team when it isn't sure." points={["Learns from PDFs, Word files and text", "Set the persona and tone yourself", "Saves the visitor as a lead"]} url="KeenVector · AI assistant" screen={<DocsMock />} />
      <FeatureBlock id="leads" eyebrow="Leads and contacts" title="Every enquiry in one list, not in screenshots." text="Website forms, chats and DMs land in one place with where they came from, so nobody falls through the cracks." points={["Where each lead came from", "Export to CSV any time", "Contact history across channels"]} screen={<PeopleLive />} />
      <FeatureBlock id="templates" flip eyebrow="WhatsApp templates" title="Submit for approval and watch it turn green." text="Write a template, submit it to Meta from the console and see the status update in place. No emails back and forth." points={["Status updates as Meta reviews it", "Variables for names and order numbers", "Use approved templates in replies and the API"]} screen={<TemplatesLive />} />
      <TechProvider />
      <WebsiteBuilder />
      <Developers />
      <FinalCta />
    </>
  );
}
