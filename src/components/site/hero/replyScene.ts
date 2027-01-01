import { LatheGeometry, MathUtils, MeshStandardMaterial, QuadraticBezierCurve3, SphereGeometry, TubeGeometry, Vector2, Vector3 } from "three";
import { LOOP, ramp, type Built, type Kit } from "./stage";

// Contact: your question flies to a person, they type, the answer flies back.
export function build({ c, wide, scene, keep, mesh, group, sheet, text, width, bubble, typing }: Kit): Built {
  const S = wide ? 18 : 15, X = wide ? 196 : 112, Y = wide ? -84 : -56, k = wide ? 1 : 0.68, edge = wide ? 264 : 156;
  const head = keep(new SphereGeometry(40, 40, 28));
  // shoulders: a flat base, a straight side, then a quarter-round up to the neck
  const outline = [new Vector2(0.01, -84), new Vector2(66, -84), ...Array.from({ length: 25 }, (_, i) => new Vector2(Math.max(Math.cos((i / 24) * Math.PI / 2) * 66, 0.01), -62 + Math.sin((i / 24) * Math.PI / 2) * 62))];
  const body = keep(new LatheGeometry(outline, 48));
  const person = (x: number, colour: string, name: string) => {
    const g = group(x, Y), m = keep(new MeshStandardMaterial({ color: colour, roughness: 0.6 }));
    mesh(head, m, g).position.y = 52;
    mesh(body, m, g);
    g.scale.setScalar(k);
    const w = width(name, S, 600) + 4;
    const label = sheet(w, S * 1.6, 2, scene, (q) => text(q, name, 2, S * 0.85, S, 600, c.ink), 10);
    label.position.x = x; label.position.y = Y - 84 * k - S * 1.5;
    return g;
  };
  const you = person(-X, "#8b90a0", "You"), team = person(X, c.brand, "KeenVector team");
  const from = new Vector3(-X, Y + 108 * k, 0), to = new Vector3(X, Y + 108 * k, 0);
  const arc = new QuadraticBezierCurve3(from, new Vector3(0, Y + (wide ? 330 : 214), 90), to);
  mesh(keep(new TubeGeometry(arc, 64, wide ? 2.5 : 2, 10)), keep(new MeshStandardMaterial({ color: "#c7c8fb", roughness: 0.7 })));
  const ask = bubble(["How do I connect WhatsApp?"], false, S), answer = bubble(["Inside the app, in a few clicks.", "We'll help if you get stuck."], true, S), dots = typing(S);
  dots.g.position.set(X, Y + 138 * k, 40);
  const fly = (b: typeof ask, u: number, size: number) => {
    arc.getPoint(u, b.g.position);
    const half = (b.w / 2) * size;
    b.g.position.x = MathUtils.clamp(b.g.position.x, -edge + half, edge - half);
    b.g.position.y += (b.h / 2) * size * 0.6;
    b.g.position.z += 50;
    b.g.scale.setScalar(size);
  };
  return {
    draw(t) {
      const turn = (t / LOOP) * Math.PI * 2;
      const a = ramp(t, 0.5, 2.1), b = ramp(t, 3.2, 4.8);
      ask.fade(ramp(t, 0.15, 0.5) * (1 - ramp(t, 1.95, 2.2)));
      fly(ask, a, MathUtils.lerp(0.7, 1, ramp(t, 0.15, 0.8)) * MathUtils.lerp(1, 0.6, ramp(t, 1.7, 2.2)));
      ask.g.rotation.set(0, Math.sin(a * Math.PI) * 0.35, Math.cos(a * Math.PI) * 0.1 * Math.sin(a * Math.PI));
      dots.draw(ramp(t, 2.15, 2.35) * (1 - ramp(t, 3, 3.2)), t);
      answer.fade(ramp(t, 3.1, 3.4) * (1 - ramp(t, 6.4, 6.9)));
      fly(answer, 1 - b, MathUtils.lerp(0.6, 1, ramp(t, 3.1, 3.9)));
      answer.g.rotation.set(0, -Math.sin(b * Math.PI) * 0.35, 0);
      // each leans in a little when it is their turn to listen
      you.rotation.set(0, 0.35 + Math.sin(turn) * 0.04, -ramp(t, 4.4, 4.9) * (1 - ramp(t, 6.2, 6.8)) * 0.06);
      team.rotation.set(0, -0.35 + Math.sin(turn) * 0.04, ramp(t, 1.8, 2.2) * (1 - ramp(t, 3, 3.5)) * 0.06);
    },
  };
}
