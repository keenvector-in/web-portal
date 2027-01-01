import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCheck, Send } from "@keenvector/kvcl";
import { CHANNEL, ChannelDot, type Channel } from "../ui";
import { DemoPointer, Dots, LiveFrame, pop, Shell, usePhone, useTyped } from "./Shell";
import { useSteps } from "./useSteps";

// The inbox, played by itself until a visitor touches it, then theirs to use. Same rules as the real
// one: replies by hand go out on WhatsApp and Instagram, and one person's website chat and email
// show in the same thread. Everyone here is made up.

type Msg = { me?: boolean; t: string; ch: Channel };
type Person = { id: string; name: string; ch: "whatsapp" | "instagram"; tint: string; msgs: Msg[]; thanks: string };
const PEOPLE: Person[] = [
  { id: "priya", name: "Priya Nair", ch: "whatsapp", tint: "#FDE68A", thanks: "Perfect, thank you!", msgs: [
    { ch: "email", t: "Do you have a price list for your oils?" }, { ch: "whatsapp", t: "Hi! Is the 1 L groundnut oil back in stock?" }, { me: true, ch: "whatsapp", t: "Hi Priya! Yes, since this morning. Shall I keep one for you?" }, { ch: "whatsapp", t: "Yes please, cash on delivery" }] },
  { id: "sneha", name: "Sneha Kulkarni", ch: "whatsapp", tint: "#BBF7D0", thanks: "Great, see you then.", msgs: [
    { ch: "whatsapp", t: "Can I pick up my order today?" }] },
  { id: "foodie", name: "@thefoodiegirl", ch: "instagram", tint: "#FED7AA", thanks: "Yay, I'll share it 🧡", msgs: [
    { ch: "instagram", t: "Loved the new flavour! Can I post it?" }] },
  { id: "rohan", name: "@rohan.makes", ch: "instagram", tint: "#FBCFE8", thanks: "Ordering now, thanks!", msgs: [
    { ch: "web", t: "Is cash on delivery available?" }, { me: true, ch: "web", t: "Yes, across India. (Answered by your assistant)" }] },
];
const NEW: Msg = { ch: "instagram", t: "Do you ship to Indore?" };
const REPLY = "Yes, in 3 to 5 days. Want the link?";
//           rest  arrives  point  open  type  sent  thanks
const MS = [1500, 1500, 1000, 900, 1900, 1500, 2600] as const;

