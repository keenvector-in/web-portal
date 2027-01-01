import { useEffect, useRef, useState, type ReactNode } from "react";
import { Camera as Instagram, Globe, Link, Mail, MessageCircle } from "@keenvector/kvcl";
import { C } from "./tokens";

// The 2026-12-19 keenvector.in look (approved prototype): Schibsted Grotesk, white and #F1F2F4
// grounds, ink #121317, one flat indigo #4346EF. No caps eyebrows, arrows on buttons, glows or
// scroll-in fades. Colours are the kv-* tokens in index.css.

export const Wrap = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1240px] px-5 md:px-10 ${className}`}>{children}</div>
);

/** Small line above a heading: a name for the block, in brand colour, sentence case. */
export const Eyebrow = ({ children, light }: { children: ReactNode; light?: boolean }) => (
  <p className={`mb-3 text-base font-semibold ${light ? "text-[#B9BAFF]" : "text-kv-brand"}`}>{children}</p>
);

const SIZES = { xl: "text-[clamp(44px,6.4vw,96px)]", lg: "text-[clamp(34px,4.6vw,62px)]", md: "text-[clamp(26px,3vw,40px)]" };
export function Display({ children, size = "lg", light, className = "", as: Tag = "h2" }: { children: ReactNode; size?: keyof typeof SIZES; light?: boolean; className?: string; as?: "h1" | "h2" | "h3" }) {
  return <Tag className={`m-0 font-display font-extrabold leading-[1.02] tracking-[-0.035em] [text-wrap:balance] ${light ? "text-white" : "text-kv-ink"} ${SIZES[size]} ${className}`}>{children}</Tag>;
}

export const Lead = ({ children, light, className = "" }: { children: ReactNode; light?: boolean; className?: string }) => (
  <p className={`max-w-[580px] text-[17px] leading-relaxed md:text-[19px] ${light ? "text-[rgba(226,232,255,.72)]" : "text-kv-muted"} ${className}`}>{children}</p>
);

const BTN = {
  primary: "bg-kv-brand text-white border-transparent hover:bg-kv-brand-hover",
  light: "bg-white text-kv-ink border-transparent hover:bg-kv-brand-soft",
  ghost: "bg-transparent text-kv-ink border-kv-line hover:bg-kv-brand/[0.08]",
  ghostLight: "bg-transparent text-white border-white/20 hover:bg-white/[0.08]",
};
/** Flat button. `to` is an in-site route, `href` anything else (opens in a new tab when external). */
export function Btn({ children, to, href, onClick, kind = "primary", small, type = "button", disabled }: {
  children: ReactNode; to?: string; href?: string; onClick?: () => void; kind?: keyof typeof BTN; small?: boolean; type?: "button" | "submit"; disabled?: boolean;
}) {
  const cls = `inline-flex items-center gap-2.5 whitespace-nowrap rounded-xl border font-semibold no-underline transition-colors active:scale-[0.98] disabled:opacity-60 ${small ? "px-4 py-[9px] text-sm" : "px-6 py-3.5 text-base"} ${BTN[kind]}`;
  if (to) return <Link to={to} className={cls} onClick={onClick}>{children}</Link>;
  if (href) return <a href={href} className={cls} onClick={onClick} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>;
  return <button type={type} onClick={onClick} disabled={disabled} className={cls}>{children}</button>;
}

/** Renders children at a fixed design size and scales them to the container's width, like a screenshot.
 * `live` is for the demos people can use: those stay readable to screen readers. */
export function Scaled({ w, h, live, children }: { w: number; h: number; live?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0.5);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const f = () => setS(el.clientWidth / w || 0.5);
    f();
    const ro = new ResizeObserver(f);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={ref} className="relative w-full overflow-hidden" style={{ aspectRatio: `${w} / ${h}` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: w, height: h, transform: `scale(${s})` }} aria-hidden={!live}>{children}</div>
    </div>
  );
}

export const BrowserFrame = ({ url, children }: { url: string; children: ReactNode }) => (
  <div className="overflow-hidden rounded-2xl border border-kv-line bg-white shadow-[0_1px_3px_rgba(18,19,23,.08)]">
    <div className="flex h-[38px] items-center gap-2 border-b border-kv-line bg-[#F1F2F8] px-4">
      {["#FF6058", "#FFBD2E", "#28C941"].map((c) => <span key={c} className="h-2.5 w-2.5 rounded-full opacity-90" style={{ background: c }} />)}
      <span className="mx-4 flex h-[22px] max-w-[360px] flex-1 items-center overflow-hidden whitespace-nowrap rounded-full bg-white px-3 text-xs text-kv-muted">{url}</span>
    </div>
    {children}
  </div>
);

export const PhoneFrame = ({ children, compact }: { children: ReactNode; compact?: boolean }) => (
  <div className={`bg-[#05060E] shadow-[0_1px_3px_rgba(18,19,23,.08)] ${compact ? "rounded-[26px] p-1.5" : "rounded-[40px] p-[9px]"}`}>
    <div className="relative overflow-hidden rounded-[32px] bg-white">
      <span className="absolute left-1/2 top-2 z-[3] -ml-10 h-5 w-20 rounded-[10px] bg-[#05060E]" />
      {children}
    </div>
  </div>
);

type Tone = "indigo" | "ok" | "warn" | "grey" | "dark" | "teal";
const TONES: Record<Tone, [string, string]> = { indigo: [C.indigoSoft, "#3730A3"], ok: [C.okSoft, "#166534"], warn: [C.warnSoft, C.warn], grey: ["#EEF0F5", "#3B4160"], dark: [C.ink, "#fff"], teal: ["#CCFBF1", "#0F766E"] };
export const Badge = ({ children, tone = "indigo" }: { children: ReactNode; tone?: Tone }) => (
  <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-[9px] py-[3px] text-xs font-semibold" style={{ background: TONES[tone][0], color: TONES[tone][1] }}>{children}</span>
);

/** Left-aligned section heading with an optional lead line. */
export const SectionHead = ({ title, text, light }: { title: ReactNode; text?: ReactNode; light?: boolean }) => (
  <div className="mb-10 md:mb-16">
    <Display light={light} className="max-w-[820px]">{title}</Display>
    {text ? <Lead light={light} className="mt-6">{text}</Lead> : null}
  </div>
);

export type Channel = "whatsapp" | "instagram" | "web" | "email";
export const CHANNEL: Record<Channel, { label: string; color: string; Icon: typeof MessageCircle }> = {
  whatsapp: { label: "WhatsApp", color: C.wa, Icon: MessageCircle },
  instagram: { label: "Instagram", color: C.ig, Icon: Instagram },
  web: { label: "Website chat", color: C.indigo, Icon: Globe },
  email: { label: "Email", color: C.mail, Icon: Mail },
};
/** A small round channel glyph in the channel's colour. */
export const ChannelDot = ({ ch, size = 22 }: { ch: Channel; size?: number }) => {
  const { color, Icon } = CHANNEL[ch];
  return (
    <span className="inline-grid shrink-0 place-items-center rounded-full text-white" style={{ width: size, height: size, background: color }}>
      <Icon size={size * 0.58} strokeWidth={2.4} />
    </span>
  );
};

export const Check16 = ({ children, light }: { children: ReactNode; light?: boolean }) => (
  <span className={`flex items-start gap-2.5 font-medium ${light ? "text-[rgba(226,232,255,.75)]" : ""}`}>
    <svg viewBox="0 0 24 24" className="mt-[3px] h-[18px] w-[18px] shrink-0" fill="none" stroke={C.teal} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 6 9 17l-5-5" /></svg>
    {children}
  </span>
);
