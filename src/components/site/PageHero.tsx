import type { ReactNode } from "react";
import { Display, Lead, Wrap } from "./ui";

/** Top of every page but the homepage: a large left-aligned headline, one line of lead, optional actions. */
export function PageHero({ lines, text, children }: { lines: ReactNode[]; text: ReactNode; children?: ReactNode }) {
  return (
    <section className="bg-white pb-16 pt-32 md:pb-24 md:pt-40">
      <Wrap>
        <Display as="h1" size="xl">{lines.map((l, i) => <span key={i} className="block">{l}</span>)}</Display>
        <Lead className="mt-7">{text}</Lead>
        {children ? <div className="mt-10">{children}</div> : null}
      </Wrap>
    </section>
  );
}
