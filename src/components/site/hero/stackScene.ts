import { MathUtils } from "three";
import { THREADS } from "../mocks";
import { LOOP, type Built, type Kit } from "./stage";

// Pricing: one contact card per step of the plan. Picking more contacts drops more cards on the stack.
const CARDS: Record<string, number> = { "1,000": 3, "2,500": 6, "5,000": 10, "10,000": 16 };
const MAX = Math.max(...Object.values(CARDS)), RISE = 17;

export function build({ c, wide, value = "1,000", group, slab, text, dot, width }: Kit): Built {
  const base = wide ? -104 : -78;
  const floor = group(wide ? -36 : -24, base);
  floor.scale.setScalar(wide ? 0.92 : 0.66);
  floor.rotation.x = -0.98;
  const pile = group(0, 0, 0, floor);
  const cards = Array.from({ length: MAX }, (_, i) => {
    const g = group(0, 0, 0, pile), p = THREADS[i % THREADS.length];
    const fade = slab(268, 168, 20, 9, "#ffffff", i % 4 === 2 ? c.brand : "#c9ccd6", g, (x) => {
      dot(x, p.ch, 48, 52, 24);
      text(x, p.who, 86, 53, 21, 700, c.ink);
      x.fillStyle = c.line;
      x.beginPath(); x.roundRect(24, 100, 180, 10, 5); x.roundRect(24, 124, 116, 10, 5); x.fill();
    });
    return { g, fade };
  });

  const big = wide ? 34 : 26, small = wide ? 16 : 14;
  const tags = Object.keys(CARDS).map((k) => {
    const g = group(wide ? 160 : 82, 0, wide ? 110 : 80), w = Math.max(width(k, big, 800), width("active contacts", small, 500)) + 40, h = big + small + 40;
    return { k, v: k === value ? 1 : 0, g, fade: slab(w, h, 18, 10, c.brand, c.brand, g, (x) => { text(x, k, 20, 20 + big / 2, big, 800, "#ffffff"); text(x, "active contacts", 20, 26 + big + small / 2, small, 500, "#ffffff"); }) };
  });

  let now = value, count = CARDS[now];
  return {
    set(v) { if (v in CARDS) now = v; },
    draw(t, dt) {
      const turn = (t / LOOP) * Math.PI * 2, gap = CARDS[now] - count;
      count += Math.sign(gap) * Math.min(Math.abs(gap), dt * 14);
      // a short pile sits nearer the middle, a tall one has room to grow
      const y = base + (MAX - count) * (wide ? 6 : 4);
      floor.position.y = y;
      pile.rotation.z = 0.56 + Math.sin(turn) * 0.07;
      cards.forEach(({ g, fade }, i) => {
        const k = MathUtils.clamp(count - i, 0, 1);
        fade(k);
        // a slow breath runs up the stack, so the cards read as separate people
        g.position.z = i * RISE + (1 - k) ** 2 * 120 + Math.max(0, Math.sin(turn - i * 0.3)) * 6;
      });
      tags.forEach((g) => {
        g.v = MathUtils.clamp(g.v + (g.k === now ? dt : -dt) * 5, 0, 1);
        g.fade(g.v);
        g.g.position.y = y - (wide ? 22 : 16);
        g.g.scale.setScalar(MathUtils.lerp(0.85, 1, g.v));
      });
    },
  };
}
