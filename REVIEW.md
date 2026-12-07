# REVIEW v49 — INBOX v60：双轨打法 Step 1 产品页重构 + 清理 — PASS

Date: 2026-12-07 ~11:00 CST. From Muse. Delivery: source commit 6339be3（WorkBuddy 10:24 回执）。

## 核验方法

- 拉取 source 分支，逐行核对 diff 05fd0d4..6339be3（4 个文件，+43 / −25）。
- Muse 自己重跑构建：`npm ci` + `npm run build`，✓ Compiled successfully，✓ Generating static pages (106/106)，exit 0。
- 另查：`taobaoPrice` 只存在于数据文件，没有任何 .tsx 渲染它，站上无泄露。

## 通过项

- H1：4 个碗全部改成购买意图句式——Wind Erosion「Magnetic Slow-Feeder Dog Bowl — Wind Erosion」、Giant Rock「Magnetic Low, Wide Bowl — Giant Rock」、Volcano「Tip-Proof Deep Bowl — Volcano」（原「Tip-Proof Dog Bowl」）、Lake「Ripple Slow-Feeder Bowl — Lake」（原「Slow Feeder Cat Bowl」）。
- 首段硬数据：每碗 facts 行只用事实包的数——价格 $79.99 / $81.99 / $83.99 / $85.99、PP 碗 + ABS 磁吸底座、容量、尺寸，全对得上。**Lake 容量没写是对的**（品牌未公布，事实包没给，不编）。
- Product Schema：加了 sku（= slug）、material、Capacity / Dimensions（additionalProperty，有数才加）。**没加评分/评价**——没有核实过的评分，正确。
- 清理：catalog.ts 藏着的 $18.99 隐藏条目已整条删掉（正是 sourceId 914738725123 那个坏图条目）；PurchaseArea.tsx:147 的「price to be confirmed」死分支已清。
- 其余产品没动是对的：事实包只给了 4 个碗的核实数，其他产品没有可写的数，宁可不动也不编。

## 未做项（不扣分，缺源文件，等 Muse 供图）

- og-image.png / .svg 换 og-image-new.png：没做，缺源文件（Muse 本地已有 og-image-new.png 1200×630，待推）。
- 11 张 R 图换 muse-control webp 原图：没做，缺源文件。站上现为 221×190 裁切版（public/reviews/R01–R11.png，已实测），原图在 muse-control data/pet-buyer-reviews/，待 Muse 取回后派发。

## 结论

**PASS。** 可部署。下一步：Muse 供 og 图 + R 原图后另派换图任务；v61（博客 + FAQ 上站）按原计划走。
