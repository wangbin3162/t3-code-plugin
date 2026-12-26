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

/**
 * 在 document.body 顶部 portal 渲染可交互的像素宠物，
 * 通过 ResizeObserver + resize + scroll (capture) 紧贴输入框右上沿。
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

    const syncRect = () => {
      rafId = null;
      const nextRect = readAnchorRect(anchorRef.current);
      if (!isSameRect(lastRect, nextRect)) {
        lastRect = nextRect;
        controller.setAnchorRect(nextRect);
      }
    };

    const scheduleSync = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(syncRect);
    };

    syncRect();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(scheduleSync);
      const anchorEl = anchorRef.current;
      // 监听锚点及上层布局容器，以便侧边栏/详情面板开合导致水平位移时即时同步。
      let node: HTMLElement | null = anchorEl;
      let depth = 0;
      while (node && node !== document.body && depth < 8) {
        resizeObserver.observe(node);
        node = node.parentElement;
        depth += 1;
      }
    }

    window.addEventListener("resize", scheduleSync, { passive: true });
    window.addEventListener("scroll", scheduleSync, { passive: true, capture: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      resizeObserver?.disconnect();
      window.removeEventListener("resize", scheduleSync);
      window.removeEventListener("scroll", scheduleSync, true);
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
