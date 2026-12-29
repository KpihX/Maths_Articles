/**
 * k-ui - M1 Flux Fluide: persistent π particle field engine
 * Fixed 13.5px π glyphs on a 15px grid with constant-area SVG/text rendering.
 * The same π glyphs travel along organic Bézier arcs between motifs (band spatial
 * pairing, soft mitosis / fusion, no fade-out / fade-in blinking).
 *
 * Declarative HTML API (zero per-page JS needed):
 *   <canvas class="k-pi-canvas" data-pi-default="text:KπX-Labs" data-pi-cycle="text:KπX-Labs,shape:pi,shape:africa,shape:europe"></canvas>
 *   <section data-pi-section="shape:africa">...</section>
 *   <a data-pi="auto"><h3>Fluid</h3></a>
 *   <div data-pi="shape:europe">X</div>
 *
 * Discreet background framing on hover / keyboard focus of:
 *   .k-card, .card, .k-btn, .btn-primary, .btn-ghost, [data-pi-frame]
 * Framing π stay on the same background canvas with --k-pi-rgb / --k-pi-alpha.
 */

export interface PiFieldOptions {
  canvas: HTMLCanvasElement;
  shapesBaseUrl?: string;
  cellPx?: number;
  fontPx?: number;
  coverageW?: number;
  coverageH?: number;
  cycleMs?: number;
}

interface ParsedSpec {
  type: "text" | "shape";
  value: string;
}

interface CachedSvg {
  vbX: number;
  vbY: number;
  vbW: number;
  vbH: number;
  paths: Path2D[];
}

interface SamplePoint {
  x: number;
  y: number;
  w: number;
}

interface SourcePoint {
  x: number;
  y: number;
  alpha: number;
  weight: number;
}

interface Particle {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  x: number;
  y: number;
  sa: number;
  ta: number;
  alpha: number;
  curl: number;
  delay: number;
  phase: number;
  weight: number;
  role: "keep" | "retire";
  detached: boolean;
  returning: boolean;
  fx: number;
  fy: number;
  fsx: number;
  fsy: number;
  ft: number;
}

const FRAME_SELECTOR = ".k-card, .card, .k-btn, .btn-primary, .btn-ghost, [data-pi-frame]";
const MOUSE_RADIUS = 120;
const MOUSE_PULL = 7.5;
const FRAME_PAD = 9;
const FRAME_MAX = 24;

function parseSpec(raw: string): ParsedSpec {
  const trimmed = raw.trim();
  if (trimmed.startsWith("shape:")) {
    return { type: "shape", value: trimmed.slice(6).trim().toLowerCase() };
  }
  if (trimmed.startsWith("text:")) {
    return { type: "text", value: trimmed.slice(5).trim() };
  }
  return { type: "text", value: trimmed };
}

function hash2d(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function spatialSort<T extends { x: number; y: number }>(pts: T[], cellPx: number): T[] {
  // Band-quantized spatial sort so paired particles travel along short coherent lanes.
  const bandH = cellPx * 3;
  return pts.slice().sort((a, b) => {
    const ba = Math.floor(a.y / bandH);
    const bb = Math.floor(b.y / bandH);
    return ba !== bb ? ba - bb : a.x - b.x;
  });
}

function perimeterPoints(rect: DOMRect, count: number, pad = FRAME_PAD): Array<{ x: number; y: number }> {
  const x0 = rect.left - pad;
  const y0 = rect.top - pad;
  const w = rect.width + pad * 2;
  const h = rect.height + pad * 2;
  const perim = 2 * (w + h);
  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < count; i++) {
    const d = (i / count) * perim;
    if (d < w) pts.push({ x: x0 + d, y: y0 });
    else if (d < w + h) pts.push({ x: x0 + w, y: y0 + (d - w) });
    else if (d < 2 * w + h) pts.push({ x: x0 + w - (d - w - h), y: y0 + h });
    else pts.push({ x: x0, y: y0 + h - (d - 2 * w - h) });
  }
  return pts;
}

