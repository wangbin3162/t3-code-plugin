import { Toolbar } from "@base-ui/react/toolbar";
import type { ProviderInstanceId } from "@t3tools/contracts/providerInstance";
import { memo, type Dispatch, type SetStateAction, useLayoutEffect, useRef, useState } from "react";
import { msg, T, useMessages } from "gt-react";
import { PlusIcon, StarIcon } from "lucide-react";
import { ProviderInstanceIcon } from "./ProviderInstanceIcon";
import { Tooltip, TooltipPopup, TooltipTrigger } from "../ui/tooltip";
import { cn } from "~/lib/utils";
import type { MessageResolver } from "../../i18n/messages";
import {
  isProviderInstancePickerReady,
  shouldShowInstanceBadge,
  type ProviderInstanceEntry,
} from "../../providerInstances";

function describeUnavailableInstance(
  entry: ProviderInstanceEntry,
  resolve: MessageResolver,
): string {
  const label = entry.displayName;
  // An unavailable instance (a driver this build lacks or the policy leaves out) says why instead.
  if ((!entry.enabled && entry.isAvailable) || entry.status === "disabled") {
    return resolve(msg`${{ label }}: Disabled in settings.`);
  }
  if (entry.status === "ready" && entry.isAvailable) {
    return label;
  }
  const message = entry.snapshot.message?.trim();
  if (message) {
    return resolve(
      entry.status === "error"
        ? msg`${{ label }}: Unavailable. ${{ message }}`
        : entry.status === "warning"
          ? msg`${{ label }}: Limited. ${{ message }}`
          : msg`${{ label }}: Not ready. ${{ message }}`,
    );
  }
  return resolve(
    entry.status === "error"
      ? msg`${{ label }}: Unavailable.`
      : entry.status === "warning"
        ? msg`${{ label }}: Limited.`
        : msg`${{ label }}: Not ready.`,
  );
}

const RAIL_BUTTON_CLASS_NAME =
  "relative isolate flex cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-foreground/10 focus-visible:bg-foreground/10 focus-visible:outline-none";

const ModelPickerSidebarItem = memo(function ModelPickerSidebarItem(props: {
  entry: ProviderInstanceEntry;
  instanceEntries: ReadonlyArray<ProviderInstanceEntry>;
  badgeText: string | undefined;
  selected: boolean;
  hovered: boolean;
  horizontal: boolean;
  disabledInstanceIds: ReadonlySet<ProviderInstanceId> | undefined;
  selectableUnavailableInstanceIds: ReadonlySet<ProviderInstanceId> | undefined;
  getDisabledInstanceTooltip: ((entry: ProviderInstanceEntry) => string) | undefined;
  messageResolver: MessageResolver;
  onSelectInstance: (instanceId: ProviderInstanceId | "favorites") => void;
  setHoveredInstanceId: Dispatch<SetStateAction<ProviderInstanceId | null>>;
}) {
  const isUnavailable = !isProviderInstancePickerReady(props.entry);
  const isContextDisabled = props.disabledInstanceIds?.has(props.entry.instanceId) ?? false;
  const unavailableSelectionIsReachable =
    props.selectableUnavailableInstanceIds?.has(props.entry.instanceId) ?? false;
  const isDisabled = (isUnavailable && !unavailableSelectionIsReachable) || isContextDisabled;
  const showInstanceBadge = shouldShowInstanceBadge(props.entry, props.instanceEntries);
  const tooltip = isUnavailable
    ? describeUnavailableInstance(props.entry, props.messageResolver)
    : isContextDisabled
      ? (props.getDisabledInstanceTooltip?.(props.entry) ?? props.entry.displayName)
      : props.entry.displayName;
  const tooltipSide = props.horizontal ? "top" : "left";
  const tooltipSideOffset = props.horizontal ? 6 : 8;

  const button = (
    <Toolbar.Button
      className={cn(
        RAIL_BUTTON_CLASS_NAME,
        props.horizontal ? "size-7 shrink-0" : "aspect-square w-full",
        props.selected && props.horizontal && "bg-foreground/[0.06]",
        isDisabled && "cursor-not-allowed opacity-50 hover:bg-transparent",
      )}
      data-provider-accent-color={props.entry.accentColor}
      onClick={() => !isDisabled && props.onSelectInstance(props.entry.instanceId)}
      onMouseEnter={() => props.setHoveredInstanceId(props.entry.instanceId)}
      onMouseLeave={() =>
        props.setHoveredInstanceId((current) =>
          current === props.entry.instanceId ? null : current,
        )
      }
      onFocus={() => props.setHoveredInstanceId(props.entry.instanceId)}
      onBlur={() =>
        props.setHoveredInstanceId((current) =>
          current === props.entry.instanceId ? null : current,
        )
      }
      disabled={isDisabled}
      focusableWhenDisabled={!isDisabled}
      aria-pressed={props.selected}
      type="button"
      aria-label={isUnavailable || isContextDisabled ? tooltip : props.entry.displayName}
    >
      <ProviderInstanceIcon
        instanceId={props.entry.instanceId}
        driverKind={props.entry.driverKind}
        displayName={props.entry.displayName}
        accentColor={props.entry.accentColor}
        acpRegistryAgentId={props.entry.acpRegistryAgentId}
        acpRegistryIconUrl={props.entry.acpRegistryIconUrl}
        showBadge={showInstanceBadge}
        badgeText={props.badgeText}
        className={props.horizontal ? "z-30 size-4.5" : "z-30 size-6"}
        iconClassName={props.horizontal ? "size-4" : "size-5"}
        indicatorBackground={
          props.hovered && !isDisabled
            ? "var(--muted)"
            : props.selected
              ? "var(--background)"
              : "color-mix(in oklab, var(--muted) 30%, transparent)"
        }
      />
    </Toolbar.Button>
  );

  const trigger = isDisabled ? (
    <span className={cn("relative", props.horizontal ? "inline-flex shrink-0" : "block w-full")}>
      {button}
    </span>
  ) : (
    button
  );

  return (
    <div
      className={cn("relative", props.horizontal ? "shrink-0" : "w-full")}
      data-model-picker-provider={props.entry.instanceId}
    >
      <Tooltip>
        <TooltipTrigger render={trigger} />
        <TooltipPopup side={tooltipSide} sideOffset={tooltipSideOffset} align="center">
          {tooltip}
        </TooltipPopup>
      </Tooltip>
    </div>
  );
});

