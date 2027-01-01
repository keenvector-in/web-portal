import { useEffect, useRef, useState } from "react";
import { C } from "../tokens";
import { useMedia } from "../live/useSteps";
import { CHANNEL, type Channel } from "../ui";
import type { Built, Kit } from "./stage";

// The 3D picture at the top of a page. The still is in the page from the start; once the page has
// painted, Three.js loads and the live scene fades in over it. With reduced motion, no WebGL or a
// failed load, the still simply stays.

type SceneInfo = { load: () => Promise<{ build: (kit: Kit) => Built }>; label: string; wide: [number, number]; narrow: [number, number]; start: number };
// `start` is where in the 7 second loop the live scene takes over: the moment the still shows.
const SCENES = {
  inbox: { load: () => import("./inboxScene"), wide: [752, 680], narrow: [360, 456], start: 5.3, label: "Example: messages from WhatsApp, Instagram, website chat and email arrive in one KeenVector inbox" },
  chat: { load: () => import("./chatScene"), wide: [600, 460], narrow: [360, 332], start: 5.3, label: "Example: a visitor asks a clinic about Sunday, the assistant answers, and the visitor is saved as a lead" },
  stack: { load: () => import("./stackScene"), wide: [600, 460], narrow: [360, 324], start: 0, label: "A stack of contact cards that grows with the number of active contacts you pick" },
  gather: { load: () => import("./gatherScene"), wide: [620, 470], narrow: [360, 332], start: 5.2, label: "Scattered unread messages gather into one inbox and each gets an answer" },
  reply: { load: () => import("./replyScene"), wide: [600, 440], narrow: [360, 300], start: 5.4, label: "A question goes to the KeenVector team and a person's answer comes back" },
} satisfies Record<string, SceneInfo>;
export type SceneName = keyof typeof SCENES;

const WIDE = "(min-width: 1024px)";
const KEYS = Object.keys(CHANNEL) as Channel[];

/** `value` is the one thing a page can tell its scene while it runs (the plan size on Pricing). */
export function HeroScene({ name, value, className = "" }: { name: SceneName; value?: string; className?: string }) {
  const wide = useMedia(WIDE);
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const s = SCENES[name];
  return (
    <div role="img" aria-label={s.label} style={{ aspectRatio: `${s.narrow[0]} / ${s.narrow[1]}` }} className={`relative mx-auto w-full max-w-[440px] lg:absolute lg:inset-y-0 lg:mx-0 lg:!aspect-auto ${className}`}>
      <picture>
        <source media={WIDE} srcSet={`/hero/${name}-wide.webp`} width={s.wide[0] * 2} height={s.wide[1] * 2} />
        <img src={`/hero/${name}-narrow.webp`} alt="" width={s.narrow[0] * 2} height={s.narrow[1] * 2} className="absolute inset-0 h-full w-full object-contain" />
      </picture>
      {still ? null : <Live key={`${name} ${wide}`} name={name} wide={wide} value={value} />}
    </div>
  );
}

function Live({ name, wide, value }: { name: SceneName; wide: boolean; value?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const icons = useRef<HTMLSpanElement>(null);
  const stage = useRef<{ set(v: string): void; destroy(): void } | null>(null);
  const latest = useRef(value);
  const [on, setOn] = useState(false);

  useEffect(() => {
    latest.current = value;
    if (value) stage.current?.set(value);
  }, [value]);

  useEffect(() => {
    const stop = new AbortController();
    const load = async () => {
      try {
        const s = SCENES[name];
        const [{ createStage }, { build }] = await Promise.all([import("./stage"), s.load()]);
        if (stop.signal.aborted || !canvas.current || !icons.current) return;
        const svgs = [...icons.current.children].map((x) => x.outerHTML);
        const channels = Object.fromEntries(KEYS.map((k, i) => [k, { label: CHANNEL[k].label, color: CHANNEL[k].color, icon: svgs[i] }])) as Record<Channel, { label: string; color: string; icon: string }>;
        const made = await createStage(canvas.current, build, {
          size: wide ? s.wide : s.narrow, wide, start: s.start, channels, value: latest.current, signal: stop.signal, onLost: () => setOn(false),
          palette: { ink: C.ink, muted: C.muted, line: C.line, ground: C.bg, brand: C.indigo, ok: C.teal, font: "'Schibsted Grotesk'" },
        });
        if (stop.signal.aborted) return made.destroy();
        stage.current = made;
        if (latest.current) made.set(latest.current);
        setOn(true);
      } catch (e) {
        if (!stop.signal.aborted) console.warn("3D scene unavailable, showing the still picture", e);
      }
    };
    // after first paint, when the browser has a free moment (Safari has no requestIdleCallback)
    const idle = "requestIdleCallback" in window;
    const id = idle ? requestIdleCallback(load, { timeout: 2000 }) : setTimeout(load, 300);
    return () => {
      if (idle) cancelIdleCallback(id); else clearTimeout(id);
      stop.abort();
      stage.current?.destroy();
      stage.current = null;
    };
  }, [name, wide]);

  return (
    <>
      <span ref={icons} hidden>{KEYS.map((k) => { const { Icon } = CHANNEL[k]; return <Icon key={k} size={96} color="#fff" strokeWidth={2.4} />; })}</span>
      {/* white behind the canvas hides the still once the scene is drawing */}
      <canvas ref={canvas} className={`absolute inset-0 h-full w-full bg-white transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`} />
    </>
  );
}
