import { useEffect } from "react";
import { C } from "../tokens";
import { CHANNEL, type Channel } from "../ui";
import { useMedia, useOnScreen } from "./useSteps";

// Messages travel from each channel into the inbox and on to what happens next. Plain SVG animation:
// one 8 second loop, paused when off screen, and only the diagram itself with reduced motion.

const LOOP = 8, TRAVEL = 1.5;
type Move = { ch: Channel; t: string; at: number; to: number };
// real behaviour only: the assistant answers website chat, the team answers the rest
const MOVES: Move[] = [
  { ch: "whatsapp", t: "Is it back in stock?", at: 0.2, to: 1 },
  { ch: "web", t: "Open on Sunday?", at: 1.5, to: 0 },
  { ch: "instagram", t: "Price please?", at: 2.8, to: 1 },
  { ch: "email", t: "Quote for 20 units", at: 4.1, to: 2 },
];
const OUT = [
  { t: "Assistant answers", s: "website chat, from your documents" },
  { t: "Your team replies", s: "from the browser, on the same channel" },
  { t: "Contact and lead saved", s: "one record per person" },
];
type Pt = { x: number; y: number };
type Layout = { box: [number, number]; ins: Record<Channel, Pt>; hub: Pt & { r: number }; outs: (Pt & { w: number })[]; inPath(p: Pt): string; outPath(p: Pt): string };
const bend = (a: Pt, b: Pt) => `M${a.x} ${a.y} C ${(a.x + b.x) / 2} ${a.y}, ${(a.x + b.x) / 2} ${b.y}, ${b.x} ${b.y}`;
const WIDE: Layout = {
  box: [1000, 440], hub: { x: 500, y: 220, r: 70 },
  ins: { whatsapp: { x: 20, y: 70 }, instagram: { x: 20, y: 170 }, web: { x: 20, y: 270 }, email: { x: 20, y: 370 } },
  outs: [100, 220, 340].map((y) => ({ x: 720, y, w: 280 })),
  inPath: (p) => bend({ x: 205, y: p.y }, { x: 430, y: 220 }), outPath: (p) => bend({ x: 570, y: 220 }, p),
};
const TALL: Layout = {
  box: [350, 590], hub: { x: 175, y: 225, r: 58 },
  ins: { whatsapp: { x: 44, y: 30 }, instagram: { x: 131, y: 30 }, web: { x: 219, y: 30 }, email: { x: 306, y: 30 } },
  outs: [375, 463, 551].map((y) => ({ x: 44, y, w: 306 })),
  inPath: (p) => `M${p.x} 78 C ${p.x} 125, 175 115, 175 167`, outPath: (p) => `M175 283 C 175 320, 16 300, 16 345 L16 ${p.y - 14} Q16 ${p.y} 30 ${p.y} L44 ${p.y}`,
};

const pct = (s: number) => Math.min(1, Math.max(0, s / LOOP)).toFixed(4);
/** A value that is `on` between two times of the loop and `off` the rest, with short fades. */
const During = ({ name, from, to, on = 1, off = 0, fade = 0.2 }: { name: string; from: number; to: number; on?: number | string; off?: number | string; fade?: number }) => (
  <animate attributeName={name} dur={`${LOOP}s`} repeatCount="indefinite" values={[off, off, on, on, off, off].join(";")} keyTimes={[0, pct(from), pct(from + fade), pct(to), pct(to + fade), 1].join(";")} />
);
const Along = ({ path, at }: { path: string; at: number }) => (
  <animateMotion path={path} dur={`${LOOP}s`} repeatCount="indefinite" calcMode="spline" keyPoints="0;0;1;1" keyTimes={`0;${pct(at)};${pct(at + TRAVEL)};1`} keySplines="0 0 1 1;.45 0 .3 1;0 0 1 1" />
);

export function FlowLive() {
  const tall = useMedia("(max-width: 767px)");
  return <Art key={String(tall)} l={tall ? TALL : WIDE} tall={tall} />;
}

