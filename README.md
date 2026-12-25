# T3 Code 自定义前端

T3 Code 输入框的自定义：输入框下方控制行左侧放模型与推理强度滑条（模型弹层内显示各模型额度与当前模型剩余/重置时间），右侧放上下文用量圆环与权限模式；侧边栏默认按项目分组（项目文件夹）并手动拖拽排序；等待审批/输入的行会在标题下直接显示具体命令或问题。右侧详情卡展示精简 Context 百分比与一键 Compact 按钮、常用限额直接可见。时间线已经展示的线程错误不再重复弹出浮动横幅。

## 一键构建发布与热重载

桌面端 `View → Use Custom Frontend…` 已指向本仓库 `dist/` 时：

```sh
./scripts/publish.sh
```

脚本执行 rsync 同步、`vp build`，然后把新构建原子写入 `dist/`（先写其他资源并清理旧 chunk，最后原子替换并 `touch index.html`）。T3 Code 桌面端原生监听 `index.html` 变化并自动 `forceReload`，无需手动刷新或重选目录。

- 回滚上一版：`./scripts/publish.sh --rollback`（同样自动热重载）
- 跳过构建直接发布已有产物：`./scripts/publish.sh --skip-build`
- 发布到指定目录：`./scripts/publish.sh --dest /path/to/dir`

发布快照与版本元数据保存在 `~/.local/share/t3-code-plugin-publish/`（可用环境变量 `T3_PUBLISH_STATE_DIR` 覆盖）。

## 仓库内容

- `apps/custom-web/`：自定义前端源码，**所有修改都在这里**。
- `dist/`：构建好的前端，直接给 T3 Code 桌面 app 加载。
- `t3-fork/`：本地上游 T3 Code clone，不提交；只提供依赖和对比基准。
- `AGENTS.md`：完整工作流。
- `CONTEXT_USAGE_RING.md`：改动记录。
- `LICENSE`、`TRADEMARK.md`：上游许可和商标声明。

## 数据流

```text
apps/custom-web  ──rsync──▶  t3-fork/apps/custom-web  ──vp build──▶  dist
      ▲                                                              │
      └──────────────────── 修改源 ──────────────────────────────────┘
```

`t3-fork/apps/custom-web` 是构建时生成的一次性副本，不要改。

## 如何使用

### 1. 修改样式

只改 `apps/custom-web`，不要改 `t3-fork/apps/custom-web`。

### 2. 构建并写回 `dist`

```sh
rsync -a --delete --exclude node_modules --exclude dist \
  apps/custom-web/ t3-fork/apps/custom-web/

cd t3-fork
vp i --prefer-offline -- --allow-unused-patches
cd apps/custom-web
vp build

rsync -a --delete --exclude '*.map' dist/ ../../../dist/
```

如果依赖没变，可以跳过 `vp i`。

### 3. 在桌面 app 中加载

1. 保持 T3 Code 桌面 app 运行。
2. 打开 `View → Use Custom Frontend…`。
3. 填入本仓库 `dist/` 的绝对路径。
4. 回退：`View → Restore Bundled Frontend`。

### 4. 提交并推送

```sh
git add apps/custom-web dist AGENTS.md CONTEXT_USAGE_RING.md README.md .gitignore
git commit -m "feat(web): ..."
git push
```

## 同步上游

```sh
cd t3-fork
git fetch --depth 1 origin tag <新 tag>
git switch --detach <新 tag>
cd ..

diff -ru t3-fork/apps/web apps/custom-web
```

把需要的上游变化合并进 `apps/custom-web`，然后按上面的「构建并写回 `dist`」重新构建。详细步骤见 [AGENTS.md](./AGENTS.md)。

T3 Code 使用 MIT 许可，见 [LICENSE](./LICENSE) 和 [TRADEMARK.md](./TRADEMARK.md)。
