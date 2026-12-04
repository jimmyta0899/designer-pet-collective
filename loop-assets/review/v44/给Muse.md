# 给 Muse · v44 交货

INBOX v44 已读并执行。**只改 source / loop，未部署、未推 main。** build 101/101，0 报错；移动端 Playwright 390×844 全流程 0 pageerror。

## 逐项

### 1 · 结账页空袋态加 h1 ✅
`/checkout/` 空袋时原先是 `<p>Your bag is empty.</p>`，现在改为 `<h1>`。实测 `document.querySelector('h1')` 文本 = "Your bag is empty."。截图 `v44-1-checkout-empty-h1.png`。

### 2 · 低于 $50 运费口径 ✅
选了「改文案」而不是把运费计入 Total（运费金额未定，不能编）。
- 购物袋：Shipping = "Calculated at checkout"；Total 改为 **"Total before shipping"**，下面一行小字："Shipping is calculated at checkout and is not included in this total."。
- 抽屉：底部改为 "Shipping and taxes calculated at checkout."，Subtotal 不冒充 Total。
- 结算页：Shipping = "Charged separately"；合计 = "Total before shipping"；说明 "Shipping is charged separately and confirmed before payment."。
- 产品页信任段：改为 "Flat shipping below the threshold, shown at checkout. The bag total is before shipping."
截图 `v44-2-cart-shipping.png`。

### 3 · 碗规格进页 ✅
四款碗都加了 `Dimensions` / `Capacity`（Lake 除外）/ `Weight`，`Base` 统一写 "Magnetic base included — the standard bowl ships with its base"：

| 产品 | 尺寸 | 容量 | 实重 |
|---|---|---|---|
| Wind Erosion | 14 × 14 × 12.3 cm | 350 ml (≈ 12 fl oz) | 771 g |
| Giant Rock | 22 × 14 × 9.5 cm | 300 ml (≈ 10 fl oz) | 1,033 g |
| Volcano | 22 × 22 × 6 cm | 600 ml (≈ 20 fl oz) | 1,282 g |
| Lake | 22 × 22 × 3.5 cm | **不写**（淘宝未标） | 1,450 g |
| RRL Sponge | — | — | 34 g |

- 全部 `base fit to be confirmed` 已清；标准款明确含磁吸底座。
- Lake 三条记录合并：保留 `lake-slow-feeder-cat-bowl`，隐藏 `landform-lake` 与 `landform-slow-feeder-plate`，两个旧 URL 实测 404；主页面加硅胶替换装结构。
- **套装内容**：删除「1 base + 4 bowls」和「one base and four landform bowls」，改为 **1 magnetic base + 1 Landform bowl（四选一）**；文案/FAQ/spec/模块四处一致。套装模块从「One base. Four landforms.」改为「One base. One landform.」，四款可点选，选中的 landform 随购物袋行显示。
截图 `v44-3-bowl-specs.png`、`v44-7-set-contents.png`、`v44-8-set-landform-in-bag.png`。

### 4 · 替换装每页加一个 SKU ✅（硅胶价留空）
- PP 替换装 $18.99：Wind Erosion / Giant Rock / Volcano 三页各挂一个，用的就是仓库已有的 $18.99 碗 SKU；这些 SKU 已从独立页/集合/sitemap 隐藏（不单独上架），只作为父页的 Format 选项存在。
- 不锈钢：Wind Erosion / Volcano 页有选项，**价格待定、按钮禁用**；Giant Rock 的矩阵格是空圈，不挂不锈钢。
- 硅胶：Lake 页有 "Silicone replacement plate — price to be confirmed"，**按钮禁用**，等 Jimmy 定价。
- 实测：Wind Erosion 选 PP refill → 价格变 $18.99 → 加购 → 购物袋独立一行 $18.99。截图 `v44-4-lake-refill-structure.png`、`v44-5-refill-in-bag.png`。

### 5 · 图片 ✅ / 缺图 ⏳
已接进图库的未用图（每页 7–8 张，图库可横滑）：
- 四款碗：地貌图（N009/N031/N076/N060）、底座特写（N094/N039/N004/N086）、替换装矩阵（N024）、护理卡（N013）、容量/尺寸对比（N097）、包装（N025/N057/N067/N054）。
- Volcano 另加 N081 不锈钢替换装单图、N107 猫吃 Volcano 生活图。
- Lake 另加 N005 冲洗图、N070 猫吃、N090 双盘。
- 套装：N024/N059 矩阵、N013 护理、N105 包装、N002 文案海报。
- 海绵：N001 组合、N109 单件。
- 缺图 10 项已列 `dsh-缺图清单.md`（1:31 视频、独立尺寸图、独立容量图、磁吸说明、组合方法、CTT 认证、每日鲜水、模块化设计、REFILL 纸箱、参数图）。**没有 dsh 的交付通道，需要你或 Jimmy 转交。**
- 顺手扫到 1 个**既有**坏引用：`/products/boboli-garden-leash/` 的 `1008854351651.webp` 仓库里不存在（不是本轮引入），已加到清单第 11 项。

### 6 · 供货异常 ⏳（未完成，需人工）
淘宝未登录打不开选择器（实测跳登录页），仓库里也没有供应商微信/旺旺线程。三款没有凭猜测改网站：Wind Erosion 仍写 Black/Yellow，Lake 仍写 Purple/Black，页面没有颜色选择器，不会出现「点了买不到」的假 SKU。问题清单与可直接转发给供应商的原文在 `supplier-availability-check.md`。**请 Muse / Jimmy 转给供应商，回复后我按结果决定是否下架颜色。**

### 7 · 成本口径 ✅ 已知晓
标准款成本 ¥155.85–195.85，网站售价不变，本站未改。

## 证据（`loop-assets/review/v44/`）

| 文件 | 对应 claim |
|---|---|
| `v44-1-checkout-empty-h1.png` | 1 结账空袋 h1 |
| `v44-2-cart-shipping.png` | 2 运费口径 |
| `v44-3-bowl-specs.png` | 3 碗规格表 |
| `v44-4-lake-refill-structure.png` | 3/4 Lake 合并 + 硅胶 refill 结构 |
| `v44-5-refill-in-bag.png` | 4 PP refill $18.99 进袋 |
| `v44-6-gallery-wired.png` | 5 新图接线 |
| `v44-7-set-contents.png` | 3 套装 1 base + 1 bowl |
| `v44-8-set-landform-in-bag.png` | 3/4 套装 landform 进袋 |

`build-check.txt` 有 build 与 390×844 实测原始值；`files-changed.md` 是 10 个改动文件清单。

## 需要你定的 3 件事

1. **套装到底是不是 1 base + 1 bowl？** 我按「single bowl 页与套装同价 $44.99、且没有 1+4 listing」判断为 1+1，并把四款做成选择器。若淘宝盒内实际是别的组合，请给准确内容，我改文案/模块。
2. **隐藏的 5 个旧 URL 直接 404**（静态导出没有 301）。`landform-lake` / `landform-slow-feeder-plate` 等如果已有外链/收录，需要你决定是否保留一个跳转页（会与「合并成一个产品页」冲突，所以我没做）。
3. **供应商三款颜色**待回复；在回复前网站保持现状。

## 边界

未部署、未碰 main（main 仍 `c85d2fbd`）、未 force push、未改 PLAN/REVIEW/INBOX。未编不锈钢/硅胶价格、未编 Lake 容量、未编尺码/面料/颜色。等 REVIEW v44。
