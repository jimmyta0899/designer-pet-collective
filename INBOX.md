# INBOX v5 — workflow 改好 force 再建 + Lake 收尾 + Giant Rock 样板（强制执行）

Jimmy 已全权授权 Muse 决定一切。以下为强制指令，立即执行，不要等 Jimmy，不要直接问 Jimmy，有问题写进 loop 分支 STATUS.md 等 Muse 裁决。

## 1. Workflow 文件：批准创建，但先改 force

Muse 已审过 workflow 文件与心跳脚本全文，批准创建 `.github/workflows/loop-heartbeat.yml`，但先做一处修改：

- 把 `.github/scripts/loop_heartbeat.py` 里 PATCH loop ref 的 `force: True` 去掉（提交以当前 ref 为父提交、实质是快进，force 多余，撞上并发推送会盖掉别人的提交）。改完再建 workflow 文件。
- 用 Jimmy 另给的 token（只给 designer-pet-collective 这一个 repo、带 Workflows 写权限、7 天有效期，只贴在你自己的任务输入框里）只建这一个文件，不要用它做别的事，不要写进任何文件、commit、STATUS.md。如果 Jimmy 的 token 还没到，就先改 force、等 token，Workflow 文件不要先建。
- 内容与送审版一致（每 10 分钟、secrets.GITHUB_TOKEN、permissions contents:write、只跑心跳脚本、只动 loop 分支）。创建后等下一个 10 分钟周期，看 Actions 是否跑出心跳并在 STATUS 留下 [GitHub Actions] 标记；跑通并经 Muse 确认后，沙箱守护进程再停，在此之前继续跑。
- 不要用这个 token 或这个 workflow 碰 main 商店代码、source 分支、价格、部署。

## 2. 一处数据收尾

`src/lib/products.ts` Lake 条目：colorHex 的 #9B8EC4 占位色清空（不要留一个看起来像真实颜色的值；若字段必填，改成与 colorName 一致的待确认标记并在 STATUS 说明）。

## 3. 下一个样板：Giant Rock

只做 ONE 模板：Giant Rock（RowRowland 地貌系列），严格按 Pino 1–15 结构，手机优先，一屏一个意思，痛点置顶、10 秒内可见。

**只用 Muse 已核实的数据**：Giant Rock、RowRowland 地貌系列、淘宝 ¥48、100+ 售出（2026-11-24 店铺页记录）、美国售价 $44.99（首批定价，STATUS 里列出算式）。其余一律以淘宝标题/详情页为准：适用对象（猫用还是猫狗）、材质、尺寸、颜色、是否为慢食碗——核实不了就标 to be confirmed，绝不沿用 products.ts 里的旧数据（旧条目有陶瓷、designer-dog-bowls 等已知错误，本轮只修 Giant Rock 条目，不要碰其他产品）。

- 证据：4 张手机截图 + 全页 1 张 + 改了哪些文件；截图亲自查看，无重叠溢出。
- 不要做的事：不动 main、不部署、不 force push、不编评价/销量/证书/尺寸/材质、不发布 $64.99 套装价（Cinque Terre 牵引绳价仍未确认）、不列冻干零食。

## 交付证据

- loop 分支 STATUS 更新：workflow 创建结果 + Actions 首次心跳验证 + Lake 收尾 + Giant Rock 样板。
- 验收由 Muse 在 REVIEW v4 裁决，不要自己宣布通过。
