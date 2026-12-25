# refurnish 仓库调研与本插件移植评估

> 调研对象：https://github.com/maria-rcks/refurnish
> 对比基线：本仓库 `apps/custom-web`（上游 `v0.1.17-nightly.20261218.6399`）
> 调研性质：只读分析与移植规划，未修改产品代码。

## 一、核心结论

`refurnish` 和本仓库**属于同一类东西**：都是 T3 Code 的自定义前端（Custom Frontend），通过桌面端 `View → Use Custom Frontend…` 加载，**都不是 T3 插件运行时的插件**。

但两者的改造路线完全不同：

| 维度 | 本仓库（`t3-code-plugin`） | refurnish |
| --- | --- | --- |
| 上游基线 | `v0.1.17-nightly.20261218.6399`（commit `d79d8e93`） | 基于 nightly 6303（同步 merge commit `f08502ba` 的上游父提交 `05f5f232`），`main` HEAD 为 `37903438`（2026-12-25） |
| 改动规模 | 相对 6399 修改 13 个已有文件 + 新增 1 个文件（约 `+582/-206` 行） | 相对 6303 修改 **544** 个文件、新增 **34** 个、删除 **8** 个；其中非测试 `src` 文件修改达 **511** 个 |
| 改造焦点 | 输入框控制区（模型弹层内滑条、右侧权限纵向菜单、上下文圆环）+ 侧边栏默认分组与手动排序 | 全局交互与视觉重构：统一活动胶囊、Inbox 式侧边栏、设置页主面板化、右侧详情卡与模型额度条、自绘图标与全局 calm 主题 |
| 跟随上游成本 | 低（增量小，三向合并容易） | 极高（基础组件、路由、图标、CSS 全面分叉） |

**建议**：不要换用或整体合并 refurnish 分支（既把基线从 6399 拉旧，又会破坏现有的上游同步流程）。它有一批逻辑独立、依赖已具备的模块，可按优先级挑选移植；外观风格可直接使用作者发布的独立主题文件试用，无需搬前端代码。

---

## 二、调研方法与可复核证据

由于 refurnish 仓库包含 T3 完整 git 历史（GitHub 报 repo size 约 716,779 KB），直接 `git clone` 很慢。本次采用 GitHub API（`gh api`）与 Git blob SHA 对比：

1. 从 `f08502ba`（`chore(classic): sync local desktop frontend with nightly 6303`）的第二个父提交拿到上游基线 `05f5f232e6c08c39f74124dfcb7d13fe9847d31f`。
2. 拉取 `05f5f232:apps/web` 与 `main`（`37903438d64f`）的递归文件树，对比 blob SHA：
   - 相对 6303：新增 34、修改 544、删除 8。
   - 被删除的文件：`ChatBannerLane.tsx`、`SettingsBreadcrumb.tsx`、`SettingsSidebarNav.tsx`（及测试/导航逻辑）、`SidebarUpdateCapsule.tsx`、`UsageModelDialog.tsx`、`UsageProviderChart.tsx`。
3. 将 refurnish 的 `apps/web` 文件树 blob SHA 与本地 `t3-fork/apps/web`（6399）`git ls-files -s` 对比，确认纯上游同步文件与 refurnish 自改文件的区别。
4. 按需下载了约 50 个关键源文件到本地 `/tmp/refurnish-src`（临时缓存，不入库，重启或清理 `/tmp` 后需重新拉取），并下载了 README 配图（`/tmp/refurnish-shots`）进行视觉核对。
5. 对拟移植模块用到的依赖，逐一在本地 `t3-fork`（6399）源码及 `packages/client-runtime/package.json` 的 `exports` 中验证是否存在。

---

## 三、refurnish 的核心实现拆解

### 3.1 输入框上方的统一活动胶囊 `ComposerActivityPill`

相关文件：

