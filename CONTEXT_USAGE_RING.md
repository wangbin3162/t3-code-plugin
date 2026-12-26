# 输入框上下文用量圆环与自定义前端改动记录

在 T3 Code 输入框下方的控制行右侧（权限模式左侧）显示当前会话的上下文用量圆环。

- 基线版本：`v0.1.19-nightly.20261226.6820`
- 实现方式：自定义前端（Custom Frontend），不是 T3 插件
- 源码位置：`apps/custom-web`（提交到仓库）
- 构建产物：仓库根目录 `dist/`（提交）

## 为什么不是插件

截至基线版本，T3 Code 还没有发布插件运行时：

- 应用包内没有 `t3-plugin.json`、`PluginPart`、`plugins.subscribe` 等插件代码。
- `~/.t3/userdata/plugins` 不存在，Settings 里也没有 Plugins 页。
- 插件 API 只出现在未合并的 `feat/plugin-system` 分支上。
- 即使在那套 API 里，`composer.controls` 的 `pieces` 也是不透明的 React 节点，插件拿不到 thread / token 用量，无法计算真实百分比。

所以这些界面定制只能改 web 前端，再通过 `View → Use Custom Frontend…` 加载。

## 改动清单

| 文件 | 改动 |
| --- | --- |
| `apps/custom-web/src/components/chat/ContextUsageRing.tsx` | 圆环组件（SVG） |
| `apps/custom-web/src/components/chat/ComposerControlsBar.tsx` | `contextWindow` prop、圆环渲染与模型选择器 `showLimits` |
| `apps/custom-web/src/components/chat/ChatComposer.tsx` | `contextWindow` prop 传给 `ComposerControlsBar` |
| `apps/custom-web/src/components/ChatView.tsx` | 把已有的 `activeContextWindow` 传给 `ChatComposer` |

## 数据来源与显示规则

- 数据来自 `ChatView.tsx` 里已有的 `deriveLatestContextWindowSnapshot(...)`，类型是 `ContextWindowSnapshot`（`@t3tools/client-runtime/state/context-window`）。
- 圆环读取 `usedTokens`、`maxTokens`、`usedPercentage`，三个值任一为空时不渲染圆环。
- 圆环样式对齐参考图：加粗 `2px` 描边（折叠 `1.75px`）、浅色轨道 `stroke-foreground/12`；颜色 `< 60%` 为 `text-primary`、`60%–84%` 为 `text-warning`、`>= 85%` 为 `text-destructive`；右侧百分比使用 `font-mono tabular-nums text-muted-foreground/70`。
- 两个标签均带 `rounded-md` 悬停背景提示（`hover:bg-accent focus-visible:bg-accent`）与 `cursor-default select-none` 默认箭头光标。
- 圆环右侧显示 `tok/s` 输出速率（绿色 `GaugeIcon` + `font-mono tabular-nums text-success`）：由 `TokenRateBadge` 独立叶子组件渲染（复用 `useAssistantMessageText` 订阅，不触发 `ChatView`/`ChatComposer` 重渲染）。流式输出阶段基于 `selectStreamingAssistantItemId`（`assistant_message` 且 `item.streaming === true`）按 `2.5s` 滑动窗口实时估算并平滑更新（Tooltip 标注 `live estimate`）；回合结束后切换为精确的 `turnTokenUsage.outputTokens / (completedAt - startedAt)`（其次回退到 `contextWindow.lastOutputTokens / durationMs`）；无可用数据时自动隐藏。
- Hover / 键盘聚焦显示 Tooltip（圆环如 `64k / 200k (32%)`，速率如 `480 tok / 1.8s (270 tok/s)`）。
- 输入框控件行隐藏时（`composerControlsHidden`）一起隐藏；尺寸展开 `14px`、折叠 `13px`。

## 构建

```sh
rsync -a --delete --exclude node_modules --exclude dist apps/custom-web/ t3-fork/apps/custom-web/
cd t3-fork
vp i --prefer-offline -- --allow-unused-patches
cd apps/custom-web
vp build
rsync -a --delete --exclude '*.map' dist/ ../../../dist/
```

`../../../dist/` 是仓库根目录的 `dist/`。

## 使用

1. 保持已安装的 T3 Code 桌面 app 运行。
2. 打开 `View → Use Custom Frontend…`。
3. 填入绝对路径：

   ```text
   /Users/wangbin/workspace/my-projects/t3-code-plugin/dist
   ```

4. 打开一个已有 token 用量的会话。输入框下方控制行右侧会出现圆环。
5. 回退到内置界面：`View → Restore Bundled Frontend`。

## 输入框控制区拆分（模型 / 推理强度 / 权限）

把原先都揉在模型弹层里的模型、推理强度、权限模式拆开：

