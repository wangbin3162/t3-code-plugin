/**
 * 输入框上方的像素宠物引擎（纯 TypeScript，无 React 依赖）。
 * 忠实移植自 agy-plugin/core/runtime/85-pixel-pets.js。
 */

export const PIXEL_PET_GRID_W = 24;
export const PIXEL_PET_GRID_H = 22;
export const PIXEL_PET_PX = 3;
export const PIXEL_PET_CANVAS_W = PIXEL_PET_GRID_W * PIXEL_PET_PX;
export const PIXEL_PET_CANVAS_H = PIXEL_PET_GRID_H * PIXEL_PET_PX;
export const PIXEL_PET_ART_OX = 4;
export const PIXEL_PET_ART_OY = 11;
export const PIXEL_PET_STAGE_W = PIXEL_PET_CANVAS_W * 2 + 4;
export const PIXEL_PET_STAGE_H = PIXEL_PET_CANVAS_H;
export const PIXEL_PET_STAGE_SHIFT_X = 28;
export const PIXEL_PET_SLOT_W = PIXEL_PET_CANVAS_W + 4;
export const PIXEL_PET_STACK_STEP = 26;
export const PIXEL_PET_STACK_TOL_X = 30;
export const PIXEL_PET_STACK_TOL_Y = 22;

const TICK_MS = 100;
const OCCLUSION_MS = 200;
const BLINK_MS = 130;
const PET_HOLD_MS = 360;
const DRAG_THRESHOLD = 5;
const GRAVITY = 0.44;
const AIR_DRAG = 0.988;
const BOUNCE = 0.36;
const MAX_BOUNCES = 2;
const AWAY_MS = 2600;
const POKE_WINDOW_MS = 4500;
const GAZE_THROTTLE_MS = 80;
const REDUCED_MOTION_CACHE_MS = 4000;

export type PixelPetId = "clawd" | "cat";

export type PixelPetPose =
  | "idle"
  | "glance"
  | "happy"
  | "pet"
  | "feed"
  | "jiggle"
  | "tilt"
  | "wow"
  | "sulk"
  | "dangle"
  | "land"
  | "walk";

export type PixelPetGlyphType =
  | "heart"
  | "spark"
  | "note"
  | "q"
  | "bang"
  | "vein"
  | "donut"
  | "coffee";

interface PixelPetPalette {
  readonly b: string;
  readonly s: string;
  readonly h: string;
  readonly o: string;
  readonly r: string;
}

interface PixelPetArt {
  readonly kind: PixelPetId;
  readonly body: { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
  readonly eyes: { readonly xs: readonly number[]; readonly y: number };
  readonly mouth: { readonly x: number; readonly y: number };
  readonly legs: { readonly xs: readonly number[]; readonly y: number; readonly h: number };
  readonly claws: { readonly xs: readonly number[]; readonly y: number } | null;
  readonly ears: { readonly xs: readonly number[]; readonly y: number } | null;
  readonly tail: { readonly x: number; readonly y: number } | null;
}

export interface PixelPetSpec {
  readonly id: PixelPetId;
  readonly name: string;
  readonly phase: number;
  readonly palette: PixelPetPalette;
  readonly art: PixelPetArt;
  readonly rows: readonly string[];
}

interface PixelPetGlyphDef {
  readonly rows: readonly string[];
  readonly scale: number;
  readonly palette: Readonly<Record<string, string>>;
}

interface PixelPetExprDef {
  readonly eyes: "open" | "look" | "happy" | "wide" | "half" | "closed" | "angry";
  readonly mouth: "flat" | "smile" | "open";
  readonly blush?: boolean;
}

interface PixelPetSymbol {
  readonly type: PixelPetGlyphType;
  readonly at: number;
  readonly until: number;
  readonly x?: number;
  readonly y?: number;
}

interface PixelPetParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  readonly gravity: number;
  readonly size: number;
  readonly color: string;
  readonly at: number;
  readonly until: number;
}

interface PixelPetDragState {
  readonly pointerId: number;
  readonly downX: number;
  readonly downY: number;
  lastX: number;
  lastY: number;
  lastT: number;
  readonly baseX: number;
  readonly baseY: number;
  readonly wasReturning: boolean;
  moved: boolean;
}

interface PixelPetState {
  readonly spec: PixelPetSpec;
  readonly index: number;
  readonly el: HTMLDivElement;
  readonly canvas: HTMLCanvasElement;
  readonly ctx: CanvasRenderingContext2D | null;
  dpr: number;
  nextBlink: number;
  blinkUntil: number;
  nextGlance: number;
  pokes: number;
  lastPokeAt: number;
  mode: PixelPetPose;
  modeUntil: number;
  mirror: boolean;
  lookX: number;
  lookY: number;
  gazeUntil: number;
  hover: boolean;
  rot: number;
  dragRot: number;
  offsetX: number;
  offsetY: number;
  vx: number;
  vy: number;
  floorY: number;
  bounces: number;
  anchored: boolean;
  flying: boolean;
  returning: boolean;
  awayUntil: number;
  airPose: PixelPetPose | null;
  dragging: boolean;
  drag: PixelPetDragState | null;
  holdTimer: number | null;
  petting: boolean;
  lastHeartAt: number;
  suppressClickUntil: number;
  squashAt: number;
  squashMs: number;
  squashAmp: number;
  symbol: PixelPetSymbol | null;
  particles: PixelPetParticle[];
  lastBumpAt: number;
  stackedOn: PixelPetId | null;
  snapTargetId: PixelPetId | null;
}

interface PoseGeometry {
  body: { x: number; y: number; w: number; h: number };
  shadowRow: { x: number; y: number; w: number } | null;
  eyeDx: number;
  eyeDy: number;
  mouthDy: number;
  legMode: "stand" | "crouch" | "tuck" | "walk" | "dangle" | "flail" | "none";
  clawMode: "stub" | "up" | "front";
  pawMode: "none" | "up";
  earDy: number;
  tailSway: number;
}

interface FrameHandle {
  readonly raf: boolean;
  readonly id: number;
}

export interface PixelPetAnchorRect {
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly left: number;
  readonly width: number;
  readonly height: number;
}

export interface PixelPetsPosition {
  readonly visible: boolean;
  readonly left: number;
  readonly top: number;
}

export type PixelPetsMode = "both" | "clawd" | "cat";

export type PixelPetMood = "idle" | "working" | "waiting";

export type PixelPetReaction = "done" | "error";

export interface PixelPetsControllerOptions {
  /** 要展示的宠物组合，默认双宠 */
  readonly pets?: PixelPetsMode;
  /** 可选额外遮挡检查，返回 true 时平滑隐藏舞台 */
  readonly isOccluded?: () => boolean;
}

export interface PixelPetsController {
  setAnchorRect(rect: PixelPetAnchorRect | null): void;
  setHidden(hidden: boolean): void;
  setMood(mood: PixelPetMood): void;
  react(kind: PixelPetReaction): void;
  dispose(): void;
}

