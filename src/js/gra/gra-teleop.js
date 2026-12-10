// Gra w teleoperację (pozycja 13 katalogu ruchu: scena interaktywna). Płaskie 2D, canvas, zero zależności.
// Trzy takty: Pokaż (czytelnik prowadzi chwytak do kubka, zostaje ślad) -> Patrz (ramię samo odtwarza ślad)
// -> Nowy cel (kubek stoi gdzie indziej, ramię przelicza ślad: ten sam kształt, przesunięty koniec).
// Zabawka, nie model: żadnego uczenia, tylko odtworzenie i przeliczenie zapisanej linii.
// Mysz i palec scena przechwytuje WYŁĄCZNIE w trybie gry (po „Spróbuj”); poza nim kanwa nie łapie wskaźnika.
const W = 1400, H = 792;
const SH = [330, 420], L1 = 230, L2 = 295, WR = 225; // bark, człon 1, łokieć->czubek, łokieć->nadgarstek
const HOME = [560, 440], M1 = [830, 330], M2 = [690, 610], MR = 60;
const DEMO = [[560, 440], [610, 470], [680, 480], [760, 440], [800, 380], [822, 345]];
const REACH = L1 + L2 - 1, MINR = Math.abs(L2 - L1) + 2;
const PAL = {
  light: { paper: "#fdfcf9", ink: "#211f1c", muted: "#6e6a62", accent: "#3d4e81", table: "#f5f2eb", frame: "#c9ab82", orange: "#e58a3a", mug: "#4a4f6a", cube: "#ece6d8", tape: "#2c2a27", wash: 0.55, grain: 0.06 },
  dark: { paper: "#16181d", ink: "#e8e4da", muted: "#9a968c", accent: "#93a5d6", table: "#1e2128", frame: "#6d5a40", orange: "#d9803a", mug: "#8d93b8", cube: "#4a4a50", tape: "#0c0d10", wash: 0.45, grain: 0.05 },
};

const hash = (n) => { n = Math.imul(n ^ (n >>> 15), 2246822507); n = Math.imul(n ^ (n >>> 13), 3266489909); return ((n ^ (n >>> 16)) >>> 0) / 4294967296 - 0.5; };
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function ik(t) {
  const dx = t[0] - SH[0], dy = t[1] - SH[1];
  const d = Math.min(REACH, Math.max(MINR, Math.hypot(dx, dy))), a = Math.atan2(dy, dx);
  const A = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  const el = [SH[0] + L1 * Math.cos(a - A), SH[1] + L1 * Math.sin(a - A)];
  const tip = [SH[0] + d * Math.cos(a), SH[1] + d * Math.sin(a)];
  const k = WR / L2;
  return { el, tip, wr: [el[0] + (tip[0] - el[0]) * k, el[1] + (tip[1] - el[1]) * k] };
}

function resample(pts, step = 5) { // równe odstępy po długości łuku
  const out = [pts[0]]; let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    let a = pts[i - 1]; const b = pts[i];
    let seg = dist(a, b);
    while (acc + seg >= step) { const t = (step - acc) / seg; a = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; out.push(a); seg = dist(a, b); acc = 0; }
    acc += seg;
  }
  out.push(pts[pts.length - 1]);
  return out;
}