| 位置 | 控件 |
| --- | --- |
| 输入框底部左侧、附件按钮右边 | 模型选择和思考强度 |
| 模型弹层列表下方 | 推理强度滑条（等级刻度 + 蓝色到紫色渐变填充 + 白色滑块） |
| 输入框底部右侧、上下文圆环右边、发送按钮左边 | 权限模式（菜单改为纵向列表，带图标、说明和勾选） |

改动文件：

| 文件 | 改动 |
| --- | --- |
| `apps/custom-web/src/components/chat/ComposerControlsBar.tsx` | 控制行拆成左右两组；模型在左，圆环和权限在右；移除原权限块和溢出菜单 |
| `apps/custom-web/src/components/chat/ComposerModelEffort.tsx` | 新增 `ComposerEffortPanel`（滑条、其余 traits、速度/Ultracode），滑条支持点击、拖动和方向键 |
| `apps/custom-web/src/components/chat/ProviderModelPicker.tsx` | 新增 `belowList`，把内容渲染在模型列表下方；输入框弹层固定向上展开 |
| `apps/custom-web/src/components/chat/ComposerFooterControls.tsx` | 新增 `ComposerPermissionsList` 纵向权限列表，带上默认档位的 "From settings" 标记 |
| `apps/custom-web/src/components/chat/ModelPickerContent.tsx` | 模型列表滚动条两端内缩、滑轨和滑块圆角 |

滑条行为：

- 每个可选等级对应一个刻度，点击或拖动时立即选择最近的等级。
- 聚焦后 `←` / `→`（或 `↑` / `↓`）逐级调整，`Home` / `End` 到两端。
- 填充从轨道左端延伸到滑块圆心，右端直角被滑块盖住；填充宽度、滑块位置和刻度颜色带 150ms 过渡。
- 填充是蓝到紫的渐变，滑块是 26px 白色圆形；等级到 60% 以上时，填充区出现向左飘动的星尘粒子。
- 系统开启减少动态效果时，星尘动画关闭。
- 模型不可用或 prompt 里的 `ultrathink` 锁定时滑条禁用。
- 速度（Fast / Ultracode）跟在滑条下方，不随权限模式移动。

## 侧边栏默认分组与手动排序

自定义前端让侧边栏始终按项目文件夹分组（`boringSidebarEnabled: true`），并始终使用手动项目排序（`sidebarProjectSortOrder: "manual"`，可拖拽）。

- 定义在 `apps/custom-web/src/hooks/useSettings.ts` 的 `CUSTOM_DEFAULT_CLIENT_SETTINGS` 和 `withCustomSidebarSettings`：无论初始快照、读取持久化设置还是修改设置后，这两个值都会被强制为分组 + 手动排序，所以保存过的上游默认值（Labs 简洁侧边栏关闭、项目顺序按活动时间）不会让界面退回平铺列表。
- 测试里 `__setClientSettingsForTests` 会关闭这个强制，以便继续模拟其他侧边栏模式。
- 项目顺序保存在 `uiStateStore` 的 `projectOrder`（localStorage `t3code:ui-state:v1`），拖动项目文件夹后写入。
- 设置页里"项目顺序"的默认比较和重置也改用这个默认值（`SettingsPanels.tsx`）。

## 模型弹层额度显示

输入框模型选择弹层（`showLimits`，不影响设置页里的模型选择器）现在显示当前选中模型的限额汇总行：

- 模型列表行内不再显示各模型的额度百分比（已按需求移除，避免占用模型名空间）。
- 滑条面板下方显示当前选中模型的限额行：窗口名、`剩余/已用百分比` 和距离重置的倒计时（如 `Weekly 39% left · resets in 2d 4h`）；有模型专属限额（如 Claude Fable `modelIds` 限定）和 Antigravity `gemini`/`3p-` 分池时只计入适用于该模型的窗口。
- 数据来自服务端已推送的 `providers` 与 `usageLimitSources` 快照（`useLimitReader`），随分钟时钟更新，不发额外请求。没有上报限额或显示 `unavailable` 的实例不显示额度。
- 改动文件：新增 `useLimitReader.ts`；修改 `ThreadDetailsUsage.logic.ts`（新增并导出 `limitTone`/`limitReading`/`limitResetsAt`/`tightestLimit`，Antigravity 模型匹配 helper 在本地文件内实现，不改 `packages/`）、`ProviderModelPicker.tsx`（在 `belowList` 之后渲染限额行）、`ComposerControlsBar.tsx`（传 `showLimits`）。

## 模型选择弹窗紧凑化（对齐 Antigravity 风格）

