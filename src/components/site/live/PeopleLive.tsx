import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "@keenvector/kvcl";
import { Badge, CHANNEL, ChannelDot, type Channel } from "../ui";
import { DemoPointer, LiveFrame, pop, Shell, usePhone, type NavId } from "./Shell";
import { useSteps } from "./useSteps";

// A new lead lands in Leads, then Contacts opens that person's conversation across every channel,
// which is where the real console shows it. Visitors can switch lists and open anyone.

type Line = { me?: boolean; ch: Channel; t: string; at: string };
type Person = { name: string; src: string; ch: Channel; when: string; stage: "New" | "Contacted" | "Won"; lines: Line[] };
const PEOPLE: Person[] = [
  { name: "Ananya Rao", src: "Website form", ch: "web", when: "Just now", stage: "New", lines: [
    { ch: "instagram", t: "Price for the gift box?", at: "Mon, 6:10 pm" }, { me: true, ch: "instagram", t: "₹899, with free delivery in Pune.", at: "Mon, 6:10 pm" },
    { ch: "web", t: "Form: 25 gift boxes for our office", at: "Today, 11:42 pm" }, { me: true, ch: "whatsapp", t: "Hi Ananya! Sharing a quote for 25 boxes.", at: "Today, 11:43 pm" }] },
  { name: "Rohan Shah", src: "Instagram DM", ch: "instagram", when: "9:15 pm", stage: "New", lines: [
    { ch: "instagram", t: "Do you ship to Indore?", at: "Today, 9:15 pm" }, { me: true, ch: "instagram", t: "Yes, in 3 to 5 days.", at: "Today, 9:15 pm" }] },
  { name: "Meera Iyer", src: "Website chat", ch: "web", when: "Yesterday", stage: "Contacted", lines: [
    { ch: "web", t: "Is cash on delivery available?", at: "Yesterday, 4:02 pm" }, { me: true, ch: "web", t: "Yes, across India.", at: "Yesterday, 4:02 pm" }, { ch: "whatsapp", t: "Please add 2 jaggery packs", at: "Yesterday, 5:20 pm" }] },
  { name: "Vikram Patil", src: "WhatsApp", ch: "whatsapp", when: "Yesterday", stage: "Contacted", lines: [
    { ch: "whatsapp", t: "Do you open on Sunday?", at: "Yesterday, 1:30 pm" }, { me: true, ch: "whatsapp", t: "Yes, 9 am to 1 pm.", at: "Yesterday, 1:31 pm" }] },
  { name: "Fatima Sheikh", src: "Email", ch: "email", when: "Mon", stage: "Won", lines: [
    { ch: "email", t: "Bulk order for a wedding, 40 bottles", at: "Mon, 10:05 am" }, { me: true, ch: "whatsapp", t: "Your 40 bottles are ready to ship.", at: "Mon, 3:45 pm" }] },
];
const TONE = { New: "indigo", Contacted: "warn", Won: "ok" } as const;
//           rest  new lead  to Contacts  list  to person  conversation
const MS = [1100, 1900, 1000, 900, 1000, 5200] as const;

