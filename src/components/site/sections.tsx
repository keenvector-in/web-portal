import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Code2, ShieldCheck, Zap } from "@keenvector/kvcl";
import { whatsappUrl } from "../../config/site";
import { AssistantMock, ChatPhone, IgPostPhone, InboxMock, LeadsMock, RulesMock, SITE_THEMES, TemplatesMock, THREADS, WebsiteMock } from "./mocks";
import { C } from "./tokens";
import { Badge, BrowserFrame, Btn, CHANNEL, ChannelDot, Check16, Display, Eyebrow, Lead, PhoneFrame, Scaled, SectionHead, Wrap, type Channel } from "./ui";

// Homepage sections from the approved prototype (web-portal design-prototype/src/Home.tsx).
// Claims follow kb/08-market/problems-and-positioning.md: only live channels (WhatsApp,
// Instagram, website chat, email); SMS "coming soon"; auto-replies and the words "Meta Tech
// Provider" (no logo, no badge) since 2026-12-19; no workflow builder, ROI or partner badges.
// Businesses and conversations are labelled examples.

const DARK = "bg-kv-ink text-white";
const pad = "py-20 md:py-32";

/* hero */
export function Hero() {
  return (
    <section className="bg-white pb-[72px] pt-28 md:pb-24 md:pt-32">
      <Wrap className="grid items-center gap-14 md:grid-cols-[1.1fr_.9fr] md:gap-16">
        <div>
          <Display as="h1" size="xl" className="!text-[clamp(44px,min(7.4vw,11vh),112px)] !leading-[0.95]">Stop losing customers in your DMs.</Display>
          <Lead className="mt-6">Every customer conversation from WhatsApp, Instagram, website chat and email in one inbox, with an AI assistant that answers when you can't.</Lead>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn to="/register">Get started</Btn>
            <Btn kind="ghost" onClick={() => document.getElementById("product")?.scrollIntoView({ behavior: "smooth" })}>See the inbox</Btn>
          </div>
          <p className="mt-8 max-w-[560px] text-[15px] leading-relaxed text-kv-muted">Sign up with Google or Facebook. Auto-replies on Instagram and WhatsApp. KeenVector is a Meta Tech Provider.</p>
        </div>
        <div className="rounded-[18px] border border-kv-line bg-white p-2" aria-label="Example inbox">
          <div className="px-3 pb-2 pt-2.5 text-[15px] font-bold">Inbox</div>
          {THREADS.slice(0, 5).map((t) => (
            <div key={t.who} className="flex items-center gap-3 border-t border-kv-line px-3 py-[11px]">
              <ChannelDot ch={t.ch} size={32} />
              <div className="min-w-0 flex-1">
                <div className="flex justify-between gap-2"><b className="text-[14.5px]">{t.who}</b><span className="text-[12.5px] tabular-nums text-kv-muted">{t.time}</span></div>
                <div className="truncate text-sm text-kv-muted">{t.last}</div>
              </div>
              {t.unread ? <span aria-label="Unread" className="h-2 w-2 shrink-0 rounded-full bg-kv-brand" /> : null}
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* channel strip */
export function Channels() {
  return (
    <section className="border-t border-kv-line bg-white py-8">
      <Wrap className="flex flex-wrap items-center justify-center gap-4 md:gap-10">
        <span className="text-[15px] text-kv-muted">Connected today</span>
        {(["whatsapp", "instagram", "web", "email"] as Channel[]).map((c) => (
          <span key={c} className="flex items-center gap-2 font-semibold"><ChannelDot ch={c} size={26} />{CHANNEL[c].label}</span>
        ))}
        <span className="flex items-center gap-2 font-semibold text-kv-muted">SMS <Badge tone="grey">coming soon</Badge></span>
      </Wrap>
    </section>
  );
}

/* product story */
const CHAPTERS: { id: string; eyebrow: string; title: string; text: string; url: string; screen: ReactNode }[] = [
  { id: "inbox", eyebrow: "One inbox", title: "WhatsApp, Instagram, website chat and email, side by side.", text: "Anyone on your team replies from the browser. No more passing one phone around, no more lost DMs.", url: "KeenVector · Inbox", screen: <InboxMock /> },
  { id: "ai", eyebrow: "AI assistant", title: "Answers at 11 pm, from your own documents.", text: "Train it on your fees, timings and FAQs. It answers on your website chat and saves the visitor as a lead.", url: "sites.keenvector.in/sunrise-dental", screen: <AssistantMock /> },
  { id: "leads", eyebrow: "Leads and contacts", title: "Every enquiry in one list, not in screenshots.", text: "Website forms, chats and DMs land in one place. One contact per person across every channel. Export to CSV any time.", url: "KeenVector · Leads", screen: <LeadsMock /> },
  { id: "templates", eyebrow: "WhatsApp templates", title: "Submit for approval, watch it turn green.", text: "Write a template, submit it to Meta from the console, and see the status update in place.", url: "KeenVector · Templates", screen: <TemplatesMock /> },
];
export function ProductStory() {
  return (
    <section id="product" className={`scroll-mt-20 bg-kv-ground ${pad}`}>
      <Wrap>
        <SectionHead title="Everything a chat-first business runs on." text="Four things, one login." />
        {CHAPTERS.map((c, i) => (
          <div key={c.id} className={`grid items-start gap-6 border-t py-10 md:grid-cols-[.7fr_1.3fr] md:gap-14 md:py-14 ${i ? "border-kv-line" : "border-kv-ink"}`}>
            <div>
              <Eyebrow>{c.eyebrow}</Eyebrow>
              <Display size="md" as="h3">{c.title}</Display>
              <Lead className="mt-4 !text-base md:!text-[17px]">{c.text}</Lead>
            </div>
            <BrowserFrame url={c.url}><Scaled w={1200} h={760}>{c.screen}</Scaled></BrowserFrame>
          </div>
        ))}
      </Wrap>
    </section>
  );
}

/* flow diagram */
const IN: { ch: Channel; y: number }[] = [{ ch: "whatsapp", y: 70 }, { ch: "instagram", y: 170 }, { ch: "web", y: 270 }, { ch: "email", y: 370 }];
const OUT = [
  { y: 100, t: "Assistant answers", s: "website chat, from your documents" },
  { y: 220, t: "Your team replies", s: "from the browser, on the same channel" },
  { y: 340, t: "Contact and lead saved", s: "one record per person" },
];
const HUB = { x: 500, y: 220 };
const FONT_BODY = "'Schibsted Grotesk', system-ui, sans-serif";
export function Flow() {
  const curve = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;
  return (
    <section className={`${DARK} ${pad}`}>
      <Wrap>
        <SectionHead light title="Every message lands in one place." text="Customers write wherever they like. You see one conversation per person, and nothing slips through." />
        <svg viewBox="0 0 1000 440" role="img" aria-label="Messages from WhatsApp, Instagram, website chat and email flow into one KeenVector inbox, where the assistant answers, your team replies and the contact is saved" className="hidden h-auto w-full overflow-visible md:block">
          {IN.map((n) => <path key={n.ch} d={curve(205, n.y, HUB.x - 70, HUB.y)} fill="none" stroke={C.indigo} strokeWidth={2.5} opacity={0.9} />)}
          {OUT.map((n) => <path key={n.t} d={curve(HUB.x + 70, HUB.y, 735, n.y)} fill="none" stroke={C.teal} strokeWidth={2.5} />)}
          {IN.map((n) => (
            <g key={n.ch}>
              <rect x={20} y={n.y - 30} width={185} height={60} rx={16} fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.12)" />
              <circle cx={52} cy={n.y} r={15} fill={CHANNEL[n.ch].color} />
              <text x={78} y={n.y + 5} fill="#fff" fontSize={16} fontWeight={600} fontFamily={FONT_BODY}>{CHANNEL[n.ch].label}</text>
            </g>
          ))}
          <rect x={HUB.x - 70} y={HUB.y - 70} width={140} height={140} rx={34} fill={C.ink2} stroke={C.indigo} strokeWidth={2} />
          <image href="/brand/logo-mark.svg" x={HUB.x - 26} y={HUB.y - 44} width={52} height={52} />
          <text x={HUB.x} y={HUB.y + 36} textAnchor="middle" fill="#fff" fontSize={15} fontWeight={650} fontFamily={FONT_BODY}>One inbox</text>
          {OUT.map((n) => (
            <g key={n.t}>
              <rect x={735} y={n.y - 36} width={250} height={72} rx={16} fill="rgba(255,255,255,.05)" stroke="rgba(27,138,75,.5)" />
              <text x={757} y={n.y - 5} fill="#fff" fontSize={16} fontWeight={650} fontFamily={FONT_BODY}>{n.t}</text>
              <text x={757} y={n.y + 18} fill="rgba(226,232,255,.6)" fontSize={13} fontFamily={FONT_BODY}>{n.s}</text>
            </g>
          ))}
        </svg>
        <div className="grid gap-3 md:hidden">
          <div className="flex flex-wrap gap-2">{IN.map((n) => <span key={n.ch} className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm font-semibold"><ChannelDot ch={n.ch} size={20} />{CHANNEL[n.ch].label}</span>)}</div>
          <span className="mx-auto h-8 w-0.5 bg-kv-brand" />
          <span className="mx-auto flex items-center gap-3 rounded-[18px] border border-kv-brand/60 bg-kv-ink-2 px-6 py-4 font-semibold"><img src="/brand/logo-mark.svg" alt="" className="w-[30px]" />One inbox</span>
          <span className="mx-auto h-8 w-0.5 bg-kv-ok" />
          {OUT.map((n) => <div key={n.t} className="rounded-[14px] border border-kv-ok/50 px-4 py-3"><b>{n.t}</b><div className="text-sm text-[rgba(226,232,255,.6)]">{n.s}</div></div>)}
        </div>
      </Wrap>
    </section>
  );
}

/* auto-replies */
// Built in workflow-engine: comment_received, incoming_message, reply_comment, private_reply,
// reply, ask_ai_agent, plus the reply-loop guard. The general workflow builder stays out of copy.
const AUTO: { id: string; ch: Channel; tab: string; title: string; text: string; phone: ReactNode }[] = [
  { id: "comments", ch: "instagram", tab: "Instagram comments", title: "Reply under the post, then in their DMs.", text: 'Someone comments "price?". KeenVector answers publicly under the comment and sends them a private DM with the details, in seconds.', phone: <IgPostPhone /> },
  { id: "dms", ch: "instagram", tab: "Instagram DMs", title: "Greet every new DM straight away.", text: 'Reply to keywords like "price" or "shipping" with your own message, or let the AI assistant answer from your documents.', phone: <ChatPhone biz="kavya.organics" ch="instagram" msgs={[{ t: "Hi! Is the groundnut oil cold-pressed?" }, { me: true, t: "Hi Rohan 👋 Yes, wood-pressed in small batches. Want the price list?" }, { t: "Yes please" }, { me: true, t: "1 L ₹449 · 5 L ₹2,099. Order here: kavya.in/oil" }]} /> },
  { id: "whatsapp", ch: "whatsapp", tab: "WhatsApp", title: "Answer WhatsApp while the shop is shut.", text: "Keyword replies for the questions you get every day. Anything else goes to the AI assistant, or waits in the inbox for your team.", phone: <ChatPhone biz="Kavya Organics" ch="whatsapp" msgs={[{ t: "Do you deliver on Sunday?" }, { me: true, t: "Yes! Sunday 9 am to 1 pm in Pune. Shall I book a slot for you?" }, { t: "Yes, 10 am" }]} /> },
];
export function AutoReplies({ dark }: { dark?: boolean }) {
  const [k, setK] = useState(0);
  const a = AUTO[k];
  return (
    <section id="auto-replies" className={`scroll-mt-36 ${dark ? DARK : "bg-white"} ${pad}`}>
      <Wrap>
        <SectionHead light={dark} title="Answer every DM and comment, even at 2 am." text="Set a reply once. KeenVector sends it on Instagram comments, Instagram DMs and WhatsApp the moment a message arrives." />
        <div className="grid items-center gap-10 md:grid-cols-[1fr_340px] md:gap-16">
          <div role="tablist" aria-label="Auto-reply channels" className="grid gap-3">
            {AUTO.map((t, i) => (
              <button key={t.id} type="button" role="tab" aria-selected={i === k} onClick={() => setK(i)} className={`relative rounded-[20px] border p-5 text-left md:p-6 ${dark ? "border-white/10 text-white hover:border-white/25" : "border-kv-line text-kv-ink hover:border-[#C7D2FE]"}`}>
                {i === k ? <motion.span layoutId="ar-active" transition={{ type: "spring", stiffness: 380, damping: 34 }} className={`absolute -inset-px rounded-[20px] border-2 border-kv-brand ${dark ? "bg-kv-brand/[0.12]" : "bg-kv-brand-soft"}`} /> : null}
                <span className="relative block">
                  <span className="mb-2 flex items-center gap-2.5"><ChannelDot ch={t.ch} size={26} /><span className="text-[12.5px] opacity-70">{t.tab}</span></span>
                  <span className="block font-display text-[21px] font-semibold leading-tight tracking-[-0.03em] md:text-2xl">{t.title}</span>
                  <span className={`mt-2 block text-[15.5px] leading-relaxed ${dark ? "text-[rgba(226,232,255,.7)]" : "text-kv-muted"}`}>{t.text}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="relative mx-auto w-full max-w-[300px]">
            <PhoneFrame>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={a.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>{a.phone}</motion.div>
              </AnimatePresence>
            </PhoneFrame>
            <span className="absolute -right-1 top-[42%] flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[13px] font-semibold text-kv-ink shadow-[0_2px_8px_rgba(18,19,23,.10)] md:-right-9"><Zap size={15} color={C.indigo} /> Sent automatically</span>
          </div>
        </div>
        <div className="mt-16 md:mt-24"><BrowserFrame url="KeenVector · Auto-replies"><Scaled w={1200} h={760}><RulesMock /></Scaled></BrowserFrame></div>
        <div className="mt-6 flex flex-wrap gap-3 text-[14.5px] md:gap-8">
          {["Reply by keyword, or on any post", "Hand anything else to the AI assistant", "Stops by itself if another bot keeps answering back"].map((t) => <Check16 key={t} light={dark}>{t}</Check16>)}
        </div>
      </Wrap>
    </section>
  );
}

/* Meta Tech Provider: words only, no Meta logo or badge */
export function TechProvider() {
  return (
    <section className={`${DARK} border-y border-white/10 py-[72px] md:py-24`}>
      <Wrap className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
        <div>
          <Eyebrow light>Meta Tech Provider</Eyebrow>
          <Display light size="md">Connect WhatsApp and Instagram yourself, through Meta's own signup.</Display>
        </div>
        <div className="grid gap-4">
          {[["No reseller in between", "KeenVector is a Meta Tech Provider, so you link your accounts inside the console in a few clicks."], ["Your number stays yours", "The WhatsApp Business account is created in your name. You own it, not us."], ["Official APIs only", "Messages go through the WhatsApp Business Platform and the Instagram API. No unofficial apps."]].map(([t, s]) => (
            <div key={t} className="flex gap-3"><ShieldCheck size={20} color={C.teal} className="mt-0.5 shrink-0" /><div><b>{t}</b><div className="mt-1 leading-relaxed text-[rgba(226,232,255,.7)]">{s}</div></div></div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/* use cases: example conversations */
const USES: { kind: string; biz: string; ch: Channel; uses: string; msgs: { me?: boolean; t: string }[] }[] = [
  { kind: "D2C brands", biz: "Kavya Organics", ch: "instagram", uses: "Instagram DMs and WhatsApp in one inbox", msgs: [{ t: "Do you ship to Indore?" }, { me: true, t: "Yes! 3 to 5 days. Want the link to the 1 L oil?" }, { t: "Yes please 🙌" }] },
  { kind: "Clinics", biz: "Sunrise Dental Clinic", ch: "web", uses: "AI assistant on the clinic website", msgs: [{ t: "Are you open on Sunday?" }, { me: true, t: "Sunday 10 am to 1 pm. Shall the clinic call you to book?" }, { t: "Yes, 98765 43210" }] },
  { kind: "Coaching institutes", biz: "Apex Coaching", ch: "whatsapp", uses: "Enquiries from ads, answered on WhatsApp", msgs: [{ t: "When does the weekend batch start?" }, { me: true, t: "6 January. Shall I send the brochure with fees?" }, { t: "Please do" }] },
  { kind: "Real estate", biz: "Urban Nest Realty", ch: "whatsapp", uses: "Leads from the website, followed up by the team", msgs: [{ t: "Is the 2BHK in Wakad still available?" }, { me: true, t: "It is. Site visit on Saturday at 11?" }, { t: "Saturday works" }] },
  // How the shop answers, never what a product does for health.
  { kind: "Ayurvedic stores", biz: "Vaidya Herbals", ch: "whatsapp", uses: "Product and order questions, answered on WhatsApp", msgs: [{ t: "Is the 500 g amla powder in stock?" }, { me: true, t: "Yes, it is. Shall I send the link to order?" }, { t: "Yes, with cash on delivery" }] },
  { kind: "Local shops", biz: "Mehta Electricals", ch: "email", uses: "Email and WhatsApp orders in one place", msgs: [{ t: "Need 20 LED panels for our office. Quote?" }, { me: true, t: "Sending a quote today, with delivery on Friday." }] },
];
export function UseCases() {
  return (
    <section className="bg-[#EEF0F8] py-20 md:py-28">
      <Wrap><SectionHead title="Built for businesses that sell over chat." text="Example conversations from the kinds of businesses KeenVector is made for." /></Wrap>
      <div className="-mt-4 snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] md:-mt-8 [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max gap-6 px-5 py-8 md:px-[max(40px,calc((100vw-1240px)/2+40px))]">
          {USES.map((u) => (
            <div key={u.kind} className="grid w-[84vw] max-w-[480px] snap-center grid-cols-[150px_1fr] items-center gap-5 rounded-3xl bg-white p-5 shadow-[0_1px_2px_rgba(18,19,23,.06)] sm:w-[480px] sm:grid-cols-[190px_1fr]">
              <PhoneFrame compact><ChatPhone biz={u.biz} ch={u.ch} msgs={u.msgs} /></PhoneFrame>
              <div>
                <ChannelDot ch={u.ch} size={28} />
                <p className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.03em]">{u.kind}</p>
                <p className="mt-2 text-[14.5px] leading-normal text-kv-muted">{u.uses}</p>
                <p className="mt-3 text-xs text-kv-muted">Example: {u.biz}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* website builder: re-skins live as you type */
export function WebsiteBuilder() {
  const [name, setName] = useState("");
  const [k, setK] = useState(0);
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 28) || "your-business";
  return (
    <section id="website" className={`scroll-mt-36 ${pad}`}>
      <Wrap>
        <SectionHead title="No website? Publish one in minutes." text="A branded site with your assistant and a lead form built in. Type your business name and pick a colour." />
        <div className="grid items-start gap-8 md:grid-cols-[.36fr_.64fr] md:gap-12">
          <div className="grid gap-6">
            <label className="grid gap-1.5 text-sm font-semibold">
              Your business name
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={32} autoComplete="off" placeholder="Sunrise Dental Clinic" className="h-12 rounded-[14px] border border-kv-line bg-white px-4 text-base font-normal text-kv-ink outline-none placeholder:text-kv-muted/70 focus:border-kv-brand" />
            </label>
            <div>
              <p className="mb-3 text-sm font-semibold">Colour</p>
              <div role="radiogroup" aria-label="Website colour" className="flex flex-wrap gap-3">
                {SITE_THEMES.map((t, i) => (
                  <button key={t.name} type="button" role="radio" aria-checked={i === k} aria-label={t.name} onClick={() => setK(i)} className="relative h-11 w-11 rounded-full" style={{ background: t.primary }}>
                    {i === k ? <motion.span layoutId="wb-ring" transition={{ type: "spring", stiffness: 500, damping: 34 }} className="absolute -inset-[5px] rounded-full border-2 border-kv-ink" /> : null}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-2.5">{["Lead form saves straight to Leads", "Your AI assistant on every page", "Published at your own address"].map((t) => <Check16 key={t}>{t}</Check16>)}</div>
          </div>
          <BrowserFrame url={`sites.keenvector.in/${slug}`}><Scaled w={1200} h={760}><WebsiteMock name={name} theme={SITE_THEMES[k]} /></Scaled></BrowserFrame>
        </div>
      </Wrap>
    </section>
  );
}

/* developers */
const CODE: [string, string][] = [
  ["c", "# send a WhatsApp message"],
  ["", "curl https://api.keenvector.in/v1/messages \\"],
  ["", '  -H "Authorization: Bearer kv_live_…" \\'],
  ["", '  -H "Idempotency-Key: order-4471-shipped" \\'],
  ["", "  -d '{"],
  ["k", '    "channel": "whatsapp",'],
  ["k", '    "to": "919876543210",'],
  ["k", '    "body": "Hi! Your order #4471 has shipped."'],
  ["", "  }'"],
  ["", ""],
  ["c", "# 202 Accepted"],
  ["ok", '{ "id": "msg_01J…", "status": "QUEUED" }'],
];
const CODE_COLOR: Record<string, string> = { c: "rgba(226,232,255,.4)", k: "#A5B4FC", ok: "#5EEAD4", "": "#E2E8FF" };
export function Developers() {
  return (
    <section id="developers" className={`scroll-mt-36 ${DARK} ${pad}`}>
      <Wrap className="grid items-center gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
        <div>
          <Eyebrow light>For developers</Eyebrow>
          <Display light size="md">One API call to send. Keys, idempotency and docs you can try.</Display>
          <Lead light className="mt-6">The Message API takes an API key and an Idempotency-Key, so a retry never sends twice. The docs' Try it button sends a real WhatsApp message.</Lead>
          <div className="mt-8"><Btn kind="ghostLight" to="/developers">Read the docs</Btn></div>
        </div>
        <div className="overflow-hidden rounded-[18px] border border-white/10 bg-[#070916]">
          <div className="flex h-[42px] items-center gap-2 border-b border-white/10 px-4 text-[13px] text-[rgba(226,232,255,.6)]"><Code2 size={16} /> send-message.sh</div>
          <pre className="m-0 overflow-x-auto p-4 font-mono text-[11.5px] leading-[1.75] md:p-6 md:text-sm">
            {CODE.map(([k, l], i) => <span key={i} className="block min-h-[1.75em]" style={{ color: CODE_COLOR[k] }}>{l}</span>)}
          </pre>
        </div>
      </Wrap>
    </section>
  );
}

/* getting started: a real sequence, so numbered */
const STEPS = [
  { t: "Sign up", s: "With Google or Facebook, in one click." },
  { t: "Connect your channels", s: "WhatsApp and Instagram through Meta's own signup. No paperwork by email." },
  { t: "Get templates approved", s: "Submit from the console and watch the status." },
  { t: "Reply from one inbox", s: "Invite your team. Add the assistant to your website." },
];
export function Steps() {
  return (
    <section className={`bg-white ${pad}`}>
      <Wrap>
        <SectionHead title="Set up in an afternoon." text="No developer needed for the inbox, the assistant or the website." />
        <ol className="relative m-0 grid list-none gap-10 p-0 pl-12 md:grid-cols-4 md:gap-8 md:pl-0 md:pt-12">
          <span aria-hidden className="absolute bottom-0 left-[17px] top-0 w-0.5 bg-kv-line md:bottom-auto md:left-0 md:top-[17px] md:h-0.5 md:w-full" />
          {STEPS.map((s, i) => (
            <li key={s.t} className="relative">
              <span className="absolute -left-[55px] top-0 grid h-9 w-9 place-items-center rounded-full bg-kv-brand text-sm font-semibold text-white shadow-[0_0_0_6px_#fff] md:relative md:left-0 md:-mt-12 md:mb-6">{i + 1}</span>
              <p className="mb-2 font-display text-[22px] font-semibold tracking-[-0.03em]">{s.t}</p>
              <p className="leading-relaxed text-kv-muted">{s.s}</p>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}

/* final call to action */
export function FinalCta() {
  return (
    <section className="bg-white py-16 md:py-24">
      <Wrap>
        <div className={`${DARK} rounded-[28px] px-6 py-16 text-center md:rounded-[40px] md:px-20 md:py-24`}>
          <Display light size="lg" className="mx-auto max-w-[820px]">Every conversation, one inbox. Starting today.</Display>
          <Lead light className="mx-auto mt-6">Sign up with Google or Facebook and connect WhatsApp in the same sitting.</Lead>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Btn kind="light" to="/register">Get started</Btn>
            <Btn kind="ghostLight" href={whatsappUrl}>Talk to us on WhatsApp</Btn>
          </div>
        </div>
      </Wrap>
    </section>
  );
}