- Provider 切换栏由左侧竖向边栏改为**顶部横向图标栏**（`ModelPickerSidebar.tsx` 新增 `orientation="horizontal"` 并设为默认），底部滑动短条指示当前选中项，Favorites 与 `+` 添加按钮保留在同一横栏两端，Tooltip 改为向上弹出。
- **默认隐藏搜索输入框**（`ModelPickerContent.tsx` / `ProviderModelPicker.tsx` 新增 `showSearch?: boolean`，默认 `false`），打开后焦点落在弹窗本身，`↑` / `↓`、`Enter`、`Escape`、`⌘1`..`⌘9` 及横栏 `←` / `→` 切 provider 仍正常可用。
- **列表紧凑与自适应高度**：移除固定的 `max-h-86.5` 与按最高 tab 撑开的 `minHeight`；`ModelPickerList` 改为原生 flex 列表（取消 `LegendList` 虚拟滚动与 `scrollbar-gutter-stable` 占位），高度严格跟随当前 provider 模型数量，仅在超出视口可用高度（`--available-height`）时滚动。
- **字号、宽度与行内留白优化**：弹窗最大宽度收窄至 `max-w-76`（`304px`）；模型行改用 `text-2xs`（11px）、`min-h-6` 紧凑行高、`size-3.5` 图标，移除行内用量百分比，未收藏星标仅悬停/高亮时出现并固定为 `size="icon-tiny"`（`16px border-0`，消除悬停 4px 高度抖动），勾选图标靠右对齐，`Kbd` 快捷键角标缩小至 `h-4` / `text-3xs`；滑条面板标题与底部限额行同步收敛内边距与字号。
- 改动文件：`ModelPickerSidebar.tsx`、`ModelListRow.tsx`、`ModelPickerContent.tsx`、`ProviderModelPicker.tsx`、`ComposerModelEffort.tsx`。

## 错误只出现一次

- 当线程错误已经是时间线中对应失败行（`item.type === "error"`、`status === "failed"`、`failure.message` 相同且 `lastErrorSource` 以 `${item.id}@` 开头）时，不再在顶部浮动 `ChatBannerLane` 里重复渲染 `ThreadErrorBanner`；只保留一个 `sr-only` 的 `role="alert"` 供屏幕阅读器播报，同时把 `hasTimelineTopBanner` 同步为最终可见横幅状态以保留顶部渐隐遮罩。
- 时间线未展示的错误（本地草稿/发送错误、`source` 为空的错误等）照常显示浮动横幅；ChatGPT 限额类错误（带管理员申请/用量按钮）也保留浮动横幅。
- 改动文件：`ChatView.logic.ts`（新增 `threadErrorHasTimelineRow`）、`ThreadErrorBanner.tsx`（导出 `isChatGptLimitCode`）、`ChatView.tsx`。

## 构建、原子发布与热重载

新增根目录脚本 `scripts/publish.sh`：

1. rsync `apps/custom-web/` → `t3-fork/apps/custom-web/` 并执行 `vp build`。
2. 把上一版 `dist/` 快照到 `~/.local/share/t3-code-plugin-publish/<destHash>/previous/`。
3. 将所有非 map 资源通过同目录临时文件 + `mv -f` 原子写入目标目录（默认根目录 `dist/`），清理上一版清单里已不再产出的旧 chunk。
4. 最后原子替换 `index.html` 并 `touch` 更新 mtime；T3 桌面端 `DesktopCustomFrontend` 原生 watcher 检测到后自动 `forceReload`。
5. 回滚：`./scripts/publish.sh --rollback`。

## 侧边栏信息密度：等待行显示具体请求

- 新增 `apps/custom-web/src/components/sidebar/useThreadAsk.ts`（`useThreadAsk`、`pendingAskText`、`firstTextLine`）：从已加载投影提取具体在等用户什么（密钥 label、审批命令/原因或提问文本），去掉 markdown 行首标记并截断到 160 字符。
- `SidebarThreadRow.tsx` 仅在 `status === "approval" || status === "input"` 且非预览行时订阅该请求详情（非等待行零额外详情订阅、高度与布局完全不变）。
- 命中具体请求文本时，在标题行下方多出一行带状态色小圆点的单行截断摘要（`data-sidebar-ask-line`），同时拼入行的 `aria-label`。适用于项目文件夹单行模式等 `card` 以外的行变体（`card` 变体因固定高度几何计算未插入额外行）。

## 右侧详情卡增强

- Context 行：右侧数值改为百分比（完整 token 数与输入/输出明细保留在 Tooltip），行尾新增 Compact 图标按钮（`Minimize2Icon`），直接调用 `ChatView` 已有的 `onCompactContext`（发送 `/compact`）。不可用时按钮保持可悬停并通过 Tooltip 说明原因（运行中、有未答请求、断线或不可压缩）。
- Session / Weekly 限额：当为单一来源账号且限额窗口 `<=2` 时，直接在详情卡展示限额卡片，不再折叠在需要点击展开的 disclosure 后面（与 refurnish 的 `singleSource` 逻辑一致）。
- 改动文件：`ThreadDetailsUsage.tsx`、`ThreadDetailsPanel.tsx`、`ChatView.tsx`。

