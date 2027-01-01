import { useState, type CSSProperties, type FormEvent } from "react";
import { HeroScene, type SceneName } from "../components/site/hero/HeroScene";
import { FlowLive } from "../components/site/live/FlowLive";
import { PeopleLive } from "../components/site/live/PeopleLive";
import { TemplatesLive } from "../components/site/live/TemplatesLive";
import { site, whatsappUrl } from "../config/site";
import { Connectors, Webhooks } from "./connect";
import { TRADES, type Trade } from "./data";
import { Provider } from "./provider";
import { Teach } from "./teach";
import { AgentDemo, Chat, CoverForm, Everything, Pick, Sample, type Msg, type Tile } from "./demos";
import type { Slide } from "./Deck";

// KeenVector's /ppt slides. Claims follow kb/08-market/problems-and-positioning.md. How replies are
// set up stays out of the deck (owner, 2026-12-26): say the AI agent replies from your business details.

/** One of the website's 3D scenes on a white card. It is on the page only while its slide is open. */
function Scene({ name, active }: { name: SceneName; active: boolean }) {
  return (
    <div className="dk-card dk-pad" style={{ background: "#fff" }}>
      <div className="relative lg:h-[clamp(320px,calc(100vh-300px),560px)]">{active ? <HeroScene name={name} className="lg:left-0 lg:w-full" /> : null}</div>
    </div>
  );
}

