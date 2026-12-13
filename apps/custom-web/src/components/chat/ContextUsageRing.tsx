import type { ContextWindowSnapshot } from "@t3tools/client-runtime/state/context-window";

import { useFormattingLocale } from "~/i18n/I18nProvider";
import { formatContextWindowTokens } from "~/lib/contextWindow";
import { cn } from "~/lib/utils";
import { Tooltip, TooltipPopup, TooltipTrigger } from "../ui/tooltip";
import type { ComposerControlSize } from "./ComposerControl";

export function ContextUsageRing({
  contextWindow,
  size = "sm",
}: {
  readonly contextWindow: ContextWindowSnapshot | null;
  readonly size?: ComposerControlSize;
}) {
  const locale = useFormattingLocale();
  const usedTokens = contextWindow?.usedTokens ?? null;
  const maxTokens = contextWindow?.maxTokens ?? null;
  const usedPercentage = contextWindow?.usedPercentage ?? null;
  if (usedTokens === null || maxTokens === null || usedPercentage === null) return null;

  const dimension = size === "xs" ? 12 : 14;
  const stroke = size === "xs" ? 1.25 : 1.5;
  const radius = (dimension - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.max(0, Math.min(100, usedPercentage));
  const roundedPercentage = Math.round(percentage);
  const label = `${formatContextWindowTokens(usedTokens, locale)} / ${formatContextWindowTokens(maxTokens, locale)} (${roundedPercentage}%)`;

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <span
            role="img"
            tabIndex={0}
            aria-label={label}
            data-context-usage-ring={roundedPercentage}
            className={cn(
              "inline-flex shrink-0 items-center gap-1 rounded-(--control-radius) outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
              percentage >= 85
                ? "text-destructive"
                : percentage >= 60
                  ? "text-warning"
                  : "text-muted-foreground",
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
            className="stroke-border"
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
            "tabular-nums leading-none text-muted-foreground",
            size === "xs" ? "text-[9px]" : "text-[10px]",
          )}
        >
          {roundedPercentage}%
        </span>
      </TooltipTrigger>
      <TooltipPopup side="top">{label}</TooltipPopup>
    </Tooltip>
  );
}
