# T3 Code 前端定制

仓库只提交三样东西：

- `dist/`：构建好的前端。
- `AGENTS.md`：本文件。
- `CONTEXT_USAGE_RING.md`：改动记录。

另外保留 `.gitignore`，以及上游要求的 `LICENSE`、`TRADEMARK.md`。

源码不在仓库里。上游 T3 Code 源码和修改副本都在本地 `t3-fork/`：

```text
t3-fork/                 # 完整上游 clone（不提交）
├── apps/web/            # 上游原版
├── apps/custom-web/     # 从 apps/web 复制出来的修改副本
├── packages/
├── scripts/
└── ...
```

## 改动位置

只改 `t3-fork/apps/custom-web`。不要改 `t3-fork/apps/web`，后者用于对比上游。

`apps/custom-web` 的 `package.json` 名字是 `@t3tools/custom-web`，它是 `t3-fork` workspace 的一个成员，所以可以直接复用 monorepo 的 `packages/`、`scripts/`、`infra/` 等依赖。

## 构建

```sh
cd t3-fork
vp i --prefer-offline -- --allow-unused-patches
cd apps/custom-web
vp build
rsync -a --delete --exclude '*.map' dist/ ../../../dist/
```

最后一步把构建结果放到仓库根目录 `dist/`，并删除 source map。

第一次在 `t3-fork` 里安装依赖会比较慢；之后有缓存。

## 加载与回退

1. 保持 T3 Code 桌面 app 运行。
2. `View → Use Custom Frontend…`。
3. 填绝对路径：`/Users/wangbin/workspace/my-projects/t3-code-plugin/dist`。
4. 回退：`View → Restore Bundled Frontend`。

## 同步上游

1. 更新 `t3-fork`：

   ```sh
   cd t3-fork
   git fetch --depth 1 origin tag <新 tag>
   git switch --detach <新 tag>
   ```

2. 对比：

   ```sh
   diff -ru t3-fork/apps/web t3-fork/apps/custom-web
   ```

3. 只把需要的上游改动合并进 `t3-fork/apps/custom-web`。

4. 重新构建，覆盖根目录 `dist/`。

5. 更新 `CONTEXT_USAGE_RING.md`，提交 `dist/` 和文档的变化。

## 规则

- 不提交 `t3-fork/`、`node_modules/`、`.env*`。
- `dist/` 是故意提交的构建产物；每次改完都要重新构建并提交。
- 不提交 `*.map`。
- 上游代码风格和检查规则见 `t3-fork/AGENTS.md`。

## 当前定制

输入框下方控制行右侧的上下文用量圆环。

- 新增：`t3-fork/apps/custom-web/src/components/chat/ContextUsageRing.tsx`
- 接线：`ComposerControlsBar.tsx` → `ChatComposer.tsx` → `ChatView.tsx`
- 数据：`ChatView.tsx` 的 `activeContextWindow`
- 详情：`CONTEXT_USAGE_RING.md`
