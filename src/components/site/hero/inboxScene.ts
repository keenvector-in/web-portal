import { CubicBezierCurve3, CylinderGeometry, MathUtils, MeshBasicMaterial, MeshStandardMaterial, SphereGeometry, TubeGeometry, Vector3 } from "three";
import { THREADS } from "../mocks";
import { LOOP, type Built, type Kit } from "./stage";

// Home page: messages leave four channels, travel along curved lines and become rows in one tilted inbox.

// what each customer wrote, on its way to becoming the matching row
const BUBBLES = ["250 g pack in stock?", "Ship to Indore?", "Is COD available?", "Bulk order quote"];
const ROWS = THREADS.slice(0, BUBBLES.length);
const FIRST = 0.35, STAGGER = 0.82, TRAVEL = 1.7; // a bubble leaves, the next one leaves, a bubble arrives
const OUT = [6.45, 6.9]; // rows fade before the loop starts again

type Layout = {
  w: number; tilt: [number, number]; sway: number; beads: number; tube: number; coin: number;
  panel: { x: number; y: number; w: number; h: number; head: number }; row: { w: number; h: number; gap: number };
  from: [number, number][]; bubble: number; labels: boolean; down: boolean;
};
const WIDE: Layout = {
  w: 752, tilt: [0.03, -0.3], sway: 0.05, beads: 2, tube: 3, coin: 20,
  panel: { x: 142, y: -10, w: 424, h: 464, head: 64 }, row: { w: 392, h: 80, gap: 12 },
  from: [[-340, 276], [-268, 124], [-332, -172], [-256, -300]], bubble: 1, labels: true, down: false,
};
// Phones and tablets: channels across the top, lines running down, no small dots, half the sway.
const NARROW: Layout = {
  w: 360, tilt: [-0.06, -0.14], sway: 0.025, beads: 0, tube: 2.5, coin: 20,
  panel: { x: 0, y: -62, w: 328, h: 320, head: 48 }, row: { w: 304, h: 56, gap: 8 },
  from: [[-132, 196], [-44, 196], [44, 196], [132, 196]], bubble: 0.86, labels: false, down: true,
};