function Art({ l, tall }: { l: Layout; tall: boolean }) {
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const [ref, on] = useOnScreen<SVGSVGElement>();
  useEffect(() => {
    if (on) ref.current?.unpauseAnimations(); else ref.current?.pauseAnimations();
  }, [on, ref]);
  const { hub } = l;
  return (
    <svg ref={ref} viewBox={`0 0 ${l.box[0]} ${l.box[1]}`} role="img" fontFamily="'Schibsted Grotesk', system-ui, sans-serif" className="mx-auto block h-auto w-full max-w-[420px] overflow-visible md:max-w-none"
      aria-label="Messages from WhatsApp, Instagram, website chat and email flow into one KeenVector inbox, where the assistant answers, your team replies and the contact is saved">
      {MOVES.map((m) => <path key={m.ch} d={l.inPath(l.ins[m.ch])} fill="none" stroke={CHANNEL[m.ch].color} strokeWidth={2.5} opacity={0.55} />)}
      {l.outs.map((o) => <path key={o.y} d={l.outPath(o)} fill="none" stroke={C.teal} strokeWidth={2.5} opacity={0.8} />)}

      {MOVES.map((m) => {
        const p = l.ins[m.ch], { label, color, Icon } = CHANNEL[m.ch], cx = tall ? p.x : p.x + 32;
        return (
          <g key={m.ch}>
            {tall ? null : <rect x={p.x} y={p.y - 30} width={185} height={60} rx={16} fill={C.ink2} stroke="rgba(255,255,255,.12)" />}
            <circle cx={cx} cy={p.y} r={tall ? 22 : 16} fill={color} />
            <Icon x={cx - (tall ? 12 : 9)} y={p.y - (tall ? 12 : 9)} size={tall ? 24 : 18} color="#fff" strokeWidth={2.4} />
            <text x={tall ? p.x : p.x + 58} y={tall ? p.y + 40 : p.y + 5} textAnchor={tall ? "middle" : "start"} fill="#fff" fontSize={tall ? 12.5 : 16} fontWeight={600}>{label}</text>
          </g>
        );
      })}

      {l.outs.map((o, i) => {
        const hits = MOVES.filter((m) => m.to === i);
        return (
          <g key={o.y}>
            <rect x={o.x} y={o.y - 36} width={o.w} height={72} rx={16} fill={C.ink2} stroke="rgba(27,138,75,.5)" strokeWidth={1.5} />
            {still ? null : hits.map((m) => <rect key={m.ch} x={o.x} y={o.y - 36} width={o.w} height={72} rx={16} fill="rgba(27,138,75,.28)" stroke="#3BC47A" strokeWidth={2} opacity={0}><During name="opacity" from={m.at + 2 * TRAVEL - 0.1} to={m.at + 2 * TRAVEL + 0.7} /></rect>)}
            <text x={o.x + 20} y={o.y - 5} fill="#fff" fontSize={16} fontWeight={650}>{OUT[i].t}</text>
            <text x={o.x + 20} y={o.y + 18} fill="rgba(226,232,255,.7)" fontSize={13}>{OUT[i].s}</text>
          </g>
        );
      })}

      {/* messages pass under the inbox tile, so they look swallowed by it and sent on */}
      {still ? null : MOVES.map((m) => {
        const w = m.t.length * 7.1 + 46, { color, Icon } = CHANNEL[m.ch];
        return (
          <g key={m.ch}>
            <g opacity={0}>
              <During name="opacity" from={m.at} to={m.at + TRAVEL - 0.15} fade={0.15} />
              <Along path={l.inPath(l.ins[m.ch])} at={m.at} />
              <rect x={-w / 2} y={-17} width={w} height={34} rx={17} fill="#fff" />
              <circle cx={-w / 2 + 17} r={10} fill={color} /><Icon x={-w / 2 + 11} y={-6} size={12} color="#fff" strokeWidth={2.6} />
              <text x={-w / 2 + 33} y={4.5} fill={C.ink} fontSize={13.5} fontWeight={600}>{m.t}</text>
            </g>
            <g opacity={0}>
              <During name="opacity" from={m.at + TRAVEL} to={m.at + 2 * TRAVEL - 0.2} fade={0.1} />
              <Along path={l.outPath(l.outs[m.to])} at={m.at + TRAVEL} />
              <circle r={11} fill="#3BC47A" /><path d="M-4.5 .3 -1.4 3.4 4.6 -3" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        );
      })}

      <rect x={hub.x - hub.r} y={hub.y - hub.r} width={hub.r * 2} height={hub.r * 2} rx={34} fill={C.ink2} stroke={C.indigo} strokeWidth={2} />
      {still ? null : MOVES.map((m) => <rect key={m.ch} x={hub.x - hub.r} y={hub.y - hub.r} width={hub.r * 2} height={hub.r * 2} rx={34} fill="none" stroke={CHANNEL[m.ch].color} strokeWidth={4} opacity={0}><During name="opacity" from={m.at + TRAVEL - 0.15} to={m.at + TRAVEL + 0.25} fade={0.3} /></rect>)}
      <image href="/brand/logo-mark.svg" x={hub.x - 26} y={hub.y - 42} width={52} height={52} />
      <text x={hub.x} y={hub.y + 36} textAnchor="middle" fill="#fff" fontSize={15} fontWeight={650}>One inbox</text>
    </svg>
  );
}
