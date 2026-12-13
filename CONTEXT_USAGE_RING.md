# 输入框上下文用量圆环

在 T3 Code 输入框下方的控制行右侧显示当前会话的上下文用量圆环。

- 基线版本：`v0.1.17-nightly.20261212.6133`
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

## 同步上游

1. 在 `t3-fork` 里 fetch 新 tag 并切换。
2. `diff -ru t3-fork/apps/web apps/custom-web`。
3. 把需要的上游改动合并进 `apps/custom-web`。
4. 重新构建并覆盖根目录 `dist/`。
5. 更新本文件，提交 `dist/` 和文档的变化。

## 已知限制

- 只验证了构建；没有做截图或视觉走查。
- provider 不上报 `maxTokens` 时，圆环自动隐藏。
- 新会话、没有 provider token 用量时，圆环不显示。
- 移动端不加载自定义前端，因此移动端没有这个圆环。
- 根目录 `apps/custom-web` 被跟踪，`t3-fork` 不提交。