// ——— rysunek (wszystkie funkcje biorą kontekst `g`) ———
function stroke(g, c, pts, seed, close, w, color) {
  g.strokeStyle = color || c.ink; g.lineCap = "round"; g.lineJoin = "round";
  for (let pass = 0; pass < 2; pass++) {
    g.lineWidth = pass ? w * 0.5 : w; g.globalAlpha = pass ? 0.55 : 0.95;
    g.beginPath();
    const n = pts.length, m = close ? n : n - 1;
    let first = true;
    for (let i = 0; i < m; i++) {
      const a = pts[i], b = pts[(i + 1) % n], parts = Math.max(1, Math.round(dist(a, b) / 28));
      for (let k = i === 0 ? 0 : 1; k <= parts; k++) {
        const t = k / parts, e = k === 0 || (k === parts && i === m - 1 && !close) ? 0 : 1;
        const x = a[0] + (b[0] - a[0]) * t + e * hash(seed * 131 + i * 17 + k + pass * 977) * 2.4;
        const y = a[1] + (b[1] - a[1]) * t + e * hash(seed * 71 + i * 29 + k + pass * 313) * 2.4;
        if (first) { g.moveTo(x, y); first = false; } else g.lineTo(x, y);
      }
    }
    g.stroke();
  }
  g.globalAlpha = 1;
}
function wash(g, dpr, pts, color, alpha, blur, off) {
  g.save(); g.globalAlpha = alpha; g.fillStyle = color; g.shadowColor = color; g.shadowBlur = blur * dpr;
  g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0] + off, p[1] + off) : g.moveTo(p[0] + off, p[1] + off))); g.closePath(); g.fill(); g.restore();
}
const circPts = (cx, cy, r, n = 22) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * 6.2832), cy + r * Math.sin((i / n) * 6.2832)]);
const bar = (a, b, t) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = (-dy / L) * t, ny = (dx / L) * t; return [[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]; };
function hatch(g, poly, color) {
  g.save(); g.strokeStyle = color; g.lineWidth = 0.8; g.globalAlpha = 0.5; g.beginPath();
  const [a, b, c2, d] = poly, N = 11;
  for (let i = 1; i < N; i++) { const t = i / N, u = Math.min(1, t + 0.09); g.moveTo(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); g.lineTo(d[0] + (c2[0] - d[0]) * u, d[1] + (c2[1] - d[1]) * u); }
  g.stroke(); g.restore();
}
function curve(g, pts, color, w, alpha, dash) {
  if (pts.length < 2) return;
  g.save(); g.strokeStyle = color; g.lineWidth = w; g.globalAlpha = alpha; g.lineCap = "round"; g.lineJoin = "round"; if (dash) g.setLineDash(dash);
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) g.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
  g.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); g.stroke(); g.restore();
}

function drawBg(g, c, scale) { // papier, stół w kartonowej ramce, znaczniki z taśmy
  g.setTransform(scale, 0, 0, scale, 0, 0);
  g.fillStyle = c.paper; g.fillRect(0, 0, W, H);
  const table = [[128, 106], [1272, 90], [1282, 688], [118, 684]];
  g.fillStyle = c.table; g.beginPath(); table.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.fill();
  stroke(g, c, [[110, 88], [1290, 70], [1300, 705], [100, 700]], 3, true, 1.6);
  stroke(g, c, table, 5, true, 1, c.muted);
  g.strokeStyle = c.frame; g.lineWidth = 1; g.globalAlpha = 0.7; g.beginPath();
  for (let x = 92; x < 1296; x += 7) { g.moveTo(x, 704); g.lineTo(x + 8, 728); }
  for (let y = 78; y < 696; y += 7) { g.moveTo(100, y + 10); g.lineTo(84, y + 18); }
  g.stroke(); g.globalAlpha = 1;
  [[300, 190, -8], [1130, 560, 4], [560, 660, -20], [1060, 170, 12], [200, 620, 10]].forEach(([x, y, a]) => {
    g.save(); g.translate(x, y); g.rotate((a * Math.PI) / 180); g.globalAlpha = 0.9; g.fillStyle = c.tape; g.fillRect(-26, -7, 52, 14); g.restore();
  });
  // kostka z nopkami
  const cube = [[320, 560], [395, 555], [402, 618], [326, 624]];
  wash(g, scale, cube, c.cube, 0.9, 6, 0); stroke(g, c, cube, 20, true, 1.6);
  [0, 1, 2].forEach((i) => stroke(g, c, circPts(345 + i * 24, 582 + i, 9, 10), 30 + i, true, 1, c.muted));
}

function paperGrain(g, c, w, h, tile) {
  const p = g.createPattern(tile, "repeat"); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = c.grain * 6; g.fillStyle = p; g.fillRect(0, 0, w, h); g.restore();
}

