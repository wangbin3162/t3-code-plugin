# T3 Code 前端定制

仓库提交：

- `apps/custom-web/`：自定义前端源码，唯一修改源。
- `dist/`：构建好的前端。
- `AGENTS.md`、`CONTEXT_USAGE_RING.md`、`README.md`：说明和改动记录。
- `.gitignore`、`LICENSE`、`TRADEMARK.md`。

`t3-fork/` 是本地上游 clone，不提交。

## 目录与方向

```text
apps/custom-web/          # 源码本体，提交到仓库
        │
        │ rsync（单向，构建前）
        ▼
t3-fork/apps/custom-web/   # 构建副本，临时，不提交
        │
        │ vp build
        ▼
dist/                     # 构建产物，提交到仓库

t3-fork/apps/web/         # 上游原版，只用于对比
```

关键规则：

- `apps/custom-web` 是唯一源码；所有修改都在这里。
- `t3-fork/apps/custom-web` 是构建时生成的一次性副本，不要改，下一次 `rsync` 会覆盖。
- `t3-fork/apps/web` 是上游原版，只读，用于 `diff`。

## 改动位置

当前定制涉及：

- 新增 `apps/custom-web/src/components/chat/ContextUsageRing.tsx`（上下文用量圆环、等宽百分比与 `tok/s` 平均输出速率，带悬停背景与默认光标）
- 新增 `apps/custom-web/src/components/chat/pixelPetsEngine.ts`（移植自 `agy-plugin` 的像素宠物 Canvas 2D 绘制、物理、叠放、撞击及会话心情/反应引擎）
- 新增 `apps/custom-web/src/components/chat/pixelPets.css`（像素渲染、叠放脉冲动画、`prefers-reduced-motion` 与低层级 `z-index: 30`）
- 新增 `apps/custom-web/src/components/chat/PixelPets.tsx`（Portal 挂载、`ResizeObserver` 锚点跟随与会话状态联动）
- 新增 `apps/custom-web/src/components/chat/usePixelPetsPreferences.ts`（基于 `localStorage` 的像素宠物开关与组合偏好）
- 新增 `apps/custom-web/src/components/sidebar/useThreadAsk.ts`（提取等待审批/输入的具体文本）
- 修改 `apps/custom-web/src/components/sidebar/SidebarThreadRow.tsx`（等待行标题下显示具体命令/问题第二行）
- 修改 `apps/custom-web/src/components/chat/ThreadDetailsUsage.tsx`、`ThreadDetailsPanel.tsx`（Context 行 Compact 按钮与百分比、单账号限额直接展开）
- 修改 `apps/custom-web/src/components/chat/ComposerControlsBar.tsx`
- 修改 `apps/custom-web/src/components/chat/ChatComposer.tsx`（上下文圆环、`tok/s` 透传与 `<PixelPets />` 挂载）
- 修改 `apps/custom-web/src/components/ChatView.tsx`
- 修改 `apps/custom-web/package.json`（包名 `@t3tools/custom-web`）
- 修改 `apps/custom-web/src/components/chat/ComposerModelEffort.tsx`（推理强度滑条、紧凑头部与模型弹层底部面板）
- 修改 `apps/custom-web/src/components/chat/ComposerFooterControls.tsx`（权限纵向菜单）
- 修改 `apps/custom-web/src/components/chat/ProviderModelPicker.tsx`（列表下方插槽、输入框内向上展开、默认隐藏搜索 `showSearch`、底部当前模型限额行 `showLimits`）
- 修改 `apps/custom-web/src/components/chat/ModelPickerSidebar.tsx`（默认顶部横向 provider 栏与底部滑动指示条）
- 修改 `apps/custom-web/src/components/chat/ModelPickerContent.tsx`（顶部横栏、隐藏搜索、移除行内用量、自适应高度无多余滚动条、`max-w-76` 宽度）
- 修改 `apps/custom-web/src/components/chat/ModelListRow.tsx`（`text-2xs`、`min-h-6` 紧凑行、移除行内额度、固定 `size="icon-tiny"` 收藏星标防悬停抖动、右对齐勾选）
- 新增 `apps/custom-web/src/components/chat/useLimitReader.ts`（从已推送快照读取模型最紧限额，不发额外请求）
- 修改 `apps/custom-web/src/components/chat/ThreadDetailsUsage.logic.ts`（导出 `limitTone`、`limitReading`、`tightestLimit` 等并适配 6820）
- 修改 `apps/custom-web/src/components/chat/ThreadErrorBanner.tsx`（`isChatGptLimitCode`）
- 修改 `apps/custom-web/src/components/ChatView.logic.ts`（`threadErrorHasTimelineRow`）
- 新增 `scripts/publish.sh`（rsync + 构建 + 原子写回 `dist/` 并最后更新 `index.html` 触发 T3 原生热重载，支持 `--rollback`）
- 修改 `apps/custom-web/src/hooks/useSettings.ts`（默认开启按项目分组的侧边栏与项目手动排序）
- 修改 `apps/custom-web/src/components/settings/SettingsPanels.tsx`（项目排序默认值与重置、像素宠物本地开关与模式设置）
- 新增 `apps/custom-web/src/components/chat/customProviderIcons.ts`（本地 ACP 自动图标匹配如 `grok` → 经典 xAI 图标，以及基于 `localStorage` 的自定义图标偏好存储）
- 新增 `apps/custom-web/src/components/settings/ProviderCustomIconPicker.tsx`（Provider 外观区的图标选择器，支持自动匹配、内置品牌图标、Emoji/短文字、自定义图片 URL 或本地上传）
- 修改 `apps/custom-web/src/components/chat/ProviderInstanceIcon.tsx`、`apps/custom-web/src/components/settings/ProviderInstanceDetail.tsx`、`apps/custom-web/src/components/settings/ProviderInstanceParts.tsx`（透传 `instanceId` 并渲染自定义/自动匹配图标）

