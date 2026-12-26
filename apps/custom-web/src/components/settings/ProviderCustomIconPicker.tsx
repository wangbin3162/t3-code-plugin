import type { ProviderDriverKind } from "@t3tools/contracts/providerInstance";
import { CheckIcon, ChevronDownIcon, SparklesIcon, UploadIcon } from "lucide-react";
import { type ChangeEvent, useRef, useState } from "react";

import { useFormattingLocale } from "../../i18n/I18nProvider";
import { cn } from "../../lib/utils";
import {
  autoMatchLocalAcpProviderIcon,
  type CustomProviderIconSpec,
  getCustomProviderIconOverride,
  MAX_CUSTOM_IMAGE_BYTES,
  PRESET_PROVIDER_ICON_OPTIONS,
  presetProviderIconLabel,
  sameCustomProviderIconSpec,
  sanitizeCustomProviderEmoji,
  sanitizeCustomProviderImageUrl,
  setCustomProviderIcon,
  useCustomProviderIconStore,
} from "../chat/customProviderIcons";
import { CustomProviderIcon, ProviderInstanceIcon } from "../chat/ProviderInstanceIcon";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Popover, PopoverPopup, PopoverTrigger } from "../ui/popover";
import { SharedTooltipTrigger } from "../ui/shared-tooltip";
import { SettingResetButton, SettingsRow } from "./settingsLayout";

function iconTriggerLabel(input: {
  readonly isZh: boolean;
  readonly override: CustomProviderIconSpec | null;
  readonly autoMatched: CustomProviderIconSpec | null;
}): string {
  const { isZh, override, autoMatched } = input;
  if (!override) {
    if (autoMatched?.kind === "preset") {
      const label = presetProviderIconLabel(autoMatched.id);
      return isZh ? `自动 · ${label}` : `Auto · ${label}`;
    }
    return isZh ? "自动" : "Auto";
  }
  if (override.kind === "preset") {
    return presetProviderIconLabel(override.id);
  }
  if (override.kind === "emoji") {
    return isZh ? `字符 · ${override.value}` : `Text · ${override.value}`;
  }
  return isZh ? "自定义图片" : "Custom image";
}

