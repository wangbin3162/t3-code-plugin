import type { OrchestrationV2ProviderTurn } from "@t3tools/contracts/orchestrationV2";
import type { ContextWindowSnapshot } from "@t3tools/client-runtime/state/context-window";
import * as DateTime from "effect/DateTime";
import { GaugeIcon } from "lucide-react";

import { useFormattingLocale } from "~/i18n/I18nProvider";
import { formatContextWindowTokens } from "~/lib/contextWindow";
import { cn } from "~/lib/utils";
import { Tooltip, TooltipPopup, TooltipTrigger } from "../ui/tooltip";
import type { ComposerControlSize } from "./ComposerControl";

export type TurnTokenRateSnapshot = {
  readonly tokensPerSecond: number;
  readonly outputTokens: number;
  readonly durationMs: number;
};

const MIN_DURATION_MS = 250;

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

export function ContextUsageRing({
  contextWindow,
  tokenRate = null,
  size = "sm",
}: {
  readonly contextWindow: ContextWindowSnapshot | null;
  readonly tokenRate?: TurnTokenRateSnapshot | null;
  readonly size?: ComposerControlSize;
}) {
  const locale = useFormattingLocale();
  const usedTokens = contextWindow?.usedTokens ?? null;
  const maxTokens = contextWindow?.maxTokens ?? null;
  const usedPercentage = contextWindow?.usedPercentage ?? null;
  const hasRing = usedTokens !== null && maxTokens !== null && usedPercentage !== null;
  if (!hasRing && tokenRate === null) return null;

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
  const rateText = tokenRate ? `${formatTokensPerSecond(tokenRate.tokensPerSecond)} tok/s` : "";
  const rateLabel = tokenRate
    ? `${tokenRate.outputTokens.toLocaleString(locale)} tok / ${formatTurnDuration(tokenRate.durationMs)} (${rateText})`
    : "";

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

      {tokenRate !== null ? (
        <Tooltip>
          <TooltipTrigger
            render={
              <span
                role="img"
                tabIndex={0}
                aria-label={rateLabel}
                data-context-token-rate={formatTokensPerSecond(tokenRate.tokensPerSecond)}
                className={cn(pillClass, "gap-1 text-success")}
              />
            }
          >
            <GaugeIcon
              aria-hidden="true"
              strokeWidth={1.9}
              className={cn("shrink-0", size === "xs" ? "size-3" : "size-3.5")}
            />
            <span className={cn("font-mono leading-none tabular-nums", textSizeClass)}>
              {rateText}
            </span>
          </TooltipTrigger>
          <TooltipPopup side="top">{rateLabel}</TooltipPopup>
        </Tooltip>
      ) : null}
    </div>
  );
}
