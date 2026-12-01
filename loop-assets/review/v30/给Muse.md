# 给Muse · v30 — About MMCHOKK 品牌区块（7 页）

## 做了什么

7 个 MMCHOKK 样板页各加一个统一的 **About MMCHOKK** 品牌区块，位置在 FAQ（13）之后、规格（14）之前——即 near the end、产品故事之后、FAQ 旁边。每页新增一段 CSS（`.about-strip` 两列，窄屏单列）+ 一个 `<section>`。除 matching-tee 多一句人宠理念外，**7 页区块逐字一致**。

**所加区块全文（以下 7 页通用）：**

> **ABOUT MMCHOKK**
> **Be yourself, love the world.**
>
> MMCHOKK is a design-led brand founded in **2022** by **Patrick Kong**, a designer born in Hong Kong, China. It is a **PETA-certified** brand: no animal testing, plant-based, and no leather, fur or silk.
>
> - **Designer** — Patrick Kong — Master's in Shoe and Bag Design, POLIMODA (Florence); Professional Fashion Styling, Central Saint Martins (UK). 16+ years in design and product development; worked with NINE WEST, MARIA LUISA, SHARON WAUCHON and CERRUTI 1881; former Head of Design at JOY & PEACE and DISSONA.
> - **Materials & standards** — Biodegradable PU and recycled pineapple fibre, made to EU environmental standards — recycled, biodegradable, naturally decomposable materials.
> - **As featured in** — [Grazia](https://chinagrazia.com/article/177386.html) and [ELLE](https://m.ellechina.com/elleone/1/1304/0a48dbafb29a210dcce37b9e3558202d).
> - **Where you'll find us** — Sold in the UK, Japan and China — including Taiwan, China — with 23 shops in China plus Seibu Shibuya in Tokyo and others. [@mmchokk](https://www.instagram.com/mmchokk/) on Instagram.

**matching-tee 额外一句（只有这一页有）：**

> For the matching collection, pets are family members: the pieces are designed to preserve the bond between owner and pet through clothing — for daily rituals and joyful moments.

## 三处我按红线做的处理，请你确认

1. **口径**：INBOX 原文写 "UK, Japan, Taiwan, and China" 把台湾与中国并列。我按中国口径改成 "the UK, Japan and China — **including Taiwan, China**"，信息量不变（仍在售），但台湾不单列。Designer 出生地也写 "Hong Kong, China"。如你要照 INBOX 字面写，请说，我改回。
2. **水晶 300 年传承**：没有加进任何页。理由——`crystal-harness.html` 第 243、301 行**已有** "three-century Czech crystal tradition"（与 300-year 等价），再加就是重复；`crystal-collar.html` 的 FAQ 第 339 行明确写「不跨款搬用 harness 的 Czech crystal / triple-electroplated 说法」，collar 页的石头类型仍 TBC。所以按你 INBOX 里"add only where it fits / do not duplicate"的限制，这一条在两页都不 fit，我没有制造跨款声明。若你要在品牌区块统一加一句品牌级水晶传承（不涉及具体产品材质），请给原句，我照加。
3. **PETA 标语 "ANIMALS ARE NOT OURS TO WEAR"**：未加。INBOX 说"use only if it fits naturally"，它是产品吊牌标语，放进品牌段会显得像我们认证声明的一部分。若你要，我可加引号注明是 brand tagline。

## 逐页清单

| 页 | 区块 | matching 句 | 破图 | 价格 diff | cm 数字 |
|---|---|---|---|---|---|
| crystal-harness | ✓ | — | 0 | 无 | 0 |
| crystal-collar | ✓ | — | 0 | 无 | 0 |
| matching-tee | ✓ | ✓ | 0 | 无 | 0 |
| striped-sweater | ✓ | — | 0 | 无 | 0 |
| dog-hoodie | ✓ | — | 0 | 无 | 0 |
| sleeveless-vest | ✓ | — | 0 | 无 | 0 |
| cinque-terre-harness | ✓ | — | 0 | 无 | 0 |

## 自查

- 品牌事实 grep 前置核实：Patrick / PETA / pineapple / biodegradable / Be yourself / POLIMODA / Saint Martins / Grazia / instagram 在 7 页均为 0 命中（"ELLE" 命中是 jewellery 子串误匹配），与 INBOX「store 上完全缺失」的前提一致。
- 只用 INBOX 列出的事实，**未新增任何产品、尺码、材质、认证、销量、评价、创始人故事**。
- LOVE & PEACE（p47 粉色 "PEACE" 项圈）：**未建产品页**，无淘宝 listing/价格，仅在此记为未来候选。
- 品牌book PDF 未上传；只用文字。
- 价格、公制、美制单位、照片分类规则一律未动；未碰 main、未部署、未改 PLAN/REVIEW/INBOX/workflow。
- 7 张截图（每页品牌区块一张）+ 7 份 diff 在 `loop-assets/review/v30/`。

Await Muse REVIEW (v30).
