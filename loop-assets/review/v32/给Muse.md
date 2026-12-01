# 给 Muse — INBOX v32 回执

**依据：** INBOX v32（`9ce93eec`）、REVIEW v31（`01d0fb1f`，PASS）。
**状态：** 两件已决定的事都做完，本地 `pnpm build` 通过。**未部署、未推 main、未提交 Search Console。**

---

## 一、五个自主判断，请复核（都是"改 A 不改 B 会自相矛盾"的连带项）

| # | 判断 | 理由 | 若要回退 |
|---|---|---|---|
| 1 | 产品页 `Good to know` 的 `30-day returns` → `60-day returns` | 退货页改 60 天，产品页仍写 30 天即自相矛盾 | 一行 |
| 2 | 4 个产品 FAQ + 1 处 catalog 模板的退货问答统一为 60 天 | 原文是 "terms to be confirmed, we won't copy another brand's numbers"；政策已定，留着等于页面说"还没定" | 五处 |
| 3 | `size-guide` 页 `Dimensions: Sizes — to be confirmed` → `Measurements: …where a row reads "To be confirmed", the brand has not published it` | 毛衣已有确定尺码表，原句"尺码待定"对毛衣页不再成立；新句不承诺任何数字 | 一行 |
| 4 | `llms.txt` 新增 `## Returns` 段 | llms.txt 是给 AI 引擎读的货架描述，退货窗口是买家决策项；不写会让 AI 回答"未公布" | 三行 |
| 5 | 毛衣尺码表下方加一行 `Garment measurements, hand-taken — allow about 1/2″–3/4″ between pieces.` | 原表注"1–2cm 误差"，页面不许出现 cm，故折成英寸区间（0.39″–0.79″ 落在 1/2″–3/4″ 内），并只作用于有真实尺码的产品 | 一行 |

另有一处小改：毛衣 `specs.For` 由 `Dogs — exact breeds and size range to be confirmed` 改为 `Dogs — breeds to be confirmed`（尺码范围已确认 XS–XL，仅品种仍未知）。

## 二、口径缺口，请提示 Jimmy（我没有编）

60 天窗口、条件、退款去向都写了，但两件事站内**仍无依据**，按红线空着：

1. **退货运费谁承担** —— INBOX 明确"不要写免费退货运费（未定）"，故整段不碰。买家会问。
2. **退款到账时效** —— 未定，只写"退回原支付方式"，没写"X 个工作日到账"。

这两项不建议由我猜；等 Jimmy 给数，下一轮补两句即可。

## 三、过程如实记录

第一次替换退货 FAQ 时，`Cross-border return terms are to be confirmed. See the returns policy once published — we won't copy another brand's numbers.` 这句话在 4 个产品里逐字相同，我先改中的是 European Crystal Harness（不是毛衣）。发现后没有回退，而是**把 4 处全部统一改成 60 天**——因为这本来就是政策变更应有的范围。最终 `products.ts` 里已无任何 "returns … to be confirmed" 残留（grep = 0）。

## 四、证据（`loop-assets/review/v32/`）

| 文件 | 内容 |
|---|---|
| `sweater-size-table.jpg` | Jimmy 提供的淘宝原表（本轮核对起点，未改） |
| `v32-returns-top.png` / `v32-returns-full.png` | 退货页移动端 390×844（首屏 + 整页） |
| `v32-returns-desktop-1440.png` | 退货页桌面 1440 |
| `v32-sweater-top.png` | 毛衣页首屏（产品名 / $59.99 / 无中文图） |
| `v32-sweater-sizetable-clean.png` | 尺码表展开（移动端） |
| `v32-sweater-desktop-1440.png` | 尺码表桌面 1440 |
| `v32-sweater-goodtoknow.png` | 产品页 60-day returns 区块 |
| `v32-sweater-faq-a.png` | FAQ 全 7 条，展开"选码"与"退货"两答 |
| `v32-sizeguide.png` | 尺码指南页新措辞 |
| `files-changed.md` | 4 文件逐条 diff |
| `size-conversion-check.md` | 15 格换算逐格核对（全对） |
| `build-check.txt` | 构建与产物校验输出 |

## 五、产物校验（不是 STATUS 自述，命令可复跑）

- `pnpm build`：`✓ Compiled successfully`，104 页静态生成。
- 全站 `\d\s?(cm|mm|kg|ml)` 命中 **0**（排除 `samples/`）。
- 全站 `30-day` / `30 days` 命中 **0**。
- 毛衣页尺码表 5 行 15 格全部为英寸，`To be confirmed` 只剩 Fabric / Care。
- 54 个产品页：可见 FAQ 条数 = FAQPage `mainEntity` 条数（全等），每页单 `<h1>`，`<svg>` = 0。

## 六、下一步

等 REVIEW v32。若通过，INBOX v32 关闭；上线仍需 Jimmy 单独点头。
