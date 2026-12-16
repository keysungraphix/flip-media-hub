import * as THREE from "three";

/**
 * Card and panel faces are drawn at runtime on 2D canvases: zero texture downloads,
 * crisp at any DPR we allow, and no numbers — the visuals suggest data without
 * inventing statistics.
 */

const LIME = "#DBF95D";
const INK = "#00272B";
const ABYSS = "#001A1C";
const TEAL = "#003A40";

function fontFamily(variable: string, fallback: string) {
  if (typeof document === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return value ? `${value}, ${fallback}` : fallback;
}

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  return { canvas, ctx };
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function toTexture(canvas: HTMLCanvasElement, maxAnisotropy = 4) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function label(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, color = LIME, size = 22) {
  ctx.font = `600 ${size}px ${fontFamily("--font-space-grotesk", "sans-serif")}`;
  ctx.fillStyle = color;
  ctx.letterSpacing = "4px";
  ctx.fillText(text.toUpperCase(), x, y);
  ctx.letterSpacing = "0px";
}

/** The "scroll": an abstract social post entering the engine. */
export function createPostTexture() {
  const W = 640;
  const H = 840;
  const { canvas, ctx } = makeCanvas(W, H);

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0d4248");
  bg.addColorStop(1, ABYSS);
  roundRect(ctx, 0, 0, W, H, 44);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.stroke();

  // header
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.beginPath();
  ctx.arc(76, 82, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  roundRect(ctx, 124, 62, 200, 16, 8);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.25)";
  roundRect(ctx, 124, 90, 130, 12, 6);
  ctx.fill();

  // media block
  const media = ctx.createLinearGradient(46, 140, W - 46, 520);
  media.addColorStop(0, "#14565d");
  media.addColorStop(1, "#06303a");
  roundRect(ctx, 46, 140, W - 92, 390, 28);
  ctx.fillStyle = media;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = "rgba(219,249,93,0.18)";
  ctx.beginPath();
  ctx.arc(420, 300, 150, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.beginPath();
  ctx.moveTo(46, 530);
  ctx.lineTo(260, 330);
  ctx.lineTo(400, 450);
  ctx.lineTo(500, 380);
  ctx.lineTo(W - 46, 530);
  ctx.fill();
  ctx.restore();

  // actions row
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = 5;
  // heart
  ctx.beginPath();
  ctx.moveTo(86, 600);
  ctx.bezierCurveTo(60, 580, 62, 556, 80, 556);
  ctx.bezierCurveTo(90, 556, 86, 566, 86, 566);
  ctx.bezierCurveTo(86, 566, 82, 556, 92, 556);
  ctx.bezierCurveTo(110, 556, 112, 580, 86, 600);
  ctx.stroke();
  // comment
  ctx.beginPath();
  ctx.arc(160, 576, 20, 0, Math.PI * 2);
  ctx.stroke();
  // share
  ctx.beginPath();
  ctx.moveTo(214, 594);
  ctx.lineTo(250, 558);
  ctx.moveTo(228, 556);
  ctx.lineTo(252, 556);
  ctx.lineTo(252, 580);
  ctx.stroke();

  // caption lines
  ctx.fillStyle = "rgba(255,255,255,0.4)";
  roundRect(ctx, 56, 640, 470, 14, 7);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.25)";
  roundRect(ctx, 56, 668, 360, 14, 7);
  ctx.fill();

  // footer label
  label(ctx, "Input · Attention", 56, 742, "rgba(219,249,93,0.85)", 22);
  ctx.font = `700 54px ${fontFamily("--font-syne", "sans-serif")}`;
  ctx.fillStyle = "#ffffff";
  ctx.fillText("Scroll", 56, 800);

  return toTexture(canvas);
}

/** The flipped side: a measurable result card. */
export function createResultTexture() {
  const W = 640;
  const H = 840;
  const { canvas, ctx } = makeCanvas(W, H);

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#08363b");
  bg.addColorStop(1, ABYSS);
  roundRect(ctx, 0, 0, W, H, 44);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(219,249,93,0.65)";
  ctx.stroke();

  label(ctx, "Output · Action", 56, 92, LIME, 22);

  // status pill
  roundRect(ctx, W - 230, 58, 174, 50, 25);
  ctx.fillStyle = LIME;
  ctx.fill();
  ctx.font = `700 22px ${fontFamily("--font-space-grotesk", "sans-serif")}`;
  ctx.fillStyle = ABYSS;
  ctx.fillText("Converted", W - 204, 91);

  // rising area chart (shape only — no figures)
  const chartTop = 170;
  const chartBottom = 560;
  const points = [0.08, 0.12, 0.1, 0.2, 0.26, 0.24, 0.38, 0.5, 0.48, 0.66, 0.8, 0.94];
  const step = (W - 112) / (points.length - 1);
  const area = ctx.createLinearGradient(0, chartTop, 0, chartBottom);
  area.addColorStop(0, "rgba(219,249,93,0.45)");
  area.addColorStop(1, "rgba(219,249,93,0)");
  ctx.beginPath();
  ctx.moveTo(56, chartBottom);
  points.forEach((p, i) => ctx.lineTo(56 + i * step, chartBottom - p * (chartBottom - chartTop)));
  ctx.lineTo(W - 56, chartBottom);
  ctx.closePath();
  ctx.fillStyle = area;
  ctx.fill();

  ctx.beginPath();
  points.forEach((p, i) => {
    const x = 56 + i * step;
    const y = chartBottom - p * (chartBottom - chartTop);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.lineWidth = 7;
  ctx.lineJoin = "round";
  ctx.strokeStyle = LIME;
  ctx.stroke();

  const lastX = W - 56;
  const lastY = chartBottom - points[points.length - 1] * (chartBottom - chartTop);
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(lastX, lastY, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(219,249,93,0.5)";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(lastX, lastY, 28, 0, Math.PI * 2);
  ctx.stroke();

  // baseline
  ctx.strokeStyle = "rgba(255,255,255,0.15)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(56, chartBottom + 1);
  ctx.lineTo(W - 56, chartBottom + 1);
  ctx.stroke();

  // check badge + word
  ctx.fillStyle = LIME;
  ctx.beginPath();
  ctx.arc(92, 690, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = ABYSS;
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(76, 690);
  ctx.lineTo(88, 703);
  ctx.lineTo(110, 677);
  ctx.stroke();

  ctx.font = `700 64px ${fontFamily("--font-syne", "sans-serif")}`;
  ctx.fillStyle = "#ffffff";
  ctx.fillText("Sale", 150, 712);

  label(ctx, "From scrolls to goals", 56, 790, "rgba(255,255,255,0.55)", 20);

  return toTexture(canvas);
}

type PanelKind = "bars" | "line" | "feed" | "funnel" | "ring";

/** Engine layer faces: abstract interface panels. */
export function createPanelTexture(kind: PanelKind, title: string) {
  const W = 512;
  const H = 672;
  const { canvas, ctx } = makeCanvas(W, H);
  ctx.clearRect(0, 0, W, H);

  // header row
  label(ctx, title, 40, 62, "rgba(219,249,93,0.9)", 20);
  ctx.fillStyle = "rgba(255,255,255,0.18)";
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(W - 48 - i * 22, 55, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.fillRect(40, 88, W - 80, 2);

  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (kind === "bars") {
    const values = [0.32, 0.45, 0.4, 0.58, 0.7, 0.86];
    const bw = 44;
    const gap = (W - 80 - values.length * bw) / (values.length - 1);
    values.forEach((v, i) => {
      const h = v * 380;
      const x = 40 + i * (bw + gap);
      const grad = ctx.createLinearGradient(0, 560 - h, 0, 560);
      grad.addColorStop(0, i === values.length - 1 ? LIME : "rgba(219,249,93,0.55)");
      grad.addColorStop(1, "rgba(219,249,93,0.05)");
      roundRect(ctx, x, 560 - h, bw, h, 10);
      ctx.fillStyle = grad;
      ctx.fill();
    });
  } else if (kind === "line") {
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(40, 180 + i * 90);
      ctx.lineTo(W - 40, 180 + i * 90);
      ctx.stroke();
    }
    const pts = [0.2, 0.28, 0.24, 0.42, 0.38, 0.56, 0.62, 0.78];
    ctx.beginPath();
    pts.forEach((p, i) => {
      const x = 40 + (i * (W - 80)) / (pts.length - 1);
      const y = 560 - p * 400;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = LIME;
    ctx.lineWidth = 6;
    ctx.stroke();
  } else if (kind === "feed") {
    for (let i = 0; i < 5; i++) {
      const y = 130 + i * 98;
      roundRect(ctx, 40, y, W - 80, 78, 18);
      ctx.fillStyle = i === 2 ? "rgba(219,249,93,0.16)" : "rgba(255,255,255,0.05)";
      ctx.fill();
      ctx.fillStyle = i === 2 ? LIME : "rgba(255,255,255,0.35)";
      ctx.beginPath();
      ctx.arc(80, y + 39, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      roundRect(ctx, 116, y + 24, 220 - i * 18, 12, 6);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      roundRect(ctx, 116, y + 46, 150, 10, 5);
      ctx.fill();
    }
  } else if (kind === "funnel") {
    const rows = [1, 0.78, 0.58, 0.4, 0.24];
    rows.forEach((w, i) => {
      const width = (W - 80) * w;
      const x = (W - width) / 2;
      roundRect(ctx, x, 140 + i * 92, width, 70, 16);
      ctx.fillStyle = i === rows.length - 1 ? LIME : `rgba(219,249,93,${0.1 + i * 0.1})`;
      ctx.fill();
    });
  } else {
    const cx = W / 2;
    const cy = 360;
    ctx.lineWidth = 28;
    ctx.strokeStyle = "rgba(255,255,255,0.07)";
    ctx.beginPath();
    ctx.arc(cx, cy, 150, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = LIME;
    ctx.beginPath();
    ctx.arc(cx, cy, 150, -Math.PI / 2, Math.PI * 1.15);
    ctx.stroke();
    ctx.lineWidth = 10;
    ctx.strokeStyle = "rgba(219,249,93,0.35)";
    ctx.beginPath();
    ctx.arc(cx, cy, 104, -Math.PI / 2, Math.PI * 0.6);
    ctx.stroke();
    ctx.fillStyle = TEAL;
    ctx.beginPath();
    ctx.arc(cx, cy, 70, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = LIME;
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy + 18);
    ctx.lineTo(cx, cy - 22);
    ctx.lineTo(cx + 22, cy + 18);
    ctx.closePath();
    ctx.fill();
  }

  // footer chips
  ctx.fillStyle = "rgba(255,255,255,0.1)";
  roundRect(ctx, 40, 604, 120, 26, 13);
  ctx.fill();
  roundRect(ctx, 172, 604, 80, 26, 13);
  ctx.fill();
  ctx.fillStyle = INK;

  return toTexture(canvas);
}

export const panelDefinitions: Array<{ kind: PanelKind; title: string }> = [
  { kind: "feed", title: "Attention" },
  { kind: "line", title: "Engagement" },
  { kind: "bars", title: "Leads" },
  { kind: "funnel", title: "Conversion" },
  { kind: "ring", title: "Growth" },
];
