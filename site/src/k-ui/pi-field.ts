/**
 * k-ui - Scale-Invariant Orthogonal π Field Engine
 * Fixed 13.5px π glyphs on a 15px grid with constant-area SVG/text rendering.
 *
 * Declarative HTML API (zero per-page JS needed):
 *   <canvas class="k-pi-canvas" data-pi-default="text:KπX-Labs" data-pi-cycle="text:KπX-Labs,shape:pi,shape:africa,shape:europe"></canvas>
 *   <section data-pi-section="shape:africa">...</section>
 *   <a data-pi="auto"><h3>Fluid</h3></a>
 *   <div data-pi="shape:europe">X</div>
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
  vbW: number;
  vbH: number;
  paths: Path2D[];
}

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
  let targetField = new Float32Array(0);
  let curField = new Float32Array(0);
  let tileWeight = new Float32Array(0);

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
        const vbW = vb[2] || 100;
        const vbH = vb[3] || 100;
        const paths: Path2D[] = [];
        svg.querySelectorAll("path").forEach((el) => {
          const d = el.getAttribute("d");
          if (d) paths.push(new Path2D(d));
        });
        const cached: CachedSvg = { vbW, vbH, paths };
        svgCache.set(name, cached);
        return cached;
      })
      .catch(() => null);

    pendingFetches.set(name, p);
    return p;
  }

  function renderMask(spec: ParsedSpec, svgShape: CachedSvg | null): Uint8ClampedArray {
    off.width = COLS;
    off.height = ROWS;
    octx.clearRect(0, 0, COLS, ROWS);
    octx.fillStyle = "#fff";

    // Responsive coverage: slightly wider on narrow mobile screens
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
      const tx = bx + (boxW - drawW) / 2;
      const ty = by + (boxH - drawH) / 2;
      octx.save();
      octx.translate(tx, ty);
      octx.scale(scale, scale);
      for (const p of svgShape.paths) {
        octx.fill(p, "evenodd");
      }
      octx.restore();
    } else if (spec.type === "shape" && spec.value === "pi") {
      const fs = Math.floor(Math.min(boxW, boxH) * 1.02);
      octx.font = `600 ${fs}px "Georgia", "Times New Roman", serif`;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText("π", bx + boxW / 2, by + boxH / 2 + fs * 0.04);
    } else {
      const label = spec.value;
      let fs = Math.max(7, Math.floor(boxH * 0.84));
      octx.font = `700 ${fs}px "Inter", "JetBrains Mono", sans-serif`;
      const measured = octx.measureText(label).width || 1;
      if (measured > boxW * 0.94) {
        fs = Math.max(6, Math.floor(fs * ((boxW * 0.94) / measured)));
        octx.font = `700 ${fs}px "Inter", "JetBrains Mono", sans-serif`;
      }
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText(label, bx + boxW / 2, by + boxH / 2 + 0.5);
    }

    return octx.getImageData(0, 0, COLS, ROWS).data;
  }

  async function rebuildField(snap = false) {
    if (COLS <= 0 || ROWS <= 0) return;
    const total = COLS * ROWS;
    if (targetField.length !== total) {
      targetField = new Float32Array(total);
      curField = new Float32Array(total);
      tileWeight = new Float32Array(total);
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          tileWeight[r * COLS + c] = 0.72 + hash2d(c, r) * 0.30;
        }
      }
    }

    const specSnapshot = currentSpec;
    let svgShape: CachedSvg | null = null;
    if (specSnapshot.type === "shape") {
      svgShape = await loadSvgShape(specSnapshot.value);
      if (specSnapshot !== currentSpec) return; // superseded
    }

    const data = renderMask(specSnapshot, svgShape);
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const idx = r * COLS + c;
        const hit = data[idx * 4 + 3] > 90 && hash2d(c + 13, r + 7) <= 0.93;
        targetField[idx] = hit ? 1 : 0;
        if (snap) curField[idx] = targetField[idx];
      }
    }
    if (reducedMotion) drawFrame();
  }

  function setSpec(spec: ParsedSpec) {
    if (spec.type === currentSpec.type && spec.value === currentSpec.value) return;
    currentSpec = spec;
    void rebuildField(false);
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
    void rebuildField(true);
  }

  function drawFrame() {
    ctx!.clearRect(0, 0, W, H);
    const style = getComputedStyle(html);
    const rgb = style.getPropertyValue("--k-pi-rgb").trim() || "224, 224, 228";
    const baseAlpha = parseFloat(style.getPropertyValue("--k-pi-alpha")) || 0.25;

    ctx!.font = `500 ${fontPx}px "JetBrains Mono", monospace`;
    ctx!.textAlign = "center";
    ctx!.textBaseline = "middle";

    const ox = cellPx * 0.5;
    const oy = cellPx * 0.5;

    for (let r = 0; r < ROWS; r++) {
      const y = r * cellPx + oy;
      for (let c = 0; c < COLS; c++) {
        const idx = r * COLS + c;
        if (!reducedMotion) {
          const t = targetField[idx];
          const speed = t < curField[idx] ? 0.18 : 0.11;
          curField[idx] += (t - curField[idx]) * speed;
        }
        const v = curField[idx];
        if (v > 0.02) {
          const alpha = Math.min(0.65, v * baseAlpha * tileWeight[idx]);
          ctx!.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx!.fillText("π", Math.round(c * cellPx + ox), Math.round(y));
        }
      }
    }
  }

  function loop() {
    drawFrame();
    rafId = requestAnimationFrame(loop);
  }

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

  window.addEventListener("resize", resize);
  resize();
  if (!reducedMotion) {
    rafId = requestAnimationFrame(loop);
  }

  return () => {
    window.removeEventListener("resize", resize);
    if (rafId) cancelAnimationFrame(rafId);
    if (timerId) clearInterval(timerId);
    if (io) io.disconnect();
    listeners.forEach((fn) => fn());
  };
}