export const ModelPickerSidebar = memo(function ModelPickerSidebar(props: {
  selectedInstanceId: ProviderInstanceId | "favorites";
  onSelectInstance: (instanceId: ProviderInstanceId | "favorites") => void;
  onFocusList: () => void;
  instanceEntries: ReadonlyArray<ProviderInstanceEntry>;
  /** Resolved over the picker's full instance list, so the bar matches the rows and trigger. */
  badgeTextByInstanceId: ReadonlyMap<ProviderInstanceId, string>;
  orientation?: "horizontal" | "vertical";
  showFavorites?: boolean;
  disabledInstanceIds?: ReadonlySet<ProviderInstanceId>;
  selectableUnavailableInstanceIds?: ReadonlySet<ProviderInstanceId>;
  getDisabledInstanceTooltip?: (entry: ProviderInstanceEntry) => string;
  /** Pins an Add provider action after the scrolling provider list. */
  onAddProvider?: () => void;
}) {
  const m = useMessages();
  const orientation = props.orientation ?? "horizontal";
  const horizontal = orientation === "horizontal";
  const showFavorites = props.showFavorites ?? true;
  const tooltipSide = horizontal ? "top" : "left";
  const tooltipSideOffset = horizontal ? 6 : 8;
  const [hoveredInstanceId, setHoveredInstanceId] = useState<ProviderInstanceId | null>(null);
  const sidebarContentRef = useRef<HTMLDivElement>(null);
  const [indicatorOffset, setIndicatorOffset] = useState<number | null>(null);
  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- reads the selected provider item's DOM offset to position the selection indicator
  useLayoutEffect(() => {
    const content = sidebarContentRef.current;
    if (!content) {
      return;
    }
    const selectedItem = Array.from(
      content.querySelectorAll<HTMLElement>("[data-model-picker-provider]"),
    ).find((item) => item.dataset.modelPickerProvider === props.selectedInstanceId);
    if (!selectedItem) {
      setIndicatorOffset(null);
      return;
    }
    setIndicatorOffset(
      horizontal
        ? selectedItem.offsetLeft + selectedItem.offsetWidth / 2 - 8
        : selectedItem.offsetTop + selectedItem.offsetHeight / 2 - 10,
    );
  }, [
    horizontal,
    // Adding, removing or reordering providers moves the selected item, so the indicator re-measures.
    props.instanceEntries,
    props.selectedInstanceId,
    showFavorites,
  ]);

  return (
    <Toolbar.Root
      className={cn(
        "flex shrink-0 overflow-hidden bg-muted/30",
        horizontal ? "w-full flex-row items-center border-b border-border/70" : "w-11 flex-col",
      )}
      data-model-picker-sidebar="true"
      aria-label={m(msg("Providers"))}
      orientation={orientation}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (horizontal ? event.key === "ArrowDown" : event.key === "ArrowRight") {
          event.preventDefault();
          props.onFocusList();
          return;
        }
      }}
    >
      <div
        className={cn(
          "min-h-0 min-w-0 flex-1 overscroll-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          horizontal ? "overflow-x-auto overflow-y-hidden" : "overflow-y-auto",
        )}
      >
        <div
          ref={sidebarContentRef}
          className={cn(
            "relative flex",
            horizontal
              ? "min-w-full flex-row items-center gap-0.5 px-1.5 py-1"
              : "min-h-full flex-col gap-1 p-1",
          )}
        >
          {indicatorOffset !== null ? (
            <div
              data-model-picker-selected-indicator="true"
              className={cn(
                "pointer-events-none absolute z-10 rounded-full bg-primary ease-out forced-colors:bg-[Highlight] motion-reduce:transition-none",
                horizontal
                  ? "bottom-0 h-0.5 w-4 transition-[left] duration-200"
                  : "right-1 h-5 w-0.75 transition-[top] duration-200",
              )}
              style={horizontal ? { left: indicatorOffset } : { top: indicatorOffset }}
            />
          ) : null}
          {showFavorites ? (
            <>
              <div
                className={cn("relative", horizontal ? "shrink-0" : "w-full")}
                data-model-picker-provider="favorites"
              >
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Toolbar.Button
                        className={cn(
                          RAIL_BUTTON_CLASS_NAME,
                          horizontal ? "size-7 shrink-0" : "aspect-square w-full",
                          props.selectedInstanceId === "favorites" &&
                            horizontal &&
                            "bg-foreground/[0.06]",
                        )}
                        onClick={() => props.onSelectInstance("favorites")}
                        type="button"
                        aria-label={m(msg("Favorites"))}
                        aria-pressed={props.selectedInstanceId === "favorites"}
                      >
                        <StarIcon
                          className={cn(
                            "shrink-0 fill-current",
                            horizontal ? "size-3.5" : "size-5",
                          )}
                          aria-hidden
                        />
                      </Toolbar.Button>
                    }
                  />
                  <TooltipPopup side={tooltipSide} sideOffset={tooltipSideOffset} align="center">
                    <T>Favorites</T>
                  </TooltipPopup>
                </Tooltip>
              </div>
              <div
                className={cn(
                  "shrink-0 border-border/70",
                  horizontal ? "mx-0.5 h-4 border-l" : "border-b",
                )}
                aria-hidden="true"
              />
            </>
          ) : null}

          {props.instanceEntries.map((entry) => (
            <ModelPickerSidebarItem
              key={entry.instanceId}
              entry={entry}
              instanceEntries={props.instanceEntries}
              badgeText={props.badgeTextByInstanceId.get(entry.instanceId)}
              selected={props.selectedInstanceId === entry.instanceId}
              hovered={hoveredInstanceId === entry.instanceId}
              horizontal={horizontal}
              disabledInstanceIds={props.disabledInstanceIds}
              selectableUnavailableInstanceIds={props.selectableUnavailableInstanceIds}
              getDisabledInstanceTooltip={props.getDisabledInstanceTooltip}
              messageResolver={m}
              onSelectInstance={props.onSelectInstance}
              setHoveredInstanceId={setHoveredInstanceId}
            />
          ))}
        </div>
      </div>
      {props.onAddProvider ? (
        <div
          className={cn(
            "shrink-0",
            horizontal ? "flex items-center border-l border-border/70 px-1 py-1" : "p-1 pt-0",
          )}
        >
          <Tooltip>
            <TooltipTrigger
              render={
                <Toolbar.Button
                  className={cn(
                    RAIL_BUTTON_CLASS_NAME,
                    horizontal ? "size-7 shrink-0" : "aspect-square w-full",
                    "text-muted-foreground hover:text-foreground focus-visible:text-foreground",
                  )}
                  onClick={props.onAddProvider}
                  type="button"
                  aria-label={m(msg("Add provider"))}
                >
                  <PlusIcon
                    className={cn("shrink-0", horizontal ? "size-3.5" : "size-5")}
                    aria-hidden
                  />
                </Toolbar.Button>
              }
            />
            <TooltipPopup side={tooltipSide} sideOffset={tooltipSideOffset} align="center">
              <T>Add provider</T>
            </TooltipPopup>
          </Tooltip>
        </div>
      ) : null}
    </Toolbar.Root>
  );
});
