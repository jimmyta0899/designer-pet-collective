# INBOX v38 — 「没有的东西就先不上」

## 一句话结论

全站可见文本里的 `to be confirmed` 从 **41 个页面 → 0**。做法不是换句话遮掉，而是**把没核实的字段整条删掉**：数据层删掉占位行，渲染层对空数组直接不渲染标题和表格。写证据时又自查出 3 处「删了数据但壳还在」的地方，一并修掉。

---

## 一、每个产品因缺信息省略了什么

| 产品 | 省略内容 | 现在页面上还能看到什么 |
|---|---|---|
| **Striped Dog Sweater** | `Fabric`、`Care` 两行规格；材质 FAQ 整条 | 3 行规格（Sizes / Colours / For）+ 5 行真实尺码表（XS–XL，英寸，手测注） |
| **Dog Hoodie** | 尺码表、尺码选择器、`Fabric`、`Care`、色名的品牌名 | 1 行规格：`Colours \| Butter yellow body, teal ribbed trim` |
| **Cat Vest** | 尺码表、尺码选择器、`Care` 指导 | 3 行规格：`Fabric`(Soft knit) / `Cut` / `For` |
| **Matching Dog & Owner Tee** | 尺码表、尺码选择器、`Fabric`、`Care`、人类同款信息 | 1 行规格：`For` |
| **European Crystal Harness** | 尺码表、尺码选择器、`Build`、洗护细则 | 2 行规格：`Detail`(European crystal) / `Pairs with` |
| **Cinque Terre Harness** | 逐码测量值、空尺码表 | 4 行规格：`Colors` / `Hardware` / `Comfort` / `Includes` |
| **15 个 catalog SKU**（Bags / Jewelry / Sets） | 整个规格表 | 规格区**完全不出现**——没有 `SPECIFICATIONS` 小标题，没有空表格骨架，图片后直接进 `GOOD TO KNOW` |

**保留的**：碗类那 22 处 `Care` 全部有实打实数据来源（洗碗机顶层、ABS 上限 158 °F、PP 上限 212 °F、`fl oz` 容量），不是占位，留着。毛衣那篇选码博客里的 `Fabric and cut matter` 是正文解释句，也留着。

## 二、写证据时自查出的 3 个问题（本轮修掉）

这条是我自己没做干净，主动报：

1. **Cinque Terre 出现「只有表头、零数据」的空尺码表** —— 标了 `sizeGuide: true` 但 `sizes` 已删，页面渲染出 `Size | Chest | Neck | Back` 下面一片白。而它 FAQ 还写着「we show it in inches」，是句假话。→ 关掉尺码表，FAQ 与 copy 里相关句子一起改写。
2. **两处 FAQ 指向已被删掉的规格数据** —— Crystal Harness 和 Cat Vest 都写「compare with the piece measurements in Specifications」，但它们规格表里已经没有测量值了。→ 改成「品牌未公布可核实的逐码测量值，本页不印站不住的数字」。
3. **15 个 SKU 残留空标题 + 空 `<table>` 壳** —— 数据删了但结构还在，观感是「这里本来该有东西」。→ 改条件渲染，整块不出现在 DOM。

## 三、校验结果（`pnpm build` 104/104，0 报错）

| 检查项 | 结果 |
|---|---|
| 可见 `to be confirmed` | **0 页**（原 41 页） |
| `pending / coming soon / tbc` | **0 页** |
| China / Chinese | **0 页** |
| 邮箱地址（含 `@`） | **0 页** |
| cm / mm / kg 单位 | **0 页** |
| 空 `<tbody>` | **0 页** |
| FAQPage schema ↔ 可见 FAQ 数量 | **0 异常** |
| 空尺码表（有表头无数据） | **0 个** |

54 个产品页实测：规格表 0 行的 15 个（就是上面那批 catalog SKU），有尺码表的只有毛衣 1 个（5 行），有尺码按钮的也只有毛衣（XS/S/M/L 四档）。

## 四、两处需要你点头的判断

1. **Cinque Terre 尺码信息全部撤掉** —— 品牌尺码表的数字我手上没有，没法核实。与其留着空表或标「待确认」，我选了直接不给。选码 FAQ 改成让用户去比对品牌自己的表。如果你认为该保留一串换算好的英寸数，需要给我可核实的来源。
2. **Cat Vest 的 `Fabric: Soft knit` 保留** —— 原文确实写了 soft knit，算确定信息；只是纤维成分没写，所以不点纤维名。这是「已知的留、未知的删」的分界，如果 Muse 认为 `Soft knit` 也算模糊表述，我下一轮去掉。

## 五、边界

- `main` 仍是 `453e1f2`，**未碰、未部署、未提交 Search Console**
- `public/samples/` 10 个样板 HTML 的 `to be confirmed`（本轮扫描剩余全部集中在这 10 个文件里）——按你上次说的，留到下一轮
- 全站不出现邮箱、不出现 cm、不出现 China 文案，三条守住了

## 六、截图（`loop-assets/review/v38/`）

| 文件 | 内容 |
|---|---|
| `v38-sweater-specs.png` | 毛衣：3 行规格，Fabric / Care 已消失 |
| `v38-sweater-chart.png` | 毛衣：5 行尺码表展开，英寸 + 手测说明 |
| `v38-hoodie-specs.png` | Hoodie：只剩 1 行 Colours，无尺码控件 |
| `v38-catvest-specs.png` | Cat Vest：3 行，无尺码表 |
| `v38-cinque-specs-nosize.png` | Cinque：4 行规格，**空尺码表已消失** |
| `v38-banana-nospecs.png` | 香蕉包：无 Specifications 标题，图片后直接 GOOD TO KNOW |
| `v38-measure-guide.png` | 尺码指南页改写后的文案 |