const SPOTS = [["0%", "2%", "-4deg"], ["38%", "12%", "3deg"], ["6%", "32%", "2deg"], ["34%", "46%", "-3deg"], ["2%", "64%", "-2deg"], ["37%", "80%", "4deg"]];
function Scattered({ trade }: { trade: Trade }) {
  const [on, setOn] = useState(false);
  return (
    <div className="dk-2">
      <div className="dk-stack">
        <div className="dk-head">
          <h2>{on ? "Now they are all in one place." : "Six customers wrote today. Can you see them all?"}</h2>
          <p>{on ? "WhatsApp, Instagram, website chat and email, in one inbox that your whole team can open." : "One is on the shop phone, one is in Instagram, one is on your website. Each one you miss buys from someone else."}</p>
        </div>
        <div><button type="button" className="dk-btn dk-big" onClick={() => setOn(!on)}>{on ? "Scatter them again" : "Bring them together"}</button></div>
      </div>
      <div className="dk-scatter" data-on={on}>
        {trade.threads.map((t, i) => (
          <div key={t.who} className="dk-card dk-note" style={{ "--x": SPOTS[i][0], "--y": SPOTS[i][1], "--r": SPOTS[i][2], "--i": i } as CSSProperties}>
            <b>{t.who} · {t.ch}</b><span>{t.t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const CHANNELS = ["All", "WhatsApp", "Instagram", "Website chat", "Email"] as const;
function Inbox({ trade }: { trade: Trade }) {
  const [ch, setCh] = useState<(typeof CHANNELS)[number]>("All");
  const [open, setOpen] = useState(0);
  const [sent, setSent] = useState<Record<number, string[]>>({});
  const [text, setText] = useState("");
  const t = trade.threads[open];
  const msgs: Msg[] = [{ t: t.t }, ...(sent[open] ?? []).map((x) => ({ me: true, t: x }))];
  const reply = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSent((s) => ({ ...s, [open]: [...(s[open] ?? []), text.trim()] }));
    setText("");
  };
  return (
    <>
      <div className="dk-head"><h2>One inbox your whole team can answer from.</h2><p>Pick a customer and type a reply. It goes back on the channel they wrote from.</p></div>
      <Pick label="Channel" options={CHANNELS.map((c) => ({ id: c, label: c }))} value={ch} onChange={setCh} />
      <div className="dk-2 dk-even">
        <ul className="dk-card dk-list">
          {trade.threads.map((x, i) => ch === "All" || x.ch === ch ? (
            <li key={x.who}>
              <div className="dk-main-text"><b>{x.who}</b><span>{sent[i]?.length ? `You: ${sent[i].at(-1)}` : x.t}</span></div>
              <button type="button" className="dk-chip" aria-pressed={i === open} aria-label={`Open ${x.who}, ${x.ch}`} onClick={() => setOpen(i)}>{x.ch}</button>
            </li>
          ) : null)}
        </ul>
        <Chat title={t.who} sub={t.ch} msgs={msgs}>
          <form className="dk-send" onSubmit={reply}>
            <input value={text} onChange={(e) => setText(e.target.value)} maxLength={140} autoComplete="off" aria-label={`Reply to ${t.who}`} placeholder={`Reply on ${t.ch}`} />
            <button type="submit" className="dk-btn">Send</button>
          </form>
        </Chat>
      </div>
      <Sample />
    </>
  );
}

const PLACES = [
  { id: "web", label: "Website chat", head: "On your website, day and night.", text: "A visitor asks, your AI agent replies from your business details, and the visitor is saved as a lead." },
  { id: "wa", label: "WhatsApp", head: "On WhatsApp, while the shop is shut.", text: "Customers get an answer on the number they already know. Your team can step in from the inbox." },
  { id: "dm", label: "Instagram DMs", head: "In your Instagram DMs.", text: "New followers ask before they buy. They hear back straight away, in your words." },
  { id: "cm", label: "Instagram comments", head: "Under your posts too.", text: "Someone comments “price?” and gets a public reply, plus the details in a private DM." },
] as const;
function Everywhere({ trade, business }: { trade: Trade; business: string }) {
  const [k, setK] = useState<string>("web");
  const p = PLACES.find((x) => x.id === k)!;
  return (
    <div className="dk-2">
      <div className="dk-stack">
        <div className="dk-head"><h2>{p.head}</h2><p>{p.text}</p></div>
        <Pick label="Where the customer writes" options={PLACES} value={k} onChange={setK} />
      </div>
      <div className="dk-stack">
        <Chat key={k} title={business} sub={p.label} msgs={k === "cm" ? [{ t: `${trade.asked} (comment on your post)` }, { me: true, t: "Thanks for asking! We have sent you a DM." }, { me: true, t: `In their DM: ${trade.answered}` }] : [{ t: trade.asked }, { me: true, t: trade.answered }, { t: "Yes please" }]} />
        <Sample>Example conversation</Sample>
      </div>
    </div>
  );
}

const PEOPLE = [
  ["Priya Shah", "WhatsApp", "98xxx 41207"], ["Rohan Mehta", "Instagram", "@rohan.m"], ["Anita Desai", "Email", "anita@example.com"],
  ["Imran Khan", "Website form", "97xxx 55310"], ["Meera Joshi", "Website chat", "99xxx 10482"], ["Vikram Rao", "WhatsApp", "96xxx 73319"],
];
function Leads() {
  const [n, setN] = useState(3);
  const shown = PEOPLE.slice(0, n).reverse();
  const save = () => {
    const csv = ["Name,Came from,Contact", ...PEOPLE.slice(0, n).map((r) => r.join(","))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "sample-leads.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <div className="dk-2">
      <div className="dk-stack">
        <div className="dk-head"><h2>Every enquiry becomes a lead you can call.</h2><p>Chats, DMs and website forms land in one list. The same person on two channels is one contact, not two.</p></div>
        <div className="dk-row">
          <button type="button" className="dk-btn" disabled={n === PEOPLE.length} onClick={() => setN(n + 1)}>{n === PEOPLE.length ? "All enquiries saved" : "A new enquiry arrives"}</button>
          <button type="button" className="dk-btn dk-quiet" onClick={save}>Download the list (CSV)</button>
        </div>
      </div>
      <div className="dk-stack">
        <ul className="dk-card dk-list" aria-live="polite">
          {shown.map(([who, from, c]) => <li key={who} className="dk-new"><div className="dk-main-text"><b>{who}</b><span>{c}</span></div><span className="dk-tag">{from}</span></li>)}
        </ul>
        <Sample>{n} sample leads</Sample>
      </div>
    </div>
  );
}

const GROUPS = [{ id: "past", label: "Past customers", n: 420 }, { id: "asked", label: "Asked about price", n: 180 }, { id: "local", label: "Near the shop", n: 260 }];
const STAGE = [
  { tag: "Draft", kind: undefined, btn: "Submit to Meta for approval" },
  { tag: "In review", kind: "warn", btn: "Show it approved" },
  { tag: "Approved", kind: "ok", btn: "Send the campaign" },
  { tag: "Sent", kind: "ok", btn: "Start again" },
];
function Campaigns({ business }: { business: string }) {
  const [text, setText] = useState("Our festive offer is on till Sunday. Reply YES to know more.");
  const [picked, setPicked] = useState(["past"]);
  const [step, setStep] = useState(0);
  const total = GROUPS.filter((g) => picked.includes(g.id)).reduce((s, g) => s + g.n, 0);
  const s = STAGE[step];
  return (
    <>
      <div className="dk-head"><h2>Tell many customers at once, the approved way.</h2><p>Write the message, get it approved by Meta from the same screen, and send it to the contacts you choose.</p></div>
      <div className="dk-2 dk-even">
        <div className="dk-card dk-pad dk-stack">
          <div className="dk-fields" style={{ marginTop: 0 }}><label>Your message<input value={text} maxLength={110} disabled={step > 0} onChange={(e) => setText(e.target.value)} /></label></div>
          {GROUPS.map((g) => (
            <label key={g.id} className="dk-row">
              <input type="checkbox" checked={picked.includes(g.id)} disabled={step === 3} onChange={() => setPicked((p) => (p.includes(g.id) ? p.filter((x) => x !== g.id) : [...p, g.id]))} />
              {g.label} ({g.n})
            </label>
          ))}
          <div><button type="button" className="dk-btn" disabled={!total || !text.trim()} onClick={() => setStep((step + 1) % 4)}>{s.btn}</button></div>
        </div>
        <div className="dk-card dk-pad dk-stack">
          <div className="dk-row dk-between"><h3>{business}</h3><span className="dk-tag" data-k={s.kind} aria-live="polite">{s.tag}</span></div>
          <p className="dk-msg" style={{ background: "var(--dk-soft)" }}>{text || "Your message"}</p>
          <div className="dk-bill">
            <div><span>Contacts chosen</span><b>{total}</b></div>
            <div><span>Sent</span><b>{step === 3 ? total : 0}</b></div>
            <div><span>Delivered</span><b>{step === 3 ? Math.round(total * 0.95) : 0}</b></div>
            <div><span>Read</span><b>{step === 3 ? Math.round(total * 0.7) : 0}</b></div>
          </div>
          <p className="dk-muted">WhatsApp reports what was delivered and read. These numbers are made up.</p>
        </div>
      </div>
    </>
  );
}

const COLOURS = [["Indigo", "#4346ef"], ["Green", "#0f766e"], ["Rose", "#be2456"], ["Orange", "#b4480d"], ["Black", "#1c1e24"]];
function Website({ business, trade, setName }: { business: string; trade: Trade; setName: (v: string) => void }) {
  const [c, setC] = useState(COLOURS[1][1]);
  const slug = business.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "your-business";
  return (
    <div className="dk-2">
      <div className="dk-stack">
        <div className="dk-head"><h2>No website? Publish one in minutes.</h2><p>Your name, your colour, your AI agent and a form that saves every enquiry as a lead.</p></div>
        <div className="dk-fields" style={{ maxWidth: 420, marginTop: 0 }}><label>Business name<input value={business} maxLength={28} onChange={(e) => setName(e.target.value)} /></label></div>
        <div className="dk-swatches" role="group" aria-label="Website colour">
          {COLOURS.map(([n, hex]) => <button key={n} type="button" aria-label={n} aria-pressed={hex === c} style={{ background: hex }} onClick={() => setC(hex)} />)}
        </div>
      </div>
      <div className="dk-card">
        <div className="dk-site-bar">sites.keenvector.in/{slug}</div>
        <div style={{ background: c, color: "#fff", padding: "clamp(28px,5vh,60px) 28px", display: "grid", gap: 14, transition: "background-color .3s" }}>
          <b style={{ fontSize: "clamp(26px,3vw,42px)", lineHeight: 1.08, overflowWrap: "anywhere" }}>{business}</b>
          <span>{trade.agent.details[0].label}: {trade.agent.details[0].value}</span>
          <span><span style={{ display: "inline-block", background: "#fff", color: "#121317", borderRadius: 10, padding: "9px 16px", fontWeight: 600 }}>Send an enquiry</span></span>
        </div>
        <div className="dk-pad dk-row dk-between"><span className="dk-muted">Enquiry form and AI agent on the page</span><span className="dk-tag" style={{ background: c, color: "#fff" }}>Chat with us</span></div>
      </div>
    </div>
  );
}

const TILES: Tile[] = [
  { t: "One inbox", s: "WhatsApp, Instagram, website chat and email side by side. Anyone on your team replies from the browser.", to: "inbox" },
  { t: "AI agent", s: "Replies to customers according to your business details, even when you are closed.", to: "agent" },
  { t: "Teach your AI", s: "Upload PDF, Word, CSV or text files, or import a web page. The agent answers from what you added.", to: "teach" },
  { t: "Playground", s: "Try questions in private, and save the answers you like as examples for the agent.", to: "teach" },
  { t: "Instagram comments", s: "People who comment get a public reply and the details in their DMs.", to: "everywhere" },
  { t: "Leads", s: "Every chat, DM and website form saved in one list your team can call from.", to: "leads" },
  { t: "Contacts", s: "One record per person across every channel. Download the list as CSV any time.", to: "contacts" },
  { t: "Campaigns", s: "Message the contacts you choose on WhatsApp or Instagram through the official APIs.", to: "campaigns" },
  { t: "Scheduled campaigns", s: "Pick a start time, or the time by which everyone should have the message.", to: "campaigns" },
  { t: "WhatsApp templates", s: "Write a template, submit it to Meta and watch its status, all in one screen.", to: "templates" },
  { t: "Website builder", s: "A site in your name and colour, with your AI agent and an enquiry form built in.", to: "website" },
  { t: "Business email", s: "Send email from your own domain, signed so that it is trusted, with bounces handled." },
  { t: "Meta Tech Provider", s: "Connect WhatsApp and Instagram yourself, through Meta's own signup. No reseller in between, and the accounts stay in your name.", to: "tech-provider" },
  { t: "Connectors", s: "Your AI agent looks up orders, stock or bookings in your own software, through its REST API.", to: "connectors" },
  { t: "MCP connector", s: "Coming soon: one standard plug between your AI agent and other AI tools." },
  { t: "Webhooks", s: "KeenVector tells your own server when a message is received, sent or fails. Signed, and tried again if your server is offline.", to: "webhooks" },
  { t: "Choose your AI", s: "Use the AI that comes with KeenVector, or your own ChatGPT or Claude key." },
  { t: "Message API", s: "Developers send messages from your own software with one API call. A retry never sends twice." },
  { t: "Overview", s: "One screen shows who is waiting for a reply and what is going out." },
  { t: "Easy sign-up", s: "Sign up with Google or Facebook. No developer is needed for the inbox, the agent or the website." },
];

export function useSlides(): Slide[] {
  const [name, setName] = useState("");
  const [tradeId, setTrade] = useState(TRADES[0].id);
  const trade = TRADES.find((t) => t.id === tradeId)!;
  const business = name.trim() ? name : trade.name;
  return [
    {
      id: "start", name: "Start", tone: "dark",
      body: ({ go, active }) => (
        <div className="dk-2">
          <div className="dk-stack">
            <div className="dk-head"><h1>Every customer answered, even at 2 am.</h1><p>See what KeenVector does for a business like yours. Type your name and try it as you go.</p></div>
            <CoverForm name={name} setName={setName} placeholder={trade.name} trades={TRADES} trade={tradeId} setTrade={setTrade} onStart={() => go("problem")} />
          </div>
          <Scene name="inbox" active={active} />
        </div>
      ),
    },
    { id: "problem", name: "The problem", body: () => <Scattered key={tradeId} trade={trade} /> },
    {
      id: "flow", name: "Where messages go", tone: "dark",
      body: () => <><div className="dk-head"><h2>Every message lands in one place.</h2><p>It gets an answer, and the person is saved.</p></div>{/* never taller than the slide */}<div className="w-full md:max-w-[calc((100vh-300px)*2.27)]"><FlowLive /></div></>,
    },
    { id: "inbox", name: "One inbox", body: () => <Inbox key={tradeId} trade={trade} /> },
    {
      id: "agent", name: "AI agent", tone: "dark",
      body: ({ active }) => (
        <>
          <div className="dk-head"><h2>An AI agent that replies according to your business details.</h2></div>
          <AgentDemo key={tradeId} agent={trade.agent} business={business} sub="AI agent" active={active} />
          <Sample>A demo of how replies follow your details. Your own agent learns from the documents and details you give it.</Sample>
        </>
      ),
    },
    { id: "teach", name: "Teach your AI", body: () => <Teach business={business} /> },
    { id: "everywhere", name: "On every channel", body: () => <Everywhere trade={trade} business={business} /> },
    { id: "tech-provider", name: "Meta Tech Provider", body: () => <Provider /> },
    { id: "leads", name: "Leads and contacts", body: () => <Leads /> },
    {
      id: "contacts", name: "One person, one record",
      body: () => <div className="dk-2"><div className="dk-head"><h2>The whole conversation, whichever channel they used.</h2><p>A new lead lands in the list. Open the contact to read everything that person wrote.</p></div><PeopleLive /></div>,
    },
    {
      id: "templates", name: "WhatsApp templates",
      body: () => <div className="dk-2"><div className="dk-head"><h2>Submit for approval, watch it turn green.</h2><p>Write a template, submit it to Meta from the console, and see the status update in place.</p></div><TemplatesLive /></div>,
    },
    { id: "campaigns", name: "Campaigns", body: () => <Campaigns business={business} /> },
    { id: "website", name: "Your website", body: () => <Website business={name || trade.name} trade={trade} setName={setName} /> },
    { id: "connectors", name: "Connectors", body: () => <Connectors business={business} /> },
    { id: "webhooks", name: "Webhooks", body: () => <Webhooks /> },
    { id: "everything", name: "Everything you get", body: ({ go }) => <><div className="dk-head"><h2>Everything in one login.</h2><p>Pick any feature to read about it.</p></div><Everything tiles={TILES} go={go} /></> },
    {
      id: "keenplaza", name: "With KeenPlaza", tone: "dark",
      body: () => (
        <>
          <div className="dk-head"><h2>Selling products? Add an online store.</h2><p>KeenVector talks to your customers. KeenPlaza, from the same team, takes their orders.</p></div>
          <div className="dk-2 dk-even">
            <div className="dk-card dk-pad dk-stack"><h3>KeenVector</h3><p>Answers questions, saves leads and keeps every conversation in one inbox.</p></div>
            <div className="dk-card dk-pad dk-stack"><h3>KeenPlaza</h3><p>Your own online store and Android app, with stock, offers, GST, cash on delivery, orders and returns. The KeenVector AI agent can answer shoppers there too.</p><div><a className="dk-btn" href="https://keenplaza.com/ppt">See the KeenPlaza tour</a></div></div>
          </div>
        </>
      ),
    },
    {
      id: "begin", name: "Get started", tone: "dark",
      body: ({ go, active }) => (
        <div className="dk-2">
          <div className="dk-stack">
          <div className="dk-head"><h2>{name.trim() ? `${name.trim()} could answer its next customer today.` : "Answer your next customer today."}</h2><p>Sign up with Google or Facebook, connect your channels and add your business details. Or let us show you on a call.</p></div>
          <div className="dk-row">
            <a className="dk-btn dk-big" href="/register">Get started</a>
            <a className="dk-btn dk-big dk-quiet" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Talk to us on WhatsApp</a>
            <button type="button" className="dk-btn dk-big dk-quiet" onClick={() => go("start")}>Start over</button>
          </div>
          <p className="dk-lead">{site.whatsappDisplay} · {site.supportEmail}</p>
          </div>
          <Scene name="reply" active={active} />
        </div>
      ),
    },
  ];
}
