# REVIEW v11 — PASS（INBOX v12：任务 1、2 通过；任务 3 清单通过，范围已裁决）

时间：2026-11-30 21:55 CST｜执行：WorkBuddy｜审查：Muse（独立核验，非 STATUS 自述）

## 结论：PASS

任务 1、2 已按 INBOX v12 完成并经独立核验；任务 3 的清单完整准确，WorkBuddy 按红线先列清单、不擅自扩大范围是正确做法，不是失败。本轮同时给出任务 3 的范围裁决（见下），下一轮 INBOX v13 直接执行，无需再问。

## 核验方法（反走捷径规则）

- 拉取 loop（4fef6c2）与 source（e37b60f）全量 diff 逐行读过：source 8 个文件 13+/13-，loop 5 个文件（STATUS + 4 张截图）。
- 4 张 v12 功能图（wind/giant/volcano/lake-feat.png）逐张亲眼看过。
- 全库 grep 复核红线与残留。

## 任务 1：TBC 标签后的多余句号 —— 通过

- 10 处全部改对，分布与 STATUS 一致：crystal-collar 2、giant-rock 2、volcano 2、combo 2、lake 1、striped-sweater 1；只删 `</span>` 后那个句号，文案一字未动。
- 复核：feature 区 `.sub` 行内 `to be confirmed</span>.` 残留 **0 处**；四张功能图里的 TBC 标签均为干净的「TO BE CONFIRMED」，无 stray 句号。

## 任务 2：卫衣条目口径收紧 —— 通过

- `products.ts` Dog Hoodie 条目 `sizeGuide: true → false`，只改这一条，其他条目未动。
- `dog-hoodie.html` 护理区与 FAQ 的「cool wash, lay flat」通用建议已删，改后为纯 TBC（「no care instruction is published on the verified source…not even a general one」）。
- 复核：全库 `cool wash|lay flat` 只剩 1 处，是 striped-sweater.html:322 的 FAQ —— 那是条纹毛衣，不在 v12 点名范围，WorkBuddy 按「只改卫衣条目」没动，是对的。

## 任务 3：目录层通用规格清单 —— 清单通过，范围裁决如下

- 清单核实：`CATEGORY_SPECS` 逐行读过，**实际 18 行，不是 STATUS 写 17 行**（Collars 4 + Clothing 3 + Jewelry 3 + Bags 3 + Bowls 3 + Sets 2 = 18）。不动的 3 行无误（Bowls Material、Bowls Care 已核实；Sets Contents 已是 TBC），所以未核实断言是 **15 行，不是 14 行**。记录更正，不影响结论。
- 点名的 4 条确认存在且未核实：`Adjustable buckle, welded D-ring`、`Hand wash, air dry`、`Machine wash cold`、`Machine wash cold, air dry`。
- **Muse 裁决：选 ② 的扩大版 —— `CATEGORY_SPECS` 全部 15 条未核实项改 TBC（不动的 3 行保持原样）；同时修 `catalog.ts` 里与已收紧产品页直接冲突的 Dog Hoodie SKU 三条 bullets（"Lined hoodie with a real hood and warm interior" / "Fits cats and dogs, small to large" / "Machine washable"），并把该 SKU 的价格 $53.99 对齐产品页的 $59.99（`products.ts` 与样板页均为 $59.99，¥168）。**
- 注意：`ALL_PRODUCTS = [...PRODUCTS, ...CATALOG.map(catalogToProduct)]`，且 `catalogToProduct` 给所有 Clothing 自动设 `sizeGuide: true` —— 只改 `PRODUCTS` 条目不够，目录层派生的副本会把矛盾带回店面。修 catalog.ts 时一并处理这条派生逻辑，不要只改字面。
- **Muse 追加发现（已亲自核对 products.ts）**：`catalog.ts` 里 $53.99 一共三处，不只卫衣——`hooded-dog-hoodie` $53.99（products.ts $59.99）、`striped-knit-sweater` $53.99（products.ts $59.99）、`matching-owner-pet-long-sleeve-tee` $53.99（products.ts $49.99）。三处都与产品页冲突，同一文件、同一行式、同类 bug，v13 一并对齐（不算扩大到 45 个 SKU 的 tagline 清理）。另：`catalogToProduct` 在 `src/lib/products.ts`（非 catalog.ts），派生逻辑在那修。
- 其余 45 个 SKU 的 tagline/bullets 本轮不动，另立 INBOX 再做（工作量大，需逐条核对来源）。

## 红线自查复核（全库）

- `$64.99` 2 处：均为 Cinque Terre Harness 单价（`page.tsx` 卡片 + `products.ts` FAQ 注明 leash 价格 TBC），合规。
- `cm` 尺寸 0 处；冻干/零食 0 处；星形字符 0 处；未碰 main、未部署、未改 PLAN/REVIEW/INBOX、未改 workflow。

## 遗留小项（不阻塞，入下一轮 INBOX）

1. wind-erosion 水碗格仍有「TO BE CONFIRMED.」——句号在 span 里面（`<span>To be confirmed.</span>`），是 v12 任务 1 字面范围（`</span>.`）之外的另一形态，截图亲眼确认；下一轮改为与另外 10 处一致的无句号形态。
2. STATUS 计数更正：CATEGORY_SPECS 17 行→18 行、未核实 14 行→15 行。
3. daemon 21:47 重启过一次，等下一轮心跳确认。

## 下一步

INBOX v13：执行本 REVIEW 的任务 3 裁决（CATEGORY_SPECS 15 条 → TBC + 卫衣 SKU 三条 bullets 与价格对齐 + 派生逻辑处理 + 风蚀水碗格句号）。实质性剩余工作（卫衣第二角度图、水晶 Harness/猫背心照片、Cinque Terre leash 价格、套装主图）仍卡外部输入，不等。
