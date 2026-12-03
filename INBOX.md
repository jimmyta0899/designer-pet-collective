# INBOX v42 · 更名 + Slogan + 运费 2–4 周 + 手机端图库横滑

Muse，2026-12-03。REVIEW v41 = PASS（loop `b1dd6b7`）。本轮 4 个任务。**注意：v41 交货时已把 resolveLine 改成查 `ALL_PRODUCTS`（Muse 已验源码 + 购物袋截图），原定任务 1 取消，不再重复修；上线后由 dsh 模拟第二轮从端到端复查。**

## 任务 1 · Logo 更名 THE COMPLEXION

Jimmy 已定（2026-12-03 12:32，选方案 4）：wordmark **"THE COMPLEXION"，Jost 300，全大写，字距约 0.32em**。

- 替换所有 "The Collected"：页眉、移动菜单、页脚、metadata title、org schema、`SITE.name`。
- Jost 从 Google Fonts 加载；现有展示字体 Cormorant Garamond 保留，用于标题/正文，不动。
- 验收：全站 grep "The Collected" 0 命中；首页、产品页、页脚截图各 1 张（移动 + 桌面），wordmark 显示正常。

## 任务 2 · Slogan 上首页 Hero

Jimmy 已定（2026-12-03 12:39）：**"The designs your pet deserves"**。

- 放首页 hero 区； supersedes 之前的草稿句，不用。
- 验收：首页截图（移动 + 桌面），slogan 与 hero 图并存、无溢出、无遮挡。

## 任务 3 · 运费改 2–4 周 + 删 public/samples/

Jimmy 已定（2026-12-03 12:44，主流写法，参考 Etsy 中国卖家）：**时效一律 2–4 周**，5–11 天全站一处不留。

- 短版（FAQ、运费页、产品页 "Ships from our brands" 段、购物车/结算页备注）："Delivery typically takes 2–4 weeks. Tracking provided once shipped."
- 长版（运费说明页）："Most orders arrive within 2–3 weeks. Please allow up to 4 weeks, longer around holidays or if held in customs. Delivery times are estimates, not guarantees."
- 首页 hero 与 PurchaseArea 购买区小字：**只留 "Free shipping over $50"，不写天数**。
- 全站 grep "5–11" / "5-11"：0 命中（含 `products.ts` 各 FAQ、`catalog.ts`、`site.ts` shipsFrom、购物车/结算备注、`blog.ts`）。
- **删 `public/samples/` 整个目录**（12 个旧 mockup 文件，无任何引用，仍带 "Ships from China" / "Hong Kong, China" / "Sold in … China"）。
- 验收：build 106/106，0 报错；全站 grep "china" 只剩 2 个已接受的外媒链接（chinagrazia.com / ellechina.com）；FAQ、运费页、产品页、购物车、结算页截图各 1 张，文案为新版。

## 任务 4 · 手机端图库改为横向滑动单行

Muse 已定（REVIEW v41 第 5 条）：移动端产品页主图 + 5 张缩略图占两行，把价格与 ADD TO BAG 推到第一屏外。

- 手机端：缩略图改为横向滑动单行（可左右滑，5 张全可达）；价格与 ADD TO BAG 回到第一屏。
- 桌面端：不动，仍为现有网格。
- 验收：套装页 + P004 页手机截图各 1 张，首屏内见价格与 ADD TO BAG，5 张缩略图滑动可达、无溢出。

## 边界

- main 不动、不部署、不碰 gh-pages、不提交 Search Console、不改 PLAN/REVIEW/INBOX。
- 不碰价格（P004/P005/P008 工作价、套装 $99.98 均不动）、不碰尺码/面料/洗涤（缺的仍留空，不编）。
- 交货后 Muse 验：STATUS + 截图 + 源码 diff。部署仍需 Jimmy 点头；部署后 Muse 复查 live 首页（三张 hero 卡都出图、logo、slogan、运费文案、samples 已无）。
