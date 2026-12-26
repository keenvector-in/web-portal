import { Logo } from "../components/Logo";
import { Seo } from "../components/Seo";
import { Deck } from "./Deck";
import { useSlides } from "./slides";
import type { CSSProperties } from "react";

const LOOK = { "--dk-brand": "#4346ef", "--dk-soft": "#e6e7fe", "--dk-radius": "12px", "--dk-weight": 800 } as CSSProperties;

/** keenvector.in/ppt: the interactive product tour, full screen and without the site's menu. */
export function Ppt() {
  const slides = useSlides();
  return (
    <div style={LOOK}>
      <Seo title="Product tour" description="Try KeenVector in your browser: one inbox, an AI agent that replies from your business details, leads, campaigns and a website." />
      <Deck
        slides={slides}
        brand={<a href="/" aria-label="KeenVector home"><span className="dk-logo-light"><Logo onLight /></span><span className="dk-logo-dark"><Logo /></span></a>}
        action={<a className="dk-btn" href="/register">Get started</a>}
      />
    </div>
  );
}
