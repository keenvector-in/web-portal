import {
  AmbientLight, CanvasTexture, DirectionalLight, ExtrudeGeometry, Group, MathUtils, Mesh, MeshBasicMaterial, PerspectiveCamera, Scene,
  Shape, ShapeGeometry, SphereGeometry, SRGBColorSpace, WebGLRenderer, type BufferGeometry, type Material,
} from "three";

// What every page-top scene shares: the camera, drawn cards with real thickness, the loop that runs
// only while it can be seen, and the clean-up. A scene file only builds its objects and says where
// they are at loop time `t`. Units are CSS pixels of the scene's design size, y up, origin in the middle.

export type Channels = Record<"whatsapp" | "instagram" | "web" | "email", { label: string; color: string; icon: string }>;
export type Palette = { ink: string; muted: string; line: string; ground: string; brand: string; ok: string; font: string };
export type StageOptions = {
  size: [number, number]; wide: boolean; start: number; channels: Channels; palette: Palette; value?: string; signal: AbortSignal; onLost: () => void;
};
export type Built = { draw(t: number, dt: number): void; set?(value: string): void };
export type Kit = ReturnType<typeof makeKit>;
export const LOOP = 7;

function pill(w: number, h: number, r: number) {
  const x = w / 2, y = h / 2;
  return new Shape().moveTo(-x + r, -y).lineTo(x - r, -y).absarc(x - r, -y + r, r, -Math.PI / 2, 0, false)
    .lineTo(x, y - r).absarc(x - r, y - r, r, 0, Math.PI / 2, false).lineTo(-x + r, y)
    .absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false).lineTo(-x, -y + r).absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
}

/** The page's own channel icon (an inline SVG), as something a canvas can draw. */
async function loadIcon(svg: string) {
  const img = new Image(96, 96);
  img.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  await img.decode();
  return img;
}

/** The site's font arrives through a stylesheet; wait for it, 3 s at most, because the cards are drawn once. */
async function brandFont(font: string) {
  for (let i = 0; i < 30; i++) {
    if ((await document.fonts.load(`700 16px ${font}`)).length) return;
    await new Promise((r) => setTimeout(r, 100));
  }
}

/** 0 before `a`, 1 after `b`, eased between. */
export const ramp = (t: number, a: number, b: number) => MathUtils.smoothstep(t, a, b);

