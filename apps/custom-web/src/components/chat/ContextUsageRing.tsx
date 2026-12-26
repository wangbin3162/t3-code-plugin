import type { ScopedThreadRef } from "@t3tools/contracts/environment";
import type { OrchestrationV2ProviderTurn } from "@t3tools/contracts/orchestrationV2";
import type { ContextWindowSnapshot } from "@t3tools/client-runtime/state/context-window";
import * as DateTime from "effect/DateTime";
import { GaugeIcon } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";

import { useFormattingLocale } from "~/i18n/I18nProvider";
import { formatContextWindowTokens } from "~/lib/contextWindow";
import { cn } from "~/lib/utils";
import { useAssistantMessageText } from "~/state/entities";
import { Tooltip, TooltipPopup, TooltipTrigger } from "../ui/tooltip";
import type { ComposerControlSize } from "./ComposerControl";

export type TurnTokenRateSnapshot = {
  readonly tokensPerSecond: number;
  readonly outputTokens: number;
  readonly durationMs: number;
};

const MIN_DURATION_MS = 250;
const LIVE_WINDOW_MS = 2500;
const LIVE_MIN_ELAPSED_MS = 150;
const CJK_CHAR_RE = /[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/g;

function estimateTokens(text: string): number {
  if (!text) return 0;
  const cjkMatches = text.match(CJK_CHAR_RE);
  const cjkCount = cjkMatches ? cjkMatches.length : 0;
  const otherCount = Math.max(0, text.length - cjkCount);
  // Modern tokenizers average ~0.65 tok/char for CJK and ~0.28 tok/char for Latin/code.
  return cjkCount * 0.65 + otherCount * 0.28;
}

function validRate(outputTokens: number | null | undefined, durationMs: number | null | undefined) {
  if (
    typeof outputTokens !== "number" ||
    !Number.isFinite(outputTokens) ||
    outputTokens <= 0 ||
    typeof durationMs !== "number" ||
    !Number.isFinite(durationMs) ||
    durationMs < MIN_DURATION_MS
  ) {
    return null;
  }
  const tokensPerSecond = outputTokens / (durationMs / 1000);
  if (!Number.isFinite(tokensPerSecond) || tokensPerSecond <= 0) return null;
  return { tokensPerSecond, outputTokens, durationMs };
}

/**
 * Derives the most recent completed turn's average output token throughput (tokens per second).
 * Prefers per-turn `turnTokenUsage.outputTokens` divided by turn wall time, then falls back to
 * `lastOutputTokens / durationMs` from the provider thread snapshot when available.
 */
export function deriveLatestTurnTokenRate(
  turns: ReadonlyArray<
    Pick<
      OrchestrationV2ProviderTurn,
      "providerThreadId" | "status" | "startedAt" | "completedAt" | "turnTokenUsage"
    >
  >,
  activeProviderThreadId: string | null | undefined,
  contextWindow: ContextWindowSnapshot | null,
): TurnTokenRateSnapshot | null {
  for (let index = turns.length - 1; index >= 0; index -= 1) {
    const turn = turns[index];
    if (!turn) continue;
    if (activeProviderThreadId != null && turn.providerThreadId !== activeProviderThreadId) {
      continue;
    }
    if (turn.status !== "completed" || turn.startedAt === null || turn.completedAt === null) {
      continue;
    }
    const outputTokens = turn.turnTokenUsage?.outputTokens;
    const durationMs =
      DateTime.toEpochMillis(turn.completedAt) - DateTime.toEpochMillis(turn.startedAt);
    const rate = validRate(outputTokens, durationMs);
    if (rate !== null) return rate;
  }
  return validRate(contextWindow?.lastOutputTokens, contextWindow?.durationMs);
}

function formatTokensPerSecond(rate: number): string {
  return rate >= 10 ? String(Math.round(rate)) : rate.toFixed(1);
}

function formatTurnDuration(durationMs: number): string {
  const seconds = durationMs / 1000;
  return seconds >= 10 ? `${Math.round(seconds)}s` : `${seconds.toFixed(1)}s`;
}

type LiveSample = { readonly at: number; readonly tokens: number };

/**
 * Isolated leaf subscriber so live token delta updates only re-render this small badge,
 * never ChatView or ChatComposer.
 */
const TokenRateBadge = memo(function TokenRateBadge({
  fallbackRate,
  streamingThreadRef,
  streamingItemId,
  size,
  pillClass,
  textSizeClass,
}: {
  readonly fallbackRate: TurnTokenRateSnapshot | null;
  readonly streamingThreadRef: ScopedThreadRef | null;
  readonly streamingItemId: string | null;
  readonly size: ComposerControlSize;
  readonly pillClass: string;
  readonly textSizeClass: string;
}) {
  const locale = useFormattingLocale();
  const isStreaming = streamingThreadRef !== null && streamingItemId !== null;
  const streamingText = useAssistantMessageText(
    isStreaming ? streamingThreadRef : null,
    isStreaming ? streamingItemId : undefined,
  );
  const trackerRef = useRef<{
    itemId: string | null;
    samples: LiveSample[];
    smoothed: number | null;
  }>({ itemId: null, samples: [], smoothed: null });
  const [liveState, setLiveState] = useState<{
    readonly itemId: string;
    readonly rate: number;
  } | null>(null);

  useEffect(() => {
    const tracker = trackerRef.current;
    if (!isStreaming || streamingItemId === null) {
      tracker.itemId = null;
      tracker.samples = [];
      tracker.smoothed = null;
      return;
    }
    if (tracker.itemId !== streamingItemId) {
      tracker.itemId = streamingItemId;
      tracker.samples = [];
      tracker.smoothed = null;
    }
    if (!streamingText) return;
    const now = performance.now();
    const tokens = estimateTokens(streamingText);
    const samples = tracker.samples;
    const prev = samples[samples.length - 1];
    if (prev && tokens <= prev.tokens) return;
    samples.push({ at: now, tokens });
    const cutoff = now - LIVE_WINDOW_MS;
    while (samples.length > 2 && samples[0]!.at < cutoff) {
      samples.shift();
    }
    if (samples.length < 2) return;
    const first = samples[0]!;
    const last = samples[samples.length - 1]!;
    const elapsedMs = last.at - first.at;
    const deltaTokens = last.tokens - first.tokens;
    if (elapsedMs < LIVE_MIN_ELAPSED_MS || deltaTokens <= 0) return;
    const rawRate = deltaTokens / (elapsedMs / 1000);
    if (!Number.isFinite(rawRate) || rawRate <= 0) return;
    const smoothed = tracker.smoothed === null ? rawRate : tracker.smoothed * 0.45 + rawRate * 0.55;
    tracker.smoothed = smoothed;
    setLiveState({ itemId: streamingItemId, rate: smoothed });
  }, [isStreaming, streamingItemId, streamingText]);

  const activeLiveRate =
    isStreaming && liveState !== null && liveState.itemId === streamingItemId
      ? liveState.rate
      : null;

  if (activeLiveRate === null && fallbackRate === null) return null;

  const isEstimate = activeLiveRate !== null;
  const formattedRate = formatTokensPerSecond(
    activeLiveRate !== null ? activeLiveRate : fallbackRate!.tokensPerSecond,
  );
  const rateText = `${formattedRate} tok/s`;
  const rateLabel = isEstimate
    ? `${rateText} (live estimate)`
    : `${fallbackRate!.outputTokens.toLocaleString(locale)} tok / ${formatTurnDuration(fallbackRate!.durationMs)} (${rateText})`;

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <span
            role="img"
            tabIndex={0}
            aria-label={rateLabel}
            data-context-token-rate={formattedRate}
            data-context-token-rate-live={isEstimate ? "true" : undefined}
            className={cn(pillClass, "gap-1 text-success")}
          />
        }
      >
        <GaugeIcon
          aria-hidden="true"
          strokeWidth={1.9}
          className={cn("shrink-0", size === "xs" ? "size-3" : "size-3.5")}
        />
        <span className={cn("font-mono leading-none tabular-nums", textSizeClass)}>{rateText}</span>
      </TooltipTrigger>
      <TooltipPopup side="top">{rateLabel}</TooltipPopup>
    </Tooltip>
  );
});