- `src/components/chat/ComposerActivityPill.tsx`（约 42 KB）与 `.css`（约 26 KB）
- `src/components/chat/ComposerActivityPillParts.tsx`
- `src/components/chat/ComposerThreadRequest.tsx`
- `src/components/chat/usePendingThreadRequests.ts`（约 29 KB）
- `src/components/chat/useChildThreadQuestion.ts`（约 4.7 KB）

机制要点：

- 默认在输入框上方显示为一行胶囊（如 `Working 2m 45s`），点击展开为面板。它挂载在 `[data-chat-composer-stack="true"]` 容器顶部（`closest('[data-chat-composer-stack="true"]')`）。
- 通过纯函数 `composerPillFace` 决定当前胶囊只展示哪“一张脸”（`ComposerPillFace`），其余信息收进展开面板。优先级顺序：
  1. 当前线程的审批或提问请求（`request`）
  2. 语音识别各阶段（`voice`）
  3. 达到用量限额（`limit`）
  4. 服务端更新/重启中（`pillSlot === "update"`）
  5. 排队待发消息（`pillSlot === "held-send"`）
  6. 子代理的等待提问（`child`）
  7. 朗读中（`pillSlot === "read-aloud"`）
  8. 其他错误/警告/通知（按 `error` > `warning` > `live` 排序，`environment` 组优先）
  9. 工作状态（`activity`）
  10. 被动提示（`passive`）或无（`none`）
- 收拢的请求类型：
  - 审批（Approval）与用户提问（`pendingApprovals` / `pendingUserInputs`）
  - 密钥请求（`secret_request`）、反馈请求（`feedback_request`）、线程迁移请求（`handoff_request`）、机器链接请求（`link_request`），统一封装为 `ComposerThreadRequest`，用 `secretRequestDisplay` / `feedbackRequestDisplay` 等函数判断 `kind === "pending"`，并检查权限 atom 确认当前用户可回答。
  - Prompt Stash、服务端连接断开/重连、服务端更新、线程运行错误、ChatGPT 限额恢复提示。
- 防重复：被搬进胶囊的卡片通过 `onHeldRequestIdsChange` / `heldApprovalRequestIds` 从时间线隐藏；卡片组件支持 `inPill` prop 渲染紧凑形态。
  - 本地 6399 的这些卡片组件**均没有 `inPill` prop**。refurnish 为它们改动的 diff 量约为：`SecretRequestCard`（+57/-62）、`FeedbackRequestCard`（+59/-13）、`HandoffRequestCard`（+51/-23）、`LinkRequestCard`（+43/-8）、`ComposerPendingUserInputPanel`（+313/-104）、`TimelinePendingApprovalRow`（+91/-35）。

### 3.2 侧边栏：按“需要谁处理”排序 + 具体请求摘要

相关文件：

- `src/components/Sidebar.tsx`（约 198 KB）与 `src/components/sidebar/SidebarThreadRow.tsx`（约 120 KB）
- `src/components/sidebar/useThreadAsk.ts`（约 3.9 KB，自包含）
- `src/components/sidebar/unreadExpiry.ts`（约 4.5 KB，自包含）
- `src/components/sidebar/sidebarHistoryShelves.ts`（约 1.3 KB）
- `src/components/Sidebar.logic.ts`

机制要点：

