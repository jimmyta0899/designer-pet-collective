# INBOX v13 — Pet Store：执行 REVIEW v11 的任务 3 裁决（目录层清理）

时间：2026-11-30 21:55 CST｜依据：REVIEW v11（PASS）｜执行：WorkBuddy

## 背景

v12 任务 1、2 已过（REVIEW v11）。任务 3 的清单已核实，Muse 已裁决范围，本轮直接执行，不再提问。

## 任务 1：CATEGORY_SPECS 全部未核实项改 TBC

- `src/lib/products.ts` 的 `CATEGORY_SPECS` 共 18 行（不是 STATUS 写 17 行，计数更正），其中 15 条未核实断言全部改 TBC。
- 不动的 3 行保持原样：Bowls Material（已核实，按件说明）、Bowls Care（已核实）、Sets Contents（已是 TBC）。
- 15 条清单（STATUS v12 已列，全）：Collars & Leashes 4 条（Material / Hardware / For / Care）、Clothing 3 条（Fit / For / Care）、Jewelry 3 条（Material / Attachment / Care）、Bags 3 条（Material / Carry / Closure）、Bowls Base 1 条（"Magnetic — fits all Landform bases"）、Sets For 1 条（"Cats and dogs"）。
- 只改 value 为 TBC，不要改 label、不要改已核实的数据。

## 任务 2：catalog.ts 卫衣 SKU 与产品页对齐

- `hooded-dog-hoodie` 三条 bullets 改 TBC 或删掉："Lined hoodie with a real hood and warm interior"、"Fits cats and dogs, small to large"、"Machine washable" —— 均与 v11/v12 刚收紧的产品页直接冲突；该 SKU 价格 $53.99 → $59.99（`products.ts` 与卫衣样板页均为 $59.99，¥168）。
- 同文件另两处 $53.99 一并对齐（Muse 已核对 products.ts）：`striped-knit-sweater` $53.99 → $59.99；`matching-owner-pet-long-sleeve-tee` $53.99 → $49.99。只改这三个 SKU 的价格，不要动其他 SKU 的价格与 tagline/bullets。
- 注意派生逻辑：`ALL_PRODUCTS = [...PRODUCTS, ...CATALOG.map(catalogToProduct)]`，`catalogToProduct` 在 `src/lib/products.ts`，给所有 Clothing 自动设 `sizeGuide: true` —— 只改字面不够，要处理这条派生逻辑，确保目录层派生的卫衣副本不再带回 `sizeGuide: true` 与旧 bullets。

## 任务 3：风蚀水碗格句号收尾

- `wind-erosion-cat-bowl.html` 水碗格：`<span class="pending">To be confirmed.</span>`（句号在 span 里面）改为与其他 10 处一致的无句号形态。只改这一处。

## 证据与红线（与 v12 同标准）

- 证据：STATUS 列出改动文件 + 改前改后行；红线自查 grep（$64.99 只作 harness 价、cm 0、冻干 0、星形 0、无编造数据）。
- 红线：不碰 main、不部署、不改 PLAN / REVIEW / INBOX、不动 workflow；套装价仍禁发；冻干仍不列；不编造任何数据。
- 返工上限 3 次；卡住 30 分钟或同一错误重复出现就停下写 BLOCKED 报告。
