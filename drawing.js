// Line drawings in 3D, on a canvas. Copyright © 2026 Hammad Ashraf. All rights reserved.
//
// A figure is a function that returns flat faces for one moment. Each face is turned, put into
// perspective and painted from the farthest to the nearest, so near faces cover far ones.
// Colours come from CSS variables on the element: --draw-fill, --draw-line, --draw-soft, --draw-mark.
const still = matchMedia("(prefers-reduced-motion: reduce)");

function stage(el, { label, figure, keys }) {
  const canvas = document.createElement("canvas"), pen = canvas.getContext("2d");
  canvas.setAttribute("role", "img"); canvas.setAttribute("aria-label", label);
  canvas.tabIndex = keys ? 0 : -1;
  canvas.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y";
  el.replaceChildren(canvas);
  const state = { x: 0, y: 0, over: false, key: null, time: 0 };
  let wide = 1, high = 1, last = 0, asked = 0, visible = true;

  const size = () => {
    const box = el.getBoundingClientRect(), dots = Math.min(devicePixelRatio || 1, 2);
    wide = box.width || 1; high = box.height || 1;
    canvas.width = wide * dots; canvas.height = high * dots; pen.setTransform(dots, 0, 0, dots, 0, 0); ask();
  };
  const paint = (now) => {
    asked = 0;
    const step = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    state.time += step;
    const css = getComputedStyle(el), colour = (n, f) => css.getPropertyValue(n).trim() || f;
    const inks = { fill: colour("--draw-fill", "#111"), line: colour("--draw-line", "#eee"), soft: colour("--draw-soft", "#777"), mark: colour("--draw-mark", "#fd3") };
    const { faces, turn, tilt, distance, scale, moving } = figure(state, still.matches ? 1 : step);
    const ct = Math.cos(turn), st = Math.sin(turn), cl = Math.cos(tilt), sl = Math.sin(tilt), unit = Math.min(wide, high * 1.25) * scale;
    const view = ([x, y, z]) => { const a = x * ct - y * st, b = x * st + y * ct; return [a, z * cl - b * sl, b * cl + z * sl]; };
    const flat = ([x, y, d]) => { const k = distance / (distance + d); return [wide / 2 + x * unit * k, high / 2 - y * unit * k]; };
    const ready = faces.map((f) => {
      const seen = f.at.map(view);
      return { f, pts: seen.map(flat), far: f.order ?? seen.reduce((s, p) => s + p[2], 0) / seen.length, marks: (f.marks || []).map((m) => m.map((p) => flat(view(p)))) };
    }).filter(({ f, pts }) => {
      if (f.open) return true;
      let area = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; area += p[0] * q[1] - q[0] * p[1]; });
      return area < 0;
    }).sort((a, b) => b.far - a.far);
    pen.clearRect(0, 0, wide, high); pen.lineJoin = pen.lineCap = "round";
    const trace = (pts, close) => { pen.beginPath(); pts.forEach((p, i) => (i ? pen.lineTo(...p) : pen.moveTo(...p))); if (close) pen.closePath(); };
    for (const { f, pts, marks } of ready) {
      trace(pts, !f.open);
      if (!f.open) { pen.fillStyle = inks.fill; pen.fill(); }
      if (f.ink !== "none") { pen.strokeStyle = inks[f.ink || "line"]; pen.lineWidth = f.weight || 1.4; pen.stroke(); }
      pen.strokeStyle = inks[f.markInk || "soft"]; pen.lineWidth = 1.2;
      for (const m of marks) { trace(m, false); pen.stroke(); }
    }
    if (moving && !still.matches) ask();
  };
  function ask() { if (!asked && visible) asked = requestAnimationFrame(paint); }
  const point = (e) => { const b = canvas.getBoundingClientRect(); state.x = ((e.clientX - b.left) / b.width) * 2 - 1; state.y = ((e.clientY - b.top) / b.height) * 2 - 1; state.over = true; state.key = null; ask(); };
  canvas.addEventListener("pointermove", point); canvas.addEventListener("pointerdown", point);
  canvas.addEventListener("pointerleave", () => { state.over = false; ask(); });
  canvas.addEventListener("blur", () => { state.key = null; ask(); });
  if (keys) canvas.addEventListener("keydown", (e) => { if (keys(e.key, state)) { e.preventDefault(); ask(); } });
  new ResizeObserver(size).observe(el);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; ask(); }).observe(el);
  size();
}
const ease = (now, goal, step, speed = 8) => now + (goal - now) * (1 - Math.exp(-speed * step));

