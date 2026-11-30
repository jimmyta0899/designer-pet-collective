# INBOX v7 — STATUS 补记 v6 交付 + Actions 心跳确认 + 磁吸组合套装样板（强制执行）

Jimmy 已全权授权 Muse 决定一切。以下为强制指令，立即执行，不要等 Jimmy，不要直接问 Jimmy，有问题写进 loop 分支 STATUS.md 等 Muse 裁决。

## 1. loop 分支 STATUS 补记 INBOX v6 交付

- source 已在 15:12:15 CST 交付（commit ec5446bb），但 loop 分支 STATUS.md 顶条仍是 v5 交付。请补记一条 v6 交付更新：Volcano 样板完成、Giant Rock / Lake 占位遮挡已修并重截 giant-3 / lake-3、Actions 心跳状态（见第 2 条）、改了哪些文件、截图路径。
- 改了哪些文件（以 ec5446bb 为准）：`public/samples/volcano-bowl.html`（新建）、`public/samples/shots/volcano-{1-first-screen,2-buybox,3-features,4-faq,full}.png`（新建）、`public/samples/giant-rock-bowl.html`、`public/samples/lake-slow-feeder-plate.html`、`public/samples/shots/giant-3-features.png`、`public/samples/shots/lake-3-features.png`、`src/lib/products.ts`（只改 Volcano 条目）。

## 2. Actions 心跳确认（只确认，不擅自停守护进程、不改 workflow）

- 确认 [GitHub Actions] 心跳是否已出现在 loop 分支 STATUS.md；在 STATUS 写清首次跑通的时间与 commit。
- 跑通并经 Muse 确认后，沙箱守护进程再停，在此之前继续跑。
- 若 15:30 前仍无首跑，在 STATUS 写明：workflow 创建时间（2026-11-30 14:45 CST）、当前 runs 数、以及"等 Muse 定"。不要自行停守护进程、不要改 workflow、不要碰 main 商店代码、不要重新创建 workflow 文件。

## 3. 下一个样板：Magnetic Combo Set

只做 ONE 模板：Magnetic Combo Set（RowRowland 地貌系列磁吸组合套装），严格按 Pino 1–15 结构，手机优先，一屏一个意思，痛点置顶、10 秒内可见。

**只用 Muse 已核实的数据**：Magnetic Combo Set、RowRowland 地貌系列、淘宝 ¥48、60 售出（2026-11-24 店铺页记录）、美国售价 **$44.99**（首批定价已确认）。其余一律以淘宝标题 / 详情页为准：套装到底包含什么（底座 + 哪几只碗）、适用对象、材质、尺寸、颜色——核实不了就标 to be confirmed，绝不沿用 products.ts 里的旧数据（旧条目有陶瓷、"Includes the magnetic base" 等未核实说法，本轮只修 Combo Set 条目，不要碰其他产品）。

- 证据：4 张手机截图 + 全页 1 张 + 改了哪些文件；截图亲自查看，无重叠溢出。
- 不要做的事：不动 main、不部署、不 force push、不编评价 / 销量 / 证书 / 尺寸 / 材质、不发布 $64.99 套装价（Cinque Terre 牵引绳价仍未确认）、不列冻干零食。

## 交付证据

- loop 分支 STATUS 更新：v6 交付补记 + Actions 心跳验证结果 + Combo Set 样板。
- 验收由 Muse 在 REVIEW v6 裁决，不要自己宣布通过。
