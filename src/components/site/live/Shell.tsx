import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion } from "motion/react";
import { Contact, Inbox, LayoutTemplate, UserRound, Zap, Globe } from "@keenvector/kvcl";
import { BrowserFrame, Scaled } from "../ui";
import { useMedia } from "./useSteps";

// Shared parts of the live product demos. Each demo is drawn at a fixed size and scaled like the
// other product screens, but it is real HTML: visitors can click it and take over from the demo.

const NAV = [["inbox", "Inbox", Inbox], ["contacts", "Contacts", Contact], ["leads", "Leads", UserRound], ["templates", "Templates", LayoutTemplate], ["auto", "Auto-replies", Zap], ["website", "Website", Globe]] as const;
export type NavId = (typeof NAV)[number][0];

export const usePhone = () => useMedia("(max-width: 767px)");

/** Browser window around a demo: 840x532 on larger screens, 400 wide on phones so text stays readable. */
export function LiveFrame({ url, hint, phone, box, children }: { url: string; hint: string; phone: boolean; box: RefObject<HTMLDivElement | null>; children: ReactNode }) {
  return (
    <div ref={box}>
      <BrowserFrame url={url}><Scaled live w={phone ? 400 : 840} h={phone ? 540 : 532}>{children}</Scaled></BrowserFrame>
      <p className="mt-3 text-sm text-kv-muted">{hint}</p>
    </div>
  );
}

/** Console chrome. Items in `onNav` can be clicked; the rest are part of the picture. */
export function Shell({ active, title, action, phone, onNav, nav = [], children }: { active: NavId; title: string; action?: ReactNode; phone: boolean; onNav?: (id: NavId) => void; nav?: NavId[]; children: ReactNode }) {
  return (
    <div className="flex h-full bg-[#F7F8FC] text-[14px] text-kv-ink">
      {phone ? null : (
        <div className="flex w-[154px] shrink-0 flex-col gap-1 bg-kv-ink p-3 text-white/70">
          <div className="mb-4 mt-1 flex items-center gap-2 px-1 text-[13px] font-bold text-white"><img src="/brand/logo-mark.svg" alt="" className="h-6 w-6" />Kavya Organics</div>
          {NAV.map(([id, label, Icon]) => {
            const cls = `flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-left text-[13.5px] font-medium ${id === active ? "bg-white/10 text-white" : ""}`;
            return nav.includes(id)
              ? <button key={id} type="button" data-nav={id} aria-pressed={id === active} onClick={() => onNav?.(id)} className={`${cls} hover:text-white`}><Icon size={16} />{label}</button>
              : <span key={id} aria-hidden className={cls}><Icon size={16} />{label}</span>;
          })}
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-[52px] shrink-0 items-center justify-between border-b border-kv-line bg-white px-4">
          {phone && nav.length ? (
            <span className="flex gap-1 rounded-full bg-kv-ground p-1">
              {nav.map((id) => <button key={id} type="button" data-nav={id} aria-pressed={id === active} onClick={() => onNav?.(id)} className={`rounded-full px-3 py-1 text-[13px] font-semibold ${id === active ? "bg-white shadow-sm" : "text-kv-muted"}`}>{NAV.find((n) => n[0] === id)![1]}</button>)}
            </span>
          ) : <b className="text-[17px] tracking-[-0.02em]">{title}</b>}
          {action}
        </div>
        <div className="relative flex min-h-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

/** The demo's own pointer. Glides to the element matching `to` inside the demo, and dips when it clicks. */
export function DemoPointer({ to, press }: { to: string | null; press?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const root = ref.current?.parentElement;
    const el = to ? root?.querySelector(to) : null;
    if (!root || !el) return;
    const r = root.getBoundingClientRect(), e = el.getBoundingClientRect(), k = r.width / root.offsetWidth;
    setAt({ x: (e.left - r.left + Math.min(e.width * 0.6, 150 * k)) / k, y: (e.top - r.top + e.height * 0.55) / k });
  }, [to]);
  return (
    <motion.div ref={ref} aria-hidden className="pointer-events-none absolute left-0 top-0 z-20" initial={false}
      animate={{ x: at?.x ?? 420, y: at?.y ?? 380, scale: press ? 0.82 : 1, opacity: to && at ? 1 : 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], scale: { duration: 0.15 }, opacity: { duration: 0.2 } }}>
      <svg width="26" height="28" viewBox="0 0 24 26"><path d="M3 2.5 20.5 10.8 12.6 13.3 9 21.5Z" fill="#4346EF" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" /></svg>
    </motion.div>
  );
}

/** Text that writes itself while `on`, and is complete when `done`. */
export function useTyped(text: string, on: boolean, done: boolean, perChar = 38) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setN((v) => { if (v >= text.length) clearInterval(t); return v + 1; }), perChar);
    return () => { clearInterval(t); setN(0); };
  }, [on, text, perChar]);
  return done ? text : on ? text.slice(0, n) : "";
}

export const Dots = () => (
  <span aria-hidden className="inline-flex gap-1 py-1">
    {[0, 1, 2].map((i) => <motion.span key={i} className="h-1.5 w-1.5 rounded-full bg-current" animate={{ opacity: [0.25, 1, 0.25] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }} />)}
  </span>
);

export const pop = { initial: { opacity: 0, y: 12, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { type: "spring", stiffness: 420, damping: 30 } } as const;