export function ProviderCustomIconRow(props: {
  readonly instanceId: string;
  readonly driverKind: ProviderDriverKind;
  readonly displayName: string;
  readonly accentColor?: string | undefined;
  readonly acpRegistryAgentId?: string | undefined;
  readonly acpRegistryIconUrl?: string | undefined;
}) {
  const locale = useFormattingLocale();
  const isZh = locale?.toLowerCase().startsWith("zh") ?? false;
  const store = useCustomProviderIconStore();
  const override = getCustomProviderIconOverride(store, {
    instanceId: props.instanceId,
    displayName: props.displayName,
  });
  const isLocalAcp =
    props.driverKind === "acpRegistry" &&
    !props.acpRegistryAgentId?.trim() &&
    !props.acpRegistryIconUrl?.trim();
  const autoMatched = isLocalAcp ? autoMatchLocalAcpProviderIcon(props.displayName) : null;

  const [open, setOpen] = useState(false);
  const [emojiDraft, setEmojiDraft] = useState(override?.kind === "emoji" ? override.value : "");
  const [urlDraft, setUrlDraft] = useState(
    override?.kind === "image" && !override.url.startsWith("data:") ? override.url : "",
  );
  const [errorText, setErrorText] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const applySpec = (spec: CustomProviderIconSpec | null) => {
    setErrorText(null);
    setCustomProviderIcon({
      instanceId: props.instanceId,
      displayName: props.displayName,
      spec,
    });
  };

  const applyEmoji = () => {
    const value = sanitizeCustomProviderEmoji(emojiDraft);
    if (!value) {
      setErrorText(isZh ? "请输入 Emoji 或 1~2 个字符。" : "Enter an emoji or 1–2 characters.");
      return;
    }
    setEmojiDraft(value);
    applySpec({ kind: "emoji", value });
  };

  const applyImageUrl = () => {
    const url = sanitizeCustomProviderImageUrl(urlDraft);
    if (!url) {
      setErrorText(
        isZh
          ? "请输入有效的 http(s) 图片链接或上传本地图片。"
          : "Enter a valid http(s) image URL or upload a local image.",
      );
      return;
    }
    setUrlDraft(url.startsWith("data:") ? "" : url);
    applySpec({ kind: "image", url });
  };

  const handleFileSelected = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    if (file.size > MAX_CUSTOM_IMAGE_BYTES) {
      setErrorText(
        isZh
          ? `图片不能超过 ${Math.round(MAX_CUSTOM_IMAGE_BYTES / 1024)} KB。`
          : `Image must be smaller than ${Math.round(MAX_CUSTOM_IMAGE_BYTES / 1024)} KB.`,
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const sanitized = sanitizeCustomProviderImageUrl(result);
      if (!sanitized) {
        setErrorText(
          isZh
            ? "不支持该图片格式，请使用 PNG、SVG、WebP、JPG 或 ICO。"
            : "Unsupported image format. Use PNG, SVG, WebP, JPG, or ICO.",
        );
        return;
      }
      setUrlDraft("");
      applySpec({ kind: "image", url: sanitized });
    };
    reader.onerror = () => {
      setErrorText(isZh ? "读取图片失败，请重试。" : "Could not read the selected image.");
    };
    reader.readAsDataURL(file);
  };

  const triggerLabel = iconTriggerLabel({ isZh, override, autoMatched });

  return (
    <SettingsRow
      title={isZh ? "图标" : "Icon"}
      description={
        isZh
          ? "仅保存在本地浏览器。本地 ACP 默认会按名称自动识别常见品牌图标（如 grok → xAI）。"
          : "Stored locally in this browser. Local ACP commands auto-match common brand icons by name (e.g. grok → xAI)."
      }
      resetAction={
        override !== null ? (
          <SettingResetButton
            ariaLabel={isZh ? "恢复默认图标" : "Reset icon to automatic"}
            tooltip={isZh ? "恢复自动匹配" : "Reset to automatic"}
            onClick={() => applySpec(null)}
          />
        ) : null
      }
      control={
        <Popover
          open={open}
          onOpenChange={(nextOpen) => {
            setOpen(nextOpen);
            if (nextOpen) {
              setErrorText(null);
              setEmojiDraft(override?.kind === "emoji" ? override.value : "");
              setUrlDraft(
                override?.kind === "image" && !override.url.startsWith("data:") ? override.url : "",
              );
            }
          }}
        >
          <PopoverTrigger
            render={
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="min-w-36 justify-between gap-2"
              />
            }
          >
            <span className="flex min-w-0 items-center gap-2">
              <ProviderInstanceIcon
                instanceId={props.instanceId}
                driverKind={props.driverKind}
                displayName={props.displayName}
                accentColor={props.accentColor}
                acpRegistryAgentId={props.acpRegistryAgentId}
                acpRegistryIconUrl={props.acpRegistryIconUrl}
                size="compact"
                className="size-4"
                iconClassName="size-4"
              />
              <span className="truncate text-xs">{triggerLabel}</span>
            </span>
            <ChevronDownIcon className="size-3.5 shrink-0 opacity-60" aria-hidden />
          </PopoverTrigger>
          <PopoverPopup side="bottom" align="end" sideOffset={6} padding="none">
            <div className="grid w-76 gap-3 p-3">
              <button
                type="button"
                onClick={() => applySpec(null)}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5 text-left text-xs transition-colors",
                  override === null
                    ? "border-primary/50 bg-primary/8 text-foreground"
                    : "border-border/70 bg-transparent text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                )}
              >
                <span className="flex min-w-0 items-center gap-2">
                  {autoMatched ? (
                    <CustomProviderIcon spec={autoMatched} className="size-4" />
                  ) : (
                    <SparklesIcon className="size-3.5 shrink-0" aria-hidden />
                  )}
                  <span className="truncate font-medium">
                    {autoMatched?.kind === "preset"
                      ? isZh
                        ? `自动匹配（${presetProviderIconLabel(autoMatched.id)}）`
                        : `Automatic (${presetProviderIconLabel(autoMatched.id)})`
                      : isZh
                        ? "自动匹配（默认）"
                        : "Automatic (default)"}
                  </span>
                </span>
                {override === null ? (
                  <CheckIcon className="size-3.5 shrink-0 text-primary" aria-hidden />
                ) : null}
              </button>

              <div className="grid gap-1.5">
                <span className="text-[11px] font-medium text-muted-foreground">
                  {isZh ? "内置图标" : "Built-in icons"}
                </span>
                <div className="grid grid-cols-6 gap-1">
                  {PRESET_PROVIDER_ICON_OPTIONS.map((option) => {
                    const spec: CustomProviderIconSpec = { kind: "preset", id: option.id };
                    const selected = sameCustomProviderIconSpec(override, spec);
                    return (
                      <SharedTooltipTrigger
                        key={option.id}
                        label={option.label}
                        render={
                          <button
                            type="button"
                            onClick={() => applySpec(spec)}
                            aria-label={option.label}
                            aria-pressed={selected}
                            className={cn(
                              "flex size-9 items-center justify-center rounded-md border transition-colors",
                              selected
                                ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                                : "border-transparent bg-muted/35 hover:border-border hover:bg-muted/70",
                            )}
                          >
                            <CustomProviderIcon spec={spec} className="size-4.5" />
                          </button>
                        }
                      />
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-1.5 border-t border-border/60 pt-2.5">
                <span className="text-[11px] font-medium text-muted-foreground">
                  {isZh ? "Emoji 或 1~2 个字符" : "Emoji or 1–2 characters"}
                </span>
                <div className="flex items-center gap-1.5">
                  <Input
                    nativeInput
                    size="compact"
                    value={emojiDraft}
                    onChange={(event) => {
                      setEmojiDraft(event.currentTarget.value);
                      setErrorText(null);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        applyEmoji();
                      }
                    }}
                    placeholder={isZh ? "如 ⚡、🐳、DS" : "e.g. ⚡, 🐳, DS"}
                    aria-label={isZh ? "自定义 Emoji 或字符" : "Custom emoji or text"}
                    className="flex-1"
                  />
                  <Button type="button" size="xs" variant="outline" onClick={applyEmoji}>
                    {isZh ? "应用" : "Apply"}
                  </Button>
                </div>
              </div>

              <div className="grid gap-1.5 border-t border-border/60 pt-2.5">
                <span className="text-[11px] font-medium text-muted-foreground">
                  {isZh ? "自定义图片 URL 或本地上传" : "Custom image URL or upload"}
                </span>
                <div className="flex items-center gap-1.5">
                  <Input
                    nativeInput
                    size="compact"
                    value={urlDraft}
                    onChange={(event) => {
                      setUrlDraft(event.currentTarget.value);
                      setErrorText(null);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        applyImageUrl();
                      }
                    }}
                    placeholder="https://example.com/icon.svg"
                    aria-label={isZh ? "自定义图标 URL" : "Custom icon URL"}
                    spellCheck={false}
                    className="flex-1 font-mono text-xs"
                  />
                  <Button type="button" size="xs" variant="outline" onClick={applyImageUrl}>
                    {isZh ? "应用" : "Apply"}
                  </Button>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/svg+xml,image/webp,image/jpeg,image/x-icon,image/gif"
                  className="hidden"
                  onChange={handleFileSelected}
                />
                <Button
                  type="button"
                  size="xs"
                  variant="ghost"
                  className="justify-start gap-1.5 text-muted-foreground hover:text-foreground"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <UploadIcon className="size-3.5" aria-hidden />
                  {isZh ? "上传本地图标 (PNG / SVG / WebP，≤ 128 KB)" : "Upload local image (≤ 128 KB)"}
                </Button>
              </div>

              {errorText ? (
                <p className="text-[11px] text-destructive" role="alert">
                  {errorText}
                </p>
              ) : null}
            </div>
          </PopoverPopup>
        </Popover>
      }
    />
  );
}
