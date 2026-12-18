# 输入框上下文用量圆环

在 T3 Code 输入框下方的控制行右侧显示当前会话的上下文用量圆环。

- 基线版本：`v0.1.17-nightly.20261218.6399`
- 实现方式：自定义前端（Custom Frontend），不是 T3 插件
- 源码位置：`apps/custom-web`（提交到仓库）
- 构建产物：仓库根目录 `dist/`（提交）

## 为什么不是插件

截至基线版本，T3 Code 还没有发布插件运行时：

- 应用包内没有 `t3-plugin.json`、`PluginPart`、`plugins.subscribe` 等插件代码。
- `~/.t3/userdata/plugins` 不存在，Settings 里也没有 Plugins 页。
- 插件 API 只出现在未合并的 `feat/plugin-system` 分支上。
- 即使在那套 API 里，`composer.controls` 的 `pieces` 也是不透明的 React 节点，插件拿不到 thread / token 用量，无法计算真实百分比。

所以圆环只能改 web 前端，再通过 `View → Use Custom Frontend…` 加载。

## 改动清单

| 文件 | 改动 |
| --- | --- |
| `apps/custom-web/src/components/chat/ContextUsageRing.tsx` | 新增圆环组件（SVG） |
| `apps/custom-web/src/components/chat/ComposerControlsBar.tsx` | 增加 `contextWindow` prop，并在控制行末尾渲染圆环 |
| `apps/custom-web/src/components/chat/ChatComposer.tsx` | 增加 `contextWindow` prop，传给 `ComposerControlsBar` |
| `apps/custom-web/src/components/ChatView.tsx` | 把已有的 `activeContextWindow` 传给 `ChatComposer` |

## 数据来源与显示规则

- 数据来自 `ChatView.tsx` 里已有的 `deriveLatestContextWindowSnapshot(...)`，类型是 `ContextWindowSnapshot`（`@t3tools/client-runtime/state/context-window`）。
- 圆环读取 `usedTokens`、`maxTokens`、`usedPercentage`。
- 三个值任一为空时，圆环不渲染，不占布局。
- 颜色：
  - `< 60%`：`text-muted-foreground`
  - `60%–84%`：`text-warning`
  - `>= 85%`：`text-destructive`
- Hover / 键盘聚焦显示 T3 自带的 Tooltip，内容例如：`64k / 200k (32%)`。
- 输入框控件行隐藏时（`composerControlsHidden`），圆环一起隐藏。
- 组件尺寸跟随控制行：展开 `20px`，折叠 `16px`。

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

## 已知限制

- 只验证了构建；没有做截图或视觉走查。
- provider 不上报 `maxTokens` 时，圆环自动隐藏。
- 新会话、没有 provider token 用量时，圆环不显示。
- 移动端不加载自定义前端，因此移动端没有这个圆环。
- 根目录 `apps/custom-web` 被跟踪，`t3-fork` 不提交。
