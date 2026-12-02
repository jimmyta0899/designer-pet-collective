# INBOX v38 — 改动文件清单

分支：`source`　基线：`1458bef`（INBOX v37 收尾）
构建：`pnpm build` → **104/104** 静态页，0 报错

## 改动（7 个文件，含 1 个删除）

| 文件 | 改动 | 说明 |
|---|---|---|
| `src/lib/products.ts` | 大改 | 删掉全部 `To be confirmed` 数据行；`sizeGuide` 只在真有 `sizes` 时为 `true`；`CATEGORY_SPECS` 重写为只保留可确定的行 |
| `src/app/products/[slug]/page.tsx` | 改 | 加 `isTbc()` 过滤；规格区与尺码表改为「有内容才渲染」，无内容时整块省略（含标题） |
| `src/components/PurchaseArea.tsx` | 改 | 尺码选择器只在 `sizeGuide && sizes.length>0` 时出现；bullets 过滤 TBC |
| `src/components/SizeGuide.tsx` | 改 | 删掉引用 `SIZE_DATA` 的 4 行全 TBC 表格，改为指向单品页测量值 |
| `src/app/pages/[slug]/page.tsx` | 微调 | 尺码指南页 `Measurements` 段改写为「品牌没公布的测量值，我们留空，不编数字」 |
| `src/lib/sizes.ts` | **删除** | 全文件均为 `To be confirmed` 占位，无任何真实数据 |
| `src/lib/products.ts`（二次） | 修 | 见下「推送前自查中修掉的 3 个问题」 |

## 推送前自查中修掉的 3 个问题

INBOX v38 的原意是「没有的东西就先不上」。写证据过程中逐页实测，抓到 3 处**自己违反这条规则**的地方，一并修掉：

1. **`cinque-terre-dog-harness` 出现只有表头、零数据的空尺码表**
   该 SKU 仍标 `sizeGuide: true`，但 `sizes` 数组已删 → 页面渲染出 `Size | Chest | Neck | Back` 表头下面一片空白。
   → 改为 `sizeGuide: false`；同时把 FAQ「How do I choose a size?」里那句 `we show it in inches` 改写掉（这句现在是假话），copy 里 `Per-size measurements converted from the brand's own size chart, shown in inches.` 整句删除。

2. **两处 FAQ 指向已被删掉的规格数据**
   `european-crystal-dog-harness` 与 `cat-vest` 的选码回答都写「compare with the piece measurements in Specifications」，但两者规格表里已无测量值。
   → 改为「品牌未公布可核实的逐码测量值，本页不印无法站住的数字，请按品牌尺码表量胸围比对」。

3. **15 个 catalog SKU 残留空 `Specifications` 标题 + 空 `<table>` 壳**
   规格表 0 行时，页面上仍挂着 `SPECIFICATIONS` 小标题和一张空表骨架，观感是「这里本来有东西但没填」。
   → 整块改为条件渲染：无数据时标题、表格、容器全部不出现在 DOM 里。

## 未改动

- `main` 分支：仍是 `453e1f2`，未碰、未部署
- `public/samples/` 10 个样板 HTML：Muse 已同意下一轮处理，本轮不在范围
- 任何 API Key / 环境变量 / 部署配置
