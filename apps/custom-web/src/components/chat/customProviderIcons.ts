import { useSyncExternalStore } from "react";

export const PRESET_PROVIDER_ICON_IDS = [
  "xai",
  "cursor",
  "claude",
  "anthropic",
  "openai",
  "antigravity",
  "google",
  "openrouter",
  "ollama",
  "opencode",
  "pi",
  "copilot",
  "kiro",
  "fx",
  "muse",
  "github",
  "zed",
  "devin",
  "acp",
] as const;

export type PresetProviderIconId = (typeof PRESET_PROVIDER_ICON_IDS)[number];

export interface PresetProviderIconOption {
  readonly id: PresetProviderIconId;
  readonly label: string;
}

export const PRESET_PROVIDER_ICON_OPTIONS: ReadonlyArray<PresetProviderIconOption> = Object.freeze([
  { id: "xai", label: "Grok / xAI" },
  { id: "cursor", label: "Grok Build" },
  { id: "claude", label: "Claude" },
  { id: "anthropic", label: "Anthropic" },
  { id: "openai", label: "OpenAI / Codex" },
  { id: "antigravity", label: "Antigravity" },
  { id: "google", label: "Google / Gemini" },
  { id: "openrouter", label: "OpenRouter" },
  { id: "ollama", label: "Ollama" },
  { id: "opencode", label: "OpenCode" },
  { id: "pi", label: "Pi" },
  { id: "copilot", label: "Copilot" },
  { id: "kiro", label: "Kiro" },
  { id: "fx", label: "fx" },
  { id: "muse", label: "Muse" },
  { id: "github", label: "GitHub" },
  { id: "zed", label: "Zed" },
  { id: "devin", label: "Devin" },
  { id: "acp", label: "ACP Default" },
]);

const PRESET_ICON_SET = new Set<string>(PRESET_PROVIDER_ICON_IDS);

export type CustomProviderIconSpec =
  | { readonly kind: "preset"; readonly id: PresetProviderIconId }
  | { readonly kind: "emoji"; readonly value: string }
  | { readonly kind: "image"; readonly url: string };

export interface CustomProviderIconStoreSnapshot {
  readonly byInstanceId: Readonly<Record<string, CustomProviderIconSpec>>;
  readonly byDisplayName: Readonly<Record<string, CustomProviderIconSpec>>;
}

const STORAGE_KEY = "t3-custom-provider-icons:v1";
export const MAX_CUSTOM_IMAGE_BYTES = 128 * 1024;
const MAX_IMAGE_URL_LENGTH = 200_000;
const ALLOWED_DATA_IMAGE_PATTERN =
  /^data:image\/(?:png|jpeg|jpg|webp|gif|svg\+xml|x-icon|vnd\.microsoft\.icon)(?:;charset=[^;,]+)?(?:;base64)?,/i;

const EMPTY_SNAPSHOT: CustomProviderIconStoreSnapshot = Object.freeze({
  byInstanceId: Object.freeze({}),
  byDisplayName: Object.freeze({}),
});

export function normalizeProviderIconLookupName(displayName: string | null | undefined): string {
  return (displayName ?? "").trim().toLowerCase();
}

export function isPresetProviderIconId(value: unknown): value is PresetProviderIconId {
  return typeof value === "string" && PRESET_ICON_SET.has(value);
}

export function sanitizeCustomProviderImageUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > MAX_IMAGE_URL_LENGTH) return null;
  if (ALLOWED_DATA_IMAGE_PATTERN.test(trimmed)) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

export function sanitizeCustomProviderEmoji(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  // Keep at most 2 visible grapheme clusters (covers multi-codepoint emoji and 2-letter badges).
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    const segments = Array.from(segmenter.segment(trimmed), (part) => part.segment);
    const joined = segments.slice(0, 2).join("").trim();
    return joined || null;
  }
  return Array.from(trimmed).slice(0, 2).join("").trim() || null;
}

function parseIconSpec(raw: unknown): CustomProviderIconSpec | null {
  if (!raw || typeof raw !== "object") return null;
  const candidate = raw as Record<string, unknown>;
  if (candidate.kind === "preset" && isPresetProviderIconId(candidate.id)) {
    return { kind: "preset", id: candidate.id };
  }
  if (candidate.kind === "emoji" && typeof candidate.value === "string") {
    const value = sanitizeCustomProviderEmoji(candidate.value);
    return value ? { kind: "emoji", value } : null;
  }
  if (candidate.kind === "image" && typeof candidate.url === "string") {
    const url = sanitizeCustomProviderImageUrl(candidate.url);
    return url ? { kind: "image", url } : null;
  }
  return null;
}

function parseRecord(raw: unknown): Record<string, CustomProviderIconSpec> {
  if (!raw || typeof raw !== "object") return {};
  const result: Record<string, CustomProviderIconSpec> = {};
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    const trimmedKey = key.trim();
    if (!trimmedKey) continue;
    const spec = parseIconSpec(value);
    if (spec) result[trimmedKey] = spec;
  }
  return result;
}

function readSnapshot(): CustomProviderIconStoreSnapshot {
  if (typeof window === "undefined") return EMPTY_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_SNAPSHOT;
    const parsed = JSON.parse(raw) as Partial<CustomProviderIconStoreSnapshot> | null;
    if (!parsed || typeof parsed !== "object") return EMPTY_SNAPSHOT;
    return {
      byInstanceId: parseRecord(parsed.byInstanceId),
      byDisplayName: parseRecord(parsed.byDisplayName),
    };
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

let cachedSnapshot: CustomProviderIconStoreSnapshot = readSnapshot();
const listeners = new Set<() => void>();
let storageListenerAttached = false;

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

function handleStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  cachedSnapshot = readSnapshot();
  notify();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window !== "undefined" && !storageListenerAttached) {
    window.addEventListener("storage", handleStorage);
    storageListenerAttached = true;
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined" && storageListenerAttached) {
      window.removeEventListener("storage", handleStorage);
      storageListenerAttached = false;
    }
  };
}

