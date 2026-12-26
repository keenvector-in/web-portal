import { useState } from "react";
import { Chat, Pick, Sample, type Msg } from "./demos";

// Slides on connecting other software. Connectors (REST) are the console's /developer/connectors, webhooks
// are docs/api/events.md. The MCP connector is only designed, so it says "Coming soon" until it is live.

const SYSTEMS = [
  { id: "orders", label: "Order system", s: "Order status and delivery", q: "Where is my order 4471?", a: "Order 4471 is out for delivery. It should reach you today." },
  { id: "stock", label: "Stock list", s: "What is left right now", q: "Is the 1 L pack in stock?", a: "Yes, 12 are left right now." },
  { id: "slots", label: "Booking calendar", s: "Free times", q: "Is any slot free tomorrow?", a: "Yes, 11:30 am and 4 pm are free tomorrow." },
];
export function Connectors({ business }: { business: string }) {
  const [on, setOn] = useState<string[]>([]);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  return (
    <>
      <div className="dk-head"><h2>Let your AI agent look things up for you.</h2><p>Connect your own software, and customers get today’s answer. Ask a question first, then switch its system on and ask again.</p></div>
      <div className="dk-2 dk-even">
        <ul className="dk-card dk-list">
          {SYSTEMS.map((x) => {
            const live = on.includes(x.id);
            return (
              <li key={x.id}>
                <div className="dk-main-text"><b>{x.label}</b><span>{x.s}</span></div>
                <button type="button" className="dk-chip" aria-pressed={live} aria-label={`${live ? "Disconnect" : "Connect"} ${x.label}`} onClick={() => setOn(live ? on.filter((i) => i !== x.id) : [...on, x.id])}>{live ? "Connected" : "Connect"}</button>
              </li>
            );
          })}
          <li><div className="dk-main-text"><b>Your own REST API</b><span>Add its address and key in the console</span></div><span className="dk-tag" data-k="ok">Available</span></li>
          <li><div className="dk-main-text"><b>MCP connector</b><span>One standard plug for AI tools</span></div><span className="dk-tag" data-k="warn">Coming soon</span></li>
        </ul>
        <Chat title={business} sub="AI agent" msgs={msgs.length ? msgs : [{ me: true, t: "Hi! What would you like to know?" }]}>
          <div className="dk-asks" style={{ paddingBottom: 16 }}>
            {SYSTEMS.map((x) => <button key={x.id} type="button" className="dk-chip" onClick={() => setMsgs((m) => [...m, { t: x.q }, { me: true, t: on.includes(x.id) ? x.a : "I can't check that yet. I'll pass your question to the team." }])}>{x.q}</button>)}
          </div>
        </Chat>
      </div>
      <Sample />
    </>
  );
}

const EVENTS = [
  { id: "message.received", label: "A customer writes", data: { channel: "whatsapp", from: "919812345678", body: "Hi, what are your prices?" } },
  { id: "message.sent", label: "Your message goes out", data: { message_id: "msg_01J8", status: "sent" } },
  { id: "message.failed", label: "A message fails", data: { message_id: "msg_01J9", status: "failed", error: "number not on WhatsApp" } },
] as const;
type Entry = { n: number; type: string; state: "ok" | "wait" | "late" };
const STATE = { ok: ["Delivered", "ok"], wait: ["Will try again", "warn"], late: ["Delivered on retry", "ok"] } as const;
export function Webhooks() {
  const [k, setK] = useState<string>(EVENTS[0].id);
  const [down, setDown] = useState(false);
  const [log, setLog] = useState<Entry[]>([]);
  const e = EVENTS.find((x) => x.id === k)!;
  const flip = () => {
    if (down) setLog((l) => l.map((x) => (x.state === "wait" ? { ...x, state: "late" } : x)));
    setDown(!down);
  };
  return (
    <>
      <div className="dk-head"><h2>Your own software hears it the moment it happens.</h2><p>With webhooks, KeenVector tells your CRM, billing or any other system about each message.</p></div>
      <div className="dk-2 dk-even">
        <div className="dk-card dk-pad dk-stack">
          <Pick label="What happens" options={EVENTS} value={k} onChange={setK} />
          <pre className="dk-code">{JSON.stringify({ type: e.id, occurred_at: "2026-12-27T09:42:07Z", data: e.data }, null, 2)}</pre>
          <div><button type="button" className="dk-btn" onClick={() => setLog((l) => [{ n: l.length + 1, type: e.id, state: down ? "wait" as const : "ok" as const }, ...l])}>Make it happen</button></div>
        </div>
        <div className="dk-card dk-pad dk-stack">
          <div className="dk-row dk-between"><h3>Your server</h3><span className="dk-tag" data-k={down ? "warn" : "ok"}>{down ? "Offline" : "Online"}</span></div>
          <ul className="dk-list" aria-live="polite" style={{ margin: "0 -18px" }}>
            {log.length ? log.slice(0, 4).map((x) => <li key={x.n} className="dk-new"><div className="dk-main-text"><b>{x.type}</b><span>Event {x.n}, signed by KeenVector</span></div><span className="dk-tag" data-k={STATE[x.state][1]}>{STATE[x.state][0]}</span></li>) : <li className="dk-muted">Nothing yet. Press “Make it happen”.</li>}
          </ul>
          <label className="dk-row"><input type="checkbox" checked={down} onChange={flip} />My server is offline</label>
          <p className="dk-muted">Every event is signed, so your server can check it came from KeenVector. If your server does not answer, we try again.</p>
        </div>
      </div>
      <Sample />
    </>
  );
}