- 默认非文件夹模式下按 `Pinned`、`Needs you`（等待审批/提问/有未读结果）、`Working`、`Idle` 分组。
- **兼容项目文件夹模式**：`Sidebar.tsx` 中 `folderGroups !== null` 时仍调用 `groupSidebarThreadsByProject` 渲染项目文件夹，只是此时没有 Working 分架和 `Idle` 标题。refurnish **没有改 `useSettings.ts`**（其 `useSettings.ts` blob 与本地 6399 完全一致）。
- **第二行显示具体在等什么**（`useThreadAsk.ts`）：
  - `pendingAskText(projection)`：优先取 pending `secret_request` 的 label；再从 `derivePendingThreadRequests(projection)` 取最新的 approval（`detail` 或 `reason`）或 userInput 的第一个问题。
  - `firstTextLine`：去掉 markdown 行首符号（`#`、`*`、`` ` `` 等）、跳过代码块起始行、截断到 160 字符。
  - `useThreadAsk`：本线程有请求用本线程；否则在开启 `childAsk` 时从 `useChildThreadInputs` 找 `pendingRuntimeRequest` 最新的子线程，订阅其 `useQuietThreadProjection` 取请求内容，并返回 `childTitle`。
  - **本地 6399 依赖已验证全部存在**：`useChildThreadInputs`、`useQuietThreadProjection`（`src/state/entities.ts`）、`derivePendingThreadRequests`（`@t3tools/client-runtime/state/thread-requests`，映射到 `src/state/threadRequests.ts`）。该文件不依赖 `classicIcons` 或任何 UI 组件。
- **未读过期**（`unreadExpiry.ts`）：记录 `localStorage` 的 `lastActiveAt` / `expiredBefore`；当用户距上次活跃间隔 ≥ 6 小时再次操作时，将 `expiredBefore` 设为当前时间，早于此时间的完成结果不再按未读顶置。手动标记未读（`lastVisitedAt === completedAt - 1ms`）永不过期。无 UI 依赖，用 `useSyncExternalStore` 订阅。
- 其他：Snoozed / Settled 折叠抽屉并通过 `sidebarHistoryShelves.ts` 暴露给命令面板；跨机器行显示机器名；thread groups 独立成区并支持统一折叠；侧边栏底部只保留一个不撑动布局的通知行（`SidebarNotices` 等）。

### 3.3 右侧详情卡与模型弹层的额度可视化

相关文件：

- `src/components/usage/UsageMeters.tsx` 与 `src/components/usage/meterReadings.ts`
- `src/components/chat/ThreadDetailsUsage.tsx` 与 `ThreadDetailsUsage.logic.ts`
- `src/components/chat/useLimitReader.ts`（约 45 行）
- `src/components/chat/ProviderModelPicker.tsx` 中的 `ModelPickerLimitLine`
- `src/components/chat/ModelListRow.tsx` 与 `ModelPickerContent.tsx`

机制要点：

- **模型最紧限额**：`useLimitReader(environmentId)` 从 `useEnvironmentProviders()`、`useServerConfigs()`（取 `usageLimitSources`）和 `useNowMinute()` 读取服务端已推送的快照（不发额外网络请求），通过 `tightestLimit(instanceId, model, providers, sources, now, showUsed)` 计算当前模型最受限的额度窗口。
- **模型弹层集成**：
  - 列表行：`ModelListRow` 新增 `limit`、`limitLabel`、`limitTone` 三个 props，在行右侧渲染剩余/已用百分比（带 `tabular-nums` 和 sr-only 完整描述）。
  - 弹层底部：`ModelPickerLimitLine` 显示窗口名、`xx% left`（或 `used`）和 `resets in <duration>`，`w-0 min-w-full truncate` 避免撑宽弹层。
- **右侧详情卡**：
  - 本地 6399 **已经存在** `ThreadDetailsUsage`（`ThreadDetailsUsage.tsx:87`）和 `ThreadDetailsContext`（同文件第 340 行）以及非导出的 `limitTone`（第 77 行）。refurnish 主要改了展示密度、折叠分组、导出 `limitTone` / `limitReading` 等 helper，并给 `ThreadDetailsContext` 增加了 `onCompact` / `compactUnavailableReason`（一键 Compact 按钮与不可用原因 tooltip）。
  - refurnish 的 `ThreadDetailsUsage.tsx` 相对本地 6399 diff 约 581 行，不宜整文件覆盖。
  - `meterReadings.ts` 负责把多账号/多窗口聚合成 `MeterRow`（一个 provider 一行，选 `bindingWindow` 即剩余最少的窗口），支持 Antigravity 的 `3p-` 模型隔离窗口判断和匀速时间刻度 `paceTickPercent`。

### 3.4 设置页主面板化（步骤式导航）

相关文件：

- `src/routes/_chat.tsx`、`_chat.settings.tsx`、`src/components/AppRouteModal.tsx`
- `src/components/settings/SettingsColumn.tsx`、`SettingsSteps.tsx`、`settingsPageSummaries.tsx`
- 删除了 `SettingsSidebarNav.tsx`、`SettingsBreadcrumb.tsx`

机制要点：

- `_chat.tsx` 中当路由为 `/settings*` 或 `/usage*` 时，保持背后的 `ThreadRouteView` 挂载（`background`），把设置页作为 `overlay` 并排渲染；`_chat.settings.tsx` 渲染列表或 `Outlet`。
- `SettingsColumn`：左侧/首层是带图标、标题、当前值摘要（`settingsPageSummaries.tsx`）的设置列表，点击进入具体设置页。
- `SettingsStepFrame`（`SettingsSteps.tsx`，约 6.7 KB，独立组件）：步骤切换时新内容 8px 位移淡入，旧步骤用纯 DOM 克隆（`inert`、`aria-hidden`、不重复挂载编辑器）叠在上面淡出；记忆并恢复列表 `scrollTop` 与焦点行；`prefers-reduced-motion` 下直接切换。
- 视觉上去掉分组外框卡片，统一 1px hairline、180px 控件列。

### 3.5 子代理提问在父会话直接回答

相关文件：`src/components/chat/useChildThreadQuestion.ts`、`ChatView.tsx`、`ChatComposer.tsx`。

机制：

- 找到当前线程下正在等待 user input 的子代理（child thread），在父会话中渲染该子代理的提问面板。
- 为子代理维护**独立的提问草稿和语音听写草稿**（`usePendingUserInputDraft` 传入 `childQuestion.child.id` 作为 `activeThreadId`，`trackPendingUserInputRequest` 绑定到子线程的 `requestId`），并提供“打开子会话”的跳转入口（`onOpen`）。
- refurnish 完整版是在胶囊里渲染；但也可以不依赖胶囊，直接以“输入框上方卡片”形式挂载。
- 待核实项：`usePendingThreadRequests.ts` 为支持子线程草稿做了参数/行为改动（该文件约 29 KB，本次未逐行审完 diff），移植时需核对本地 `usePendingUserInputDraft` 的 `activeThreadId` 覆盖逻辑。

### 3.6 实时听写词淡入（`src/speech/voiceLivePreview.ts`，约 7.4 KB）

- `tokenizeVoicePreview` 将 `committed` + `tentative` 文本按正则分词（对汉字/平假名/片假名单独成词，其余按非空白连续串），区分 `committed` 与 `tentative` token。
- `previewBoundarySpaces` 调用 `@t3tools/client-runtime/voice-input` 的 `resolveTranscriptCommit` 处理光标前后空格，避免在标点后或英文词中插入多余空格。
- 偏好开关：`localStorage` key `t3code:voice-live-preview:v1`（默认 `true`），并在 `prefers-reduced-motion` 下自动关闭；淡入动画错峰间隔 `36ms`（上限 `144ms`）。
- 视觉效果依赖对 `ComposerPromptEditorTiptap.tsx`（ProseMirror widget/decoration）和 `speech/` 下多个文件的配套改动，模块单独拿出无法直接工作。

### 3.7 错误只出现一次

- refurnish 在 `ChatView.tsx`（约第 3559–3583 行）计算 `threadErrorInTimeline`：若错误非 null 且 `threadErrorHasTimelineRow({ error, source, rows: serverVisibleTurnItems })` 判定时间线已有对应失败行，则**不再把 `threadErrorBannerItem` 放进 composer 提示**，只保留一个 `<div role="alert" className="sr-only">` 供屏幕阅读器播报（第 4243–4248 行）。例外是 ChatGPT 限额类错误（`isChatGptLimitCode`）因带有额外操作按钮，仍可再显示。
- `ThreadErrorBanner.tsx` 被重构为纯函数 `threadErrorBannerItem(...)`，返回 `ComposerBannerStackItem` 而非 `<Alert>` JSX。
- 本地 6399 情况：`ChatView.tsx` 已有 `resolveThreadErrorBanner`（第 1243 行）、`visibleThreadError`（第 1258 行）并向下传 `threadError`（第 4211 行），但**没有 `threadErrorHasTimelineRow` 函数**（grep 确认）。需要补抓或实现一个等价的小型判定函数（十余行纯逻辑），无需搬整个 `ComposerActivityPill`。

### 3.8 全局视觉语言（不建议搬代码）

- `src/classicLayout.css`（约 30 KB）、`src/index.css`、设置专用 `calmPages.css`。
- `src/classicIcons.tsx`（约 51 KB）自绘图标替代 `lucide-react`。
- 修改了几十个 `src/components/ui/*.tsx` 基础组件（按钮、菜单、弹窗、Toast、输入框等）。
- 黑白灰中性风：ink 色主按钮/选中态、中性 focus ring、统一 hairline 边框。
- 它是 refurnish 触及 500+ 文件的根源，只应借鉴个别 token/间距，不应搬组件库。

---

## 四、安装、自动更新与热重载机制

GitHub 仓库源码主要存放前端本身；发布管道产物在 Cloudflare Pages（`https://mariasupersecretnewcustomfrontendt3codeexperiment.pages.dev`）。本次实际下载并通读了 `update.sh`、`llms.txt`、`theme-standalone.json`。

### 4.1 `update.sh` 的关键设计

- **安装目录隔离**：默认 `~/.local/share/classic-frontend`，拒绝 `$HOME`、`/`、含 `..` 的路径、含符号链接或非本脚本创建的目录（用 `.classic/created-by-classic-updater` 标记文件校验）；拒绝非 https URL（localhost 除外）。
- **Content-addressed 对象 + 哈希校验**：`manifest.json` 声明 `schema`、`version`、`desktopVersions`、`objects` URL 和每个文件的 `{path, sha256, size}`。下载到 `.classic/staging/<sha256>`，并行下载最多重试 3 轮，全部通过 sha256 校验后才写入目标目录。
- **原子替换与 T3 自动重载的配合**：
  - 写入时先创建临时文件再 `mv -f`；**非 `index.html` 文件先写，`index.html` 最后写，并且每次写入都 `touch` 更新 mtime**。
  - 本地 `t3-fork/apps/desktop/src/app/DesktopCustomFrontend.ts:43-101` 已验证：T3 桌面端原生监听自定义前端目录，判断 `index.html` 的 `mtime:size` 变化后自动执行 `window.runMainContentsCommand("forceReload")`。因此“更新后 app 自动重载”用的是 T3 内置能力。
- **旧文件清理**：保留 `current.json` 和 `previous.json` 引用的文件，其他文件记录进 `unused.tsv`，超过宽限期（默认 1440 分钟）才删除。
- **桌面版本门禁**：macOS 上用 `/usr/libexec/PlistBuddy -c 'Print :CFBundleShortVersionString'` 读取 `/Applications/T3 Code*.app` 的版本，与 manifest 的 `desktopVersions`（支持 `*` 通配，如 `0.1.17-nightly.*`）做 shell `case` 匹配，不匹配则拒绝更新（`not updating: build ... is for T3 Code ...`）。
- **回滚与定时任务**：`--rollback` 从 `previous/` 快照恢复；`--install-schedule` 在 macOS 写 `~/Library/LaunchAgents/<label>.plist`（`StartInterval` 86400 + `RunAtLoad`），Linux 写 systemd user timer（`OnCalendar=daily`）；均不需要 sudo。
- 安全提示：自定义前端拥有桌面端全部权限。第三方前端开启每日自动更新，意味着上游每次发布都会在本机自动替换并重载。可以借鉴脚本设计，不建议直接接入它的发布频道。

### 4.2 独立主题（零代码试用外观）

- URL：`https://mariasupersecretnewcustomfrontendt3codeexperiment.pages.dev/theme-standalone.json`（实测可下载，约 37 KB）。
- 结构：`{ version, name: "Classic Dark (standalone)", appearance, colors, variants, css }`，其中 `css` 约 31 KB。
- 作者定位：给 T3 **内置界面**使用的主题（也可通过 `t3_theme_set` 导入，或将 `theme.css` 粘贴到 Settings → Appearance → Custom CSS）。作者明确注明**不要和 refurnish 前端一起用**（refurnish 前端已内置该样式，两者会冲突）。
- 对本仓库的适用性：本仓库自定义前端仍是上游界面 + 小补丁，理论上适合使用该主题。
  - **未验证**：主题的中性灰按钮/中性 focus ring 与本仓库蓝紫渐变滑条、权限纵向菜单、上下文圆环的搭配效果；主题 Custom CSS 的具体选择器是否会覆盖自定义 class。需要实际导入检查。

---

## 五、与本仓库现有定制的冲突点汇总

本仓库相对上游 6399 改动的文件清单（`diff -rq` 结果）：

1. `package.json`（包名 `@t3tools/custom-web`）
2. `src/components/ChatView.tsx`（传 `activeContextWindow`）
3. `src/components/chat/ChatComposer.tsx`（传 `contextWindow`）
4. `src/components/chat/ComposerControlsBar.tsx`（左右分组、移除溢出/原权限块、圆环与权限右置）
5. `src/components/chat/ComposerFooterControls.tsx`（`ComposerPermissionsList` 纵向权限菜单）
6. `src/components/chat/ComposerModelEffort.tsx`（`ComposerEffortPanel` 滑条、星尘、键盘操作、速度选项）
7. `src/components/chat/ContextUsageRing.tsx`（新增 SVG 圆环）
8. `src/components/chat/ModelListRow.tsx`（模型名称字号）
9. `src/components/chat/ModelPickerContent.tsx`（滚动条两端内缩与圆角）
10. `src/components/chat/ProviderModelPicker.tsx`（`belowList` 插槽、弹层向上展开）
11. `src/components/settings/SettingsPanels.tsx`（项目排序默认值与重置）
12. `src/hooks/useSettings.ts` 与 `useSettings.test.ts`（强制 `boringSidebarEnabled: true`、`sidebarProjectSortOrder: "manual"`）
13. `src/index.css`（新增定制样式）

与 refurnish 的冲突关系：

- **硬冲突（必须手工合并，不能整文件拿）**：
  - `ComposerControlsBar.tsx`：refurnish 把推理强度从模型触发器拆成旁边的独立 `ComposerReasoningPicker`（`TraitsMenuContent` 列表菜单，非滑条），并改变了 `resolveComposerControlsOwnership` 参数（`permissionsShownInStrip` 替代 `accessMatchesDefault`）。与本仓库“模型弹层内滑条 + 右侧权限”布局正面冲突。
  - `ChatComposer.tsx`、`ChatView.tsx`：refurnish 对二者改动极大（文件体积均约 218 KB，refurnish 移除了 `ChatBannerLane`、重构了 banner 与请求挂载），只能提取局部逻辑片段移植。
- **同文件、不同代码段（可共存，冲突很小）**：
  - `ModelListRow.tsx`：refurnish 加右侧 `limit` 文本，我们改名称字号，位置不重叠。
  - `ModelPickerContent.tsx`：refurnish 加 `showLimits` 和行内额度数据（顺带移除了 `badgeTextByInstanceId` 和一处 `aria-label`，合并时注意保留上游 6399 的无障碍 label），我们改滚动条样式，位置不重叠。
  - `ProviderModelPicker.tsx`：refurnish 把 `ModelPickerLimitLine` 放在弹层底部；我们已有 `belowList` 插槽，**直接把额度行放进 `belowList` 即可**，不用按它的 footer 结构改。
  - `SettingsPanels.tsx`：refurnish 改设置行布局；我们只改了项目排序默认值与重置的比较值，容易手工合。
- **基本无冲突**：
  - `useSettings.ts`（refurnish 未改，与上游 6399 完全一致）。
  - `index.css`（refurnish 有全局样式改动，我们不导入它的全局 CSS 即可完全避开）。

---

## 六、可移植功能清单与优先级建议

### 第一梯队（高性价比、低冲突，和现有定制共存）

| 编号 | 功能 | 直接可复用的源码 | 需要本地小改的部分 | 预估成本 |
| --- | --- | --- | --- | --- |
| P1 | **模型弹层额度显示**（行内百分比 + 底部最紧限额与重置倒计时） | `useLimitReader.ts`（约 45 行，无自定义依赖，已验证所有本地依赖存在） | ① `ThreadDetailsUsage.logic.ts` 导出 `limitTone` / `limitReading` / `tightestLimit`（本地已有基础函数）；② `ModelListRow.tsx` 加 `limit` 文本；③ `ModelPickerContent.tsx` 传参；④ `ModelPickerLimitLine` 简化后挂进已有的 `belowList`（放在滑条上方或下方） | 0.5–1 天 |
| P2 | **侧边栏第二行显示具体请求**（命令/问题/密钥名，含子代理请求归父行） | `src/components/sidebar/useThreadAsk.ts` 几乎原样拷入（无 UI/图标依赖） | 不搬 120KB 的 `SidebarThreadRow.tsx`，只在本地 `SidebarThreadRow` 第二行渲染 `ask.text`（有 `childTitle` 时可前缀标注），合理传入 `enabled` 控制订阅 | 0.5–1 天 |
| P3 | **错误只出现一次**（时间线已展示错误时隐藏浮动横幅） | 思路来自 refurnish `ChatView.tsx:3559-3583`；纯判定函数 `threadErrorHasTimelineRow` 需补抓其实现或本地等价实现 | 修改本地 `ChatView.tsx` 中 `visibleThreadError` 的渲染条件（第 1258 行附近 / 传给子组件的 `threadError`）+ `sr-only` 读屏播报；保留 ChatGPT 限额例外 | 0.5 天 |
| P4 | （可选）**未读结果 6 小时未活跃后不顶置** | `unreadExpiry.ts` 基本原样可拿 | 接入 `Sidebar.tsx` 未读过滤处；建议加设置开关，不要默认硬编码改变用户未读语义 | 0.5 天（含设置项） |

### 第二梯队（价值高、耦合中等，建议裁剪落地）

| 编号 | 功能 | 裁剪方案 | 风险与成本 |
| --- | --- | --- | --- |
| P5 | **子代理问题在父会话直接回答** | 复用本地原版 `ComposerPendingUserInputPanel` 作为输入框上方卡片渲染（**不做 `inPill` 紧凑重写、不进胶囊**）；拿 `useChildThreadQuestion.ts` 的思路与草稿隔离参数 | 需核对 `usePendingThreadRequests.ts` 中 `usePendingUserInputDraft` 的跨线程草稿支持；预估 1–2 天 |
| P6 | **输入框上方简化版活动胶囊** | 只做一颗固定高度的折叠胶囊按钮（显示最高优先级状态摘要 + 展开面板放**原版未改动的卡片**），绕开 6 个卡片的 `inPill` 改造和 `ComposerPendingUserInputPanel` 大改 | 完整版预估 5 天+；简化版约 2–3 天。仍需小改 `ChatComposer.tsx` 挂载点，注意与右侧权限/圆环布局共存 |
| P7 | **详情卡 Context 一键 Compact 按钮 / Session、Weekly 精简行** | 本地已有 `ThreadDetailsContext`（`ThreadDetailsUsage.tsx:340`），只挑加 `onCompact` 按钮与紧凑样式，不整文件替换（refurnish 该文件 diff 约 581 行） | 约 0.5 天 |

### 第三梯队（不建议搬代码）

- **设置页主面板化 / 单列步骤导航**：要改路由、删侧边设置导航并触碰大量 settings 面板，与 `SettingsPanels.tsx` 及上游同步严重冲突。若只喜欢切换动效，可单独抽 `SettingsStepFrame`（6.7 KB，零外部依赖）。
- **实时听写淡入**：需联动 ProseMirror 编辑器与 `speech/` 多个文件，仅在语音输入高频使用时考虑（预估 2–3 天）。
- **全局 calm 样式 / `classicIcons` / `ui/*` 替换**：不搬代码。外观改用独立主题 `Classic Dark (standalone)` 验证。

---

> **落地进度（2026-12-25）**：第一批 P1（模型弹层额度）与 P3（错误只出现一次）已实现并构建发布；第七节第 5 点的本地原子发布/热重载脚本已实现为 `scripts/publish.sh`（支持 `--rollback`、`--skip-build`、`--dest`），并已通过临时目录测试和一次真实发布热重载验证。

## 七、建议的落地批次

1. **第 1 批（约 1–2 天）**：P1 模型弹层额度（`useLimitReader` + `ModelListRow` 行内百分比 + `belowList` 限额行）＋ P3 错误只出现一次。
2. **第 2 批（侧边栏信息密度）**：P2 `useThreadAsk` 接入侧边栏行第二行（保持项目文件夹分组和手动排序不变），如需 P4 一并加开关。
3. **第 3 批（按需）**：P5 子代理提问父会话直接回答（原版卡片形式）；体验满意后再评估是否需要 P6 简化胶囊。
4. **并行零代码试验**：导入 `Classic Dark (standalone)` 主题，检查与滑条/权限菜单/圆环的视觉协调性。
5. **发布体验优化（可选脚本）**：参照 `update.sh` 写本地部署脚本，输出到固定目录，先落新 hash 资源、最后原子替换并 `touch index.html`（触发 T3 原生自动重载），保留上一版备份用于回滚并记录目标 nightly 版本。

移植实施时须遵守本仓库规则：只修改根目录 `apps/custom-web`，按流程同步到 `t3-fork/apps/custom-web` 构建并写回根 `dist/`，同步更新 `AGENTS.md` 改动清单与 `CONTEXT_USAGE_RING.md`（或对应记录文档）。

---

## 八、已验证与未验证边界

已验证：

- refurnish 与本地 6399 的文件级 blob SHA 差异统计、关键源码内容与 `composerPillFace` 优先级。
- 拟移植模块依赖在本地 6399 的存在性（含 `client-runtime` package exports 别名映射，如 `./state/thread-requests` → `./src/state/threadRequests.ts`）。
- `DesktopCustomFrontend.ts` 的 `index.html` mtime/size 监听与自动 `forceReload` 逻辑。
- `update.sh` 与 `theme-standalone.json` 在线可下载及内容结构。

未验证：

- 未在本机构建、运行或实际点击测试 refurnish（界面效果基于其 README 截图与源码走读）。
- 未验证 Classic Dark 独立主题与本仓库自定义控件的实际视觉搭配。
- `usePendingThreadRequests.ts` 跨线程草稿改动、`threadErrorHasTimelineRow` 完整函数体未逐行审计，实施对应任务时需从 refurnish 补读。
- `MeterRow` 多账号池化在 `ModelPickerLimitLine` 场景之外的边缘情况（如 `$0` 零支出上限、`3p-` Antigravity 模型窗口）需在移植时配合测试验证。
