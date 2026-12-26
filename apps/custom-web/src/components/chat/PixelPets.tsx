import { type RefObject, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";

import "./pixelPets.css";
import {
  createPixelPetsController,
  type PixelPetAnchorRect,
  type PixelPetMood,
  type PixelPetsController,
  type PixelPetsMode,
} from "./pixelPetsEngine";

export interface PixelPetsProps {
  readonly anchorRef: RefObject<HTMLElement | null>;
  readonly hidden?: boolean;
  readonly drawerOpen?: boolean;
  readonly mode?: PixelPetsMode;
  readonly mood?: PixelPetMood;
  readonly running?: boolean;
}

function readAnchorRect(el: HTMLElement | null): PixelPetAnchorRect | null {
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;
  return {
    top: rect.top,
    right: rect.right,
    bottom: rect.bottom,
    left: rect.left,
    width: rect.width,
    height: rect.height,
  };
}

function isSameRect(a: PixelPetAnchorRect | null, b: PixelPetAnchorRect | null): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  return (
    Math.abs(a.top - b.top) < 0.5 &&
    Math.abs(a.right - b.right) < 0.5 &&
    Math.abs(a.width - b.width) < 0.5 &&
    Math.abs(a.height - b.height) < 0.5
  );
}

const TRACK_GRACE_MS = 500;
const TRACK_CHANGE_EXTEND_MS = 120;

function collectAncestors(el: HTMLElement | null): HTMLElement[] {
  const nodes: HTMLElement[] = [];
  let node: HTMLElement | null = el;
  while (node && node !== document.body && node !== document.documentElement) {
    nodes.push(node);
    node = node.parentElement;
  }
  return nodes;
}

/**
 * 在 document.body 顶部 portal 渲染可交互的像素宠物，
 * 通过全链路祖先 ResizeObserver / MutationObserver + 动画期 rAF 追踪，紧贴输入框右上沿。
 */
export function PixelPets({
  anchorRef,
  hidden = false,
  drawerOpen = false,
  mode = "both",
  mood = "idle",
  running = false,
}: PixelPetsProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<PixelPetsController | null>(null);
  const shouldHide = hidden || drawerOpen;
  const shouldHideRef = useRef(shouldHide);
  const moodRef = useRef(mood);
  const wasRunningRef = useRef(running);

  useLayoutEffect(() => {
    shouldHideRef.current = shouldHide;
    controllerRef.current?.setHidden(shouldHide);
  }, [shouldHide]);

  useLayoutEffect(() => {
    moodRef.current = mood;
    controllerRef.current?.setMood(mood);
  }, [mood]);

  useLayoutEffect(() => {
    const wasRunning = wasRunningRef.current;
    wasRunningRef.current = running;
    if (wasRunning && !running) {
      controllerRef.current?.react("done");
    }
  }, [running]);

  useLayoutEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const controller = createPixelPetsController(stageEl, { pets: mode });
    controllerRef.current = controller;
    controller.setHidden(shouldHideRef.current);
    controller.setMood(moodRef.current);

    let lastRect: PixelPetAnchorRect | null = null;
    let rafId: number | null = null;
    let trackUntil = 0;
    let observedAnchor: HTMLElement | null = null;
    let observedAncestors: HTMLElement[] = [];

    let resizeObserver: ResizeObserver | null = null;
    let mutationObserver: MutationObserver | null = null;

    const nowMs = () =>
      typeof performance !== "undefined" ? performance.now() : Date.now();

    const hasActiveAncestorAnimation = (): boolean => {
      for (const node of observedAncestors) {
        if (typeof node.getAnimations !== "function") continue;
        const animations = node.getAnimations();
        for (const anim of animations) {
          if (anim.playState === "running") return true;
        }
      }
      return false;
    };

    const bindObservers = (anchorEl: HTMLElement | null) => {
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
      observedAnchor = anchorEl;
      observedAncestors = collectAncestors(anchorEl);
      for (const node of observedAncestors) {
        resizeObserver?.observe(node);
        mutationObserver?.observe(node, {
          attributes: true,
          attributeFilter: ["class", "style"],
        });
      }
    };

    const syncRect = (): boolean => {
      const anchorEl = anchorRef.current;
      if (anchorEl !== observedAnchor) {
        bindObservers(anchorEl);
      }
      const nextRect = readAnchorRect(anchorEl);
      if (!isSameRect(lastRect, nextRect)) {
        lastRect = nextRect;
        controller.setAnchorRect(nextRect);
        return true;
      }
      return false;
    };

    const step = () => {
      rafId = null;
      const changed = syncRect();
      const now = nowMs();
      if (changed) {
        trackUntil = Math.max(trackUntil, now + TRACK_CHANGE_EXTEND_MS);
      }
      if (now < trackUntil || hasActiveAncestorAnimation()) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    const scheduleSync = (trackAnimations = false) => {
      if (trackAnimations) {
        trackUntil = Math.max(trackUntil, nowMs() + TRACK_GRACE_MS);
      }
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(step);
    };

    const onResize = () => scheduleSync(true);
    const onScroll = () => scheduleSync(false);
    const onAnimationEvent = (event: Event, trackAnimations: boolean) => {
      const anchorEl = anchorRef.current;
      const target = event.target;
      if (
        anchorEl &&
        target instanceof Node &&
        (target.contains(anchorEl) || anchorEl.contains(target))
      ) {
        scheduleSync(trackAnimations);
      }
    };
    const onMotionStart = (event: Event) => onAnimationEvent(event, true);
    const onMotionEnd = (event: Event) => onAnimationEvent(event, false);

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => scheduleSync(true));
    }
    if (typeof MutationObserver !== "undefined") {
      mutationObserver = new MutationObserver(() => scheduleSync(true));
    }

    // 监听锚点至 body 之间的全部祖先，确保 draft hero 下沉、面板开合与 FLIP 动画都能实时同步。
    bindObservers(anchorRef.current);
    syncRect();
    if (hasActiveAncestorAnimation()) {
      scheduleSync(true);
    }

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    document.addEventListener("transitionrun", onMotionStart, { passive: true, capture: true });
    document.addEventListener("transitionend", onMotionEnd, { passive: true, capture: true });
    document.addEventListener("animationstart", onMotionStart, { passive: true, capture: true });
    document.addEventListener("animationend", onMotionEnd, { passive: true, capture: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll, true);
      document.removeEventListener("transitionrun", onMotionStart, true);
      document.removeEventListener("transitionend", onMotionEnd, true);
      document.removeEventListener("animationstart", onMotionStart, true);
      document.removeEventListener("animationend", onMotionEnd, true);
      controller.dispose();
      controllerRef.current = null;
    };
  }, [anchorRef, mode]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={stageRef}
      className="t3-pixel-pets"
      role="group"
      aria-label="像素宠物"
      data-visible="0"
      aria-hidden="true"
    />,
    document.body,
  );
}
