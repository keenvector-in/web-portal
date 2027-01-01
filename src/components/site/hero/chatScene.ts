import { MathUtils } from "three";
import { LOOP, ramp, type Built, type Kit } from "./stage";

// Features: one chat from question to saved lead. The assistant answers, the visitor leaves a number.
export function build({ c, wide, group, slab, text, dot, tick, bubble, typing }: Kit): Built {
  const S = wide ? 18 : 15, W = wide ? 372 : 304, H = wide ? 348 : 290, head = wide ? 60 : 48;
  const phone = group(wide ? -76 : 0, wide ? 30 : 16);
  slab(W, H, 24, 16, c.ground, c.line, phone, (g) => {
    dot(g, "web", 20 + head * 0.26, head / 2 + 4, head * 0.26);
    text(g, "Sunrise Dental Clinic", 32 + head * 0.52, head / 2 + 5, S, 700, c.ink);
  });
  const says = [bubble(["Are you open on Sunday?"], false, S), bubble(["Yes, 10 am to 1 pm. Shall", "the clinic call you to book?"], true, S), bubble(["Yes, 98765 43210"], false, S)];
  const dots = typing(S);
  let y = H / 2 - head;
  const spots = says.map((b, i) => {
    phone.add(b.g);
    b.g.position.set(i === 1 ? W / 2 - 16 - b.w / 2 : -W / 2 + 16 + b.w / 2, y - b.h / 2, 0);
    y -= b.h + (wide ? 16 : 10);
    return b.g.position.clone();
  });
  phone.add(dots.g);
  dots.g.position.set(W / 2 - 16 - dots.w / 2, spots[1].y + says[1].h / 2 - dots.h / 2, 16);

  const lw = wide ? 292 : 246, lh = wide ? 92 : 72;
  const lead = group(wide ? 112 : 42, wide ? -148 : -114, 70);
  const leadFade = slab(lw, lh, 18, 10, "#ffffff", c.line, lead, (g) => {
    tick(g, 20 + lh * 0.22, lh / 2, lh * 0.22);
    text(g, "Saved as a lead", 36 + lh * 0.44, lh / 2 - S * 0.68, S, 700, c.ink);
    text(g, "From website chat, 11:42 pm", 36 + lh * 0.44, lh / 2 + S * 0.76, S * 0.82, 500, c.muted);
  });

  const at = [0.3, 1.8, 3];
  return {
    draw(t) {
      const turn = (t / LOOP) * Math.PI * 2, out = 1 - ramp(t, 6.4, 6.85);
      phone.rotation.set(0.04 + Math.cos(turn) * 0.015, 0.26 + Math.sin(turn) * 0.05, 0);
      says.forEach((b, i) => {
        const k = ramp(t, at[i], at[i] + 0.4);
        b.fade(k * out);
        b.g.position.z = MathUtils.lerp(70, 16, k);
        b.g.scale.setScalar(MathUtils.lerp(0.86, 1, k));
      });
      dots.draw(ramp(t, 0.95, 1.15) * (1 - ramp(t, 1.65, 1.8)), t);
      const k = ramp(t, 3.9, 4.4);
      leadFade(k * out);
      lead.position.z = MathUtils.lerp(150, 70, k);
      lead.rotation.y = phone.rotation.y * 0.4;
    },
  };
}