export function ContextUsageRing({
  contextWindow,
  tokenRate = null,
  streamingThreadRef = null,
  streamingItemId = null,
  size = "sm",
}: {
  readonly contextWindow: ContextWindowSnapshot | null;
  readonly tokenRate?: TurnTokenRateSnapshot | null;
  readonly streamingThreadRef?: ScopedThreadRef | null;
  readonly streamingItemId?: string | null;
  readonly size?: ComposerControlSize;
}) {
  const locale = useFormattingLocale();
  const usedTokens = contextWindow?.usedTokens ?? null;
  const maxTokens = contextWindow?.maxTokens ?? null;
  const usedPercentage = contextWindow?.usedPercentage ?? null;
  const hasRing = usedTokens !== null && maxTokens !== null && usedPercentage !== null;
  const canStreamRate = streamingThreadRef !== null && streamingItemId !== null;
  if (!hasRing && tokenRate === null && !canStreamRate) return null;

  const dimension = size === "xs" ? 13 : 14;
  const stroke = size === "xs" ? 1.75 : 2;
  const radius = (dimension - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = hasRing ? Math.max(0, Math.min(100, usedPercentage)) : 0;
  const roundedPercentage = Math.round(percentage);
  const ringLabel = hasRing
    ? `${formatContextWindowTokens(usedTokens, locale)} / ${formatContextWindowTokens(maxTokens, locale)} (${roundedPercentage}%)`
    : "";
  const textSizeClass = size === "xs" ? "text-3xs" : "text-2xs";
  const pillClass = cn(
    "inline-flex shrink-0 cursor-default select-none items-center rounded-md transition-colors hover:bg-accent focus-visible:bg-accent outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
    size === "xs" ? "h-5 px-1" : "h-6 px-1.5",
  );

  return (
    <div className="mr-0.5 inline-flex shrink-0 items-center gap-0.5">
      {hasRing ? (
        <Tooltip>
          <TooltipTrigger
            render={
              <span
                role="img"
                tabIndex={0}
                aria-label={ringLabel}
                data-context-usage-ring={roundedPercentage}
                className={cn(
                  pillClass,
                  "gap-1.5",
                  percentage >= 85
                    ? "text-destructive"
                    : percentage >= 60
                      ? "text-warning"
                      : "text-primary",
                )}
              />
            }
          >
            <svg
              width={dimension}
              height={dimension}
              viewBox={`0 0 ${dimension} ${dimension}`}
              aria-hidden="true"
              className="shrink-0"
            >
              <circle
                cx={dimension / 2}
                cy={dimension / 2}
                r={radius}
                fill="none"
                className="stroke-foreground/12"
                strokeWidth={stroke}
              />
              <circle
                cx={dimension / 2}
                cy={dimension / 2}
                r={radius}
                fill="none"
                className="stroke-current"
                strokeWidth={stroke}
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - percentage / 100)}
                strokeLinecap="round"
                transform={`rotate(-90 ${dimension / 2} ${dimension / 2})`}
              />
            </svg>
            <span
              className={cn(
                "font-mono leading-none tabular-nums text-muted-foreground/70",
                textSizeClass,
              )}
            >
              {roundedPercentage}%
            </span>
          </TooltipTrigger>
          <TooltipPopup side="top">{ringLabel}</TooltipPopup>
        </Tooltip>
      ) : null}

      <TokenRateBadge
        fallbackRate={tokenRate}
        streamingThreadRef={streamingThreadRef}
        streamingItemId={streamingItemId}
        size={size}
        pillClass={pillClass}
        textSizeClass={textSizeClass}
      />
    </div>
  );
}
