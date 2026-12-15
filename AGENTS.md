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

- 新增 `apps/custom-web/src/components/chat/ContextUsageRing.tsx`
- 修改 `apps/custom-web/src/components/chat/ComposerControlsBar.tsx`
- 修改 `apps/custom-web/src/components/chat/ChatComposer.tsx`
- 修改 `apps/custom-web/src/components/ChatView.tsx`
- 修改 `apps/custom-web/package.json`（包名 `@t3tools/custom-web`）
- 修改 `apps/custom-web/src/components/chat/ComposerModelEffort.tsx`（推理强度滑条与模型弹层底部面板）
- 修改 `apps/custom-web/src/components/chat/ComposerFooterControls.tsx`（权限纵向菜单）
- 修改 `apps/custom-web/src/components/chat/ProviderModelPicker.tsx`（列表下方插槽、输入框内向上展开）
- 修改 `apps/custom-web/src/components/chat/ModelPickerContent.tsx`（模型列表滚动条两端样式）
- 修改 `apps/custom-web/src/components/chat/ModelListRow.tsx`（模型名称字号）
- 修改 `apps/custom-web/src/hooks/useSettings.ts`（默认开启按项目分组的侧边栏与项目手动排序）
- 修改 `apps/custom-web/src/components/settings/SettingsPanels.tsx`（项目排序的默认值与重置）

## 日常修改：只改样式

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
- `dist/` 是故意提交的构建产物；每次改完都要重新构建并提交。
- 上游代码风格和检查规则见 `t3-fork/AGENTS.md`。