const HEART_ROWS = Object.freeze([".rr.rr.", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."]);

export const PIXEL_PET_SPECS: readonly PixelPetSpec[] = Object.freeze([
  Object.freeze({
    id: "clawd",
    name: "小钳",
    phase: 0.35,
    palette: Object.freeze({
      b: "#d97757",
      s: "#b65f45",
      h: "#f0b79e",
      o: "#141413",
      r: "#ff5d8f",
    }),
    art: Object.freeze({
      kind: "clawd",
      body: Object.freeze({ x: 2, y: 0, w: 12, h: 8 }),
      eyes: Object.freeze({ xs: Object.freeze([4, 11]), y: 2 }),
      mouth: Object.freeze({ x: 7, y: 5 }),
      legs: Object.freeze({ xs: Object.freeze([3, 5, 10, 12]), y: 8, h: 2 }),
      claws: Object.freeze({ xs: Object.freeze([0, 14]), y: 5 }),
      ears: null,
      tail: null,
    }),
    rows: Object.freeze([
      "................",
      "..bbbbbbbbbbbb..",
      "..bbobbbbbobbb..",
      "..bbobbbbbobbb..",
      "..bbbbbbbbbbbb..",
      "bbbbbbbssbbbbbbb",
      "bbbbbbbbbbbbbbbb",
      "..bbbbbbbbbbbb..",
      "...b.b....b.b...",
      "...b.b....b.b...",
    ]),
  }),
  Object.freeze({
    id: "cat",
    name: "紫团",
    phase: 2.1,
    palette: Object.freeze({
      b: "#947fd6",
      s: "#735fbd",
      h: "#cabaff",
      o: "#141413",
      r: "#ff5d8f",
    }),
    art: Object.freeze({
      kind: "cat",
      body: Object.freeze({ x: 2, y: 1, w: 12, h: 7 }),
      eyes: Object.freeze({ xs: Object.freeze([4, 11]), y: 3 }),
      mouth: Object.freeze({ x: 7, y: 5 }),
      legs: Object.freeze({ xs: Object.freeze([3, 5, 10, 12]), y: 8, h: 2 }),
      claws: null,
      ears: Object.freeze({ xs: Object.freeze([2, 13]), y: 0 }),
      tail: Object.freeze({ x: 15, y: 3 }),
    }),
    rows: Object.freeze([
      "..b..........b..",
      "..bbbbbbbbbbbb..",
      "..bbbbbbbbbbbb..",
      "..bbobbbbbobbb.s",
      "..bbobbbbbobbb.b",
      "..bbbbbssbbbbb.b",
      "..bbbbbbbbbbbbbb",
      "..bbbbbbbbbbbb..",
      "...b.b....b.b...",
      "...b.b....b.b...",
    ]),
  }),
]);

/** 互动小图标（行数据 + 调色板） */
export const PIXEL_PET_GLYPHS: Readonly<Record<PixelPetGlyphType, PixelPetGlyphDef>> =
  Object.freeze({
    heart: Object.freeze({
      rows: HEART_ROWS,
      scale: 2,
      palette: Object.freeze({ r: "#ff5d8f" }),
    }),
    spark: Object.freeze({
      rows: Object.freeze(["..y..", "y.y.y", "..y.."]),
      scale: 2,
      palette: Object.freeze({ y: "#f0b429" }),
    }),
    note: Object.freeze({
      rows: Object.freeze(["..kk", "..k.", ".kk.", "kk.."]),
      scale: 2,
      palette: Object.freeze({ k: "#4a453f" }),
    }),
    q: Object.freeze({
      rows: Object.freeze([".oo.", "o..o", ".oo.", "..o."]),
      scale: 2,
      palette: Object.freeze({ o: "#4a453f" }),
    }),
    bang: Object.freeze({
      rows: Object.freeze(["o", "o", "o", ".", "o"]),
      scale: 2,
      palette: Object.freeze({ o: "#d64545" }),
    }),
    vein: Object.freeze({
      rows: Object.freeze(["r.r.r", ".rrr.", "..r..", ".rrr.", "r.r.r"]),
      scale: 2,
      palette: Object.freeze({ r: "#d64545" }),
    }),
    donut: Object.freeze({
      rows: Object.freeze([".ppp.", "pww.p", "p..pp", "p..pp", ".ppp."]),
      scale: 2,
      palette: Object.freeze({ p: "#c98b5e", w: "#f6e0c8" }),
    }),
    coffee: Object.freeze({
      rows: Object.freeze([".s.s.", ".mmm.", ".www.", ".www.", "..w.."]),
      scale: 2,
      palette: Object.freeze({ s: "#b9b3ab", m: "#8a5a3b", w: "#f3ede6" }),
    }),
  });

export const PIXEL_PET_EXPR: Readonly<Record<PixelPetPose, PixelPetExprDef>> = Object.freeze({
  idle: Object.freeze({ eyes: "open", mouth: "flat" }),
  glance: Object.freeze({ eyes: "look", mouth: "flat" }),
  happy: Object.freeze({ eyes: "happy", mouth: "smile", blush: true }),
  pet: Object.freeze({ eyes: "happy", mouth: "smile", blush: true }),
  feed: Object.freeze({ eyes: "happy", mouth: "open", blush: true }),
  jiggle: Object.freeze({ eyes: "happy", mouth: "smile" }),
  tilt: Object.freeze({ eyes: "half", mouth: "flat" }),
  wow: Object.freeze({ eyes: "wide", mouth: "open" }),
  sulk: Object.freeze({ eyes: "angry", mouth: "flat" }),
  dangle: Object.freeze({ eyes: "wide", mouth: "open" }),
  land: Object.freeze({ eyes: "half", mouth: "flat" }),
  walk: Object.freeze({ eyes: "open", mouth: "flat" }),
});

/**
 * 宠物舞台与 T3 / Base UI 浮层重叠时让位。
 * 只针对对话框、弹窗、向上展开的菜单/选择器等需要抢占点击的浮层。
 */
const OVERLAY_SELECTOR = [
  '[role="dialog"]',
  '[role="alertdialog"]',
  '[aria-modal="true"]',
  '[data-slot="popover-popup"]',
  '[data-slot="menu-popup"]',
  '[data-slot="select-popup"]',
  '[data-slot="combobox-popup"]',
  '[data-slot="autocomplete-popup"]',
  '[data-slot="command-dialog-popup"]',
  '[data-slot="command-overlay-popup"]',
  '[data-slot="dialog-panel"]',
  '[data-slot="dialog-backdrop"]',
  '[data-slot="alert-dialog-popup"]',
  '[data-slot="alert-dialog-backdrop"]',
  '[data-slot="sheet-popup"]',
  '[data-slot="sheet-backdrop"]',
  "[data-radix-popper-content-wrapper]",
  "[data-base-ui-portal]",
].join(",");

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

function parsePx(value: string): number {
  const n = Number.parseFloat(value);
  return Number.isFinite(n) ? n : 0;
}

export function computePixelPetsPosition(
  composerRect: PixelPetAnchorRect | null,
  viewport: { readonly width: number; readonly height: number },
  stageSize: { readonly width: number; readonly height: number } = {
    width: PIXEL_PET_STAGE_W,
    height: PIXEL_PET_STAGE_H,
  },
): PixelPetsPosition {
  const vw = viewport.width;
  const vh = viewport.height;
  const sw = stageSize.width || PIXEL_PET_STAGE_W;
  const sh = stageSize.height || PIXEL_PET_STAGE_H;
  if (!composerRect || vw <= 0 || vh <= 0 || composerRect.width <= 0 || composerRect.height <= 0) {
    return { visible: false, left: 0, top: 0 };
  }
  const margin = 8;
  const maxLeft = Math.max(margin, vw - sw - margin);
  const maxTop = Math.max(margin, vh - sh - margin);
  const left = clamp(composerRect.right - sw - 12 + PIXEL_PET_STAGE_SHIFT_X, margin, maxLeft);
  const top = clamp(composerRect.top - sh + 6, margin, maxTop);
  return {
    visible: true,
    left: Math.round(left),
    top: Math.round(top),
  };
}

const randomBuffer = new Uint32Array(1);
let randomSeed = 0x9e3779b9;

function nowMs(): number {
  return Math.max(1, performance.now());
}

function nextRandom(): number {
  if (typeof globalThis.crypto?.getRandomValues === "function") {
    globalThis.crypto.getRandomValues(randomBuffer);
    return (randomBuffer[0] ?? 0) / 0x1_0000_0000;
  }
  randomSeed ^= randomSeed << 13;
  randomSeed ^= randomSeed >>> 17;
  randomSeed ^= randomSeed << 5;
  return (randomSeed >>> 0) / 0x1_0000_0000;
}

function requestFrame(fn: (time: number) => void): FrameHandle {
  if (typeof window.requestAnimationFrame === "function") {
    return { raf: true, id: window.requestAnimationFrame(fn) };
  }
  return { raf: false, id: window.setTimeout(() => fn(nowMs()), 16) };
}

function cancelFrame(handle: FrameHandle): void {
  if (handle.raf && typeof window.cancelAnimationFrame === "function") {
    window.cancelAnimationFrame(handle.id);
  } else {
    window.clearTimeout(handle.id);
  }
}

function fillGrid(
  ctx: CanvasRenderingContext2D,
  color: string,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  ctx.fillStyle = color;
  ctx.fillRect(
    (PIXEL_PET_ART_OX + x) * PIXEL_PET_PX,
    (PIXEL_PET_ART_OY + y) * PIXEL_PET_PX,
    w * PIXEL_PET_PX,
    h * PIXEL_PET_PX,
  );
}

function drawGlyph(
  ctx: CanvasRenderingContext2D,
  def: PixelPetGlyphDef,
  x: number,
  y: number,
  alpha: number,
  scale: number,
): void {
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  const isDarkTheme =
    typeof document !== "undefined" && document.documentElement.classList.contains("dark");
  for (let r = 0; r < def.rows.length; r += 1) {
    const row = def.rows[r];
    if (!row) continue;
    for (let c = 0; c < row.length; c += 1) {
      const ch = row[c];
      if (!ch || ch === ".") continue;
      const rawColor = def.palette[ch];
      if (!rawColor) continue;
      ctx.fillStyle = isDarkTheme && rawColor === "#4a453f" ? "#e5e0d8" : rawColor;
      ctx.fillRect(x + c * scale, y + r * scale, scale, scale);
    }
  }
  ctx.restore();
}

function resolvePose(pet: PixelPetState, now: number): PixelPetPose {
  if (pet.dragging) return "dangle";
  if (pet.flying) return pet.airPose ?? "dangle";
  if (pet.returning) return "walk";
  if (pet.petting) return "pet";
  if (pet.mode !== "idle" && (!pet.modeUntil || now < pet.modeUntil)) return pet.mode;
  return "idle";
}

function poseGeometry(spec: PixelPetSpec, pose: PixelPetPose, now: number): PoseGeometry {
  const a = spec.art;
  const geo: PoseGeometry = {
    body: { x: a.body.x, y: a.body.y, w: a.body.w, h: a.body.h },
    shadowRow: null,
    eyeDx: 0,
    eyeDy: 0,
    mouthDy: 0,
    legMode: "stand",
    clawMode: "stub",
    pawMode: "none",
    earDy: 0,
    tailSway: 0,
  };
  const toggle = Math.floor(now / 130) % 2;

  if (pose === "happy" || pose === "pet" || pose === "feed") {
    if (toggle) {
      geo.body = { x: 1, y: 3, w: 14, h: 6 };
      geo.shadowRow = { x: 2, y: 2, w: 12 };
      geo.eyeDy = 3;
      geo.mouthDy = 3;
      geo.legMode = "crouch";
      geo.earDy = 0;
    }
    geo.clawMode = "up";
    geo.pawMode = "up";
  } else if (pose === "jiggle") {
    geo.legMode = "flail";
    geo.clawMode = "up";
    geo.pawMode = "up";
    geo.earDy = toggle ? 1 : 0;
  } else if (pose === "tilt") {
    geo.body = { x: a.body.x + 1, y: a.body.y, w: a.body.w - 1, h: a.body.h };
    geo.eyeDx = -1;
    geo.clawMode = "front";
    geo.tailSway = 1;
  } else if (pose === "wow") {
    geo.body = { x: a.body.x, y: a.body.y - 1, w: a.body.w, h: a.body.h + 1 };
    geo.eyeDy = -1;
    geo.mouthDy = -1;
    geo.clawMode = "up";
    geo.pawMode = "up";
  } else if (pose === "sulk") {
    geo.body = { x: a.body.x + 1, y: a.body.y, w: a.body.w - 1, h: a.body.h };
    geo.eyeDx = -1;
    geo.legMode = "tuck";
    geo.clawMode = "front";
    geo.earDy = 1;
  } else if (pose === "dangle") {
    geo.legMode = "dangle";
    geo.clawMode = "up";
    geo.pawMode = "up";
    geo.earDy = -1;
  } else if (pose === "walk") {
    geo.legMode = "walk";
  } else if (pose === "land") {
    geo.body = { x: a.body.x, y: 8, w: a.body.w, h: 2 };
    geo.eyeDy = 8;
    geo.mouthDy = 8;
    geo.legMode = "none";
    geo.earDy = 7;
  } else if (pose === "glance") {
    geo.tailSway = 1;
  }
  return geo;
}

function drawCatEars(
  ctx: CanvasRenderingContext2D,
  spec: PixelPetSpec,
  geo: PoseGeometry,
  palette: PixelPetPalette,
): void {
  if (!spec.art.ears) return;
  const top = geo.body.y - 1 + geo.earDy;
  const xs = spec.art.ears.xs;
  for (let i = 0; i < xs.length; i += 1) {
    const x = xs[i];
    if (x === undefined) continue;
    const dir = i === 0 ? 1 : -1;
    fillGrid(ctx, palette.b, x, top, 1, 1);
    fillGrid(ctx, palette.b, x + (dir > 0 ? 0 : -1), top + 1, 2, 1);
  }
}

function drawCatTail(
  ctx: CanvasRenderingContext2D,
  spec: PixelPetSpec,
  geo: PoseGeometry,
  palette: PixelPetPalette,
): void {
  if (!spec.art.tail) return;
  const x = spec.art.tail.x;
  const swayX = geo.tailSway ? 1 : 0;
  const y = geo.body.y + 2;
  fillGrid(ctx, palette.s, x + swayX, y, 1, 1);
  fillGrid(ctx, palette.b, x, y + 1, 1, 2);
  fillGrid(ctx, palette.b, x - 1, y + 3, 2, 1);
}

function drawClaws(
  ctx: CanvasRenderingContext2D,
  spec: PixelPetSpec,
  geo: PoseGeometry,
  palette: PixelPetPalette,
): void {
  if (spec.art.claws) {
    const y = geo.clawMode === "up" ? 1 : geo.clawMode === "front" ? 6 : 5;
    for (const x of spec.art.claws.xs) {
      fillGrid(ctx, palette.b, x, y, 2, 2);
      fillGrid(ctx, palette.s, x, y + 1, 1, 1);
    }
    return;
  }
  if (geo.pawMode !== "none") {
    const y = geo.body.y + 2;
    fillGrid(ctx, palette.b, 0, y, 1, 2);
    fillGrid(ctx, palette.b, 15, y, 1, 2);
    fillGrid(ctx, palette.s, 0, y + 1, 1, 1);
    fillGrid(ctx, palette.s, 15, y + 1, 1, 1);
  }
}

function drawLegs(
  ctx: CanvasRenderingContext2D,
  spec: PixelPetSpec,
  geo: PoseGeometry,
  now: number,
  palette: PixelPetPalette,
): void {
  const legs = spec.art.legs;
  const seconds = now / 1000;
  const walking = geo.legMode === "walk";
  for (let i = 0; i < legs.xs.length; i += 1) {
    const baseX = legs.xs[i];
    if (baseX === undefined) continue;
    let x = baseX;
    let y = legs.y;
    let h = legs.h;
    if (geo.legMode === "none") continue;
    if (geo.legMode === "crouch" || geo.legMode === "tuck") {
      y = 9;
      h = 1;
    } else if (walking) {
      const up = Math.floor(seconds * 8 + i) % 2 === 0;
      y = up ? 9 : 8;
      h = up ? 1 : 2;
    } else if (geo.legMode === "dangle") {
      x = baseX + Math.round(Math.sin(seconds * 7 + i * 1.6) * 1.2);
      y = 8;
      h = 3;
    } else if (geo.legMode === "flail") {
      x = baseX + (i === 0 ? -1 : i === 3 ? 1 : 0);
      y = 8 + (i % 2);
      h = 2;
    }
    fillGrid(ctx, palette.b, x, y, 1, h);
    if (h > 1) fillGrid(ctx, palette.s, x, y + h - 1, 1, 1);
  }
}

function drawEyes(
  ctx: CanvasRenderingContext2D,
  spec: PixelPetSpec,
  pet: PixelPetState,
  expr: PixelPetExprDef,
  geo: PoseGeometry,
  now: number,
): void {
  const p = spec.palette;
  const blink = now < pet.blinkUntil && expr.eyes !== "happy";
  const lookActive = now < pet.gazeUntil;
  const lookX = lookActive ? pet.lookX : 0;
  const lookY = lookActive ? pet.lookY : 0;
  const mode = blink ? "closed" : expr.eyes;
  const eyeY = spec.art.eyes.y + geo.eyeDy;
  const xs = spec.art.eyes.xs;

  for (let i = 0; i < xs.length; i += 1) {
    const baseX = xs[i];
    if (baseX === undefined) continue;
    const x = baseX + geo.eyeDx;
    if (mode === "happy") {
      fillGrid(ctx, p.o, x - 1, eyeY, 1, 1);
      fillGrid(ctx, p.o, x + 2, eyeY, 1, 1);
      fillGrid(ctx, p.o, x, eyeY + 1, 2, 1);
    } else if (mode === "wide") {
      fillGrid(ctx, p.o, x, eyeY, 2, 2);
    } else if (mode === "half" || mode === "closed") {
      fillGrid(ctx, p.o, x, eyeY + 1, 2, 1);
    } else if (mode === "angry") {
      fillGrid(ctx, p.o, x, eyeY + 1, 2, 1);
      fillGrid(ctx, p.o, x + (i === 0 ? 1 : 0), eyeY, 1, 1);
    } else {
      const px = x + Math.max(-1, Math.min(1, lookX));
      const py = eyeY + (lookY > 0 ? 1 : 0);
      fillGrid(ctx, p.o, px, py, 1, lookY ? 1 : 2);
    }
  }

  if (expr.blush) {
    ctx.save();
    ctx.globalAlpha = 0.55;
    fillGrid(ctx, p.h || "#ffb3c7", 2, eyeY + 2, 2, 1);
    fillGrid(ctx, p.h || "#ffb3c7", 12, eyeY + 2, 2, 1);
    ctx.restore();
  }
}

function drawMouth(
  ctx: CanvasRenderingContext2D,
  spec: PixelPetSpec,
  geo: PoseGeometry,
  expr: PixelPetExprDef,
  palette: PixelPetPalette,
): void {
  const x = spec.art.mouth.x;
  const y = spec.art.mouth.y + geo.mouthDy;
  if (expr.mouth === "smile") {
    fillGrid(ctx, palette.s, x - 1, y, 1, 1);
    fillGrid(ctx, palette.s, x + 2, y, 1, 1);
    fillGrid(ctx, palette.s, x, y + 1, 2, 1);
  } else if (expr.mouth === "open") {
    fillGrid(ctx, palette.o, x, y, 2, 1);
    fillGrid(ctx, palette.h || palette.s, x, y + 1, 2, 1);
  } else {
    fillGrid(ctx, palette.s, x, y, 2, 1);
  }
}

function drawShadow(ctx: CanvasRenderingContext2D, pet: PixelPetState, alpha: number): void {
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.fillStyle = "#141413";
  const width = 40 - Math.min(12, Math.abs(pet.offsetY) * 0.35);
  if (typeof ctx.ellipse === "function") {
    ctx.beginPath();
    ctx.ellipse(PIXEL_PET_CANVAS_W / 2, PIXEL_PET_CANVAS_H - 2, width / 2, 1.8, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillRect((PIXEL_PET_CANVAS_W - width) / 2, PIXEL_PET_CANVAS_H - 4, width, 3);
  }
  ctx.restore();
}

function drawSymbol(pet: PixelPetState, now: number): void {
  const ctx = pet.ctx;
  const sym = pet.symbol;
  if (!ctx || !sym) return;
  if (now >= sym.until) {
    pet.symbol = null;
    return;
  }
  const def = PIXEL_PET_GLYPHS[sym.type];
  const firstRow = def.rows[0];
  if (!firstRow) return;
  const total = Math.max(1, sym.until - sym.at);
  const progress = clamp((now - sym.at) / total, 0, 1);
  const alpha = progress < 0.72 ? 1 : Math.max(0, (1 - progress) / 0.28);
  const scale = def.scale || 2;
  const glyphW = firstRow.length * scale;
  const x = sym.x ?? PIXEL_PET_CANVAS_W / 2 - glyphW / 2;
  const y = (sym.y ?? 4) - Math.sin(progress * Math.PI) * 3 - progress * 3;
  drawGlyph(ctx, def, x, y, alpha, scale);
}

function drawParticles(pet: PixelPetState, now: number): void {
  const ctx = pet.ctx;
  if (!ctx || pet.particles.length === 0) return;
  for (const p of pet.particles) {
    if (now >= p.until) continue;
    const alpha = clamp((p.until - now) / Math.max(1, p.until - p.at), 0, 1);
    ctx.save();
    ctx.globalAlpha = alpha * 0.85;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.size, p.size);
    ctx.restore();
  }
}

export function createPixelPetsController(
  stageEl: HTMLElement,
  options: PixelPetsControllerOptions = {},
): PixelPetsController {
  const activeSpecs =
    options.pets === "clawd"
      ? PIXEL_PET_SPECS.filter((spec) => spec.id === "clawd")
      : options.pets === "cat"
        ? PIXEL_PET_SPECS.filter((spec) => spec.id === "cat")
        : PIXEL_PET_SPECS;
  const stageWidth =
    activeSpecs.length * PIXEL_PET_CANVAS_W + Math.max(0, activeSpecs.length - 1) * 4;
  let currentMood: PixelPetMood = "idle";
  let nextMoodBeatAt = nowMs() + 1800;

  const abortController = new AbortController();
  const { signal } = abortController;

  let disposed = false;
  let hidden = false;
  let anchorRect: PixelPetAnchorRect | null = null;
  let tickTimer: number | null = null;
  let occlusionTimer: number | null = null;
  let tickPending: number | null = null;
  let motion = false;
  let motionFrame: FrameHandle | null = null;
  let motionLast = 0;
  let lastGazeAt = -Infinity;
  let reducedCache: boolean | null = null;
  let reducedAt = 0;
  const pets: PixelPetState[] = [];

  function isReducedMotion(): boolean {
    const now = nowMs();
    if (reducedCache !== null && now - reducedAt < REDUCED_MOTION_CACHE_MS) return reducedCache;
    reducedAt = now;
    reducedCache = false;
    if (typeof window.matchMedia === "function") {
      reducedCache = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return reducedCache;
  }

  function setupCanvas(pet: PixelPetState): void {
    const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
    pet.dpr = dpr;
    pet.canvas.width = Math.round(PIXEL_PET_CANVAS_W * dpr);
    pet.canvas.height = Math.round(PIXEL_PET_CANVAS_H * dpr);
    pet.canvas.style.width = `${PIXEL_PET_CANVAS_W}px`;
    pet.canvas.style.height = `${PIXEL_PET_CANVAS_H}px`;
    if (pet.ctx) {
      pet.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pet.ctx.imageSmoothingEnabled = false;
    }
  }

  function stageOrigin(): { left: number; top: number } {
    let left = parsePx(stageEl.style.left);
    let top = parsePx(stageEl.style.top);
    if (!left && !top) {
      const rect = stageEl.getBoundingClientRect();
      left = rect.left;
      top = rect.top;
    }
    return { left, top };
  }

  function petBounds(pet: PixelPetState): {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  } {
    const vw = window.innerWidth || 0;
    const vh = window.innerHeight || 0;
    const origin = stageOrigin();
    const margin = 8;
    const originX = origin.left + pet.index * PIXEL_PET_SLOT_W;
    const originY = origin.top;
    const minX = margin - originX;
    const maxX = Math.max(minX, vw - PIXEL_PET_CANVAS_W - margin - originX);
    const minY = margin - originY;
    const maxY = Math.max(minY, vh - PIXEL_PET_CANVAS_H - margin - originY);
    return { minX, maxX, minY, maxY };
  }

  function visualRot(pet: PixelPetState, now: number): number {
    if (pet.dragging) return pet.dragRot;
    if (pet.flying) return pet.rot;
    if (isReducedMotion()) return 0;
    const pose = resolvePose(pet, now);
    if (pose === "tilt") return -9;
    if (pose === "jiggle") return Math.sin(now / 55) * 5;
    if (pose === "sulk") return Math.sin(now / 75) * 1.6;
    return 0;
  }

  function visualSquash(pet: PixelPetState, now: number): { sx: number; sy: number } {
    let sx = 1;
    let sy = 1;
    if (pet.flying) {
      sy *= 1 + Math.min(0.14, Math.abs(pet.vy) * 0.012);
      sx *= 1 - Math.min(0.08, Math.abs(pet.vy) * 0.006);
    }
    if (pet.squashAt) {
      const t = (now - pet.squashAt) / Math.max(1, pet.squashMs);
      if (t >= 0 && t < 1) {
        const e = 1 - t;
        sy *= 1 - pet.squashAmp * e;
        sx *= 1 + pet.squashAmp * 0.7 * e;
      } else {
        pet.squashAt = 0;
      }
    }
    if (!isReducedMotion() && resolvePose(pet, now) === "jiggle") {
      sy *= 1.04;
    }
    return { sx, sy };
  }

  function applyDom(pet: PixelPetState, now: number): void {
    const x = Math.round(pet.offsetX * 10) / 10;
    const y = Math.round(pet.offsetY * 10) / 10;
    const move = `translate3d(${x}px, ${y}px, 0)`;
    if (pet.el.style.transform !== move) pet.el.style.transform = move;

    const rot = visualRot(pet, now);
    const sq = visualSquash(pet, now);
    let visual = "";
    if (Math.abs(rot) > 0.1 || Math.abs(sq.sx - 1) > 0.004 || Math.abs(sq.sy - 1) > 0.004) {
      visual = `rotate(${rot.toFixed(2)}deg) scale(${sq.sx.toFixed(3)}, ${sq.sy.toFixed(3)})`;
    }
    if (pet.canvas.style.transform !== visual) pet.canvas.style.transform = visual;
  }

  function setDraggingAttr(pet: PixelPetState, on: boolean): void {
    if (on) pet.el.setAttribute("data-dragging", "1");
    else pet.el.removeAttribute("data-dragging");
  }

  function drawPet(pet: PixelPetState, now: number): void {
    const ctx = pet.ctx;
    if (!ctx) return;
    const spec = pet.spec;
    const palette = spec.palette;
    const pose = resolvePose(pet, now);
    const expr = PIXEL_PET_EXPR[pose];
    const reduced = isReducedMotion();
    const seconds = now / 1000;
    const geo = poseGeometry(spec, pose, now);

    const grounded = !pet.stackedOn && !pet.dragging && !pet.flying && pet.offsetY >= -2;
    const bob =
      grounded && pose === "idle" && !reduced
        ? Math.round(Math.sin(seconds * 1.8 + spec.phase) * 1.2)
        : 0;

    ctx.clearRect(0, 0, PIXEL_PET_CANVAS_W, PIXEL_PET_CANVAS_H);
    if (grounded) {
      const lift = Math.max(0, -pet.offsetY);
      drawShadow(ctx, pet, 0.22 - Math.min(0.14, lift * 0.012));
    }

    ctx.save();
    if (pet.mirror) {
      ctx.translate(PIXEL_PET_CANVAS_W, 0);
      ctx.scale(-1, 1);
    }
    if (bob) ctx.translate(0, bob);

    if (geo.shadowRow) {
      fillGrid(ctx, palette.s, geo.shadowRow.x, geo.shadowRow.y, geo.shadowRow.w, 1);
    }
    drawCatTail(ctx, spec, geo, palette);
    drawCatEars(ctx, spec, geo, palette);
    fillGrid(ctx, palette.b, geo.body.x, geo.body.y, geo.body.w, geo.body.h);
    drawLegs(ctx, spec, geo, now, palette);
    drawClaws(ctx, spec, geo, palette);
    drawEyes(ctx, spec, pet, expr, geo, now);
    drawMouth(ctx, spec, geo, expr, palette);
    ctx.restore();

    drawSymbol(pet, now);
    drawParticles(pet, now);
  }

  function riderOf(base: PixelPetState): PixelPetState | null {
    for (const pet of pets) {
      if (pet !== base && pet.stackedOn === base.spec.id) return pet;
    }
    return null;
  }

  function stackOffsetX(base: PixelPetState, rider: PixelPetState): number {
    return base.offsetX + (base.index - rider.index) * PIXEL_PET_SLOT_W;
  }

  function syncStackPositions(): void {
    for (const base of pets) {
      if (base.stackedOn) continue;
      const rider = riderOf(base);
      if (!rider || rider.dragging || rider.flying || rider.returning) continue;
      rider.offsetX = stackOffsetX(base, rider);
      rider.offsetY = base.offsetY - PIXEL_PET_STACK_STEP;
      rider.anchored = base.anchored;
      rider.floorY = base.floorY - PIXEL_PET_STACK_STEP;
      rider.awayUntil = 0;
      rider.vx = 0;
      rider.vy = 0;
      rider.rot = 0;
      rider.dragRot = 0;
    }
  }

  function drawAll(): void {
    const now = nowMs();
    syncStackPositions();
    for (const pet of pets) {
      applyDom(pet, now);
      drawPet(pet, now);
    }
  }

  function clearSnapHints(): void {
    for (const pet of pets) {
      pet.snapTargetId = null;
      pet.el.removeAttribute("data-stack-hint");
    }
  }

  function snapTargetFor(pet: PixelPetState): PixelPetState | null {
    if (pet.stackedOn || riderOf(pet)) return null;
    for (const base of pets) {
      if (base === pet || base.stackedOn) continue;
      if (base.dragging || base.flying || base.returning) continue;
      if (riderOf(base)) continue;
      const targetX = stackOffsetX(base, pet);
      const targetY = base.offsetY - PIXEL_PET_STACK_STEP;
      if (
        Math.abs(pet.offsetX - targetX) <= PIXEL_PET_STACK_TOL_X &&
        Math.abs(pet.offsetY - targetY) <= PIXEL_PET_STACK_TOL_Y
      ) {
        return base;
      }
    }
    return null;
  }

  function updateSnapHint(pet: PixelPetState): void {
    clearSnapHints();
    if (pet.stackedOn) return;
    const target = snapTargetFor(pet);
    if (!target) return;
    pet.snapTargetId = target.spec.id;
    target.el.setAttribute("data-stack-hint", "1");
  }

  function cancelHold(pet: PixelPetState): void {
    if (pet.holdTimer !== null) {
      window.clearTimeout(pet.holdTimer);
      pet.holdTimer = null;
    }
  }

  function addParticle(
    pet: PixelPetState,
    opts: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      gravity: number;
      size: number;
      color: string;
      ms: number;
    },
  ): void {
    const now = nowMs();
    pet.particles.push({
      x: opts.x,
      y: opts.y,
      vx: opts.vx,
      vy: opts.vy,
      gravity: opts.gravity,
      size: opts.size,
      color: opts.color,
      at: now,
      until: now + opts.ms,
    });
    if (pet.particles.length > 24) pet.particles.shift();
  }

  function spawnDust(pet: PixelPetState, count: number): void {
    if (isReducedMotion()) return;
    for (let i = 0; i < count; i += 1) {
      addParticle(pet, {
        x: PIXEL_PET_CANVAS_W / 2 + (nextRandom() - 0.5) * 28,
        y: PIXEL_PET_CANVAS_H - 7,
        vx: (nextRandom() - 0.5) * 1.6,
        vy: -0.4 - nextRandom() * 0.9,
        gravity: 0.07,
        size: 2,
        color: "rgba(70, 64, 58, 0.42)",
        ms: 380 + nextRandom() * 260,
      });
    }
  }

  function spawnSpark(pet: PixelPetState, count: number): void {
    if (isReducedMotion()) return;
    for (let i = 0; i < count; i += 1) {
      addParticle(pet, {
        x: PIXEL_PET_CANVAS_W / 2 + (nextRandom() - 0.5) * 34,
        y: 12 + nextRandom() * 14,
        vx: (nextRandom() - 0.5) * 1.2,
        vy: -0.5 - nextRandom() * 0.8,
        gravity: 0.02,
        size: 2,
        color: "#f0b429",
        ms: 520 + nextRandom() * 320,
      });
    }
  }

  function stepParticles(pet: PixelPetState, k: number, now: number): void {
    if (pet.particles.length === 0) return;
    const alive: PixelPetParticle[] = [];
    for (const p of pet.particles) {
      if (now >= p.until) continue;
      p.vy += p.gravity * k;
      p.x += p.vx * k;
      p.y += p.vy * k;
      alive.push(p);
    }
    pet.particles = alive;
  }

  function stopMotion(): void {
    if (motionFrame !== null) {
      cancelFrame(motionFrame);
      motionFrame = null;
    }
    motion = false;
    motionLast = 0;
  }

  function needsFrames(now: number): boolean {
    for (const pet of pets) {
      if (pet.dragging || pet.flying || pet.returning || pet.petting) return true;
      if (pet.modeUntil && pet.modeUntil > now) return true;
      if (pet.symbol && pet.symbol.until > now) return true;
      if (pet.particles.length > 0) return true;
    }
    return false;
  }

  function motionStep(): void {
    motionFrame = null;
    stepMotion();
  }

  function kickMotion(): void {
    if (disposed || motion || hidden) return;
    if (stageEl.getAttribute("data-visible") !== "1" || document.hidden) return;
    motion = true;
    motionLast = 0;
    motionFrame = requestFrame(motionStep);
  }

  function detach(pet: PixelPetState): boolean {
    if (!pet.stackedOn) return false;
    pet.stackedOn = null;
    pet.anchored = false;
    pet.awayUntil = 0;
    pet.returning = false;
    pet.floorY = petBounds(pet).maxY;
    return true;
  }

  function ejectRider(base: PixelPetState, now: number): PixelPetState | null {
    const rider = riderOf(base);
    if (!rider) return null;
    const worldX = stackOffsetX(base, rider);
    rider.stackedOn = null;
    rider.dragging = false;
    rider.returning = false;
    rider.flying = true;
    rider.anchored = false;
    rider.bounces = 0;
    rider.offsetX = worldX;
    rider.offsetY = base.offsetY - PIXEL_PET_STACK_STEP;
    rider.floorY = petBounds(rider).maxY;
    rider.vx = (base.offsetX >= 0 ? 1 : -1) * 2.8;
    rider.vy = -2.6;
    rider.rot = 0;
    rider.airPose = "dangle";
    rider.mode = "wow";
    rider.modeUntil = now + 800;
    rider.symbol = { type: "bang", at: now, until: now + 800 };
    spawnSpark(rider, 1);
    kickMotion();
    return rider;
  }

  function stackOn(pet: PixelPetState, base: PixelPetState, now: number): boolean {
    if (pet === base || pet.stackedOn || base.stackedOn) return false;
    if (riderOf(pet) || riderOf(base)) return false;
    cancelHold(pet);
    pet.drag = null;
    pet.dragging = false;
    pet.flying = false;
    pet.returning = false;
    pet.anchored = base.anchored;
    pet.vx = 0;
    pet.vy = 0;
    pet.rot = 0;
    pet.dragRot = 0;
    pet.bounces = 0;
    pet.awayUntil = 0;
    pet.airPose = null;
    pet.petting = false;
    pet.stackedOn = base.spec.id;
    pet.mode = "happy";
    pet.modeUntil = now + 950;
    pet.symbol = { type: "heart", at: now, until: now + 1100 };
    pet.squashAt = now;
    pet.squashMs = 240;
    pet.squashAmp = 0.16;
    setDraggingAttr(pet, false);
    clearSnapHints();
    syncStackPositions();
    applyDom(pet, now);
    spawnSpark(pet, 2);
    base.mode = "happy";
    base.modeUntil = now + 600;
    if (!base.symbol) base.symbol = { type: "note", at: now, until: now + 700 };
    kickMotion();
    return true;
  }

  function launch(
    pet: PixelPetState,
    vx: number,
    vy: number,
    opts: { airPose?: PixelPetPose; mode?: PixelPetPose; ms?: number } = {},
  ): void {
    if (disposed || pet.dragging) return;
    if (pet.stackedOn) detach(pet);
    const speed = Math.hypot(vx, vy);
    if (speed > 2.2) ejectRider(pet, nowMs());
    pet.flying = true;
    pet.returning = false;
    pet.awayUntil = 0;
    pet.bounces = 0;
    pet.vx = clamp(vx, -22, 22);
    pet.vy = clamp(vy, -22, 22);
    pet.floorY = pet.anchored ? 0 : petBounds(pet).maxY;
    pet.airPose = opts.airPose ?? "dangle";
    if (opts.mode) {
      pet.mode = opts.mode;
      pet.modeUntil = opts.ms ? nowMs() + opts.ms : 0;
    }
    applyDom(pet, nowMs());
    kickMotion();
  }

  function worldCenter(pet: PixelPetState): { x: number; y: number } {
    const origin = stageOrigin();
    return {
      x: origin.left + pet.index * PIXEL_PET_SLOT_W + pet.offsetX + PIXEL_PET_CANVAS_W / 2,
      y: origin.top + pet.offsetY + PIXEL_PET_CANVAS_H / 2,
    };
  }

  function otherPet(pet: PixelPetState): PixelPetState | null {
    for (const candidate of pets) {
      if (candidate !== pet) return candidate;
    }
    return null;
  }

  function tryBump(pet: PixelPetState, now: number): void {
    if (disposed || pet.stackedOn) return;
    const other = otherPet(pet);
    if (!other || other.stackedOn || other.dragging || other.flying || other.returning) return;
    if (now - pet.lastBumpAt < 800 || now - other.lastBumpAt < 800) return;

    const a = worldCenter(pet);
    const b = worldCenter(other);
    if (Math.abs(a.x - b.x) > 38 || Math.abs(a.y - b.y) > 12) return;

    pet.lastBumpAt = now;
    other.lastBumpAt = now;
    const speed = Math.hypot(pet.vx, pet.vy);
    const dir = b.x >= a.x ? 1 : -1;

    if (speed > 5.5) {
      other.mode = "wow";
      other.modeUntil = now + 820;
      other.symbol = { type: "bang", at: now, until: now + 820 };
      other.lookX = -dir;
      other.gazeUntil = now + 900;
      other.mirror = false;
      launch(other, dir * 3.4, -2.4, { airPose: "dangle" });
      spawnSpark(other, 1);
    } else {
      other.mode = "glance";
      other.modeUntil = now + 720;
      other.symbol = { type: "note", at: now, until: now + 720 };
      other.lookX = -dir;
      other.gazeUntil = now + 900;
      if (other.anchored && !other.flying) {
        launch(other, 0, -2.3, { airPose: "happy" });
      }
    }
    kickMotion();
  }

  function settle(pet: PixelPetState, now: number): void {
    pet.flying = false;
    pet.returning = false;
    pet.vx = 0;
    pet.vy = 0;
    pet.rot = 0;
    pet.bounces = 0;
    pet.airPose = null;
    pet.dragging = false;
    setDraggingAttr(pet, false);
    pet.squashAt = now;
    pet.squashMs = 240;
    pet.squashAmp = 0.2;
    spawnDust(pet, 3);
    if (pet.anchored) {
      pet.offsetY = 0;
      pet.mode = "land";
      pet.modeUntil = now + 220;
    } else {
      pet.mode = "land";
      pet.modeUntil = now + 300;
      pet.awayUntil = now + AWAY_MS + Math.round(nextRandom() * 700);
      pet.lookX = pet.offsetX > 0 ? -1 : pet.offsetX < 0 ? 1 : 0;
      pet.gazeUntil = now + 1500;
    }
  }

  function stepFlight(pet: PixelPetState, k: number, now: number): void {
    const bounds = petBounds(pet);
    pet.vy += GRAVITY * k;
    const drag = Math.pow(AIR_DRAG, k);
    pet.vx *= drag;
    pet.vy *= drag;
    pet.offsetX += pet.vx * k;
    pet.offsetY += pet.vy * k;

    if (pet.offsetX < bounds.minX) {
      pet.offsetX = bounds.minX;
      pet.vx = Math.abs(pet.vx) * 0.45;
    } else if (pet.offsetX > bounds.maxX) {
      pet.offsetX = bounds.maxX;
      pet.vx = -Math.abs(pet.vx) * 0.45;
    }
    if (pet.offsetY < bounds.minY) {
      pet.offsetY = bounds.minY;
      pet.vy = Math.abs(pet.vy) * 0.45;
    }

    pet.rot = clamp(-pet.vx * 0.7, -14, 14);
    tryBump(pet, now);

    if (pet.offsetY >= pet.floorY) {
      pet.offsetY = pet.floorY;
      if (Math.abs(pet.vy) > 2.4 && pet.bounces < MAX_BOUNCES) {
        pet.vy = -Math.abs(pet.vy) * BOUNCE;
        pet.vx *= 0.82;
        pet.bounces += 1;
        spawnDust(pet, 2);
      } else {
        settle(pet, now);
      }
    }
  }

  function stepReturn(pet: PixelPetState, k: number, now: number): void {
    const dx = -pet.offsetX;
    const dy = -pet.offsetY;
    const dist = Math.hypot(dx, dy);
    const step = 5.4 * k;
    if (dist <= step + 0.4) {
      pet.offsetX = 0;
      pet.offsetY = 0;
      pet.returning = false;
      pet.anchored = true;
      pet.mode = "happy";
      pet.modeUntil = now + 850;
      pet.symbol = { type: "spark", at: now, until: now + 700 };
      pet.squashAt = now;
      pet.squashMs = 220;
      pet.squashAmp = 0.1;
      spawnSpark(pet, 2);
    } else {
      pet.offsetX += (dx / dist) * step;
      pet.offsetY += (dy / dist) * step;
      pet.lookX = dx > 1 ? 1 : dx < -1 ? -1 : 0;
      pet.gazeUntil = now + 600;
    }
  }

  function stepMotion(): void {
    if (disposed) {
      stopMotion();
      return;
    }
    const now = nowMs();
    const visible = !hidden && stageEl.getAttribute("data-visible") === "1" && !document.hidden;
    if (!visible) {
      stopMotion();
      return;
    }
    const dt = motionLast ? clamp(now - motionLast, 6, 48) : 16.7;
    motionLast = now;
    const k = dt / 16.667;

    syncStackPositions();
    for (const pet of pets) {
      if (!pet.stackedOn) {
        if (pet.flying) stepFlight(pet, k, now);
        else if (pet.returning) stepReturn(pet, k, now);
      }
      stepParticles(pet, k, now);

      if (pet.petting && now - pet.lastHeartAt > 480) {
        pet.lastHeartAt = now;
        pet.symbol = { type: "heart", at: now, until: now + 900 };
      }
    }

    syncStackPositions();
    for (const pet of pets) {
      applyDom(pet, now);
      drawPet(pet, now);
    }

    if (needsFrames(now)) {
      motionFrame = requestFrame(motionStep);
    } else {
      motion = false;
      motionFrame = null;
      motionLast = 0;
    }
  }

  function startMode(
    pet: PixelPetState,
    mode: PixelPetPose,
    ms: number,
    opts: {
      mirror?: boolean;
      symbol?: PixelPetGlyphType;
      symMs?: number;
      squash?: number;
    } = {},
  ): void {
    const now = nowMs();
    pet.mode = mode;
    pet.modeUntil = ms > 0 ? now + ms : 0;
    pet.mirror = Boolean(opts.mirror);
    if (opts.symbol) {
      pet.symbol = { type: opts.symbol, at: now, until: now + (opts.symMs ?? ms) };
    }
    if (opts.squash) {
      pet.squashAt = now;
      pet.squashMs = 220;
      pet.squashAmp = opts.squash;
    }
    kickMotion();
  }

  function poke(pet: PixelPetState, fromPointer: boolean): void {
    if (disposed || pet.dragging) return;
    const now = nowMs();
    if (now - pet.lastPokeAt > POKE_WINDOW_MS) pet.pokes = 0;
    pet.pokes += 1;
    pet.lastPokeAt = now;
    pet.petting = false;

    let mode: PixelPetPose = "happy";
    let ms = 800;
    let symbol: PixelPetGlyphType = "spark";
    let mirror = false;
    let hop = false;
    if (pet.pokes === 1) {
      mode = "happy";
      ms = 800;
      symbol = "spark";
      hop = fromPointer;
    } else if (pet.pokes === 2) {
      mode = "jiggle";
      ms = 950;
      symbol = "note";
    } else if (pet.pokes === 3) {
      mode = "tilt";
      ms = 1100;
      symbol = "q";
    } else if (pet.pokes === 4) {
      mode = "wow";
      ms = 950;
      symbol = "bang";
      hop = fromPointer;
    } else {
      mode = "sulk";
      ms = 3200;
      symbol = "vein";
      mirror = true;
      pet.pokes = 0;
    }

    startMode(pet, mode, ms, { symbol, mirror, squash: 0.16 });
    if (hop && !isReducedMotion() && pet.anchored && !pet.flying && !pet.stackedOn) {
      launch(pet, 0, -4.2, { airPose: "happy", mode, ms });
    }
    if (mode === "happy" || mode === "wow") spawnSpark(pet, 2);
    kickMotion();
  }

  function feed(pet: PixelPetState, kind: "donut" | "coffee"): void {
    if (disposed || pet.dragging) return;
    cancelHold(pet);
    pet.pokes = 0;
    pet.lastPokeAt = 0;
    pet.petting = false;
    startMode(pet, "feed", 1600, {
      symbol: kind === "coffee" ? "coffee" : "donut",
      symMs: 1600,
      squash: 0.12,
    });
    spawnSpark(pet, 1);
  }

  function beginDrag(pet: PixelPetState, drag: PixelPetDragState): void {
    if (drag.moved) return;
    drag.moved = true;
    cancelHold(pet);
    if (pet.stackedOn) detach(pet);
    pet.petting = false;
    pet.dragging = true;
    pet.anchored = false;
    pet.flying = false;
    pet.returning = false;
    pet.awayUntil = 0;
    pet.mode = "dangle";
    pet.modeUntil = 0;
    pet.mirror = false;
    pet.symbol = null;
    pet.particles = [];
    pet.dragRot = 0;
    pet.floorY = petBounds(pet).maxY;
    setDraggingAttr(pet, true);
    clearSnapHints();
    kickMotion();
  }

  function releaseCapture(pet: PixelPetState, pointerId: number): void {
    try {
      if (typeof pet.el.releasePointerCapture === "function") {
        pet.el.releasePointerCapture(pointerId);
      }
    } catch {
      // 指针可能已提前释放或失效
    }
  }

  function dropFromDrag(pet: PixelPetState, now: number, lastMoveT: number): void {
    const bounds = petBounds(pet);
    pet.dragging = false;
    setDraggingAttr(pet, false);
    pet.mode = "dangle";
    pet.modeUntil = 0;
    pet.anchored = false;
    pet.floorY = bounds.maxY;
    pet.bounces = 0;
    pet.flying = true;
    pet.awayUntil = 0;
    pet.airPose = "dangle";
    if (now - lastMoveT > 60) {
      pet.vx = 0;
      pet.vy = 0;
    }
    pet.vx = clamp(pet.vx * 0.85, -22, 22);
    pet.vy = clamp(pet.vy * 0.85, -22, 22);
    if (Math.hypot(pet.vx, pet.vy) > 2.2) ejectRider(pet, now);
    else syncStackPositions();
    applyDom(pet, now);
    kickMotion();
  }

  function resumeAfterTap(pet: PixelPetState, wasReturning: boolean, now: number): void {
    if (pet.stackedOn || pet.anchored || pet.dragging || pet.flying) return;
    const bounds = petBounds(pet);
    if (wasReturning) {
      pet.returning = true;
      pet.awayUntil = 0;
    } else if (pet.offsetY < bounds.maxY - 2) {
      pet.flying = true;
      pet.floorY = bounds.maxY;
      pet.vx = 0;
      pet.vy = 0;
      pet.bounces = 0;
    } else {
      pet.awayUntil = now + 1200;
    }
    kickMotion();
  }

  function cancelDrag(pet: PixelPetState): void {
    if (!pet.drag) return;
    const now = nowMs();
    cancelHold(pet);
    clearSnapHints();
    const drag = pet.drag;
    pet.drag = null;
    pet.petting = false;
    if (drag.moved) {
      dropFromDrag(pet, now, drag.lastT);
    } else {
      pet.mode = "idle";
      pet.modeUntil = 0;
      setDraggingAttr(pet, false);
      resumeAfterTap(pet, drag.wasReturning, now);
    }
  }

  function onPointerDown(pet: PixelPetState, ev: PointerEvent): void {
    if (disposed || ev.button !== 0) return;
    if (ev.altKey) {
      ev.preventDefault();
      ev.stopPropagation();
      pet.suppressClickUntil = nowMs() + 500;
      feed(pet, "coffee");
      return;
    }
    ev.preventDefault();
    ev.stopPropagation();

    const now = nowMs();
    cancelHold(pet);
    const wasReturning = pet.returning;
    if (pet.flying) {
      pet.flying = false;
      pet.bounces = 0;
      pet.vx = 0;
      pet.vy = 0;
      if (pet.anchored) pet.offsetY = 0;
      pet.mode = "idle";
      pet.modeUntil = 0;
    }
    pet.returning = false;
    pet.awayUntil = 0;
    pet.petting = false;
    pet.symbol = null;
    clearSnapHints();

    pet.drag = {
      pointerId: ev.pointerId,
      downX: ev.clientX,
      downY: ev.clientY,
      lastX: ev.clientX,
      lastY: ev.clientY,
      lastT: now,
      baseX: pet.offsetX,
      baseY: pet.offsetY,
      wasReturning,
      moved: false,
    };
    try {
      if (typeof pet.el.setPointerCapture === "function") {
        pet.el.setPointerCapture(ev.pointerId);
      }
    } catch {
      // 某些合成指针事件不支持 capture
    }

    pet.holdTimer = window.setTimeout(() => {
      pet.holdTimer = null;
      if (disposed || !pet.drag || pet.drag.moved) return;
      const at = nowMs();
      pet.petting = true;
      pet.pokes = 0;
      pet.lastPokeAt = 0;
      pet.mode = "pet";
      pet.modeUntil = at + 1200;
      pet.lastHeartAt = at;
      pet.symbol = { type: "heart", at, until: at + 1200 };
      kickMotion();
    }, PET_HOLD_MS);
  }

  function onPointerMove(pet: PixelPetState, ev: PointerEvent): void {
    const drag = pet.drag;
    if (!drag || disposed) return;
    const now = nowMs();
    const dx = ev.clientX - drag.downX;
    const dy = ev.clientY - drag.downY;

    if (!drag.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD) {
      beginDrag(pet, drag);
    }
    if (!drag.moved) return;

    ev.preventDefault();
    ev.stopPropagation();

    const dt = Math.max(4, now - drag.lastT);
    const instVx = ((ev.clientX - drag.lastX) / dt) * 16.667;
    const instVy = ((ev.clientY - drag.lastY) / dt) * 16.667;
    pet.vx = pet.vx * 0.4 + instVx * 0.6;
    pet.vy = pet.vy * 0.4 + instVy * 0.6;
    pet.dragRot = clamp(-pet.vx * 0.7, -14, 14);

    const bounds = petBounds(pet);
    pet.offsetX = clamp(drag.baseX + dx, bounds.minX, bounds.maxX);
    pet.offsetY = clamp(drag.baseY + dy, bounds.minY, bounds.maxY);
    pet.floorY = bounds.maxY;
    pet.lookX = pet.vx < -0.6 ? -1 : pet.vx > 0.6 ? 1 : pet.lookX;
    pet.gazeUntil = now + 500;

    drag.lastX = ev.clientX;
    drag.lastY = ev.clientY;
    drag.lastT = now;

    tryBump(pet, now);
    updateSnapHint(pet);
    syncStackPositions();
    drawAll();
    kickMotion();
  }

  function onPointerUp(pet: PixelPetState, ev: PointerEvent): void {
    const drag = pet.drag;
    if (!drag || disposed) return;
    cancelHold(pet);
    releaseCapture(pet, ev.pointerId);
    pet.drag = null;
    const now = nowMs();
    pet.suppressClickUntil = now + 420;

    if (drag.moved) {
      clearSnapHints();
      const base = snapTargetFor(pet);
      if (base && stackOn(pet, base, now)) return;
      dropFromDrag(pet, now, drag.lastT);
      return;
    }

    if (pet.petting) {
      pet.petting = false;
      pet.mode = "happy";
      pet.modeUntil = now + 700;
      pet.symbol = { type: "heart", at: now, until: now + 700 };
      kickMotion();
    } else {
      poke(pet, true);
    }
    resumeAfterTap(pet, drag.wasReturning, now);
  }

  function bindPointer(pet: PixelPetState): void {
    const el = pet.el;
    el.addEventListener("pointerdown", (ev) => onPointerDown(pet, ev), { signal });
    el.addEventListener("pointermove", (ev) => onPointerMove(pet, ev), { signal });
    el.addEventListener("pointerup", (ev) => onPointerUp(pet, ev), { signal });
    el.addEventListener(
      "pointercancel",
      (ev) => {
        releaseCapture(pet, ev.pointerId);
        cancelDrag(pet);
      },
      { signal },
    );
    el.addEventListener("lostpointercapture", () => cancelDrag(pet), { signal });
    el.addEventListener(
      "pointerenter",
      () => {
        pet.hover = true;
      },
      { signal },
    );
    el.addEventListener(
      "pointerleave",
      () => {
        pet.hover = false;
      },
      { signal },
    );
    el.addEventListener(
      "contextmenu",
      (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        pet.suppressClickUntil = nowMs() + 600;
        cancelHold(pet);
        feed(pet, "donut");
      },
      { signal },
    );
    el.addEventListener(
      "click",
      (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        if (nowMs() < pet.suppressClickUntil) return;
        if (pet.dragging || pet.flying) return;
        poke(pet, false);
      },
      { signal },
    );
    el.addEventListener(
      "keydown",
      (ev) => {
        if (ev.key !== "Enter" && ev.key !== " ") return;
        ev.preventDefault();
        ev.stopPropagation();
        poke(pet, false);
      },
      { signal },
    );
  }

  function resetPet(pet: PixelPetState): void {
    cancelHold(pet);
    const stackedId = pet.spec.id;
    pet.drag = null;
    pet.dragging = false;
    pet.flying = false;
    pet.returning = false;
    pet.anchored = true;
    pet.stackedOn = null;
    pet.snapTargetId = null;
    pet.offsetX = 0;
    pet.offsetY = 0;
    pet.vx = 0;
    pet.vy = 0;
    pet.rot = 0;
    pet.dragRot = 0;
    pet.bounces = 0;
    pet.awayUntil = 0;
    pet.mode = "idle";
    pet.modeUntil = 0;
    pet.petting = false;
    pet.mirror = false;
    pet.symbol = null;
    pet.particles = [];
    pet.floorY = 0;
    pet.airPose = null;
    pet.lookX = 0;
    pet.lookY = 0;
    pet.gazeUntil = 0;
    setDraggingAttr(pet, false);
    pet.el.removeAttribute("data-stack-hint");
    for (const candidate of pets) {
      if (candidate !== pet && candidate.stackedOn === stackedId) {
        candidate.stackedOn = null;
      }
    }
    applyDom(pet, nowMs());
  }

  function resetAll(): void {
    for (const pet of pets) resetPet(pet);
    for (const pet of pets) pet.stackedOn = null;
  }

  function hitsOverlayTarget(el: Element | null): boolean {
    if (!el || typeof el.closest !== "function") return false;
    if (el === stageEl || stageEl.contains(el) || el.classList.contains("t3-pixel-pet")) {
      return false;
    }
    return Boolean(el.closest(OVERLAY_SELECTOR));
  }

  function isOccludedByHost(): boolean {
    if (options.isOccluded?.()) return true;
    if (typeof document.elementFromPoint !== "function") return false;
    const rect = stageEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    const vw = window.innerWidth || 0;
    const vh = window.innerHeight || 0;
    const points: readonly (readonly [number, number])[] = [
      [rect.left + rect.width / 2, rect.top + rect.height / 2],
      [rect.left + rect.width * 0.25, rect.top + rect.height * 0.6],
      [rect.left + rect.width * 0.75, rect.top + rect.height * 0.6],
      [rect.left + rect.width * 0.2, rect.top + rect.height * 0.3],
      [rect.left + rect.width * 0.8, rect.top + rect.height * 0.3],
    ];
    for (const [x, y] of points) {
      if (x < 0 || y < 0 || x > vw || y > vh) continue;
      const hit = document.elementFromPoint(x, y);
      if (hitsOverlayTarget(hit)) return true;
    }
    return false;
  }

  function applyOcclusion(): void {
    if (disposed) return;
    if (hidden || stageEl.getAttribute("data-visible") !== "1") {
      if (stageEl.hasAttribute("data-occluded")) stageEl.removeAttribute("data-occluded");
      return;
    }
    const occluded = isOccludedByHost();
    if (occluded) {
      if (stageEl.getAttribute("data-occluded") !== "1") {
        stageEl.setAttribute("data-occluded", "1");
      }
    } else if (stageEl.hasAttribute("data-occluded")) {
      stageEl.removeAttribute("data-occluded");
    }
  }

  function hideStage(): void {
    const wasVisible = stageEl.getAttribute("data-visible") === "1";
    if (wasVisible || stageEl.getAttribute("data-visible") !== "0") {
      stageEl.setAttribute("data-visible", "0");
      stageEl.setAttribute("aria-hidden", "true");
    }
    if (stageEl.hasAttribute("data-occluded")) stageEl.removeAttribute("data-occluded");
    stopMotion();
    if (wasVisible) resetAll();
  }

  function syncLayout(force: boolean): void {
    if (disposed) return;
    if (hidden || !anchorRect) {
      hideStage();
      return;
    }

    const busy = pets.some((pet) => pet.dragging || pet.flying || pet.returning || !pet.anchored);
    if (busy && !force) {
      stageEl.setAttribute("data-visible", "1");
      stageEl.removeAttribute("aria-hidden");
      applyOcclusion();
      return;
    }

    const pos = computePixelPetsPosition(
      anchorRect,
      { width: window.innerWidth || 0, height: window.innerHeight || 0 },
      { width: stageWidth, height: PIXEL_PET_STAGE_H },
    );
    if (!pos.visible) {
      hideStage();
      return;
    }

    const oldLeft = parsePx(stageEl.style.left);
    const oldTop = parsePx(stageEl.style.top);
    const left = `${pos.left}px`;
    const top = `${pos.top}px`;
    if (stageEl.style.left !== left) stageEl.style.left = left;
    if (stageEl.style.top !== top) stageEl.style.top = top;

    if (force && (oldLeft !== pos.left || oldTop !== pos.top)) {
      for (const pet of pets) {
        if (pet.offsetX === 0 && pet.offsetY === 0) continue;
        pet.offsetX += oldLeft - pos.left;
        pet.offsetY += oldTop - pos.top;
      }
    }

    const wasVisible = stageEl.getAttribute("data-visible") === "1";
    stageEl.setAttribute("data-visible", "1");
    stageEl.removeAttribute("aria-hidden");
    applyOcclusion();
    if (!wasVisible) {
      resetAll();
      drawAll();
    }
  }

  function startReturn(pet: PixelPetState): void {
    if (pet.stackedOn || pet.dragging || pet.flying || pet.returning) return;
    syncLayout(true);
    if (hidden || stageEl.getAttribute("data-visible") !== "1") return;
    pet.returning = true;
    pet.petting = false;
    pet.mode = "walk";
    pet.modeUntil = 0;
    pet.awayUntil = 0;
    pet.symbol = null;
    kickMotion();
  }

  function tick(): void {
    if (disposed || hidden) return;
    if (stageEl.getAttribute("data-visible") !== "1" || document.hidden) return;
    const now = nowMs();

    for (const pet of pets) {
      if (pet.modeUntil && now >= pet.modeUntil) {
        pet.mode = "idle";
        pet.modeUntil = 0;
        pet.mirror = false;
      }
      if (pet.symbol && now >= pet.symbol.until) pet.symbol = null;

      const busy = pet.dragging || pet.flying || pet.returning || pet.petting;
      if (!busy && now >= pet.nextBlink) {
        pet.blinkUntil = now + BLINK_MS;
        pet.nextBlink = now + 2300 + Math.round(nextRandom() * 3100);
      }
      if (!busy && now >= pet.nextGlance) {
        pet.nextGlance = now + 7000 + Math.round(nextRandom() * 7000);
        if (pet.mode === "idle" && !pet.hover) {
          pet.lookX = nextRandom() < 0.5 ? -1 : 1;
          pet.lookY = 0;
          pet.gazeUntil = now + 900;
        }
      }
      if (now > pet.gazeUntil + 700 && !pet.hover && !pet.dragging) {
        pet.lookX = 0;
        pet.lookY = 0;
        pet.gazeUntil = 0;
      }
      if (
        !pet.stackedOn &&
        !pet.anchored &&
        !pet.dragging &&
        !pet.flying &&
        !pet.returning &&
        pet.awayUntil &&
        now >= pet.awayUntil
      ) {
        startReturn(pet);
      }
    }

    if (currentMood !== "idle" && now >= nextMoodBeatAt && pets.length > 0) {
      const candidates = pets.filter(
        (pet) =>
          !pet.dragging &&
          !pet.flying &&
          !pet.returning &&
          !pet.petting &&
          pet.mode === "idle" &&
          !pet.symbol,
      );
      if (candidates.length > 0) {
        const picked = candidates[Math.floor(nextRandom() * candidates.length)];
        if (picked) {
          if (currentMood === "working") {
            picked.mode = nextRandom() < 0.55 ? "happy" : "jiggle";
            picked.modeUntil = now + 750;
            picked.symbol = { type: "spark", at: now, until: now + 900 };
            spawnSpark(picked, 1);
            nextMoodBeatAt = now + 4200 + Math.round(nextRandom() * 2300);
          } else {
            picked.mode = "tilt";
            picked.modeUntil = now + 1100;
            picked.symbol = { type: "q", at: now, until: now + 1200 };
            nextMoodBeatAt = now + 4500 + Math.round(nextRandom() * 2500);
          }
        }
      } else {
        nextMoodBeatAt = now + 1200;
      }
    }

    if (!motion) {
      if (needsFrames(now)) kickMotion();
      else drawAll();
    }
  }

  function scheduleTick(): void {
    if (disposed || tickPending !== null) return;
    tickPending = window.setTimeout(() => {
      tickPending = null;
      tick();
    }, 40);
  }

  function onGlobalPointerMove(ev: PointerEvent): void {
    if (disposed || hidden || stageEl.getAttribute("data-visible") !== "1") return;
    const now = nowMs();
    if (now - lastGazeAt < GAZE_THROTTLE_MS) return;
    lastGazeAt = now;
    const origin = stageOrigin();
    let changed = false;
    for (const pet of pets) {
      if (pet.dragging || pet.flying || pet.petting) continue;
      const cx = origin.left + pet.index * PIXEL_PET_SLOT_W + pet.offsetX + PIXEL_PET_CANVAS_W / 2;
      const cy = origin.top + pet.offsetY + PIXEL_PET_CANVAS_H / 2;
      const dx = ev.clientX - cx;
      const dy = ev.clientY - cy;
      let lookX = 0;
      let lookY = 0;
      if (Math.abs(dx) < 300 && Math.abs(dy) < 240) {
        lookX = dx < -24 ? -1 : dx > 24 ? 1 : 0;
        lookY = dy < -24 ? -1 : dy > 24 ? 1 : 0;
        pet.gazeUntil = now + 800;
      }
      if (pet.lookX !== lookX || pet.lookY !== lookY) {
        pet.lookX = lookX;
        pet.lookY = lookY;
        changed = true;
      }
    }
    if (changed && !motion) drawAll();
  }

  function onWindowBlur(): void {
    for (const pet of pets) {
      if (pet.drag) cancelDrag(pet);
    }
  }

  // 初始化舞台属性与启用宠物节点
  stageEl.style.width = `${stageWidth}px`;
  stageEl.setAttribute("data-visible", "0");
  stageEl.setAttribute("aria-hidden", "true");
  stageEl.removeAttribute("data-occluded");

  const initNow = nowMs();
  for (let i = 0; i < activeSpecs.length; i += 1) {
    const spec = activeSpecs[i];
    if (!spec) continue;
    const petEl = document.createElement("div");
    petEl.className = "t3-pixel-pet";
    petEl.setAttribute("data-pet", spec.id);
    petEl.setAttribute("role", "button");
    petEl.setAttribute("tabindex", "0");
    petEl.setAttribute("aria-label", `和${spec.name}玩`);
    petEl.setAttribute("title", `${spec.name} · 可拖拽、点击或长按`);

    const canvas = document.createElement("canvas");
    canvas.className = "t3-pixel-pet-canvas";
    canvas.setAttribute("aria-hidden", "true");
    petEl.appendChild(canvas);

    const pet: PixelPetState = {
      spec,
      index: i,
      el: petEl,
      canvas,
      ctx: typeof canvas.getContext === "function" ? canvas.getContext("2d") : null,
      dpr: 1,
      nextBlink: initNow + 1800 + i * 900 + Math.round(nextRandom() * 1800),
      blinkUntil: 0,
      nextGlance: initNow + 7000 + Math.round(nextRandom() * 6000),
      pokes: 0,
      lastPokeAt: -Infinity,
      mode: "idle",
      modeUntil: 0,
      mirror: false,
      lookX: 0,
      lookY: 0,
      gazeUntil: 0,
      hover: false,
      rot: 0,
      dragRot: 0,
      offsetX: 0,
      offsetY: 0,
      vx: 0,
      vy: 0,
      floorY: 0,
      bounces: 0,
      anchored: true,
      flying: false,
      returning: false,
      awayUntil: 0,
      airPose: null,
      dragging: false,
      drag: null,
      holdTimer: null,
      petting: false,
      lastHeartAt: -Infinity,
      suppressClickUntil: 0,
      squashAt: 0,
      squashMs: 220,
      squashAmp: 0.16,
      symbol: null,
      particles: [],
      lastBumpAt: -Infinity,
      stackedOn: null,
      snapTargetId: null,
    };

    setupCanvas(pet);
    bindPointer(pet);
    stageEl.appendChild(petEl);
    pets.push(pet);
  }

  tickTimer = window.setInterval(tick, TICK_MS);
  occlusionTimer = window.setInterval(applyOcclusion, OCCLUSION_MS);
  window.addEventListener("pointermove", onGlobalPointerMove, { passive: true, signal });
  window.addEventListener("blur", onWindowBlur, { signal });
  document.addEventListener("visibilitychange", scheduleTick, { signal });

  return {
    setAnchorRect(rect: PixelPetAnchorRect | null): void {
      if (disposed) return;
      anchorRect = rect;
      syncLayout(false);
    },
    setHidden(nextHidden: boolean): void {
      if (disposed || hidden === nextHidden) return;
      hidden = nextHidden;
      syncLayout(false);
      if (!hidden) tick();
    },
    setMood(mood: PixelPetMood): void {
      if (disposed || currentMood === mood) return;
      currentMood = mood;
      nextMoodBeatAt = mood === "idle" ? Infinity : nowMs() + 900;
    },
    react(kind: PixelPetReaction): void {
      if (disposed || hidden || stageEl.getAttribute("data-visible") !== "1") return;
      const now = nowMs();
      for (const pet of pets) {
        if (pet.dragging || pet.flying || pet.returning || pet.petting) continue;
        if (kind === "done") {
          pet.mode = "happy";
          pet.modeUntil = now + 950;
          pet.symbol = { type: "spark", at: now, until: now + 1000 };
          spawnSpark(pet, 1);
          pet.squashAt = now;
          pet.squashAmp = 0.14;
          pet.squashMs = 240;
        } else {
          pet.mode = "wow";
          pet.modeUntil = now + 1000;
          pet.symbol = { type: "bang", at: now, until: now + 1050 };
          pet.squashAt = now;
          pet.squashAmp = 0.18;
          pet.squashMs = 220;
        }
      }
      kickMotion();
    },
    dispose(): void {
      if (disposed) return;
      disposed = true;
      abortController.abort();
      if (tickTimer !== null) {
        window.clearInterval(tickTimer);
        tickTimer = null;
      }
      if (occlusionTimer !== null) {
        window.clearInterval(occlusionTimer);
        occlusionTimer = null;
      }
      if (tickPending !== null) {
        window.clearTimeout(tickPending);
        tickPending = null;
      }
      stopMotion();
      for (const pet of pets) {
        cancelHold(pet);
        pet.el.remove();
      }
      pets.length = 0;
    },
  };
}
