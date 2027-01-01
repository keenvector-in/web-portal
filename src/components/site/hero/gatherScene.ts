import { MathUtils } from "three";
import { LOOP, ramp, type Built, type Channels, type Kit } from "./stage";

// About: unread messages scattered round one phone gather into one tidy inbox, and each gets its answer.
const ASKS: [keyof Channels, string][] = [["whatsapp", "Is this still available?"], ["instagram", "Price please?"], ["web", "Are you open on Sunday?"], ["whatsapp", "Any update on my order?"], ["email", "Can you send a quote?"]];

export function build({ c, wide, group, slab, sheet, text, dot, tick }: Kit): Built {
  const S = wide ? 17 : 14, w = wide ? 324 : 262, h = wide ? 50 : 40, gap = wide ? 10 : 7, head = wide ? 58 : 44;
  const PW = w + (wide ? 36 : 28), PH = head + ASKS.length * (h + gap) + (wide ? 12 : 8);
  const world = group();
  const inbox = group(0, 0, 0, world), inboxFade = slab(PW, PH, 22, 14, c.ground, c.line, inbox, (g) => text(g, "Inbox", wide ? 22 : 18, head / 2 + 3, S + 3, 700, c.ink));
  const ph = wide ? 320 : 250, pw = ph * 0.5;
  const phone = group(0, 0, 0, world), phoneFade = slab(pw, ph, pw * 0.16, 18, c.ink, c.ink, phone, (g) => {
    g.fillStyle = "#2a2d35"; g.beginPath(); g.roundRect(pw / 2 - 24, 14, 48, 10, 5); g.fill();
    // sits in the gap the loose messages leave, so it can be read
    text(g, `${ASKS.length} unread`, pw / 2, ph / 2 - (wide ? 50 : 32), wide ? 26 : 19, 800, "#ffffff", "center");
  });
  // where each message lies before anyone answers: [x, y, z, lean]
  const loose = wide
    ? [[-84, 166, 60, 0.1], [106, 102, 90, -0.09], [-92, 20, 90, -0.07], [108, -66, 70, 0.08], [-66, -150, 80, 0.06]]
    : [[-28, 112, 40, 0.06], [30, 66, 50, -0.06], [-30, 6, 50, -0.05], [30, -60, 40, 0.06], [-24, -118, 50, 0.04]];
  const rows = ASKS.map(([ch, ask], i) => {
    const g = group(0, 0, 0, world);
    slab(w, h, 14, 7, "#ffffff", c.line, g, (x) => { dot(x, ch, h / 2 + 2, h / 2, h * 0.3); text(x, ask, h + 4, h / 2 + 1, S, 600, c.ink); });
    const r = h * 0.27, done = group(w / 2 - h / 2, 0, 3, g);
    sheet(r * 2, r * 2, r - 0.01, done, (x) => tick(x, r, r, r));
    return { g, done, y: PH / 2 - head - h / 2 - i * (h + gap) };
  });
  return {
    draw(t) {
      const turn = (t / LOOP) * Math.PI * 2, back = 1 - ramp(t, 6.1, 6.9), open = ramp(t, 1.5, 2.4) * back;
      world.rotation.set(0.03, -0.2 + Math.sin(turn) * 0.05, 0);
      inboxFade(open);
      inbox.position.z = MathUtils.lerp(-90, 0, open);
      phoneFade(1 - open);
      phone.position.z = MathUtils.lerp(0, -140, open);
      rows.forEach((r, i) => {
        const k = ramp(t, 1.5 + i * 0.16, 2.6 + i * 0.16) * back, [x, y, z, lean] = loose[i], bob = Math.sin(turn * 2 + i * 1.7) * (1 - k);
        r.g.position.set(MathUtils.lerp(x, 0, k), MathUtils.lerp(y + bob * 5, r.y, k), MathUtils.lerp(z, 16, k));
        r.g.rotation.z = lean * (1 - k) + bob * 0.012;
        const d = ramp(t, 3.3 + i * 0.22, 3.6 + i * 0.22) * back;
        r.done.visible = d > 0.02;
        r.done.scale.setScalar(Math.max(d + Math.sin(d * Math.PI) * 0.25, 0.01));
      });
    },
  };
}
