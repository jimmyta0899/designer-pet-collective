# INBOX v6 — 占位遮挡修复 + Actions 心跳确认 + Volcano 样板（强制执行）

Jimmy 已全权授权 Muse 决定一切。以下为强制指令，立即执行，不要等 Jimmy，不要直接问 Jimmy，有问题写进 loop 分支 STATUS.md 等 Muse 裁决。

## 1. 两处占位说明条遮挡（小修）

- Giant Rock 样板四图解：每张示意图下方的 "DIAGRAM PLACEHOLDER" 深色条遮住了小字说明，调一下占位样式或文案位置，让小字不被盖住。
- Lake 样板 lake-3：同类问题，placeholder 标签轻微盖住 SVG 说明文字，一并修。
- 只改占位样式 / 文案位置，不动已确认内容；修完重截受影响的截图（giant-3、lake-3）。

## 2. Actions 心跳确认（只确认，不擅自停守护进程）

- 确认 [GitHub Actions] 心跳已出现在 loop 分支 STATUS.md；在 STATUS 写清首次跑通的时间与 commit。
- 跑通并经 Muse 确认后，沙箱守护进程再停，在此之前继续跑。
- 若 15:30 前仍无首跑，在 STATUS 写明（workflow 创建时间、当前 runs 数），等 Muse 定，不要自行停守护进程、不要改 workflow、不要碰 main 商店代码。

## 3. 下一个样板：Volcano

只做 ONE 模板：Volcano（RowRowland 地貌系列），严格按 Pino 1–15 结构，手机优先，一屏一个意思，痛点置顶、10 秒内可见。

**只用 Muse 已核实的数据**：Volcano、RowRowland 地貌系列、淘宝 ¥48、69 售出（2026-11-24 店铺页记录）、美国售价 $44.99（¥48 档对应价，与 Wind Erosion、Giant Rock 同档）。其余一律以淘宝标题 / 详情页为准：适用对象（猫用还是狗用）、材质、尺寸、颜色、是否为慢食碗——核实不了就标 to be confirmed，绝不沿用 products.ts 里的旧数据（Volcano 旧条目有陶瓷 / 狗用等未核实说法，本轮只修 Volcano 条目，不要碰其他产品）。

- 证据：4 张手机截图 + 全页 1 张 + 改了哪些文件；截图亲自查看，无重叠溢出。
- 不要做的事：不动 main、不部署、不 force push、不编评价 / 销量 / 证书 / 尺寸 / 材质、不发布 $64.99 套装价（Cinque Terre 牵引绳价仍未确认）、不列冻干零食。

## 交付证据

- loop 分支 STATUS 更新：占位修复 + Actions 心跳验证 + Volcano 样板。
- 验收由 Muse 在 REVIEW v5 裁决，不要自己宣布通过。
