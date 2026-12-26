import { useState } from "react";
import { Chat, Sample, type Msg } from "./demos";

// AI assistant > Knowledge, Examples and Playground in the console. The agent only states what it was taught.

const SOURCES = [
  { id: "days", label: "Holiday list.pdf", s: "PDF file", q: "Are you open on 26 January?", a: "We are closed on 26 January and open again on the 27th." },
  { id: "bill", label: "Billing questions.docx", s: "Word file", q: "Can I get a GST bill?", a: "Yes. Send us your GST number with your order or booking, and we will put it on the bill." },
  { id: "about", label: "Your “About us” page", s: "Web page, by its link", q: "Since when are you in business?", a: "We started in 2012, and the same family still runs it." },
];
export function Teach({ business }: { business: string }) {
  const [known, setKnown] = useState<string[]>([]);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [last, setLast] = useState<string | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const ask = (x: (typeof SOURCES)[number]) => {
    const can = known.includes(x.id);
    setMsgs((m) => [...m, { t: x.q }, { me: true, t: can ? x.a : "I don't have that in the business details yet. I'll pass your question to the team." }]);
    setLast(can ? x.id : null);
  };
  return (
    <>
      <div className="dk-head"><h2>Teach it with the files you already have.</h2><p>Ask a question, add the file that answers it, then ask again. Try answers in private before customers see them.</p></div>
      <div className="dk-2 dk-even">
        <ul className="dk-card dk-list">
          {SOURCES.map((x) => {
            const on = known.includes(x.id);
            return (
              <li key={x.id}>
                <div className="dk-main-text"><b>{x.label}</b><span>{x.s}</span></div>
                <button type="button" className="dk-chip" aria-pressed={on} aria-label={`${on ? "Remove" : "Add"} ${x.label}`} onClick={() => setKnown(on ? known.filter((i) => i !== x.id) : [...known, x.id])}>{on ? "Added" : "Add"}</button>
              </li>
            );
          })}
          <li><div className="dk-main-text"><b>Approved answers</b><span>Good replies you saved as examples</span></div><span className="dk-tag" data-k={saved.length ? "ok" : undefined} aria-live="polite">{saved.length} saved</span></li>
        </ul>
        <Chat title={`${business}: Playground`} sub="Only you see this" msgs={msgs.length ? msgs : [{ me: true, t: "Ask me what a customer would ask." }]}>
          <div className="dk-asks" style={{ paddingBottom: 16 }}>
            {SOURCES.map((x) => <button key={x.id} type="button" className="dk-chip" onClick={() => ask(x)}>{x.q}</button>)}
            {last && <button type="button" className="dk-btn" disabled={saved.includes(last)} onClick={() => setSaved([...saved, last])}>{saved.includes(last) ? "Answer saved" : "Save this answer"}</button>}
          </div>
        </Chat>
      </div>
      <Sample />
    </>
  );
}
