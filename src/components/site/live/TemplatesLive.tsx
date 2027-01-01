import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "@keenvector/kvcl";
import { Badge } from "../ui";
import { DemoPointer, LiveFrame, Shell, usePhone, useTyped } from "./Shell";
import { useSteps } from "./useSteps";

// A WhatsApp template from empty box to approved. Statuses are the console's own words. The wait is
// shortened, and the line under the picture says so.

const BODY = "Hi {{1}}, your order {{2}} has shipped and should reach you in 2 to 3 days. Reply here with any question.";
const SAMPLE = BODY.replace("{{1}}", "Priya").replace("{{2}}", "#4471");
//           write  point  sent  in review  approved
const MS = [4300, 900, 1100, 2600, 4200] as const;
const STAGES = [["Sent to Meta", "Submitted from the console"], ["In Meta review", "Nothing for you to do"], ["Approved by Meta", "Ready to send any time"]] as const;

const Vars = ({ text }: { text: string }) => <>{text.split(/(\{\{\d\}\})/).map((t, i) => (/^\{\{/.test(t) ? <span key={i} className="rounded bg-kv-brand-soft px-1 font-semibold text-kv-brand">{t}</span> : t))}</>;

export function TemplatesLive() {
  const phone = usePhone();
  const [asked, setAsked] = useState(false);
  const { ref, step, setStep } = useSteps(MS, { onEnd: () => setAsked(false) });
  const typed = useTyped(BODY, step === 0, step > 0, 32);
  const at = step - 2; // stage in progress, -1 and below means not sent yet
  const approved = at === 2;

  return (
    <LiveFrame box={ref} phone={phone} url="KeenVector · Templates" hint="Try it: press Send to Meta. Shortened here; Meta decides how long a review takes.">
      <Shell active="templates" title="Templates" phone={phone} action={
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={approved ? "ok" : at >= 0 ? "wait" : "draft"} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
            <Badge tone={approved ? "ok" : at >= 0 ? "warn" : "grey"}>{approved ? "Approved" : at >= 0 ? "In Meta review" : "Draft"}</Badge>
          </motion.span>
        </AnimatePresence>}>
        <div className={`flex w-full gap-4 p-4 ${phone ? "flex-col" : "items-start"}`}>
          <div className={`flex flex-col gap-3 rounded-2xl border bg-white p-4 transition-colors duration-500 ${phone ? "" : "flex-[1.15]"} ${approved ? "border-kv-ok" : "border-kv-line"}`}>
            <span><b className="block">Order shipped</b><span className="text-[13px] text-kv-muted">Utility, English</span></span>
            <div className={`rounded-xl bg-[#EFEAE2] p-3 ${phone ? "min-h-[124px]" : "min-h-[190px] p-5"}`}>
              <p className="relative m-0 min-h-[60px] max-w-[420px] rounded-[12px_12px_12px_4px] bg-white p-3.5 leading-relaxed md:text-[16px]">
                {/* the finished message a customer gets takes over from the template once approved */}
                {approved ? <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>{SAMPLE}</motion.span> : <><Vars text={typed} />{step === 0 ? <motion.span aria-hidden className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-kv-brand" animate={{ opacity: [1, 0] }} transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }} /> : null}</>}
              </p>
            </div>
            <button type="button" data-submit data-cursor={at < 0 ? "Send it" : undefined} onClick={() => { if (at < 0 || approved) { setAsked(true); setStep(2); } }}
              className={`self-start rounded-xl px-4 py-2.5 font-semibold transition-colors active:scale-[0.97] ${at < 0 ? "bg-kv-brand text-white hover:bg-kv-brand-hover" : approved ? "bg-kv-ground text-kv-ink hover:bg-kv-line" : "bg-kv-ground text-kv-muted"}`}>
              {at < 0 ? "Send to Meta" : approved ? "Play again" : "Sent to Meta"}
            </button>
          </div>
          <div className={`rounded-2xl border border-kv-line bg-white p-4 ${phone ? "" : "flex-[.85] p-5"}`}>
            {phone ? null : <b>Review status</b>}
            <ol aria-live={asked ? "polite" : "off"} className={`relative m-0 grid list-none p-0 ${phone ? "gap-3" : "mt-6 gap-9"}`}>
              <span aria-hidden className="absolute bottom-5 left-[15px] top-4 w-0.5 bg-kv-line"><motion.span className="block h-full w-full origin-top bg-kv-ok" initial={false} animate={{ scaleY: Math.max(0, at) / 2 }} transition={{ duration: at > 0 ? 0.6 : 0 }} /></span>
              {STAGES.map(([t, s], i) => {
                const done = at > i || approved || (at === 0 && i === 0), now = at === 1 && i === 1;
                return (
                  <li key={t} className={`relative flex items-center gap-3 transition-opacity duration-300 ${done || now ? "" : "opacity-45"}`}>
                    <span className={`relative grid h-8 w-8 shrink-0 place-items-center rounded-full ${done ? "bg-kv-ok text-white" : "bg-kv-line text-kv-muted"}`}>
                      {done ? <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 20 }}><Check size={17} /></motion.span> : null}
                      {now ? <motion.span aria-hidden className="absolute inset-0 rounded-full border-[3px] border-kv-brand border-t-transparent bg-white" animate={{ rotate: 360 }} transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }} /> : null}
                    </span>
                    <span><b className="block leading-tight">{t}</b><span className="text-[13px] text-kv-muted">{s}</span></span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Shell>
      <DemoPointer to={step === 1 || (step === 2 && !asked) ? "[data-submit]" : null} press={step === 2} />
    </LiveFrame>
  );
}