export function PeopleLive() {
  const phone = usePhone();
  const [mine, setMine] = useState<{ tab: NavId; who: string | null } | null>(null);
  const { ref, step } = useSteps(MS, { paused: !!mine });
  const tab = mine ? mine.tab : step >= 3 ? "contacts" : "leads";
  const who = PEOPLE.find((p) => p.name === (mine ? mine.who : step === 5 ? "Ananya Rao" : null));
  const contacts = tab === "contacts";
  const rows = contacts || mine || step >= 1 ? PEOPLE : PEOPLE.slice(1);
  const used = (p: Person) => [...new Set(p.lines.map((l) => l.ch))];
  const cols = phone ? "grid-cols-[1fr_auto]" : who ? "grid-cols-[1fr_auto]" : "grid-cols-[1.1fr_1.1fr_.7fr_auto]";

  return (
    <LiveFrame box={ref} phone={phone} url={contacts ? "KeenVector · Contacts" : "KeenVector · Leads"} hint="Try it: open Contacts and pick a person. Example customers.">
      <Shell active={tab} title={contacts ? "Contacts" : "Leads"} phone={phone} nav={["leads", "contacts"]} onNav={(id) => setMine({ tab: id, who: null })}
        action={<span className="rounded-[10px] border border-kv-line px-3 py-1.5 text-[13px] font-semibold">Export CSV</span>}>
        <div className="min-w-0 flex-1 p-4">
          <p className="mb-3 text-[13px] text-kv-muted">{contacts ? "One row per person, whichever channels they use." : "Newest first, from every source."}</p>
          <div className="overflow-hidden rounded-[14px] border border-kv-line bg-white">
            <AnimatePresence initial={false} mode="popLayout">
              {rows.map((p) => {
                const cls = `grid w-full ${cols} items-center gap-3 border-b border-kv-line px-4 py-3.5 text-left ${who === p ? "bg-kv-brand-soft" : ""}`;
                const body = (
                  <>
                    <span className="min-w-0"><b className="block truncate">{p.name}</b>{phone && !contacts ? <span className="flex items-center gap-1.5 text-[12.5px] text-kv-muted"><ChannelDot ch={p.ch} size={14} />{p.src}</span> : null}</span>
                    {contacts ? (
                      <>
                        {phone || who ? null : <><span className="flex items-center gap-1.5">{used(p).map((c) => <ChannelDot key={c} ch={c} size={20} />)}</span><span className="text-[13px] text-kv-muted">{p.when}</span></>}
                        <span className="whitespace-nowrap text-[13px] font-semibold text-kv-brand">{who ? "" : "See conversation"}</span>
                      </>
                    ) : (
                      <>
                        {phone ? null : <><span className="flex items-center gap-2"><ChannelDot ch={p.ch} size={20} />{p.src}</span><span className="text-[13px] text-kv-muted">{p.when}</span></>}
                        <Badge tone={TONE[p.stage]}>{p.stage}</Badge>
                      </>
                    )}
                  </>
                );
                const fresh = !contacts && p === PEOPLE[0];
                return contacts
                  ? <button key={`c${p.name}`} type="button" data-person={p.name.split(" ")[0]} data-cursor="See conversation" onClick={() => setMine({ tab: "contacts", who: p.name })} className={`${cls} hover:bg-kv-ground`}>{body}</button>
                  : <motion.div layout key={`l${p.name}`} initial={fresh ? { opacity: 0, y: -40, backgroundColor: "#ECECFE" } : false} animate={{ opacity: 1, y: 0, backgroundColor: "#FFFFFF" }} transition={{ type: "spring", stiffness: 320, damping: 32, backgroundColor: { duration: 1.6 } }} className={cls}>{body}</motion.div>;
              })}
            </AnimatePresence>
          </div>
        </div>
        <AnimatePresence>
          {who ? (
            <motion.aside key="talk" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute inset-y-0 right-0 flex flex-col border-l border-kv-line bg-white p-4 ${phone ? "w-full" : "w-[380px]"}`}>
              <div className="mb-3 flex items-start justify-between">
                <span><b className="block text-[18px] leading-tight">{who.name}</b><span className="text-[13px] text-kv-muted">Conversation across all channels</span></span>
                <button type="button" aria-label="Close conversation" onClick={() => setMine({ tab: "contacts", who: null })} className="grid h-8 w-8 place-items-center rounded-lg text-kv-muted hover:bg-kv-ground"><X size={16} /></button>
              </div>
              <ol key={who.name} className="m-0 grid list-none gap-3 p-0">
                {who.lines.map((l, i) => (
                  <motion.li key={i} {...pop} transition={{ ...pop.transition, delay: 0.35 + i * (mine ? 0.18 : 0.6) }} className={`max-w-[84%] ${l.me ? "justify-self-end" : "justify-self-start"}`}>
                    <span className={`block px-3.5 py-2 leading-snug ${l.me ? "rounded-[14px_14px_4px_14px] bg-kv-ink text-white" : "rounded-[14px_14px_14px_4px] bg-kv-ground"}`}>{l.t}</span>
                    <span className={`mt-1 flex items-center gap-1.5 text-[11.5px] text-kv-muted ${l.me ? "justify-end" : ""}`}><ChannelDot ch={l.ch} size={14} />{CHANNEL[l.ch].label}, {l.at}</span>
                  </motion.li>
                ))}
              </ol>
            </motion.aside>
          ) : null}
        </AnimatePresence>
      </Shell>
      <DemoPointer to={mine ? null : step === 2 || step === 3 ? "[data-nav=contacts]" : step === 4 ? "[data-person=Ananya]" : null} press={step === 3} />
    </LiveFrame>
  );
}
