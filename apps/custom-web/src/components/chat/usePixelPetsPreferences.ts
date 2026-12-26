import { useSyncExternalStore } from "react";

import type { PixelPetsMode } from "./pixelPetsEngine";

export interface PixelPetsPreferences {
  readonly enabled: boolean;
  readonly pets: PixelPetsMode;
}

const STORAGE_KEY = "t3-custom-pixel-pets:v1";

export const DEFAULT_PIXEL_PETS_PREFERENCES: PixelPetsPreferences = Object.freeze({
  enabled: true,
  pets: "both",
});

export const PIXEL_PETS_MODE_OPTIONS: ReadonlyArray<{
  readonly value: PixelPetsMode;
  readonly label: string;
}> = Object.freeze([
  Object.freeze({ value: "both", label: "Clawd & Cat" }),
  Object.freeze({ value: "clawd", label: "Clawd only" }),
  Object.freeze({ value: "cat", label: "Cat only" }),
]);

function isPixelPetsMode(value: unknown): value is PixelPetsMode {
  return value === "both" || value === "clawd" || value === "cat";
}

function readPreferences(): PixelPetsPreferences {
  if (typeof window === "undefined") return DEFAULT_PIXEL_PETS_PREFERENCES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PIXEL_PETS_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<PixelPetsPreferences> | null;
    if (!parsed || typeof parsed !== "object") return DEFAULT_PIXEL_PETS_PREFERENCES;
    return {
      enabled: typeof parsed.enabled === "boolean" ? parsed.enabled : true,
      pets: isPixelPetsMode(parsed.pets) ? parsed.pets : "both",
    };
  } catch {
    return DEFAULT_PIXEL_PETS_PREFERENCES;
  }
}

let cachedSnapshot: PixelPetsPreferences = readPreferences();
const listeners = new Set<() => void>();
let storageListenerAttached = false;

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

function handleStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  cachedSnapshot = readPreferences();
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

function getSnapshot(): PixelPetsPreferences {
  return cachedSnapshot;
}

function getServerSnapshot(): PixelPetsPreferences {
  return DEFAULT_PIXEL_PETS_PREFERENCES;
}

export function updatePixelPetsPreferences(patch: Partial<PixelPetsPreferences>): void {
  const next: PixelPetsPreferences = {
    enabled: patch.enabled ?? cachedSnapshot.enabled,
    pets: patch.pets ?? cachedSnapshot.pets,
  };
  cachedSnapshot = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota / privacy mode storage failures.
    }
  }
  notify();
}

export function usePixelPetsPreferences(): PixelPetsPreferences {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
