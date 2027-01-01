import type { ReactNode } from "react";
import { HeroScene, type SceneName } from "./hero/HeroScene";
import { Display, Lead, Wrap } from "./ui";

/** Top of every page but the homepage: a large left-aligned headline, one line of lead, optional actions, and a 3D scene beside them (below them on phones). */
export function PageHero({ lines, text, children, scene, value }: { lines: ReactNode[]; text: ReactNode; children?: ReactNode; scene?: SceneName; value?: string }) {
  const copy = (
    <>
      <Display as="h1" size="xl" className={scene ? "lg:!text-[clamp(44px,4.6vw,72px)]" : ""}>{lines.map((l, i) => <span key={i} className={scene ? "block lg:whitespace-nowrap" : "block"}>{l}</span>)}</Display>
      <Lead className="mt-7">{text}</Lead>
      {children ? <div className="mt-10">{children}</div> : null}
    </>
  );
  if (!scene) return <section className="bg-white pb-16 pt-32 md:pb-24 md:pt-40"><Wrap>{copy}</Wrap></section>;
  return (
    <section className="overflow-x-clip bg-white pb-16 pt-32">
      <Wrap className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
        <div>{copy}</div>
        <div className="relative lg:min-h-[464px] lg:self-stretch"><HeroScene name={scene} value={value} className="lg:left-0 lg:w-[calc(100%+24px+max(0px,50vw-620px))] lg:max-w-[640px]" /></div>
      </Wrap>
    </section>
  );
}
