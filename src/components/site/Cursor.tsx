import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useMedia } from "./live/useSteps";

// The website's own pointer: an ink arrow that turns brand colour over anything clickable. The arrow
// is a CSS cursor, so the system draws it with no delay; only the soft ring behind it is animated.
// Text fields keep the normal text cursor, touch screens get nothing, and every rule has a fallback.

const arrow = (fill: string) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='28' height='30' viewBox='0 0 24 26'><path d='M3 2.5 20.5 10.8 12.6 13.3 9 21.5Z' fill='${fill}' stroke='#fff' stroke-width='1.8' stroke-linejoin='round'/></svg>`)}") 3 3`;
const CSS = `@media (hover:hover) and (pointer:fine){.kv-site,.kv-site *{cursor:${arrow("#121317")},auto}.kv-site :is(a,button,label,[role=button],summary),.kv-site :is(a,button,label,[role=button],summary) *{cursor:${arrow("#4346EF")},pointer}.kv-site :is(input,textarea){cursor:text}.kv-site :disabled,.kv-site :disabled *{cursor:not-allowed}}`;

const CLICKABLE = "a,button,label,[role=button],summary";

export function Cursor() {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const still = useMedia("(prefers-reduced-motion: reduce)");
  return <><style>{CSS}</style>{fine && !still ? <Ring /> : null}</>;
}

function Ring() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const spring = { stiffness: 520, damping: 38, mass: 0.5 };
  const sx = useSpring(x, spring), sy = useSpring(y, spring);
  const [s, setS] = useState({ show: false, over: false, down: false, label: "" });
  useEffect(() => {
    let first = true;
    const set = (n: Partial<typeof s>) => setS((o) => (Object.entries(n).some(([k, v]) => o[k as keyof typeof o] !== v) ? { ...o, ...n } : o));
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return set({ show: false });
      x.set(e.clientX); y.set(e.clientY);
      if (first) { sx.jump(e.clientX); sy.jump(e.clientY); first = false; }
      const t = e.target instanceof Element ? e.target : null;
      set({ show: !t?.closest("input,textarea,select"), over: !!t?.closest(CLICKABLE), label: t?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "" });
    };
    const down = () => set({ down: true, label: "" }), up = () => set({ down: false });
    const out = () => { first = true; set({ show: false }); };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", out);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", out);
    };
  }, [x, y, sx, sy]);
  return (
    <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[90]">
      <motion.span className="absolute -left-5 -top-5 h-10 w-10 rounded-full border-[1.5px] border-kv-brand bg-kv-brand/10" initial={false}
        animate={{ scale: (s.over ? 1.25 : 0.7) * (s.down ? 0.75 : 1), opacity: s.show ? (s.over ? 1 : 0.55) : 0 }} transition={{ type: "spring", stiffness: 420, damping: 26 }} />
      <AnimatePresence>
        {s.show && s.label ? (
          <motion.span key={s.label} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.15 }} className="absolute left-6 top-6 origin-top-left whitespace-nowrap rounded-full bg-kv-brand px-3 py-1.5 text-[13px] font-semibold text-white">{s.label}</motion.span>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
