/**
 * pi-ui - M1 Fluid Flow / V2 Coins Degrades: persistent π particle field engine
 * Fixed 13.5px π glyphs on a 15px grid with constant-area SVG/Logo/text rendering.
 * The same π glyphs travel along organic Bezier arcs between motifs (band spatial
 * pairing, soft mitosis / fusion, no fade-out / fade-in blinking).
 * Settled background π are 100% grid-aligned, immutable and uniformly opaque.
 *
 * Declarative HTML API:
 *   <canvas class="k-pi-canvas" data-pi-default="logo:pi-ui" data-pi-cycle="logo:pi-ui,logo:kpihx"></canvas>
 *   <section data-pi-section="shape:africa">...</section>
 *   <div data-pi="auto">...</div>
 *   <div data-pi-logo="sciencurious">...</div>
 */

const FRAME_SELECTOR = ".k-card, .card, .k-btn, .btn-primary, .btn-ghost, [data-pi-frame]";
const FRAME_PAD = 9;
const FRAME_MAX = 24;
const FRAME_EDGE_FADE = 0.35;

let activeController = null;

function parseSpec(raw) {
  const trimmed = (raw || "").trim();
  if (trimmed.startsWith("crown:")) {
    const val = trimmed.slice(6).trim().toLowerCase();
    return { type: "crown", value: val === "pi" ? "pi" : "kpihx" };
  }
  if (trimmed.startsWith("logo:")) {
    return { type: "logo", value: trimmed.slice(5).trim().toLowerCase() };
  }
  if (trimmed.startsWith("shape:")) {
    return { type: "shape", value: trimmed.slice(6).trim().toLowerCase() };
  }
  if (trimmed.startsWith("text:")) {
    return { type: "text", value: trimmed.slice(5).trim() };
  }
  return { type: "text", value: trimmed };
}