function makeKit(scene: Scene, ratio: number, icons: Record<keyof Channels, HTMLImageElement>, o: StageOptions) {
  const c = o.palette;
  const trash: { dispose(): void }[] = [];
  /** Remembers what was made, so the stage can free all of it. */
  const keep = <T extends { dispose(): void }>(t: T) => (trash.push(t), t);
  const mesh = <M extends Material | Material[]>(g: BufferGeometry, m: M, parent: Group | Scene = scene, z = 0) => {
    const x = new Mesh(g, m);
    x.position.z = z;
    parent.add(x);
    return x;
  };
  const group = (x = 0, y = 0, z = 0, parent: Group | Scene = scene) => {
    const g = new Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  };
  const paint = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
    const el = document.createElement("canvas"), k = ratio > 1 ? 3 : 2;
    el.width = Math.ceil(w * k); el.height = Math.ceil(h * k);
    const g = el.getContext("2d")!;
    g.scale(k, k);
    draw(g);
    const t = keep(new CanvasTexture(el));
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  const text = (g: CanvasRenderingContext2D, t: string, x: number, y: number, size: number, weight: number, color: string, align: CanvasTextAlign = "left") => {
    g.font = `${weight} ${size}px ${c.font}`;
    g.fillStyle = color;
    g.textAlign = align;
    g.textBaseline = "middle";
    g.fillText(t, x, y);
  };
  const ruler = document.createElement("canvas").getContext("2d")!;
  const width = (t: string, size: number, weight: number) => { ruler.font = `${weight} ${size}px ${c.font}`; return Math.ceil(ruler.measureText(t).width); };
  /** A channel's round icon, as the rest of the site draws it. */
  const dot = (g: CanvasRenderingContext2D, ch: keyof Channels, x: number, y: number, r: number) => {
    g.fillStyle = o.channels[ch].color;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    g.drawImage(icons[ch], x - r * 0.58, y - r * 0.58, r * 1.16, r * 1.16);
  };
  const tick = (g: CanvasRenderingContext2D, x: number, y: number, r: number) => {
    g.fillStyle = c.ok;
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#fff"; g.lineWidth = r * 0.24; g.lineCap = g.lineJoin = "round";
    g.beginPath(); g.moveTo(x - r * 0.4, y + r * 0.04); g.lineTo(x - r * 0.1, y + r * 0.34); g.lineTo(x + r * 0.42, y - r * 0.28); g.stroke();
  };
  /** A flat drawn face, no thickness. */
  const sheet = (w: number, h: number, r: number, parent: Group | Scene, draw: (g: CanvasRenderingContext2D) => void, z = 0) => {
    const face = keep(new ShapeGeometry(pill(w, h, r), 10)), uv = face.attributes.uv, p = face.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
    return mesh(face, keep(new MeshBasicMaterial({ map: paint(w, h, draw), transparent: true })), parent, z);
  };
  const none = keep(new MeshBasicMaterial({ visible: false })); // slab caps: the drawn face is the front
  /** A card with real thickness at the sides and a crisp drawn front. Returns its fade. */
  const slab = (w: number, h: number, r: number, depth: number, fill: string, edge: string, parent: Group, draw: (g: CanvasRenderingContext2D) => void, border = 1.5) => {
    const face = sheet(w, h, r, parent, (g) => {
      g.fillStyle = edge; g.fillRect(0, 0, w, h);
      g.fillStyle = fill; g.beginPath(); g.roundRect(border, border, w - border * 2, h - border * 2, Math.max(r - border, 0)); g.fill();
      draw(g);
    }, 0.4);
    const side = keep(new MeshBasicMaterial({ color: edge, transparent: true }));
    mesh(keep(new ExtrudeGeometry(pill(w, h, r), { depth, bevelEnabled: false, curveSegments: 10 })), [none, side], parent, -depth);
    return (v: number) => { face.material.opacity = side.opacity = v; parent.visible = v > 0.01; };
  };
  /** A chat bubble sized to its lines; brand colour for our side, white for the customer's. */
  const bubble = (lines: string[], ours: boolean, size: number) => {
    const g = group(), w = Math.max(...lines.map((l) => width(l, size, 600))) + size * 2, h = lines.length * size * 1.4 + size * 1.2;
    const fade = slab(w, h, size * 1.1, 6, ours ? c.brand : "#ffffff", ours ? c.brand : c.line, g, (x) => lines.forEach((l, i) => text(x, l, size, size * 1.32 + i * size * 1.4, size, 600, ours ? "#ffffff" : c.ink)));
    return { g, w, h, fade };
  };
  /** Three dots that bounce while someone is typing. */
  const typing = (size: number) => {
    const g = group(), fade = slab(size * 4.2, size * 2.4, size * 1.1, 6, "#ffffff", c.line, g, () => {});
    const ball = keep(new SphereGeometry(size * 0.26, 16, 12)), m = keep(new MeshBasicMaterial({ color: c.muted }));
    const balls = [-1, 0, 1].map((k) => { const b = mesh(ball, m, g, 6); b.position.x = k * size * 0.9; return b; });
    return { g, w: size * 4.2, h: size * 2.4, draw(v: number, t: number) { fade(v); balls.forEach((b, i) => (b.position.y = Math.max(0, Math.sin(t * 9 - i * 0.9)) * size * 0.4)); } };
  };
  return { scene, c, wide: o.wide, channels: o.channels, value: o.value, trash, keep, mesh, group, paint, text, width, dot, tick, sheet, slab, bubble, typing };
}

export async function createStage(canvas: HTMLCanvasElement, build: (kit: Kit) => Built, o: StageOptions) {
  const keys = Object.keys(o.channels) as (keyof Channels)[];
  const [icons] = await Promise.all([Promise.all(keys.map((k) => loadIcon(o.channels[k].icon))), brandFont(o.palette.font)]);
  o.signal.throwIfAborted();
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  const ratio = Math.min(window.devicePixelRatio, 2);
  renderer.setPixelRatio(ratio);
  const scene = new Scene(), camera = new PerspectiveCamera(24, 1, 100, 4000);
  const sun = new DirectionalLight("#ffffff", 1.6);
  sun.position.set(-200, 500, 700);
  scene.add(new AmbientLight("#ffffff", 2), sun);
  const kit = makeKit(scene, ratio, Object.fromEntries(keys.map((k, i) => [k, icons[i]])) as Record<keyof Channels, HTMLImageElement>, o);
  const built = build(kit);

  let time = o.start, last = 0, raf = 0, near = false, dead = false;
  const show = (dt: number) => { built.draw(time, dt); renderer.render(scene, camera); };
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h || dead) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // the whole design size always fits, whatever shape the column is
    camera.position.z = Math.max(o.size[1], o.size[0] / camera.aspect) / 2 / Math.tan(MathUtils.degToRad(12));
    camera.updateProjectionMatrix();
    show(0);
  };
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.1);
    time = (time + dt) % LOOP;
    last = now;
    show(dt);
  };
  // runs only while the scene is on screen and the tab is in front
  const run = () => {
    const on = near && !document.hidden && !dead;
    if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  const seen = new IntersectionObserver(([e]) => { near = e.isIntersecting; run(); });
  const shape = new ResizeObserver(size);
  const lost = (e: Event) => { e.preventDefault(); o.onLost(); };
  size();
  seen.observe(canvas);
  shape.observe(canvas);
  document.addEventListener("visibilitychange", run);
  canvas.addEventListener("webglcontextlost", lost);

  return {
    set: (v: string) => built.set?.(v),
    destroy() {
      dead = true;
      run();
      seen.disconnect();
      shape.disconnect();
      document.removeEventListener("visibilitychange", run);
      canvas.removeEventListener("webglcontextlost", lost);
      kit.trash.forEach((t) => t.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