export function initPiField(options: PiFieldOptions): () => void {
  const {
    canvas,
    shapesBaseUrl = "/shapes",
    cellPx = 15,
    fontPx = 13.5,
    coverageW = 0.85,
    coverageH = 0.76,
    cycleMs = 8000,
  } = options;

  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const off = document.createElement("canvas");
  const octx = off.getContext("2d", { willReadFrequently: true });
  if (!octx) return () => {};

  const html = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const svgCache = new Map<string, CachedSvg>();
  const pendingFetches = new Map<string, Promise<CachedSvg | null>>();

  let W = 0;
  let H = 0;
  let COLS = 0;
  let ROWS = 0;
  let particles: Particle[] = [];
  let morphStart = 0;
  let morphDur = 1350;
  let mouseX = -9999;
  let mouseY = -9999;
  let activeFrame: HTMLElement | null = null;
  let destroyed = false;

  const defaultAttr = canvas.dataset.piDefault || "text:KπX-Labs";
  const cycleAttr = canvas.dataset.piCycle || "";
  const cycleList = cycleAttr
    ? cycleAttr.split(",").map((s) => parseSpec(s)).filter((s) => s.value)
    : [];

  let currentSpec: ParsedSpec = parseSpec(defaultAttr);
  let hoverLocked = false;
  let seqIdx = 0;
  let rafId = 0;
  let timerId = 0;

  async function loadSvgShape(name: string): Promise<CachedSvg | null> {
    if (svgCache.has(name)) return svgCache.get(name)!;
    if (pendingFetches.has(name)) return pendingFetches.get(name)!;

    const p = fetch(`${shapesBaseUrl}/${name}.svg`)
      .then((r) => (r.ok ? r.text() : null))
      .then((xml) => {
        if (!xml) return null;
        const doc = new DOMParser().parseFromString(xml, "image/svg+xml");
        const svg = doc.querySelector("svg");
        if (!svg) return null;
        const vb = (svg.getAttribute("viewBox") || "0 0 100 100")
          .trim()
          .split(/[\s,]+/)
          .map(Number);
        const paths: Path2D[] = [];
        svg.querySelectorAll("path").forEach((el) => {
          const d = el.getAttribute("d");
          if (d) paths.push(new Path2D(d));
        });
        const cached: CachedSvg = {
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

  function renderMask(spec: ParsedSpec, svgShape: CachedSvg | null): Uint8ClampedArray {
    const mctx = octx!;
    off.width = COLS;
    off.height = ROWS;
    mctx.clearRect(0, 0, COLS, ROWS);
    mctx.fillStyle = "#fff";

    // Responsive coverage: slightly wider on narrow mobile screens.
    const effW = W < 680 ? Math.min(0.92, coverageW + 0.06) : coverageW;
    const effH = W < 680 ? Math.min(0.60, coverageH) : coverageH;
    const boxW = Math.max(12, Math.floor(COLS * effW));
    const boxH = Math.max(10, Math.floor(ROWS * effH));
    const bx = Math.floor((COLS - boxW) * 0.5);
    const by = Math.floor((ROWS - boxH) * 0.48);

    if (spec.type === "shape" && svgShape && svgShape.paths.length > 0) {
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

  function samplePoints(spec: ParsedSpec, svgShape: CachedSvg | null): SamplePoint[] {
    const data = renderMask(spec, svgShape);
    const ox = cellPx * 0.5;
    const oy = cellPx * 0.5;
    const pts: SamplePoint[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const idx = r * COLS + c;
        if (data[idx * 4 + 3] > 90 && hash2d(c + 13, r + 7) <= 0.93) {
          pts.push({
            x: c * cellPx + ox,
            y: r * cellPx + oy,
            w: 0.72 + hash2d(c, r) * 0.30,
          });
        }
      }
    }
    return pts;
  }

  function makeParticle(
    sx: number,
    sy: number,
    tx: number,
    ty: number,
    sa: number,
    ta: number,
    curl: number,
    delay: number,
    phase: number,
    weight: number,
    role: "keep" | "retire"
  ): Particle {
    return {
      sx, sy, tx, ty,
      x: sx, y: sy,
      sa, ta, alpha: sa,
      curl, delay, phase, weight, role,
      detached: false,
      returning: false,
      fx: tx, fy: ty,
      fsx: sx, fsy: sy,
      ft: 0,
    };
  }

  async function morphTo(spec: ParsedSpec) {
    if (COLS <= 0 || ROWS <= 0) return;
    const specSnapshot = spec;
    let svgShape: CachedSvg | null = null;
    if (specSnapshot.type === "shape") {
      svgShape = await loadSvgShape(specSnapshot.value);
      if (destroyed || specSnapshot !== currentSpec) return; // superseded
    }
    if (destroyed) return;

    const targets = spatialSort(samplePoints(specSnapshot, svgShape), cellPx);
    const now = performance.now();
    const alive = particles.filter((p) => p.role !== "retire");

    if (alive.length === 0 || reducedMotion) {
      // First paint (or static reduced-motion frame): place directly on the motif.
      particles = targets.map((t, i) =>
        makeParticle(
          t.x, t.y, t.x, t.y,
          reducedMotion ? t.w : 0,
          t.w,
          0,
          reducedMotion ? 0 : (i / Math.max(1, targets.length)) * 220,
          (i * 0.37) % (Math.PI * 2),
          t.w,
          "keep"
        )
      );
      morphStart = now;
      morphDur = 900;
      if (reducedMotion) drawFrame(0);
      return;
    }

    const sources = spatialSort(
      alive.map((p): SourcePoint => ({ x: p.x, y: p.y, alpha: p.alpha, weight: p.weight })),
      cellPx
    );
    const N = sources.length;
    const M = targets.length;
    if (M === 0) return;

    const next: Particle[] = [];
    for (let i = 0; i < M; i++) {
      const t = targets[i];
      // Proportional pairing: soft mitosis when M > N, every π keeps traveling.
      const sIdx = Math.min(N - 1, Math.floor((i * N) / M));
      const s = sources[sIdx];
      const dist = Math.hypot(t.x - s.x, t.y - s.y);
      const curl = ((i % 2 === 0 ? 1 : -1) * Math.min(72, dist * 0.22));
      const delay = Math.min(260, (dist / Math.max(W, 1)) * 240 + (i % 7) * 14);
      next.push(makeParticle(
        s.x, s.y, t.x, t.y,
        s.alpha, t.w,
        curl,
        delay,
        (i * 0.41) % (Math.PI * 2),
        t.w,
        "keep"
      ));
    }

    // Soft fusion when N > M: surplus π converge into a nearby target and dissolve gently.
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
          k * 0.5,
          s.weight,
          "retire"
        ));
      }
    }

    particles = next;
    morphStart = now;
    morphDur = 1350;
    if (activeFrame) attachFrame(activeFrame);
  }

  function setSpec(spec: ParsedSpec) {
    if (spec.type === currentSpec.type && spec.value === currentSpec.value) return;
    currentSpec = spec;
    void morphTo(spec);
  }

  function attachFrame(el: HTMLElement) {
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

    const angleOf = (x: number, y: number) => Math.atan2(y - rcy, x - rcx);
    const chosen = keep
      .slice()
      .sort((a, b) => Math.hypot(a.tx - rcx, a.ty - rcy) - Math.hypot(b.tx - rcx, b.ty - rcy))
      .slice(0, count)
      .sort((a, b) => angleOf(a.x, a.y) - angleOf(b.x, b.y));
    const slots = perimeterPoints(rect, chosen.length)
      .sort((a, b) => angleOf(a.y, a.x) - angleOf(b.y, b.x));

    chosen.forEach((p, idx) => {
      p.detached = true;
      p.returning = false;
      p.fsx = p.x;
      p.fsy = p.y;
      p.fx = slots[idx].x;
      p.fy = slots[idx].y;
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

  function drawFrame(now: number) {
    ctx!.clearRect(0, 0, W, H);
    const style = getComputedStyle(html);
    const rgb = style.getPropertyValue("--k-pi-rgb").trim() || "224, 224, 228";
    const baseAlpha = parseFloat(style.getPropertyValue("--k-pi-alpha")) || 0.25;

    ctx!.font = `500 ${fontPx}px "JetBrains Mono", monospace`;
    ctx!.textAlign = "center";
    ctx!.textBaseline = "middle";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      let bx: number;
      let by: number;
      let rawT = 1;

      if (reducedMotion) {
        bx = p.tx;
        by = p.ty;
        p.alpha = p.ta;
      } else {
        rawT = Math.max(0, Math.min(1, (now - morphStart - p.delay) / morphDur));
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
        // Strictly background color and opacity: no accent, no foreground highlight.
        const a = Math.min(0.65, baseAlpha * p.weight * (0.88 + 0.12 * et));
        ctx!.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
        ctx!.fillText("π", p.x, p.y);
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
      let drawX = p.x;
      let drawY = p.y;
      // Light mouse magnetism on stabilized background particles.
      if (!p.detached && !p.returning && rawT >= 1 && mouseX > -1000) {
        const mdx = mouseX - p.x;
        const mdy = mouseY - p.y;
        const md = Math.hypot(mdx, mdy);
        if (md > 1 && md < MOUSE_RADIUS) {
          const pull = (1 - md / MOUSE_RADIUS) * MOUSE_PULL;
          drawX += (mdx / md) * pull;
          drawY += (mdy / md) * pull;
        }
      }
      const breath = reducedMotion || rawT < 1 ? 1 : 0.86 + 0.14 * Math.sin(now * 0.0016 + p.phase);
      const a = Math.min(0.65, p.alpha * baseAlpha * p.weight * breath);
      ctx!.fillStyle = `rgba(${rgb}, ${a.toFixed(3)})`;
      ctx!.fillText("π", drawX, drawY);
    }
  }

  function loop(now: number) {
    if (destroyed) return;
    drawFrame(now);
    rafId = requestAnimationFrame(loop);
  }

  const frameTarget = (node: EventTarget | null): HTMLElement | null =>
    node instanceof Element ? node.closest<HTMLElement>(FRAME_SELECTOR) : null;

  const onPointerOver = (e: MouseEvent) => {
    if (reducedMotion) return;
    const el = frameTarget(e.target);
    if (el) {
      if (el !== activeFrame) attachFrame(el);
    } else if (activeFrame) {
      releaseFrame();
    }
  };
  const onPointerOut = (e: MouseEvent) => {
    if (reducedMotion || !activeFrame) return;
    const next = e.relatedTarget as Node | null;
    if (next && activeFrame.contains(next)) return;
    releaseFrame();
  };
  const onFocusIn = (e: FocusEvent) => {
    if (reducedMotion) return;
    const el = frameTarget(e.target);
    if (el) attachFrame(el);
  };
  const onFocusOut = (e: FocusEvent) => {
    if (reducedMotion || !activeFrame) return;
    const next = e.relatedTarget as Node | null;
    if (next && activeFrame.contains(next)) return;
    releaseFrame();
  };
  const onMouseMove = (e: MouseEvent) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  };
  const onWindowLeave = () => {
    mouseX = -9999;
    mouseY = -9999;
    releaseFrame();
  };

  document.addEventListener("mouseover", onPointerOver, { passive: true });
  document.addEventListener("mouseout", onPointerOut, { passive: true });
  document.addEventListener("focusin", onFocusIn, { passive: true });
  document.addEventListener("focusout", onFocusOut, { passive: true });
  window.addEventListener("mousemove", onMouseMove, { passive: true });
  window.addEventListener("mouseleave", onWindowLeave);

  // Declarative hover/focus wiring for [data-pi]
  const boundElements = Array.from(document.querySelectorAll<HTMLElement>("[data-pi]"));
  const listeners: Array<() => void> = [];

  for (const el of boundElements) {
    const attr = el.dataset.pi || "auto";
    const resolve = (): ParsedSpec => {
      if (attr === "auto") {
        const heading = el.querySelector("h1,h2,h3,h4")?.textContent || el.textContent || "";
        const word = heading.trim().split(/\s+/)[0] || "π";
        return { type: "text", value: word };
      }
      return parseSpec(attr);
    };
    const onEnter = () => {
      hoverLocked = true;
      setSpec(resolve());
    };
    const onLeave = () => {
      hoverLocked = false;
    };
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("focusin", onEnter);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("focusout", onLeave);
    listeners.push(() => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("focusin", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("focusout", onLeave);
    });
  }

  // Declarative scroll-section wiring for [data-pi-section]
  let io: IntersectionObserver | null = null;
  const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-pi-section]"));
  if (sections.length > 0 && "IntersectionObserver" in window) {
    io = new IntersectionObserver(
      (entries) => {
        if (hoverLocked) return;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            const raw = (entry.target as HTMLElement).dataset.piSection;
            if (raw) setSpec(parseSpec(raw));
          }
        }
      },
      { threshold: [0.45] }
    );
    sections.forEach((s) => io!.observe(s));
  }

  // Autonomous idle cycle
  if (!reducedMotion && cycleList.length > 1) {
    timerId = window.setInterval(() => {
      if (hoverLocked) return;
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
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    COLS = Math.ceil(W / cellPx);
    ROWS = Math.ceil(H / cellPx);
    void morphTo(currentSpec);
  }

  window.addEventListener("resize", resize);
  resize();
  if (!reducedMotion) {
    rafId = requestAnimationFrame(loop);
  }

  return () => {
    destroyed = true;
    window.removeEventListener("resize", resize);
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseleave", onWindowLeave);
    document.removeEventListener("mouseover", onPointerOver);
    document.removeEventListener("mouseout", onPointerOut);
    document.removeEventListener("focusin", onFocusIn);
    document.removeEventListener("focusout", onFocusOut);
    if (rafId) cancelAnimationFrame(rafId);
    if (timerId) clearInterval(timerId);
    if (io) io.disconnect();
    listeners.forEach((fn) => fn());
  };
}