export function mount(stage) {
  const fig = stage.closest("[data-gra]");
  const cv = document.createElement("canvas");
  cv.className = "gra-canvas";
  cv.setAttribute("aria-hidden", "true");
  stage.appendChild(cv);
  const g = cv.getContext("2d");
  const root = document.documentElement;
  const theme = () => root.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  let dpr = 1, bg = null, bgKey = "", raf = 0, last = 0, inView = true;

  const tile = document.createElement("canvas"); tile.width = tile.height = 128;
  { const tg = tile.getContext("2d"), im = tg.createImageData(128, 128); for (let i = 0; i < im.data.length; i += 4) { const v = hash(i * 3 + 11) > 0 ? 255 : 0; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 22 + 20 * Math.abs(hash(i)); } tg.putImageData(im, 0, 0); }

  const s = { mode: "idle", tip: HOME.slice(), target: HOME.slice(), trace: DEMO.map((p) => p.slice()), old: null, mug: M1.slice(), rec: false, play: null, wait: 0, claw: 0.42, hint: "", prog: 1, slide: null, key: null };
  const q = (sel) => fig.querySelector(sel);
  const ui = { hint: q(".gra-hint"), try: q("[data-gra-try]"), exit: q("[data-gra-exit]"), again: q("[data-gra-again]"), steps: [...fig.querySelectorAll("[data-gra-step]")] };
  const txt = (k) => fig.dataset[k] || "";
  const E = Object.freeze({ show: "hShow", miss: "hMiss", watch: "hWatch", newt: "hNew", done: "hDone", key: "hKey" });

  function setHint(k) { if (s.hint === k) return; s.hint = k; if (ui.hint) { ui.hint.textContent = k ? txt(k) : ""; ui.hint.hidden = !k; } }
  function setStep(n) { ui.steps.forEach((el, i) => { if (i + 1 === n) el.setAttribute("aria-current", "step"); else el.removeAttribute("aria-current"); }); }
  function chrome() {
    const on = s.mode !== "idle";
    if (ui.try) ui.try.hidden = on;
    if (ui.exit) ui.exit.hidden = !on;
    if (ui.again) ui.again.hidden = s.mode !== "done";
    fig.classList.toggle("gra-playing", on);
    cv.style.touchAction = on ? "none" : "auto";
    cv.style.pointerEvents = on ? "auto" : "none";
    if (on) { cv.setAttribute("aria-hidden", "false"); cv.setAttribute("role", "application"); cv.setAttribute("aria-label", txt("alt") + " " + txt("hKey")); cv.tabIndex = 0; }
    else { cv.setAttribute("aria-hidden", "true"); cv.removeAttribute("role"); cv.removeAttribute("aria-label"); cv.removeAttribute("tabindex"); }
  }

  // ——— rozmiar i tło ———
  function size() {
    const r = stage.getBoundingClientRect(); if (!r.width) return;
    const coarse = matchMedia("(pointer: coarse)").matches;
    dpr = Math.min(coarse ? 1.5 : 2, window.devicePixelRatio || 1);
    const w = Math.round(r.width * dpr), h = Math.round(w * H / W);
    if (cv.width !== w) { cv.width = w; cv.height = h; bg = null; }
    kick();
  }
  const ro = new ResizeObserver(size); ro.observe(stage);

  function frame() {
    const c = PAL[theme()], sc = cv.width / W;
    const key = theme() + cv.width;
    if (!bg || bgKey !== key) {
      bg = document.createElement("canvas"); bg.width = cv.width; bg.height = cv.height; bgKey = key;
      const bgc = bg.getContext("2d"); drawBg(bgc, c, sc); paperGrain(bgc, c, bg.width, bg.height, tile);
    }
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(bg, 0, 0); g.setTransform(sc, 0, 0, sc, 0, 0);
    const mug = s.mug, show = s.mode === "show";
    // cel (tylko w takcie 1): przerywany pierścień
    if (show) { g.save(); g.strokeStyle = c.accent; g.globalAlpha = 0.55; g.lineWidth = 2; g.setLineDash([7, 9]); g.beginPath(); g.arc(mug[0], mug[1], MR + 16, 0, 6.2832); g.stroke(); g.restore(); }
    // kubek z góry
    wash(g, sc, circPts(mug[0], mug[1], MR + 4, 24), c.mug, c.wash * 1.1, 8, 0);
    stroke(g, c, circPts(mug[0], mug[1], MR, 26), 40, true, 2); stroke(g, c, circPts(mug[0], mug[1], MR - 15, 22), 41, true, 1.3);
    stroke(g, c, [[mug[0] + 62, mug[1] - 18], [mug[0] + 92, mug[1] - 22], [mug[0] + 96, mug[1] + 10], [mug[0] + 66, mug[1] + 18]], 42, false, 2);
    // ślad
    if (s.old) curve(g, s.old, c.muted, 2, 0.5, [3, 7]);
    const tr = s.trace;
    if (tr.length > 1) {
      const dashed = s.mode === "newt" || (s.mode === "watch" && s.old);
      curve(g, tr, c.accent, 3.2, s.play ? 0.28 : 0.95, dashed ? [10, 8] : null);
      if (s.play) curve(g, tr.slice(0, Math.max(2, Math.round(tr.length * s.prog))), c.accent, 3.4, 1, null);
    }
    // ramię
    const p = ik(s.tip), base = [[250, 372], [326, 366], [330, 474], [254, 480]];
    wash(g, sc, base, c.orange, c.wash, 6, 3); stroke(g, c, base, 60, true, 1.8); stroke(g, c, circPts(SH[0] - 10, SH[1], 24, 14), 61, true, 1.3);
    const a1 = bar(SH, p.el, 24), a2 = bar(p.el, p.wr, 20);
    wash(g, sc, a1, c.orange, c.wash, 8, 3); wash(g, sc, a2, c.orange, c.wash, 8, 3);
    stroke(g, c, a1, 62, true, 1.8); stroke(g, c, a2, 63, true, 1.8); hatch(g, a1, c.ink);
    const ang = Math.atan2(p.tip[1] - p.el[1], p.tip[0] - p.el[0]), cl = s.claw;
    [-1, 1].forEach((sd, i) => {
      const a = ang + sd * cl, ux = Math.cos(a), uy = Math.sin(a), ox = Math.cos(ang + Math.PI / 2) * sd * 7, oy = Math.sin(ang + Math.PI / 2) * sd * 7;
      const poly = bar([p.wr[0] + ox, p.wr[1] + oy], [p.wr[0] + ox + ux * 84, p.wr[1] + oy + uy * 84], 6);
      wash(g, sc, poly, c.orange, c.wash, 5, 2); stroke(g, c, poly, 68 + i, true, 1.7); hatch(g, poly, c.ink);
    });
    [SH, p.el, p.wr].forEach((j, i) => { stroke(g, c, circPts(j[0], j[1], i === 2 ? 14 : 18, 14), 65 + i, true, 1.8); g.fillStyle = c.muted; g.globalAlpha = 0.75; g.beginPath(); g.arc(j[0], j[1], 6, 0, 6.2832); g.fill(); g.globalAlpha = 1; });
  }

  // ——— logika ———
  function startShow() {
    s.mode = "show"; s.trace = []; s.old = null; s.rec = false; s.play = null; s.mug = M1.slice(); s.target = HOME.slice(); s.claw = 0.42;
    setStep(1); setHint(E.show); chrome(); cv.focus({ preventScroll: true }); kick();
  }
  function toIdle() {
    s.mode = "idle"; s.trace = DEMO.map((p) => p.slice()); s.old = null; s.rec = false; s.play = null; s.mug = M1.slice(); s.tip = HOME.slice(); s.target = HOME.slice(); s.claw = 0.42;
    setStep(0); setHint(""); chrome(); kick();
  }
  function finishShow() {
    if (!s.rec) return; s.rec = false;
    if (s.trace.length > 3 && dist(s.tip, s.mug) < MR + 20) { s.claw = 0.12; setStep(2); setHint(E.watch); s.wait = 0.7; s.mode = "wait-watch"; }
    else { s.trace = []; s.target = HOME.slice(); setHint(E.miss); }
    kick();
  }
  function startPlay(then) {
    const pts = resample(s.trace, 5), len = (pts.length - 1) * 5;
    s.play = { pts, dur: Math.min(4.5, Math.max(1.8, len / 240)), t: 0, then };
    s.mode = "watch"; s.prog = 0; s.claw = 0.12; kick();
  }
  function retarget() {
    s.mode = "newt"; setStep(3); setHint(E.newt); s.slide = { t: 0, from: s.mug.slice() }; kick();
  }
  function warp() { // ten sam kształt, przesunięty koniec: podobieństwo o środku w początku śladu
    const t = s.trace, S = t[0], Eo = t[t.length - 1], En = [Eo[0] + (M2[0] - M1[0]), Eo[1] + (M2[1] - M1[1])];
    const v = [Eo[0] - S[0], Eo[1] - S[1]], w = [En[0] - S[0], En[1] - S[1]];
    const k = Math.hypot(w[0], w[1]) / (Math.hypot(v[0], v[1]) || 1), r = Math.atan2(w[1], w[0]) - Math.atan2(v[1], v[0]), cs = Math.cos(r) * k, sn = Math.sin(r) * k;
    s.old = t; s.trace = t.map((p) => { const x = p[0] - S[0], y = p[1] - S[1]; return [S[0] + x * cs - y * sn, S[1] + x * sn + y * cs]; });
  }

  function step(dt) {
    let busy = false;
    const m = s.mode;
    if (m === "show") {
      if (s.key) { // klawiatura: kierunek trzymany = ruch celu
        s.target = [Math.max(150, Math.min(1250, s.target[0] + s.key[0] * 420 * dt)), Math.max(130, Math.min(670, s.target[1] + s.key[1] * 420 * dt))];
        if (!s.rec) { s.rec = true; s.trace = [s.tip.slice()]; }
      }
      const k = 1 - Math.exp(-dt * 14); s.tip = [s.tip[0] + (s.target[0] - s.tip[0]) * k, s.tip[1] + (s.target[1] - s.tip[1]) * k];
      const rp = ik(s.tip).tip; s.tip = rp;
      if (s.rec) { const lp = s.trace[s.trace.length - 1]; if (!lp || dist(lp, s.tip) >= 6) s.trace.push(s.tip.slice()); }
      busy = s.rec || dist(s.tip, s.target) > 0.5 || !!s.key;
    } else if (m === "wait-watch") {
      s.wait -= dt; busy = true; if (s.wait <= 0) startPlay("newt");
    } else if (m === "watch") {
      const pl = s.play; pl.t += dt; const u = Math.min(1, pl.t / pl.dur), e = ease(u);
      s.prog = e; const idx = Math.min(pl.pts.length - 1, Math.round(e * (pl.pts.length - 1))); s.tip = pl.pts[idx].slice(); busy = true;
      if (u >= 1) { s.play = null; s.prog = 1; s.wait = 1.0; s.mode = pl.then === "newt" ? "wait-new" : "wait-done"; }
    } else if (m === "wait-new") {
      s.wait -= dt; busy = true; if (s.wait <= 0) retarget();
    } else if (m === "newt") {
      busy = true;
      if (s.slide) {
        const sl = s.slide; sl.t += dt; const e = ease(Math.min(1, sl.t / 0.9)); s.mug = [sl.from[0] + (M2[0] - sl.from[0]) * e, sl.from[1] + (M2[1] - sl.from[1]) * e];
        if (sl.t >= 0.9) { s.slide = null; s.wait = 1.4; s.claw = 0.42; warp(); }
      } else {
        s.wait -= dt; const h = s.trace[0], k = 1 - Math.exp(-dt * 6); s.tip = [s.tip[0] + (h[0] - s.tip[0]) * k, s.tip[1] + (h[1] - s.tip[1]) * k];
        if (s.wait <= 0) startPlay("done");
      }
    } else if (m === "wait-done") {
      s.wait -= dt; busy = true; if (s.wait <= 0) { s.mode = "done"; setHint(E.done); chrome(); busy = false; }
    }
    return busy;
  }
  function loop(ts) {
    raf = 0; if (!inView || document.hidden) { last = 0; return; }
    const dt = last ? Math.min(0.25, (ts - last) / 1000) : 0.016; last = ts;
    const busy = step(dt); frame();
    if (busy) raf = requestAnimationFrame(loop); else last = 0;
  }
  function kick() { if (!raf && inView && !document.hidden) raf = requestAnimationFrame(loop); }

  // ——— wejście ———
  const pos = (e) => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H]; };
  cv.addEventListener("pointerdown", (e) => {
    if (s.mode !== "show") return; cv.setPointerCapture(e.pointerId); e.preventDefault();
    setHint(E.show); s.rec = true; s.trace = [s.tip.slice()]; s.target = pos(e); kick();
  });
  cv.addEventListener("pointermove", (e) => { if (s.mode === "show" && s.rec && !s.key) { s.target = pos(e); kick(); } });
  const up = () => { if (s.mode === "show" && !s.key) finishShow(); };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  const dirs = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  cv.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); toIdle(); (ui.try || cv).focus?.(); return; }
    if (s.mode !== "show") return;
    if (dirs[e.key]) { e.preventDefault(); s.key = dirs[e.key]; setHint(E.key); kick(); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); s.key = null; finishShow(); }
  });
  cv.addEventListener("keyup", (e) => { if (dirs[e.key]) { s.key = null; } });
  cv.addEventListener("blur", () => { s.key = null; kick(); });
  cv.addEventListener("focus", kick);
  ui.try?.addEventListener("click", startShow);
  ui.exit?.addEventListener("click", () => { toIdle(); ui.try?.focus(); });
  ui.again?.addEventListener("click", startShow);
  new MutationObserver(() => { bg = null; kick(); }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => { bg = null; kick(); });
  new IntersectionObserver((en) => { inView = en.some((x) => x.isIntersecting); if (inView) kick(); else { cancelAnimationFrame(raf); raf = 0; last = 0; } }).observe(stage);
  document.addEventListener("visibilitychange", () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; last = 0; } else kick(); });

  size(); chrome(); frame();
  fig.classList.add("gra-ready");
  return { frame, state: s };
}
