# T3 Code 前端定制

仓库提交：

- `apps/custom-web/`：自定义前端源码。
- `dist/`：构建好的前端。
- `AGENTS.md`、`CONTEXT_USAGE_RING.md`、`README.md`：说明和改动记录。
- `.gitignore`、`LICENSE`、`TRADEMARK.md`。

`t3-fork/` 是本地上游 clone，不提交。构建时会把 `apps/custom-web` 同步进去。

## 目录

```text
apps/custom-web/         # 修改副本，提交到仓库
dist/                    # 构建产物，提交到仓库
t3-fork/                 # 完整上游 clone，不提交
├── apps/web/            # 上游原版，用于对比
├── apps/custom-web/     # 构建时从根目录同步进来的副本
├── packages/
├── scripts/
└── ...
```

## 改动位置

只改根目录的 `apps/custom-web`。不要改 `t3-fork/apps/web`，后者用于对比上游。

`apps/custom-web` 的 `package.json` 名字是 `@t3tools/custom-web`，同步到 `t3-fork` 后它是 workspace 成员，可以直接复用 monorepo 的 `packages/`、`scripts/`、`infra/` 等依赖。

当前定制涉及的文件：

- 新增 `apps/custom-web/src/components/chat/ContextUsageRing.tsx`
- 修改 `apps/custom-web/src/components/chat/ComposerControlsBar.tsx`
- 修改 `apps/custom-web/src/components/chat/ChatComposer.tsx`
- 修改 `apps/custom-web/src/components/ChatView.tsx`
- 修改 `apps/custom-web/package.json`（包名）

## 构建

```sh
rsync -a --delete --exclude node_modules --exclude dist apps/custom-web/ t3-fork/apps/custom-web/
cd t3-fork
vp i --prefer-offline -- --allow-unused-patches
cd apps/custom-web
vp build
rsync -a --delete --exclude '*.map' dist/ ../../../dist/
```

`rsync` 把根目录的源码同步到 clone；最后一步把构建结果写回根目录 `dist/`，并删除 source map。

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
   diff -ru t3-fork/apps/web apps/custom-web
   ```

3. 只把需要的上游改动合并进根目录的 `apps/custom-web`。

4. 重新构建，覆盖根目录 `dist/`。

5. 更新 `CONTEXT_USAGE_RING.md`。

6. 提交 `apps/custom-web`、`dist/` 和文档的变化。

## 规则

- 只改根目录的 `apps/custom-web`。
- 不提交 `t3-fork/`、`node_modules/`、`apps/custom-web/dist/`、`.env*`、`*.map`。
- `dist/` 是故意提交的构建产物；每次改完都要重新构建并提交。
- 上游代码风格和检查规则见 `t3-fork/AGENTS.md`。