function getSnapshot(): CustomProviderIconStoreSnapshot {
  return cachedSnapshot;
}

function getServerSnapshot(): CustomProviderIconStoreSnapshot {
  return EMPTY_SNAPSHOT;
}

function persistSnapshot(next: CustomProviderIconStoreSnapshot): void {
  cachedSnapshot = next;
  if (typeof window !== "undefined") {
    try {
      const isEmpty =
        Object.keys(next.byInstanceId).length === 0 && Object.keys(next.byDisplayName).length === 0;
      if (isEmpty) {
        window.localStorage.removeItem(STORAGE_KEY);
      } else {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      }
    } catch {
      // Ignore quota / privacy mode storage failures.
    }
  }
  notify();
}

export function useCustomProviderIconStore(): CustomProviderIconStoreSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function setCustomProviderIcon(input: {
  readonly instanceId: string;
  readonly displayName: string;
  readonly spec: CustomProviderIconSpec | null;
}): void {
  const byInstanceId = { ...cachedSnapshot.byInstanceId };
  const byDisplayName = { ...cachedSnapshot.byDisplayName };
  const nameKey = normalizeProviderIconLookupName(input.displayName);

  if (input.spec === null) {
    delete byInstanceId[input.instanceId];
    if (nameKey) delete byDisplayName[nameKey];
  } else {
    byInstanceId[input.instanceId] = input.spec;
    if (nameKey) byDisplayName[nameKey] = input.spec;
  }

  persistSnapshot({ byInstanceId, byDisplayName });
}

export function syncCustomProviderIconDisplayName(input: {
  readonly instanceId: string;
  readonly previousDisplayName: string;
  readonly nextDisplayName: string;
}): void {
  const spec = cachedSnapshot.byInstanceId[input.instanceId];
  if (!spec) return;
  const prevKey = normalizeProviderIconLookupName(input.previousDisplayName);
  const nextKey = normalizeProviderIconLookupName(input.nextDisplayName);
  if (prevKey === nextKey) return;

  const byDisplayName = { ...cachedSnapshot.byDisplayName };
  if (prevKey) delete byDisplayName[prevKey];
  if (nextKey) byDisplayName[nextKey] = spec;
  persistSnapshot({
    byInstanceId: cachedSnapshot.byInstanceId,
    byDisplayName,
  });
}

export function getCustomProviderIconOverride(
  store: CustomProviderIconStoreSnapshot,
  input: {
    readonly instanceId?: string | undefined;
    readonly displayName: string;
  },
): CustomProviderIconSpec | null {
  if (input.instanceId) {
    const byId = store.byInstanceId[input.instanceId];
    if (byId) return byId;
  }
  const nameKey = normalizeProviderIconLookupName(input.displayName);
  if (nameKey) {
    const byName = store.byDisplayName[nameKey];
    if (byName) return byName;
  }
  return null;
}

const AUTO_MATCH_RULES: ReadonlyArray<{
  readonly pattern: RegExp;
  readonly presetId: PresetProviderIconId;
}> = [
  { pattern: /grok|\bx\.?ai\b/i, presetId: "xai" },
  { pattern: /claude/i, presetId: "claude" },
  { pattern: /anthropic/i, presetId: "anthropic" },
  { pattern: /openai|codex|chatgpt|\bgpt\b/i, presetId: "openai" },
  { pattern: /antigravity|\bagy\b/i, presetId: "antigravity" },
  { pattern: /gemini|google/i, presetId: "google" },
  { pattern: /cursor/i, presetId: "cursor" },
  { pattern: /opencode/i, presetId: "opencode" },
  { pattern: /copilot/i, presetId: "copilot" },
  { pattern: /openrouter/i, presetId: "openrouter" },
  { pattern: /ollama/i, presetId: "ollama" },
  { pattern: /kiro/i, presetId: "kiro" },
  { pattern: /devin/i, presetId: "devin" },
  { pattern: /\bzed\b/i, presetId: "zed" },
  { pattern: /github/i, presetId: "github" },
  { pattern: /\bmuse\b/i, presetId: "muse" },
  { pattern: /\bpi\b/i, presetId: "pi" },
  { pattern: /\bfx\b/i, presetId: "fx" },
];

export function autoMatchLocalAcpProviderIcon(displayName: string): CustomProviderIconSpec | null {
  const trimmed = displayName.trim();
  if (!trimmed) return null;
  for (const rule of AUTO_MATCH_RULES) {
    if (rule.pattern.test(trimmed)) {
      return { kind: "preset", id: rule.presetId };
    }
  }
  return null;
}

export function presetProviderIconLabel(id: PresetProviderIconId): string {
  return PRESET_PROVIDER_ICON_OPTIONS.find((option) => option.id === id)?.label ?? id;
}

export function sameCustomProviderIconSpec(
  left: CustomProviderIconSpec | null,
  right: CustomProviderIconSpec | null,
): boolean {
  if (left === right) return true;
  if (!left || !right || left.kind !== right.kind) return false;
  if (left.kind === "preset" && right.kind === "preset") return left.id === right.id;
  if (left.kind === "emoji" && right.kind === "emoji") return left.value === right.value;
  if (left.kind === "image" && right.kind === "image") return left.url === right.url;
  return false;
}