export function InboxLive() {
  const phone = usePhone();
  const [mine, setMine] = useState(false);
  const { ref, step } = useSteps(MS, { paused: mine });
  const typed = useTyped(REPLY, !mine && step === 4, false);

  const [extra, setExtra] = useState<Record<string, Msg[]>>({});
  const [open, setOpen] = useState("priya");
  const [read, setRead] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  // what the demo has reached, or what the visitor has done
  const rohan: Msg[] = [...(step >= 1 ? [NEW] : []), ...(step >= 5 ? [{ me: true, ch: "instagram" as const, t: REPLY }] : []), ...(step >= 6 ? [{ ch: "instagram" as const, t: "Ordering now, thanks!" }] : [])];
  const added = mine ? extra : { rohan };
  const current = mine ? open : step >= 3 ? "rohan" : "priya";
  const order = (mine ? added.rohan?.length : step >= 1) ? [PEOPLE[3], ...PEOPLE.slice(0, 3)] : PEOPLE;
  const unread = (id: string) => id !== current && (mine ? !read.includes(id) && id !== "priya" && (id !== "rohan" || !!extra.rohan?.length) : id === "rohan" ? step >= 1 : id !== "priya");
  const p = PEOPLE.find((x) => x.id === current)!;
  const msgs = [...p.msgs, ...(added[current] ?? [])];
  const busy = mine ? typing === current : step === 5 && current === "rohan";

  const take = (id = current) => {
    if (!mine) { setMine(true); setExtra({ rohan }); setRead(step >= 3 ? ["rohan"] : []); }
    setOpen(id);
    setRead((r) => [...r, id]);
  };
  const send = (e: FormEvent) => {
    e.preventDefault();
    const t = draft.trim();
    if (!t) return;
    const add = (m: Msg) => setExtra((x) => ({ ...x, [p.id]: [...(x[p.id] ?? []), m] }));
    add({ me: true, ch: p.ch, t });
    setDraft("");
    if (timer.current) clearTimeout(timer.current);
    // each example customer answers once
    if (!(extra[p.id] ?? []).some((m) => m.t === p.thanks)) {
      setTyping(p.id);
      timer.current = setTimeout(() => { setTyping(null); add({ ch: p.ch, t: p.thanks }); }, 1500);
    } else setTyping(null);
  };

  const log = useRef<HTMLDivElement>(null);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" }); }, [msgs.length, busy, current]);

  return (
    <LiveFrame box={ref} phone={phone} url="KeenVector · Inbox" hint="Try it: open a chat and send a reply. Example customers.">
      <Shell active="inbox" title="Inbox" phone={phone} action={<span className="text-[13px] text-kv-muted">{order.filter((x) => unread(x.id)).length} unread</span>}>
        <div className={`flex h-full w-full ${phone ? "flex-col" : ""}`}>
          <div className={`flex shrink-0 bg-white ${phone ? "gap-1 border-b border-kv-line p-2" : "w-[248px] flex-col border-r border-kv-line"}`}>
            {order.map((x) => {
              const last = [...x.msgs, ...(added[x.id] ?? [])].at(-1)!;
              const on = x.id === current;
              return (
                <motion.button layout transition={{ type: "spring", stiffness: 420, damping: 36 }} key={x.id} type="button" data-chat={x.id} data-cursor="Open chat" aria-pressed={on} onClick={() => take(x.id)}
                  className={phone ? `relative flex flex-1 flex-col items-center gap-1.5 rounded-xl py-2 text-[11.5px] ${on ? "bg-kv-brand-soft" : ""}` : `relative flex items-center gap-3 border-l-[3px] px-4 py-3.5 text-left ${on ? "border-kv-brand bg-kv-brand-soft" : "border-transparent hover:bg-kv-ground"}`}>
                  <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full font-bold" style={{ background: x.tint }}>
                    {x.name.replace("@", "")[0].toUpperCase()}
                    <span className="absolute -bottom-1 -right-1 flex rounded-full border-2 border-white"><ChannelDot ch={x.ch} size={17} /></span>
                  </span>
                  {phone ? <span className="max-w-[84px] truncate font-semibold">{x.name}</span> : (
                    <span className="min-w-0 flex-1"><b className="block truncate">{x.name}</b><span className={`block truncate text-[13px] ${unread(x.id) ? "font-semibold text-kv-ink" : "text-kv-muted"}`}>{last.me ? "You: " : ""}{last.t}</span></span>
                  )}
                  {unread(x.id) ? <motion.span {...pop} className={`grid h-5 min-w-5 place-items-center rounded-full bg-kv-brand text-[11px] font-bold text-white ${phone ? "absolute right-2 top-1" : ""}`}>1</motion.span> : null}
                </motion.button>
              );
            })}
          </div>
          <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-[#F7F8FC]">
            <div className="flex h-14 shrink-0 items-center gap-3 border-b border-kv-line bg-white px-4">
              <ChannelDot ch={p.ch} size={28} />
              <span className="min-w-0"><b className="block leading-tight">{p.name}</b><span className="text-[12px] text-kv-muted">Every channel this person used, in one thread</span></span>
            </div>
            <div ref={log} className="flex flex-1 flex-col gap-2 overflow-hidden p-4">
              {msgs.map((m, i) => (
                <motion.div key={`${current}${i}`} {...(i < p.msgs.length ? { initial: false } : pop)} className={`max-w-[80%] ${m.me ? "self-end" : "self-start"}`}>
                  <span className={`block px-3.5 py-2 leading-snug ${m.me ? "rounded-[14px_14px_4px_14px] bg-kv-brand text-white" : "rounded-[14px_14px_14px_4px] border border-kv-line bg-white"}`}>{m.t}</span>
                  <span className={`mt-0.5 flex items-center gap-1 text-[11.5px] text-kv-muted ${m.me ? "justify-end" : ""}`}><ChannelDot ch={m.ch} size={13} />{CHANNEL[m.ch].label}{m.me ? <CheckCheck size={13} color="#34B7F1" /> : null}</span>
                </motion.div>
              ))}
              <AnimatePresence>{busy ? <motion.span {...pop} exit={{ opacity: 0 }} className="self-start rounded-[14px] border border-kv-line bg-white px-3.5 py-1.5 text-kv-muted"><Dots /></motion.span> : null}</AnimatePresence>
            </div>
            <form onSubmit={send} className="m-3 mt-0 flex items-center gap-2 rounded-[14px] border border-kv-line bg-white p-1.5 pl-3.5 focus-within:border-kv-brand">
              <input value={mine ? draft : typed} onFocus={() => take()} onChange={(e) => setDraft(e.target.value)} maxLength={120} autoComplete="off" aria-label={`Reply to ${p.name}`} placeholder={`Reply on ${CHANNEL[p.ch].label}…`} className="min-w-0 flex-1 bg-transparent text-base outline-none md:text-[14px] placeholder:text-kv-muted" />
              <button type="submit" data-send aria-label="Send" data-cursor="Send" className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-kv-brand text-white active:scale-95"><Send size={16} /></button>
            </form>
          </div>
        </div>
      </Shell>
      {phone ? null : <DemoPointer to={mine ? null : step === 2 || step === 3 ? "[data-chat=rohan]" : step === 4 || step === 5 ? "[data-send]" : null} press={step === 3 || step === 5} />}
    </LiveFrame>
  );
}