function hash2d(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function spatialSort(pts, cellPx) {
  const bandH = cellPx * 3;
  return pts.slice().sort((a, b) => {
    const ba = Math.floor(a.y / bandH);
    const bb = Math.floor(b.y / bandH);
    return ba !== bb ? ba - bb : a.x - b.x;
  });
}

function frameSlots(rect, count, pad = FRAME_PAD) {
  const x0 = rect.left - pad;
  const y0 = rect.top - pad;
  const w = rect.width + pad * 2;
  const h = rect.height + pad * 2;
  const slots = [
    { x: Math.round(x0), y: Math.round(y0), fade: 1 },
    { x: Math.round(x0 + w), y: Math.round(y0), fade: 1 },
    { x: Math.round(x0 + w), y: Math.round(y0 + h), fade: 1 },
    { x: Math.round(x0), y: Math.round(y0 + h), fade: 1 },
  ];
  const rest = Math.max(0, count - 4);
  const perim = 2 * (w + h);
  for (let i = 0; i < rest; i++) {
    const d = ((i + 0.5) / rest) * perim;
    let x;
    let y;
    let u;
    if (d < w) {
      x = x0 + d; y = y0; u = d / w;
    } else if (d < w + h) {
      x = x0 + w; y = y0 + (d - w); u = (d - w) / h;
    } else if (d < 2 * w + h) {
      x = x0 + w - (d - w - h); y = y0 + h; u = (d - w - h) / w;
    } else {
      x = x0; y = y0 + h - (d - 2 * w - h); u = (d - 2 * w - h) / h;
    }
    const edgeDist = 1 - Math.abs(2 * u - 1);
    slots.push({
      x: Math.round(x),
      y: Math.round(y),
      fade: 1 - FRAME_EDGE_FADE * edgeDist,
    });
  }
  return slots;
}

/** Programmatically morph the active background π-field to any spec (e.g. "logo:pi-ui"). */
export function setPiSpec(raw) {
  if (!activeController) return;
  activeController.programmaticLock = true;
  activeController.setSpec(parseSpec(raw));
}

/** Release a programmatic lock and resume the autonomous logo cycle. */
export function resumePiField() {
  if (!activeController) return;
  activeController.programmaticLock = false;
}

export function initPiField(options) {
  const {
    canvas,
    shapesBaseUrl = "/shapes",
    logosBaseUrl = "logos",
    cellPx = 15,
    fontPx = 13.5,
    coverageW = 0.85,
    coverageH = 0.76,
    cycleMs = 8000,
    crownStyle = canvas.dataset.piCrownStyle === "B" ? "B" : "A",
  } = options;

  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const off = document.createElement("canvas");
  const octx = off.getContext("2d", { willReadFrequently: true });
  if (!octx) return () => {};

  const html = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const svgCache = new Map();
  const pendingFetches = new Map();
  const logoCache = new Map();
  const pendingLogos = new Map();

  let W = 0;
  let H = 0;
  let COLS = 0;
  let ROWS = 0;
  let particles = [];
  let morphStart = 0;
  let morphDur = 1350;
  let crownSettleAt = 0;
  let crownOverlay = null;
  let activeFrame = null;
  let destroyed = false;
  let hoverEl = null;
  let focusEl = null;
  let programmaticLock = false;

  const defaultAttr = canvas.dataset.piDefault || "logo:pi-ui";
  const cycleAttr = canvas.dataset.piCycle || "";
  const cycleList = cycleAttr
    ? cycleAttr.split(",").map((s) => parseSpec(s)).filter((s) => s.value)
    : [];

  let currentSpec = parseSpec(defaultAttr);
  let seqIdx = 0;
  let rafId = 0;
  let timerId = 0;
  const isLocked = () => Boolean(hoverEl || focusEl || programmaticLock);

  async function loadSvgShape(name) {
    if (svgCache.has(name)) return svgCache.get(name);
    if (pendingFetches.has(name)) return pendingFetches.get(name);
    const p = fetch(`${shapesBaseUrl}/${name}.svg`)
      .then((r) => (r.ok ? r.text() : null))
      .then((xml) => {
        if (!xml) return null;
        const svg = new DOMParser().parseFromString(xml, "image/svg+xml").querySelector("svg");
        if (!svg) return null;
        const vb = (svg.getAttribute("viewBox") || "0 0 100 100")
          .trim()
          .split(/[\s,]+/)
          .map(Number);
        const paths = [];
        svg.querySelectorAll("path").forEach((el) => {
          const d = el.getAttribute("d");
          if (d) paths.push(new Path2D(d));
        });
        const cached = {
          vbX: vb[0] || 0,
          vbY: vb[1] || 0,
          vbW: vb[2] || 100,
          vbH: vb[3] || 100,
          paths,
        };
        svgCache.set(name, cached);
        return cached;
      })
      .catch(() => null);
    pendingFetches.set(name, p);
    return p;
  }

  // Rasterize an adaptive 2-token SVG logo into a white alpha mask for π-mosaic sampling.
  async function loadLogoImage(name) {
    if (logoCache.has(name)) return logoCache.get(name);
    if (pendingLogos.has(name)) return pendingLogos.get(name);
    const p = fetch(`${logosBaseUrl}/${name}.svg`)
      .then((r) => (r.ok ? r.text() : null))
      .then(async (xml) => {
        if (!xml) return null;
        let clean = xml.replace(/<style[\s\S]*?<\/style>/gi, "");
        clean = clean.replace(/var\([^)]+\)/g, "#ffffff");
        clean = clean.replace(/currentColor/gi, "#ffffff");
        // Thicken fine strokes so π-mosaic contours stay bold at grid resolution.
        clean = clean.replace(/stroke-width=["']([0-9.]+)["']/g, (_, w) =>
          `stroke-width="${Math.max(3.1, parseFloat(w) * 1.35).toFixed(2)}"`
        );
        const vbMatch = clean.match(/viewBox=["']([^"']+)["']/i);
        const vb = vbMatch ? vbMatch[1].trim().split(/[\s,]+/).map(Number) : [0, 0, 64, 64];
        const blob = new Blob([clean], { type: "image/svg+xml;charset=utf-8" });
        const blobUrl = URL.createObjectURL(blob);
        const img = await new Promise((resolve) => {
          const im = new Image();
          im.onload = () => { URL.revokeObjectURL(blobUrl); resolve(im); };
          im.onerror = () => { URL.revokeObjectURL(blobUrl); resolve(null); };
          im.src = blobUrl;
        });
        const entry = img ? { img, vbW: vb[2] || 64, vbH: vb[3] || 64 } : null;
        logoCache.set(name, entry);
        return entry;
      })
      .catch(() => null);
    pendingLogos.set(name, p);
    return p;
  }

  function renderMask(spec, svgShape, logoImage) {
    const mctx = octx;
    off.width = COLS;
    off.height = ROWS;
    mctx.clearRect(0, 0, COLS, ROWS);
    mctx.fillStyle = "#fff";

    const effW = W < 680 ? Math.min(0.92, coverageW + 0.06) : coverageW;
    const effH = W < 680 ? Math.min(0.60, coverageH) : coverageH;
    const boxW = Math.max(12, Math.floor(COLS * effW));
    const boxH = Math.max(10, Math.floor(ROWS * effH));
    const bx = Math.floor((COLS - boxW) * 0.5);
    const by = Math.floor((ROWS - boxH) * 0.48);

    if (spec.type === "crown") {
      const variant = spec.value;
      const bw = Math.floor(COLS * 0.76);
      const bh = Math.floor(ROWS * 0.80);
      const ox = Math.floor((COLS - bw) * 0.5);
      const oy = Math.floor((ROWS - bh) * 0.47);
      const axN = variant === "kpihx" ? 204 / 600 : 155 / 600;
      const ayN = variant === "kpihx" ? 52 / 330 : 46 / 330;
      const awN = variant === "kpihx" ? 192 / 600 : 290 / 600;
      const ahN = variant === "kpihx" ? 86 / 330 : 90 / 330;

      mctx.save();
      mctx.translate(ox, oy);
      mctx.scale(bw / 64, bh / 34);
      mctx.strokeStyle = "#fff";
      mctx.lineCap = "round";
      mctx.lineJoin = "round";
      if (variant === "kpihx") {
        mctx.lineWidth = 3.6;
        mctx.beginPath();
        mctx.moveTo(7, 3); mctx.lineTo(7, 31);
        mctx.moveTo(19, 3); mctx.lineTo(8, 17); mctx.lineTo(20, 31);
        mctx.stroke();
        mctx.lineWidth = 3.2;
        mctx.beginPath();
        mctx.moveTo(22, 17); mctx.lineTo(42, 17);
        mctx.moveTo(26, 17); mctx.lineTo(26, 31);
        mctx.moveTo(38, 17); mctx.lineTo(38, 31);
        mctx.stroke();
        mctx.lineWidth = 3.6;
        mctx.beginPath();
        mctx.moveTo(45, 3); mctx.lineTo(59, 31);
        mctx.moveTo(59, 3); mctx.lineTo(45, 31);
        mctx.stroke();
      } else {
        mctx.lineWidth = 4.2;
        mctx.beginPath();
        mctx.moveTo(14, 16); mctx.lineTo(50, 16);
        mctx.moveTo(20, 16); mctx.lineTo(20, 31);
        mctx.moveTo(44, 16); mctx.lineTo(44, 31);
        mctx.stroke();
      }
      mctx.restore();

      const ax = ox + bw * axN;
      const ay = oy + bh * ayN;
      const aw = bw * awN;
      const ah = bh * ahN;
      if (crownStyle === "B") {
        let fs = Math.max(2, Math.floor(Math.min(ah * 0.82, aw * 0.14)));
        mctx.font = `700 ${fs}px "Inter", sans-serif`;
        const tw = mctx.measureText("KπX-Labs").width || 1;
        if (tw > aw * 0.96) {
          fs = Math.max(2, Math.floor(fs * ((aw * 0.96) / tw)));
          mctx.font = `700 ${fs}px "Inter", sans-serif`;
        }
        mctx.textAlign = "center";
        mctx.textBaseline = "middle";
        mctx.fillText("KπX-Labs", ax + aw / 2, ay + ah / 2);
      }
      crownOverlay = {
        x: ax * cellPx,
        y: ay * cellPx,
        w: aw * cellPx,
        h: ah * cellPx,
        fontPx: Math.max(10, Math.round(Math.min(ah * cellPx * 0.34, aw * cellPx * 0.14))),
      };
    } else if (spec.type === "logo" && logoImage) {
      const scale = Math.min(boxW / logoImage.vbW, boxH / logoImage.vbH);
      const dw = logoImage.vbW * scale;
      const dh = logoImage.vbH * scale;
      mctx.imageSmoothingEnabled = true;
      mctx.drawImage(logoImage.img, bx + (boxW - dw) / 2, by + (boxH - dh) / 2, dw, dh);
    } else if (spec.type === "shape" && svgShape && svgShape.paths.length > 0) {
      const scale = Math.min(boxW / svgShape.vbW, boxH / svgShape.vbH);
      const drawW = svgShape.vbW * scale;
      const drawH = svgShape.vbH * scale;
      mctx.save();
      mctx.translate(bx + (boxW - drawW) / 2 - svgShape.vbX * scale, by + (boxH - drawH) / 2 - svgShape.vbY * scale);
      mctx.scale(scale, scale);
      for (const p of svgShape.paths) {
        mctx.fill(p, "evenodd");
      }
      mctx.restore();
    } else if (spec.type === "shape" && spec.value === "pi") {
      const fs = Math.floor(Math.min(boxW, boxH) * 1.02);
      mctx.font = `600 ${fs}px "Georgia", "Times New Roman", serif`;
      mctx.textAlign = "center";
      mctx.textBaseline = "middle";
      mctx.fillText("π", bx + boxW / 2, by + boxH / 2 + fs * 0.04);
    } else {
      const label = spec.value;
      let fs = Math.max(7, Math.floor(boxH * 0.84));
      mctx.font = `700 ${fs}px "Inter", "JetBrains Mono", sans-serif`;
      const measured = mctx.measureText(label).width || 1;
      if (measured > boxW * 0.94) {
        fs = Math.max(6, Math.floor(fs * ((boxW * 0.94) / measured)));
        mctx.font = `700 ${fs}px "Inter", "JetBrains Mono", sans-serif`;
      }
      mctx.textAlign = "center";
      mctx.textBaseline = "middle";
      mctx.fillText(label, bx + boxW / 2, by + boxH / 2 + 0.5);
    }

    return mctx.getImageData(0, 0, COLS, ROWS).data;
  }

  function samplePoints(spec, svgShape, logoImage) {
    const data = renderMask(spec, svgShape, logoImage);
    const ox = cellPx * 0.5;
    const oy = cellPx * 0.5;
    const pts = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const idx = r * COLS + c;
        if (data[idx * 4 + 3] > 90 && hash2d(c + 13, r + 7) <= 0.93) {
          pts.push({ x: Math.round(c * cellPx + ox), y: Math.round(r * cellPx + oy) });
        }
      }
    }
    return pts;
  }

  function makeParticle(sx, sy, tx, ty, sa, ta, curl, delay, role) {
    return {
      sx, sy, tx, ty,
      x: sx, y: sy,
      sa, ta, alpha: sa,
      curl, delay, role,
      detached: false,
      returning: false,
      fx: tx, fy: ty,
      ffade: 1,
      fsx: sx, fsy: sy,
      ft: 0,
    };
  }

  async function morphTo(spec) {
    if (COLS <= 0 || ROWS <= 0) return;
    const specSnapshot = spec;
    let svgShape = null;
    let logoImage = null;
    if (specSnapshot.type === "shape") {
      svgShape = await loadSvgShape(specSnapshot.value);
      if (destroyed || specSnapshot !== currentSpec) return;
    } else if (specSnapshot.type === "logo") {
      logoImage = await loadLogoImage(specSnapshot.value);
      if (destroyed || specSnapshot !== currentSpec) return;
    }
    if (destroyed) return;

    const targets = spatialSort(samplePoints(specSnapshot, svgShape, logoImage), cellPx);
    const now = performance.now();
    const alive = particles.filter((p) => p.role !== "retire");

    if (alive.length === 0 || reducedMotion) {
      particles = targets.map((t) => makeParticle(t.x, t.y, t.x, t.y, 1, 1, 0, 0, "keep"));
      morphStart = now;
      morphDur = 1350;
      crownSettleAt = spec.type === "crown" && crownStyle === "A" ? (reducedMotion ? 0 : now + 600) : 0;
      if (reducedMotion) drawFrame(0);
      return;
    }

    const sources = spatialSort(
      alive.map((p) => ({ x: p.x, y: p.y, alpha: p.alpha })),
      cellPx
    );
    const N = sources.length;
    const M = targets.length;
    if (M === 0) return;

    const next = [];
    for (let i = 0; i < M; i++) {
      const t = targets[i];
      const sIdx = Math.min(N - 1, Math.floor((i * N) / M));
      const s = sources[sIdx];
      const dist = Math.hypot(t.x - s.x, t.y - s.y);
      const curl = (i % 2 === 0 ? 1 : -1) * Math.min(72, dist * 0.22);
      const delay = Math.min(260, (dist / Math.max(W, 1)) * 240 + (i % 7) * 14);
      next.push(makeParticle(s.x, s.y, t.x, t.y, s.alpha, 1, curl, delay, "keep"));
    }

    if (N > M) {
      const step = N / (N - M);
      for (let k = 0; k < N - M; k++) {
        const sIdx = Math.min(N - 1, Math.floor(k * step));
        const s = sources[sIdx];
        const t = targets[Math.min(M - 1, Math.floor((sIdx * M) / N))];
        next.push(makeParticle(
          s.x, s.y, t.x, t.y,
          s.alpha, 0,
          (k % 2 === 0 ? 1 : -1) * 32,
          (k % 9) * 18,
          "retire"
        ));
      }
    }

    particles = next;
    morphStart = now;
    morphDur = 1350;
    crownSettleAt = spec.type === "crown" && crownStyle === "A" ? now + morphDur + 260 : 0;
    if (activeFrame) attachFrame(activeFrame);
  }

  function setSpec(spec) {
    if (spec.type === currentSpec.type && spec.value === currentSpec.value) return;
    currentSpec = spec;
    void morphTo(spec);
  }

  function attachFrame(el) {
    if (reducedMotion || !el.isConnected) return;
    const rect = el.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    activeFrame = el;

    const keep = particles.filter((p) => p.role !== "retire");
    if (keep.length === 0) return;
    const rcx = rect.left + rect.width / 2;
    const rcy = rect.top + rect.height / 2;
    const count = Math.min(
      FRAME_MAX,
      Math.max(22, Math.floor((rect.width + rect.height) / 18)),
      Math.floor(keep.length * 0.28)
    );
    if (count < 1) return;

    const angleOf = (x, y) => Math.atan2(y - rcy, x - rcx);
    const chosen = keep
      .slice()
      .sort((a, b) => Math.hypot(a.tx - rcx, a.ty - rcy) - Math.hypot(b.tx - rcx, b.ty - rcy))
      .slice(0, count)
      .sort((a, b) => angleOf(a.x, a.y) - angleOf(b.x, b.y));
    const slots = frameSlots(rect, chosen.length)
      .sort((a, b) => angleOf(a.y, a.x) - angleOf(b.y, b.x));

    chosen.forEach((p, idx) => {
      p.detached = true;
      p.returning = false;
      p.fsx = p.x;
      p.fsy = p.y;
      p.fx = slots[idx].x;
      p.fy = slots[idx].y;
      p.ffade = slots[idx].fade;
      p.ft = 0;
    });
  }

  function releaseFrame() {
    activeFrame = null;
    for (const p of particles) {
      if (p.detached) {
        p.detached = false;
        p.returning = true;
        p.fsx = p.x;
        p.fsy = p.y;
        p.ft = 0;
      }
    }
  }

  function drawFrame(now) {
    ctx.clearRect(0, 0, W, H);
    const style = getComputedStyle(html);
    const rgb = style.getPropertyValue("--k-pi-rgb").trim() || "224, 224, 228";
    const baseAlpha = Math.min(0.65, parseFloat(style.getPropertyValue("--k-pi-alpha")) || 0.25);
    const dark = html.dataset.theme !== "light";

    ctx.font = `500 ${fontPx}px "JetBrains Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      let bx;
      let by;

      if (reducedMotion) {
        bx = p.tx;
        by = p.ty;
        p.alpha = p.ta;
      } else {
        const rawT = Math.max(0, Math.min(1, (now - morphStart - p.delay) / morphDur));
        const t = easeInOutCubic(rawT);
        if (rawT < 1) {
          const mx = (p.sx + p.tx) / 2;
          const my = (p.sy + p.ty) / 2;
          const dx = p.tx - p.sx;
          const dy = p.ty - p.sy;
          const len = Math.hypot(dx, dy) || 1;
          const cpx = mx + (-dy / len) * p.curl;
          const cpy = my + (dx / len) * p.curl;
          const inv = 1 - t;
          bx = inv * inv * p.sx + 2 * inv * t * cpx + t * t * p.tx;
          by = inv * inv * p.sy + 2 * inv * t * cpy + t * t * p.ty;
          p.alpha = p.sa + (p.ta - p.sa) * t;
        } else {
          bx = p.tx;
          by = p.ty;
          p.alpha = p.ta;
        }
      }

      if (p.detached && activeFrame) {
        p.ft = Math.min(1, (p.ft || 0) + 0.055);
        const et = easeInOutCubic(p.ft);
        p.x = p.fsx + (p.fx - p.fsx) * et;
        p.y = p.fsy + (p.fy - p.fsy) * et;
        const a = baseAlpha * (1 + (p.ffade - 1) * et);
        ctx.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
        ctx.fillText("π", Math.round(p.x), Math.round(p.y));
        continue;
      } else if (p.returning) {
        p.ft = Math.min(1, (p.ft || 0) + 0.05);
        const et = easeInOutCubic(p.ft);
        p.x = p.fsx + (bx - p.fsx) * et;
        p.y = p.fsy + (by - p.fsy) * et;
        if (p.ft >= 1) p.returning = false;
      } else {
        p.x = bx;
        p.y = by;
      }

      if (p.alpha <= 0.01) continue;
      const a = baseAlpha * p.alpha;
      ctx.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
      ctx.fillText("π", Math.round(p.x), Math.round(p.y));
    }

    if (crownStyle === "A" && currentSpec.type === "crown" && crownOverlay && crownSettleAt > 0) {
      const raw = Math.max(0, Math.min(1, (now - crownSettleAt) / 620));
      if (raw > 0) {
        const a = easeInOutCubic(raw);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.font = `600 ${crownOverlay.fontPx}px "Inter", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = style.getPropertyValue("--k-text-primary").trim() || "#ffffff";
        ctx.shadowColor = dark ? "rgba(0,0,0,0.65)" : "rgba(244,249,252,0.85)";
        ctx.shadowBlur = 8;
        ctx.fillText("KπX-Labs", crownOverlay.x + crownOverlay.w / 2, crownOverlay.y + crownOverlay.h / 2);
        ctx.restore();
      }
    }
  }

  function loop(now) {
    if (destroyed) return;
    drawFrame(now);
    rafId = requestAnimationFrame(loop);
  }

  const frameTarget = (node) =>
    node instanceof Element ? node.closest(FRAME_SELECTOR) : null;

  const onPointerOver = (e) => {
    if (reducedMotion) return;
    const el = frameTarget(e.target);
    if (el) {
      if (el !== activeFrame) attachFrame(el);
    } else if (activeFrame) {
      releaseFrame();
    }
  };
  const onPointerOut = (e) => {
    if (reducedMotion || !activeFrame) return;
    const next = e.relatedTarget;
    if (next && activeFrame.contains(next)) return;
    releaseFrame();
  };
  const onFocusIn = (e) => {
    if (reducedMotion) return;
    const el = frameTarget(e.target);
    if (el) attachFrame(el);
  };
  const onFocusOut = (e) => {
    if (reducedMotion || !activeFrame) return;
    const next = e.relatedTarget;
    if (next && activeFrame.contains(next)) return;
    releaseFrame();
  };
  const onWindowLeave = () => releaseFrame();

  // Delegated declarative morph targets (works for dynamically mounted studio tabs)
  const morphTarget = (node) =>
    node instanceof Element ? node.closest("[data-pi-logo], [data-pi]") : null;
  const specOf = (el) => {
    if (el.dataset.piLogo) return parseSpec("logo:" + el.dataset.piLogo);
    const attr = el.dataset.pi || "auto";
    if (attr === "auto") {
      const heading = el.querySelector("h1,h2,h3,h4")?.textContent || el.textContent || "";
      const word = heading.trim().split(/\s+/)[0] || "π";
      return { type: "text", value: word };
    }
    return parseSpec(attr);
  };
  const onMorphOver = (e) => {
    if (reducedMotion || hoverEl) return;
    const el = morphTarget(e.target);
    if (!el) return;
    hoverEl = el;
    setSpec(specOf(el));
  };
  const onMorphOut = (e) => {
    if (!hoverEl) return;
    const next = e.relatedTarget;
    if (next instanceof Node && hoverEl.contains(next)) return;
    hoverEl = null;
  };
  const onMorphFocusIn = (e) => {
    if (reducedMotion) return;
    const el = morphTarget(e.target);
    if (!el) return;
    focusEl = el;
    setSpec(specOf(el));
  };
  const onMorphFocusOut = (e) => {
    if (!focusEl) return;
    const next = e.relatedTarget;
    if (next instanceof Node && focusEl.contains(next)) return;
    focusEl = null;
  };

  document.addEventListener("mouseover", onPointerOver, { passive: true });
  document.addEventListener("mouseout", onPointerOut, { passive: true });
  document.addEventListener("focusin", onFocusIn, { passive: true });
  document.addEventListener("focusout", onFocusOut, { passive: true });
  document.addEventListener("mouseover", onMorphOver, { passive: true });
  document.addEventListener("mouseout", onMorphOut, { passive: true });
  document.addEventListener("focusin", onMorphFocusIn, { passive: true });
  document.addEventListener("focusout", onMorphFocusOut, { passive: true });
  window.addEventListener("mouseleave", onWindowLeave);

  let io = null;
  const sections = Array.from(document.querySelectorAll("[data-pi-section]"));
  if (sections.length > 0 && "IntersectionObserver" in window) {
    io = new IntersectionObserver(
      (entries) => {
        if (isLocked()) return;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            const raw = entry.target.dataset.piSection;
            if (raw) setSpec(parseSpec(raw));
          }
        }
      },
      { threshold: [0.45] }
    );
    sections.forEach((s) => io.observe(s));
  }

  if (!reducedMotion && cycleList.length > 1) {
    timerId = window.setInterval(() => {
      if (isLocked()) return;
      seqIdx = (seqIdx + 1) % cycleList.length;
      setSpec(cycleList[seqIdx]);
    }, cycleMs);
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    COLS = Math.ceil(W / cellPx);
    ROWS = Math.ceil(H / cellPx);
    void morphTo(currentSpec);
  }

  activeController = {
    setSpec,
    get programmaticLock() { return programmaticLock; },
    set programmaticLock(v) { programmaticLock = v; },
  };

  window.addEventListener("resize", resize);
  resize();
  if (!reducedMotion) {
    rafId = requestAnimationFrame(loop);
  }

  return () => {
    destroyed = true;
    activeController = null;
    window.removeEventListener("resize", resize);
    window.removeEventListener("mouseleave", onWindowLeave);
    document.removeEventListener("mouseover", onPointerOver);
    document.removeEventListener("mouseout", onPointerOut);
    document.removeEventListener("focusin", onFocusIn);
    document.removeEventListener("focusout", onFocusOut);
    document.removeEventListener("mouseover", onMorphOver);
    document.removeEventListener("mouseout", onMorphOut);
    document.removeEventListener("focusin", onMorphFocusIn);
    document.removeEventListener("focusout", onMorphFocusOut);
    if (rafId) cancelAnimationFrame(rafId);
    if (timerId) clearInterval(timerId);
    if (io) io.disconnect();
  };
}