## 日常修改：一键构建、发布与热重载

桌面端保持 `View → Use Custom Frontend…` 指向本仓库的 `dist/` 时，一条命令完成同步、构建和原子发布：

```sh
./scripts/publish.sh
```

脚本先把所有新资源原子写入 `dist/` 并清理上一版遗留的旧 chunk，**最后才原子替换并 `touch index.html`**，T3 桌面端原生 watcher 检测到 `index.html` 变化后自动 `forceReload`。被替换的上一版快照保存在 `~/.local/share/t3-code-plugin-publish/` 下，回滚并同样触发自动重载：

```sh
./scripts/publish.sh --rollback       # 回滚到上一版
./scripts/publish.sh --skip-build     # 不重新构建，直接发布已有构建产物
./scripts/publish.sh --dest <目录>    # 发布到其他自定义前端目录
```

## 日常修改：只改样式（手动命令）

不跟上游时，跳过更新和对比，直接构建：

```sh
# 1. 同步源码到构建目录
rsync -a --delete --exclude node_modules --exclude dist \
  apps/custom-web/ t3-fork/apps/custom-web/

# 2. 安装（依赖没变可跳过）
cd t3-fork
vp i --prefer-offline -- --allow-unused-patches

# 3. 构建
cd apps/custom-web
vp build

# 4. 写回根目录 dist
rsync -a --delete --exclude '*.map' dist/ ../../../dist/

# 5. 提交并推送
cd ../../..
git add apps/custom-web dist
git commit -m "feat(web): ..."
git push
```

## 完整流程：同步上游 + 修改 + 构建 + 提交

```sh
# 1. 更新上游参考
cd t3-fork
git fetch --depth 1 origin tag <新 tag>
git switch --detach <新 tag>
cd ..

# 2. 对比上游和源码
diff -ru t3-fork/apps/web apps/custom-web

# 3. 把需要的上游变化合并进 apps/custom-web

# 4. 同步源码到构建目录
rsync -a --delete --exclude node_modules --exclude dist \
  apps/custom-web/ t3-fork/apps/custom-web/

# 5. 安装
cd t3-fork
vp i --prefer-offline -- --allow-unused-patches

# 6. 构建
cd apps/custom-web
vp build

# 7. 写回根目录 dist
rsync -a --delete --exclude '*.map' dist/ ../../../dist/

# 8. 更新改动记录并提交推送
cd ../../..
# 更新 CONTEXT_USAGE_RING.md
git add apps/custom-web dist AGENTS.md CONTEXT_USAGE_RING.md README.md .gitignore
git commit -m "feat(web): ..."
git push
```

第一次在 `t3-fork` 里安装依赖会比较慢；之后有缓存。

## 加载与回退

1. 保持 T3 Code 桌面 app 运行。
2. `View → Use Custom Frontend…`。
3. 填绝对路径：`/Users/wangbin/workspace/my-projects/t3-code-plugin/dist`。
4. 回退：`View → Restore Bundled Frontend`。

## 规则

- 只改根目录的 `apps/custom-web`。
- 不提交 `t3-fork/`、`node_modules/`、`apps/custom-web/dist/`、`.env*`、`*.map`。
- 本仓库启用了非 cone 模式的 sparse-checkout（只默认放行根目录文件、`apps/custom-web`、`dist`）。新建 `docs/`、`scripts/` 等目录文件时，`git add` 需加 `--sparse` 参数，否则文件不会进提交。
- `dist/` 是故意提交的构建产物；每次改完都要重新构建并提交。
- 上游代码风格和检查规则见 `t3-fork/AGENTS.md`。