export function build({ scene, c, wide, channels, keep, mesh, group, paint, text, width, dot, sheet, slab }: Kit): Built {
  const L = wide ? WIDE : NARROW;

  /* the inbox */
  const inbox = group(L.panel.x, L.panel.y);
  slab(L.panel.w, L.panel.h, 20, 14, c.ground, c.line, inbox, (g) => text(g, "Inbox", 24, L.panel.head / 2 + 2, L.down ? 16 : 20, 700, c.ink));
  const rows = ROWS.map((ch, i) => {
    const { w, h, gap } = L.row, r = L.down ? 16 : 20;
    const card = group(0, L.panel.h / 2 - L.panel.head - h / 2 - i * (h + gap), 0, inbox);
    const x = 16 + r * 2 + 12, big = L.down ? 14 : 17, small = L.down ? 13 : 15;
    const fade = slab(w, h, 14, 6, "#ffffff", c.line, card, (g) => {
      dot(g, ch.ch, 16 + r, h / 2, r);
      text(g, ch.who, x, h / 2 - big * 0.66, big, 700, c.ink);
      text(g, ch.time, w - 16, h / 2 - big * 0.66, small, 500, c.muted, "right");
      text(g, ch.last, x, h / 2 + big * 0.74, small, 500, c.muted);
    });
    return { group: card, fade };
  });

  /* lines, channel coins, bubbles */
  const ball = keep(new SphereGeometry(L.tube * 2, 20, 14));
  const coin = keep(new CylinderGeometry(L.coin, L.coin, 10, 40));
  const lines = ROWS.map((row, i) => {
    const ch = channels[row.ch];
    const [x0, y0] = L.from[i];
    const a = new Vector3(x0, y0, 0);
    // the far end tucks in behind the panel, so the sway never shows a gap
    const b = L.down
      ? new Vector3(x0 * 0.55, L.panel.y + L.panel.h / 2 - 10, -44)
      : new Vector3(L.panel.x - L.panel.w / 2 + 26, L.panel.y + rows[i].group.position.y, -84);
    const mid = a.clone().lerp(b, 0.5);
    const curve = L.down
      ? new CubicBezierCurve3(a, new Vector3(a.x, mid.y, 0), new Vector3(b.x, mid.y, b.z), b)
      : new CubicBezierCurve3(a, new Vector3(mid.x, a.y, 0), new Vector3(mid.x, b.y, b.z), b);
    const colour = keep(new MeshStandardMaterial({ color: ch.color, roughness: 0.55 }));
    mesh(keep(new TubeGeometry(curve, 72, L.tube, 12)), colour, scene);

    const cap = paint(L.coin * 2, L.coin * 2, (g) => { g.fillStyle = ch.color; g.fillRect(0, 0, 99, 99); dot(g, row.ch, L.coin, L.coin, L.coin); });
    const top = mesh(coin, [colour, keep(new MeshBasicMaterial({ map: cap })), colour], scene, 6);
    top.position.x = a.x; top.position.y = a.y;
    top.rotation.set(Math.PI / 2, Math.PI / 2, 0);

    if (L.labels) {
      const w = width(ch.label, 15, 600);
      const label = sheet(w + 4, 24, 2, scene, (g) => text(g, ch.label, 2, 13, 15, 600, c.ink), 4);
      label.position.x = a.x - L.coin + w / 2; label.position.y = a.y + L.coin + 18;
    }

    const bubble = group(), bw = width(BUBBLES[i], 15, 600) + 56;
    const fade = slab(bw, 40, 19.9, 6, "#ffffff", ch.color, bubble, (g) => { dot(g, row.ch, 22, 20, 11); text(g, BUBBLES[i], 40, 21, 15, 600, c.ink); }, 2);
    const beads = Array.from({ length: L.beads }, () => mesh(ball, colour, scene));
    return { curve, bubble, fade, beads, edge: (L.w - bw * L.bubble) / 2 - 6 };
  });

  const { smoothstep, lerp } = MathUtils, at = new Vector3();
  function draw(t: number) {
    const turn = (t / LOOP) * Math.PI * 2, out = 1 - smoothstep(t, OUT[0], OUT[1]);
    inbox.rotation.set(L.tilt[0] + Math.cos(turn) * L.sway * 0.35, L.tilt[1] + Math.sin(turn) * L.sway, 0);
    lines.forEach((l, i) => {
      const k = (t - FIRST - i * STAGGER) / TRAVEL, go = k > 0 && k < 1.12;
      const along = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * Math.min(k, 1)) ** 2 / 2;
      l.fade(go ? smoothstep(k, 0, 0.08) * (1 - smoothstep(k, 0.96, 1.12)) : 0);
      if (go) {
        l.curve.getPoint(along, at);
        // stays in front of its own line and lands on the panel, not behind it
        l.bubble.position.set(MathUtils.clamp(at.x, -l.edge, l.edge), at.y, 34);
        l.bubble.scale.setScalar(L.bubble * lerp(0.35, 1, smoothstep(k, 0, 0.16)) * lerp(1, 0.8, smoothstep(k, 0.92, 1.12)));
      }
      const r = smoothstep(k, 0.94, 1.2), row = rows[i];
      row.fade(r * out);
      row.group.position.z = lerp(64, 16, r);
      row.group.scale.setScalar(lerp(0.92, 1, r));
      l.beads.forEach((b, n) => {
        const u = ((t / LOOP) * 3 + n / l.beads.length + i * 0.17) % 1;
        l.curve.getPoint(u, b.position);
        b.scale.setScalar(smoothstep(u, 0, 0.08));
      });
    });
  }

  return { draw };
}