## 像素宠物（移植自 agy-plugin，一期 + 二期）

将 `/Users/wangbin/workspace/my-projects/agy-plugin` 的独立 MIT 实现（`85-pixel-pets.js` + `40-pixel-pets.css`）移植到自定义前端，默认蹲在输入框右上沿：

- **一期 MVP**：
  - `pixelPetsEngine.ts`：纯 TS Canvas 2D 逐像素绘制管线，包含 `clawd`（小钳）与 `cat`（紫团）、8 种漂浮符号、12 种表情姿态、双环调度（100ms tick + 按需 rAF）、`prefers-reduced-motion`、`document.hidden` 跳过绘制；完整交互包括眼神跟随、连点 5 段递进、长按抚摸冒爱心、右键甜甜圈、`Alt+左键` 咖啡、拖拽抛掷反弹、落地压扁尘土、自动走回锚点、双宠叠放与撞击反应、键盘无障碍。
  - `PixelPets.tsx` + `pixelPets.css`：使用 `createPortal(..., document.body)` 固定定位，规避外层 `overflow-hidden` 裁切；用 `ResizeObserver` + `resize` + `scroll(capture)` 实时跟随 `composerMainSurfaceRef`；`z-index: 30` 并内置 Base UI / T3 浮层 5 点遮挡检测，被向上展开的模型选择器或弹窗遮挡时自动隐藏。
  - `ChatComposer.tsx`：最小挂载 `<PixelPets />`。
- **二期增强**：
  - `usePixelPetsPreferences.ts`：通过独立 `localStorage` 键 `t3-custom-pixel-pets:v1` + `useSyncExternalStore` 持久化开关与宠物组合（`both` / `clawd` / `cat`），不改 `@t3tools/contracts`。
  - `SettingsPanels.tsx`：新增 `PixelPetsSettingsSection`（`Show pixel pets` 开关 + `Pets shown` 下拉，支持实时同步与重置）。
  - 会话状态表情联动：`running` 时周期性冒 `spark` / 轻晃；有待审批或提问时周期性 `tilt` + `q`；从 `running` 结束时触发一次 `happy` + `spark` 完成反馈；深色模式下自动提亮 `#4a453f` 符号像素至 `#e5e0d8`。

## 同步上游

1. 在 `t3-fork` 里 fetch 新 tag 并切换。
2. `diff -ru t3-fork/apps/web apps/custom-web`。
3. 把需要的上游改动合并进 `apps/custom-web`。
4. 重新构建并覆盖根目录 `dist/`。
5. 更新本文件，提交 `dist/` 和文档的变化。

### 已同步记录

- `v0.1.17-nightly.20261212.6133` → `v0.1.17-nightly.20261213.6145`：上游 73 个前端文件更新，没有触及本定制的 8 个文件，补丁可直接应用，无冲突。
- `v0.1.17-nightly.20261213.6145` → `v0.1.17-nightly.20261213.6158`：上游 50 个前端文件更新，同样没有触及本定制文件；新增两个 micromark 补丁依赖，已重新安装。
- `v0.1.17-nightly.20261213.6158` → `v0.1.17-nightly.20261214.6235`：上游 344 个前端文件有变化。上游改了 `ChatView.tsx`、`ChatComposer.tsx`、`ComposerFooterControls.tsx`、`ComposerModelEffort.tsx`、`index.css`，三向合并均无冲突；其余上游文件直接同步。
- `v0.1.17-nightly.20261214.6235` → `v0.1.17-nightly.20261218.6399`：上游 846 个前端文件有变化，并改动了多个定制文件。`ChatComposer.tsx`、`ComposerModelEffort.tsx` 仅 import 行冲突，已手工合并；其余定制文件三向合并无冲突。
- `v0.1.17-nightly.20261218.6399` → `v0.1.19-nightly.20261226.6820`：上游 1,791 个前端文件有变化（主要是 `@t3tools/contracts` 子路径导入拆分与模型行 `notice` 字段）。13 个定制文件自动合并无冲突，9 个文件各 1 处冲突已手工合并；同时同步完成模型弹窗紧凑化改造。

## 已知限制

- 只验证了构建；没有做截图或视觉走查。
- provider 不上报 `maxTokens` 时，圆环自动隐藏。
- 新会话、没有 provider token 用量时，圆环不显示。
- 移动端不加载自定义前端，因此移动端没有这些定制。
- 根目录 `apps/custom-web` 被跟踪，`t3-fork` 不提交。