// A deck of question cards standing in a row. The one under the pointer rises out of the row.
export function cardDeck(el, { label }) {
  const COUNT = 9, W = 1.5, H = 2, R = 0.16, up = new Array(COUNT).fill(0);
  let turn = -0.62, tilt = 0.42;
  const outline = [];
  for (const [cx, cz, from] of [[W / 2 - R, H - R, 0], [-W / 2 + R, H - R, 90], [-W / 2 + R, R, 180], [W / 2 - R, R, 270]])
    for (let k = 0; k <= 4; k++) { const a = ((from + k * 22.5) * Math.PI) / 180; outline.push([cx + R * Math.cos(a), cz + R * Math.sin(a)]); }
  // What is printed on a card: a heading, then answer lines of different lengths
  const lines = (n) => [[0.42, 1.68], [0.9, 1.36], [0.72, 1.12], [0.82, 0.88]].map(([share, z], i) => [z, i ? share - ((n * (i + 2)) % 4) * 0.08 : share]);
  stage(el, {
    label,
    keys: (key, s) => {
      const now = s.key ?? Math.floor(COUNT / 2);
      const next = { ArrowRight: now - 1, ArrowUp: now + 1, ArrowLeft: now + 1, ArrowDown: now - 1, Home: COUNT - 1, End: 0 }[key];
      if (next === undefined) return false;
      s.key = Math.max(0, Math.min(COUNT - 1, next)); return true;
    },
    figure: (s, step) => {
      // Left alone, the lift travels slowly along the row by itself
      const wave = (Math.sin(s.time * 0.6) + 1) / 2 * (COUNT - 1);
      const chosen = s.key ?? (s.over ? Math.round(((1 - s.x) / 2) * (COUNT - 1)) : wave);
      turn = ease(turn, -0.62 + (s.over ? s.x * 0.16 : 0), step, 5); tilt = ease(tilt, 0.42 + (s.over ? s.y * 0.1 : 0), step, 5);
      const faces = [];
      for (let i = COUNT - 1; i >= 0; i--) {
        const goal = Math.max(0, 1 - Math.abs(i - chosen)) * 0.75;
        up[i] = ease(up[i], goal, step);
        const y = (i - (COUNT - 1) / 2) * 0.34, z0 = up[i] - H / 2 - 0.2, lit = up[i] > 0.35, order = i * 10;
        const front = outline.map(([x, z]) => [x, y - 0.03, z + z0]), back = outline.map(([x, z]) => [x, y + 0.03, z + z0]);
        faces.push({ at: back, order: order + 2, ink: lit ? "mark" : "line", weight: 1 });
        faces.push({ at: [...back].reverse(), order: order + 1, ink: lit ? "mark" : "line", weight: 1 });
        faces.push({ at: front, order, ink: lit ? "mark" : "line", weight: lit ? 2 : 1.4, markInk: lit ? "mark" : "soft",
          marks: lines(i).map(([z, long]) => [[-W / 2 + 0.2, y - 0.03, z + z0], [-W / 2 + 0.2 + long * (W - 0.4), y - 0.03, z + z0]]) });
      }
      return { faces, turn, tilt, distance: 9, scale: 0.235, moving: true };
    },
  });
}
