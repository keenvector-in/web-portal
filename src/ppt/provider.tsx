import { useState } from "react";
import { Pick, Sample } from "./demos";

// Meta Tech Provider: words only, never Meta's logo, a badge or a copy of its login page.

const STEPS = {
  wa: [
    ["Press Connect", "You start in your KeenVector console.", "Connect WhatsApp"],
    ["Sign in with Meta", "This happens on Meta's own page. We never see your password.", "I have signed in"],
    ["Choose your business and number", "The WhatsApp Business account is created in your name.", "Use my number"],
  ],
  ig: [
    ["Press Connect", "You start in your KeenVector console.", "Connect Instagram"],
    ["Log in to Instagram", "This happens on Instagram's own page. We never see your password.", "I have logged in"],
    ["Allow messages and comments", "You approve what KeenVector may do, on the same page.", "Allow"],
  ],
};
type App = keyof typeof STEPS;
const APPS: { id: App; label: string }[] = [{ id: "wa", label: "WhatsApp" }, { id: "ig", label: "Instagram" }];
const FACTS = [
  ["No reseller in between", "You link your accounts yourself, inside the console."],
  ["Your accounts stay yours", "Your number and your profile are in your name, not ours."],
  ["Official APIs only", "Messages go through the WhatsApp Business Platform and the Instagram API. No unofficial apps."],
];
export function Provider() {
  const [app, setApp] = useState<App>("wa");
  const [done, setDone] = useState<Record<App, number>>({ wa: 0, ig: 0 });
  const steps = STEPS[app];
  const at = done[app];
  const name = APPS.find((a) => a.id === app)!.label;
  return (
    <>
      <div className="dk-head"><h2>KeenVector is a Meta Tech Provider.</h2><p>So you connect WhatsApp and Instagram yourself, through Meta’s own signup. Try the steps.</p></div>
      <div className="dk-2 dk-even">
        <div className="dk-card">
          <div className="dk-pad dk-row dk-between"><Pick label="Account" options={APPS} value={app} onChange={setApp} /><span className="dk-tag" data-k={at === 3 ? "ok" : undefined} aria-live="polite">{at === 3 ? `${name} connected` : `Step ${at + 1} of 3`}</span></div>
          <ol className="dk-list">
            {steps.map(([t, s, b], i) => (
              <li key={t}>
                <div className="dk-main-text"><b>{i + 1}. {t}</b><span style={{ whiteSpace: "normal" }}>{s}</span></div>
                {i < at ? <span className="dk-tag" data-k="ok">Done</span> : i === at ? <button type="button" className="dk-btn" onClick={() => setDone({ ...done, [app]: at + 1 })}>{b}</button> : null}
              </li>
            ))}
          </ol>
        </div>
        <ul className="dk-card dk-list">
          {FACTS.map(([t, s]) => <li key={t}><div className="dk-main-text"><b>{t}</b><span style={{ whiteSpace: "normal" }}>{s}</span></div></li>)}
        </ul>
      </div>
      <Sample>Demo only: nothing is connected for real.</Sample>
    </>
  );
}
